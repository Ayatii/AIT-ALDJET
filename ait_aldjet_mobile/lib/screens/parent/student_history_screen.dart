import 'dart:ui' as ui;
import 'package:flutter/material.dart';
import 'package:supabase_flutter/supabase_flutter.dart';
import '../../models/models.dart';
import 'package:intl/intl.dart';
import 'package:intl/date_symbol_data_local.dart';
import '../../utils/quran_mapping.dart';

class StudentHistoryScreen extends StatefulWidget {
  final Student student;

  const StudentHistoryScreen({super.key, required this.student});

  @override
  State<StudentHistoryScreen> createState() => _StudentHistoryScreenState();
}

class _StudentHistoryScreenState extends State<StudentHistoryScreen> {
  final _supabase = Supabase.instance.client;
  bool _isLoading = true;
  List<dynamic> _hifzHistory = [];
  List<dynamic> _revisionHistory = [];
  List<dynamic> _attendance = [];
  List<dynamic> _plans = [];
  List<dynamic> _certificates = [];
  List<dynamic> _ijazahs = [];
  List<dynamic> _achievements = [];
  List<dynamic> _dailyGoals = [];
  List<dynamic> _recitationLogs = [];
  List<dynamic> _documents = [];
  int _overdueReviews = 0;
  int _todayReviews = 0;
  int _upcomingReviews = 0;
  Set<int> _completedAhzab = {};
  double _attendanceRate = 0.0;
  late Student _student;
  
  // Filter State
  bool _isFilterVisible = false;
  final TextEditingController _searchController = TextEditingController();
  DateTime? _startDate;
  DateTime? _endDate;

  @override
  void dispose() {
    _searchController.dispose();
    super.dispose();
  }

  @override
  void initState() {
    super.initState();
    _student = widget.student;
    initializeDateFormatting('ar', null);
    _loadAllData();
    _searchController.addListener(() => setState(() {}));
  }

  Future<void> _loadAllData() async {
    try {
      if (mounted) setState(() => _isLoading = true);
      
      // Execute fetches independently so one failure doesn't abort everything
      await Future.wait([
        _refreshStudentData().catchError((e) { _showError('Student: $e'); throw e; }),
        _fetchFullHistory().catchError((e) { _showError('History: $e'); throw e; }),
        _fetchAttendance().catchError((e) { _showError('Attendance: $e'); throw e; }),
        _fetchCertificates().catchError((e) { _showError('Certificates: $e'); throw e; }),
        _fetchPlans().catchError((e) { _showError('Plans: $e'); throw e; }),
        _fetchIjazahs().catchError((e) { _showError('Ijazahs: $e'); throw e; }),
        _fetchAchievements().catchError((e) { _showError('Achievements: $e'); throw e; }),
        _fetchDailyGoals().catchError((e) { _showError('Daily Goals: $e'); throw e; }),
        _fetchRecitationLogs().catchError((e) { _showError('Recitation Logs: $e'); throw e; }),
        _fetchDocuments().catchError((e) { _showError('Documents: $e'); throw e; }),
      ]);

      // Match desktop logic exactly: calculateCompletedAhzab + getHizbProgress fallback
      final baseAhzab = calculateCompletedAhzab(_hifzHistory, _plans);
      _completedAhzab = Set<int>.from(baseAhzab);
      // Fallback: if getHizbProgress returns 100%, mark as completed (same as desktop)
      for (int i = 1; i <= 60; i++) {
        if (!_completedAhzab.contains(i)) {
          final prog = getHizbProgress(i, _hifzHistory, _plans);
          final pct = prog['percentage'] as double;
          if (pct == 100.0) {
            _completedAhzab.add(i);
          }
        }
      }
      // Debug: print what data we're working with
      debugPrint('=== MOBILE HIZB DEBUG ===');
      for (var r in _hifzHistory) {
        debugPrint('  surah:${r['surah']} | to_surah:${r['to_surah']} | hizb:${r['hizb']} | is_completed:${r['is_completed']} | type:${r['type']}');
      }
      debugPrint('COMPLETED AHZAB: ${_completedAhzab.toList()..sort()}');
      debugPrint('HIFZ: ${_hifzHistory.length}, REV: ${_revisionHistory.length}, PLANS: ${_plans.length}');
      
      _calculateRevisionStats();
      if (mounted) setState(() => _isLoading = false);
    } catch (e) {
      _showError('General Error: $e');
      if (mounted) setState(() => _isLoading = false);
    }
  }

  void _showError(String msg) {
    if (mounted) {
      ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(msg), backgroundColor: Colors.red));
    }
  }

  Future<void> _refreshStudentData() async {
    final response = await _supabase
        .from('students')
        .select('*')
        .eq('id', widget.student.id)
        .single();
    if (mounted) setState(() => _student = Student.fromJson(response));
  }

  Future<void> _fetchFullHistory() async {
    final response = await _supabase
        .from('memorization')
        .select('*')
        .eq('student_id', widget.student.id)
        .order('date', ascending: false);
    
    debugPrint('Memorization response: $response');
    
    // Also fetch from review_sessions for Revisions
    final reviewResponse = await _supabase
        .from('review_sessions')
        .select('*')
        .eq('student_id', widget.student.id)
        .order('date', ascending: false);
    
    final list = response as List;
    final reviewList = reviewResponse as List;

    if (mounted) {
      setState(() {
        _hifzHistory = list.where((item) {
          final type = (item['type'] ?? '').toString().toLowerCase();
          return type != 'revision' && 
                 type != 'مراجعة' && 
                 type != 'ijazah_khitmah';
        }).toList();
        
        // Combine revisions from memorization table and review_sessions table
        _revisionHistory = list.where((item) {
          final type = (item['type'] ?? '').toString().toLowerCase();
          return type == 'revision' || 
                 type == 'مراجعة';
        }).toList();
        
        
        _revisionHistory.addAll(reviewList);
        _revisionHistory.sort((a, b) {
          final dateA = a['date'] ?? a['created_at'] ?? a['scheduled_for'] ?? a['scheduledFor'] ?? a['createdAt'] ?? '';
          final dateB = b['date'] ?? b['created_at'] ?? b['scheduled_for'] ?? b['scheduledFor'] ?? b['createdAt'] ?? '';
          return dateB.compareTo(dateA);
        });
      });
    }
  }

  Future<void> _fetchAttendance() async {
    final response = await _supabase
        .from('attendance')
        .select('*')
        .eq('student_id', widget.student.id)
        .order('date', ascending: false);
    
    debugPrint('Attendance response for student ${widget.student.id}: $response');
    
    final list = response as List;
    if (list.isNotEmpty) {
      final present = list.where((item) {
        final status = (item['status'] ?? '').toString().toLowerCase();
        return status == 'present' || status == 'حاضر' || status == 'p';
      }).length;
      _attendanceRate = (present / list.length) * 100;
    } else {
      _attendanceRate = 100.0;
    }
    if (mounted) setState(() => _attendance = list);
  }

  Future<void> _fetchCertificates() async {
    final response = await _supabase
        .from('certificates')
        .select('*')
        .eq('student_id', widget.student.id)
        .order('issued_at', ascending: false);
    if (mounted) setState(() => _certificates = response as List);
  }

  Future<void> _fetchPlans() async {
    final response = await _supabase
        .from('memorization_plans')
        .select('*')
        .eq('student_id', widget.student.id)
        .order('created_at', ascending: false);
    if (mounted) setState(() => _plans = response as List);
  }

  Future<void> _fetchIjazahs() async {
    final response = await _supabase
        .from('ijazahs')
        .select('*')
        .eq('student_id', widget.student.id)
        .order('created_at', ascending: false);
    if (mounted) setState(() => _ijazahs = response as List);
  }

  Future<void> _fetchAchievements() async {
    final response = await _supabase
        .from('achievements')
        .select('*')
        .eq('student_id', widget.student.id)
        .order('earned_at', ascending: false);
    if (mounted) setState(() => _achievements = response as List);
  }

  Future<void> _fetchDailyGoals() async {
    final response = await _supabase
        .from('daily_goals')
        .select('*')
        .eq('student_id', widget.student.id)
        .order('date', ascending: false);
    if (mounted) setState(() => _dailyGoals = response as List);
  }

  Future<void> _fetchRecitationLogs() async {
    final response = await _supabase
        .from('recitation_logs')
        .select('*')
        .eq('student_id', widget.student.id)
        .order('date', ascending: false);
    if (mounted) setState(() => _recitationLogs = response as List);
  }

  Future<void> _fetchDocuments() async {
    final response = await _supabase
        .from('student_documents')
        .select('*')
        .eq('student_id', widget.student.id)
        .order('created_at', ascending: false);
    if (mounted) setState(() => _documents = response as List);
  }

  void _calculateRevisionStats() {
    final now = DateTime.now();
    final today = DateTime(now.year, now.month, now.day);
    
    _overdueReviews = 0;
    _todayReviews = 0;
    _upcomingReviews = 0;

    for (var item in _revisionHistory) {
      final isCompletedRaw = item['is_completed'] ?? item['isCompleted'];
      final isCompleted = isCompletedRaw == true || isCompletedRaw == 1 || isCompletedRaw?.toString().toLowerCase() == 'true';
      if (!isCompleted && item['scheduled_for'] != null) {
        final scheduledDate = DateTime.parse(item['scheduled_for']).toLocal();
        final dayOnly = DateTime(scheduledDate.year, scheduledDate.month, scheduledDate.day);
        
        if (dayOnly.isBefore(today)) {
          _overdueReviews++;
        } else if (dayOnly.isAtSameMomentAs(today)) {
          _todayReviews++;
        } else {
          _upcomingReviews++;
        }
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    return Directionality(
      textDirection: ui.TextDirection.rtl,
      child: DefaultTabController(
        length: 10, // Info, Map, Att, Hifz, Rev, Plans, Cert, Ijaza, Reports, Files
        child: Scaffold(
          backgroundColor: const Color(0xFFFBFBFB),
          body: _isLoading 
            ? const Center(child: CircularProgressIndicator())
            : NestedScrollView(
                headerSliverBuilder: (context, innerBoxIsScrolled) {
                  return [
                    _buildSliverAppBar(),
                    if (_isFilterVisible)
                      SliverToBoxAdapter(
                        child: Column(
                          children: [
                            _buildFilterBar(),
                            if (_startDate != null && _endDate != null && 
                                _startDate?.day == DateTime.now().day && _startDate?.month == DateTime.now().month)
                              Container(
                                margin: const EdgeInsets.fromLTRB(16, 12, 16, 0),
                                padding: const EdgeInsets.symmetric(vertical: 10, horizontal: 16),
                                decoration: BoxDecoration(
                                  color: const Color(0xFFECFDF5),
                                  borderRadius: BorderRadius.circular(8),
                                  border: Border.all(color: const Color(0xFF10B981).withOpacity(0.2)),
                                ),
                                child: Row(
                                  children: [
                                    const Icon(Icons.assignment, size: 18, color: Color(0xFF059669)),
                                    const SizedBox(width: 10),
                                    const Text('تقرير النشاط اليومي', style: TextStyle(color: Color(0xFF065F46), fontWeight: FontWeight.bold)),
                                    const Spacer(),
                                    Text(DateFormat('dd MMMM yyyy', 'ar').format(DateTime.now()), style: const TextStyle(fontSize: 12, color: Color(0xFF065F46))),
                                  ],
                                ),
                              ),
                          ],
                        ),
                      ),
                    SliverToBoxAdapter(
                      child: Padding(
                        padding: const EdgeInsets.fromLTRB(16, 16, 16, 0),
                        child: _buildStatsGrid(),
                      ),
                    ),
                    SliverPersistentHeader(
                      pinned: true,
                      delegate: _SliverAppBarDelegate(
                        TabBar(
                          isScrollable: true,
                          labelColor: const Color(0xFF10B981),
                          unselectedLabelColor: Colors.grey,
                          indicatorColor: const Color(0xFF10B981),
                          indicatorWeight: 3,
                          tabs: const [
                            Tab(text: 'المعلومات'),
                            Tab(text: 'خارطة الحفظ'),
                            Tab(text: 'الحضور'),
                            Tab(text: 'الحفظ'),
                            Tab(text: 'المراجعة'),
                            Tab(text: 'الخطط'),
                            Tab(text: 'الإجازات'),
                            Tab(text: 'الشهادات'),
                            Tab(text: 'التقارير'),
                            Tab(text: 'الملفات'),
                          ],
                        ),
                      ),
                    ),
                  ];
                },
                body: TabBarView(
                  children: [
                    _buildInfoTab(),
                    _buildHizbMapTab(),
                    _buildAttendanceTab(),
                    _buildMemorizationTab(_filterHistory(_hifzHistory), 'لا توجد تسجيلات حفظ'),
                    _buildMemorizationTab(_filterHistory(_revisionHistory), 'لا توجد تسجيلات مراجعة'),
                    _buildPlansTab(),
                    _buildIjazahsTab(),
                    _buildGenericListTab(_certificates, 'لا توجد شهادات'),
                    _buildMemorizationTab(_filterHistory(_recitationLogs), 'لا توجد تقارير تلاوة'),
                    _buildGenericListTab(_documents, 'لا توجد ملفات'),
                  ],
                ),
              ),
        ),
      ),
    );
  }

  Widget _buildSliverAppBar() {
    return SliverAppBar(
      expandedHeight: 220,
      pinned: true,
      elevation: 0,
      backgroundColor: const Color(0xFF10B981),
      leading: IconButton(
        icon: const Icon(Icons.arrow_forward, color: Colors.white),
        onPressed: () => Navigator.pop(context),
      ),
      actions: [
        IconButton(
          icon: Icon(_isFilterVisible ? Icons.filter_list_off : Icons.filter_list, color: Colors.white),
          onPressed: () => setState(() => _isFilterVisible = !_isFilterVisible),
        ),
      ],
      flexibleSpace: FlexibleSpaceBar(
        background: Container(
          decoration: const BoxDecoration(
            gradient: LinearGradient(
              begin: Alignment.topRight,
              end: Alignment.bottomLeft,
              colors: [Color(0xFF065F46), Color(0xFF10B981)],
            ),
          ),
          child: Stack(
            children: [
              Positioned.fill(
                child: Opacity(
                  opacity: 0.1,
                  child: Image.network(
                    'https://www.transparenttextures.com/patterns/zellige.png',
                    repeat: ImageRepeat.repeat,
                    errorBuilder: (context, error, stackTrace) => const SizedBox(),
                  ),
                ),
              ),
              Center(
                child: Column(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    const SizedBox(height: 40),
                    _buildLargeAvatar(),
                    const SizedBox(height: 12),
                    Text(
                      _student.fullName,
                      style: const TextStyle(
                        color: Colors.white,
                        fontSize: 22,
                        fontWeight: FontWeight.bold,
                      ),
                    ),
                    Text(
                      'مدرسة آيت علجت',
                      style: TextStyle(color: Colors.white.withOpacity(0.9), fontSize: 13, fontWeight: FontWeight.w500),
                    ),
                    if (_student.uid != null)
                      Container(
                        margin: const EdgeInsets.only(top: 4),
                        padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 2),
                        decoration: BoxDecoration(color: Colors.white.withOpacity(0.2), borderRadius: BorderRadius.circular(4)),
                        child: Text(
                          '#${_student.uid}',
                          style: const TextStyle(color: Colors.white, fontSize: 11, fontWeight: FontWeight.bold),
                        ),
                      ),
                  ],
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildLargeAvatar() {
    String? photoUrl;
    if (_student.photo != null) {
      if (_student.photo!.startsWith('http')) {
        photoUrl = _student.photo;
      } else {
        // If it's a local path from desktop, we try to get it from the 'students' bucket
        // The path structure in Supabase is standard: [studentId]/profile/[fileName]
        final fileName = _student.photo!.split(RegExp(r'[\\/]')).last;
        photoUrl = _supabase.storage.from('students').getPublicUrl('${_student.id}/profile/$fileName');
      }
    }

    return Container(
      padding: const EdgeInsets.all(3),
      decoration: const BoxDecoration(color: Colors.white, shape: BoxShape.circle),
      child: CircleAvatar(
        radius: 45,
        backgroundColor: Colors.white.withOpacity(0.9),
        child: ClipOval(
          child: photoUrl != null 
            ? Image.network(
                photoUrl,
                width: 90,
                height: 90,
                fit: BoxFit.cover,
                errorBuilder: (context, error, stackTrace) {
                  return const Icon(Icons.person, size: 50, color: Color(0xFF10B981));
                },
              )
            : const Icon(Icons.person, size: 50, color: Color(0xFF10B981)),
        ),
      ),
    );
  }

  Widget _buildStatsGrid() {
    return GridView.count(
      shrinkWrap: true,
      physics: const NeverScrollableScrollPhysics(),
      crossAxisCount: 2,
      childAspectRatio: 2.2,
      mainAxisSpacing: 10,
      crossAxisSpacing: 10,
      children: [
        _buildStatCard('الخطط النشطة', _plans.length.toString(), Icons.assignment, Colors.blue),
        _buildStatCard('الشهادات المكتسبة', _certificates.length.toString(), Icons.workspace_premium, Colors.amber),
        _buildStatCard('تسجيلات الحفظ', _hifzHistory.length.toString(), Icons.menu_book, Colors.green),
        _buildStatCard('نسبة الحضور', '${_attendanceRate.toInt()}%', Icons.how_to_reg, Colors.orange),
      ],
    );
  }

  Widget _buildStatCard(String label, String value, IconData icon, Color color) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(12),
        boxShadow: [BoxShadow(color: Colors.black.withOpacity(0.05), blurRadius: 10)],
      ),
      child: Row(
        children: [
          Container(
            padding: const EdgeInsets.all(8),
            decoration: BoxDecoration(color: color.withOpacity(0.1), shape: BoxShape.circle),
            child: Icon(icon, color: color, size: 20),
          ),
          const SizedBox(width: 8),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                Text(value, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
                Text(label, style: const TextStyle(fontSize: 10, color: Colors.grey), overflow: TextOverflow.ellipsis),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildInfoTab() {
    return SingleChildScrollView(
      padding: const EdgeInsets.all(16),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          _buildInfoSection('المعلومات الشخصية', [
            _buildInfoRow(Icons.cake, 'تاريخ الميلاد', _student.birthDate != null ? DateFormat('dd/MM/yyyy').format(DateTime.parse(_student.birthDate!)) : '-'),
            _buildInfoRow(Icons.event, 'تاريخ التسجيل', _student.enrolledAt != null ? DateFormat('dd/MM/yyyy').format(DateTime.parse(_student.enrolledAt!)) : '-'),
            _buildInfoRow(Icons.location_on, 'العنوان', _student.address ?? '-'),
          ]),
          const SizedBox(height: 20),
          _buildInfoSection('الاتصال والولي', [
            _buildInfoRow(Icons.phone, 'رقم الهاتف', _student.phone ?? '-'),
            _buildInfoRow(Icons.people, 'الولي', _student.guardian ?? '-'),
            _buildInfoRow(Icons.email, 'البريد الإلكتروني للولي', _student.parentEmail ?? '-'),
          ]),
          if (_achievements.isNotEmpty) ...[
            const SizedBox(height: 20),
            _buildAchievementsSection(),
          ],
          if (_dailyGoals.isNotEmpty) ...[
            const SizedBox(height: 20),
            _buildDailyGoalsSection(),
          ],
        ],
      ),
    );
  }

  Widget _buildAchievementsSection() {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const Text('الإنجازات والأوسمة', style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold, color: Color(0xFF065F46))),
        const SizedBox(height: 12),
        Container(
          height: 100,
          child: ListView.builder(
            scrollDirection: Axis.horizontal,
            itemCount: _achievements.length,
            itemBuilder: (context, index) {
              final ach = _achievements[index];
              return Container(
                width: 80,
                margin: const EdgeInsets.only(left: 12),
                padding: const EdgeInsets.all(8),
                decoration: BoxDecoration(
                  color: Colors.white,
                  borderRadius: BorderRadius.circular(12),
                  border: Border.all(color: const Color(0xFF10B981).withOpacity(0.2)),
                ),
                child: Column(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    Icon(Icons.emoji_events, color: Colors.amber[700], size: 30),
                    const SizedBox(height: 4),
                    Text(
                      ach['title'] ?? 'إنجاز',
                      style: const TextStyle(fontSize: 10, fontWeight: FontWeight.bold),
                      textAlign: TextAlign.center,
                      maxLines: 2,
                      overflow: TextOverflow.ellipsis,
                    ),
                  ],
                ),
              );
            },
          ),
        ),
      ],
    );
  }

  Widget _buildDailyGoalsSection() {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const Text('الأهداف اليومية الأخيرة', style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold, color: Color(0xFF065F46))),
        const SizedBox(height: 12),
        ListView.builder(
          shrinkWrap: true,
          physics: const NeverScrollableScrollPhysics(),
          itemCount: _dailyGoals.length > 3 ? 3 : _dailyGoals.length,
          itemBuilder: (context, index) {
            final goal = _dailyGoals[index];
            final isCompleted = goal['is_completed'] == true || goal['isCompleted'] == true;
            return Container(
              margin: const EdgeInsets.only(bottom: 8),
              padding: const EdgeInsets.all(12),
              decoration: BoxDecoration(
                color: Colors.white,
                borderRadius: BorderRadius.circular(12),
                border: Border.all(color: Colors.grey[100]!),
              ),
              child: Row(
                children: [
                  Icon(isCompleted ? Icons.check_circle : Icons.pending, color: isCompleted ? Colors.green : Colors.orange, size: 20),
                  const SizedBox(width: 12),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          'هدف: ${goal['target_amount'] ?? goal['targetAmount']} ${_getArabicTargetType(goal['target_type'] ?? goal['targetType'])}',
                          style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 13),
                        ),
                        Text(
                          DateFormat('dd/MM/yyyy').format(DateTime.parse(goal['date'])),
                          style: TextStyle(color: Colors.grey[500], fontSize: 11),
                        ),
                      ],
                    ),
                  ),
                  Text(
                    '${((goal['achieved_amount'] ?? goal['achievedAmount'] ?? 0) / (goal['target_amount'] ?? goal['targetAmount'] ?? 1) * 100).toInt()}%',
                    style: TextStyle(color: isCompleted ? Colors.green : Colors.grey[600], fontWeight: FontWeight.bold),
                  ),
                ],
              ),
            );
          },
        ),
      ],
    );
  }

  String _getArabicTargetType(String? type) {
    if (type == null) return 'وحدة';
    if (type.toLowerCase() == 'pages' || type.toLowerCase() == 'page') return 'صفحات';
    if (type.toLowerCase() == 'hizb' || type.toLowerCase() == 'ahzab') return 'أحزاب';
    if (type.toLowerCase() == 'surah') return 'سور';
    if (type.toLowerCase() == 'ayah') return 'آيات';
    return type;
  }

  Widget _buildInfoSection(String title, List<Widget> rows) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(title, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.bold, color: Color(0xFF065F46))),
        const SizedBox(height: 12),
        Container(
          padding: const EdgeInsets.all(16),
          decoration: BoxDecoration(
            color: Colors.white,
            borderRadius: BorderRadius.circular(12),
            border: Border.all(color: Colors.grey[100]!),
          ),
          child: Column(children: rows),
        ),
      ],
    );
  }

  Widget _buildInfoRow(IconData icon, String label, String value) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 8),
      child: Row(
        children: [
          Icon(icon, size: 18, color: Colors.grey[400]),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(label, style: const TextStyle(color: Colors.grey, fontSize: 12)),
                Text(value, style: const TextStyle(fontWeight: FontWeight.w500)),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildHizbMapTab() {
    return SingleChildScrollView(
      padding: const EdgeInsets.all(16),
      child: Column(
        children: [
          // Banner Top
          Container(
            width: double.infinity,
            padding: const EdgeInsets.all(20),
            decoration: BoxDecoration(
              gradient: const LinearGradient(
                begin: Alignment.topRight,
                end: Alignment.bottomLeft,
                colors: [Color(0xFF047857), Color(0xFF10B981)],
              ),
              borderRadius: BorderRadius.circular(16),
              boxShadow: [BoxShadow(color: const Color(0xFF10B981).withOpacity(0.3), blurRadius: 16, offset: const Offset(0, 6))],
            ),
            child: Row(
              children: [
                SizedBox(
                  width: 70, height: 70,
                  child: Stack(
                    alignment: Alignment.center,
                    children: [
                      CircularProgressIndicator(
                        value: _completedAhzab.isNotEmpty ? (_completedAhzab.length / 60) : 0, 
                        backgroundColor: Colors.white.withOpacity(0.2), 
                        color: Colors.white, 
                        strokeWidth: 6,
                      ),
                      Text('${((_completedAhzab.length / 60) * 100).toInt()}%', style: const TextStyle(color: Colors.white, fontWeight: FontWeight.bold, fontSize: 16)),
                    ]
                  )
                ),
                const Spacer(),
                Column(
                  crossAxisAlignment: CrossAxisAlignment.end,
                  children: [
                    Row(
                      children: const [
                        Text('إجمالي تقدم حفظ القرآن الكريم', style: TextStyle(color: Colors.white, fontSize: 13, fontWeight: FontWeight.w600)),
                        SizedBox(width: 8),
                        Icon(Icons.show_chart, color: Colors.white, size: 20),
                      ],
                    ),
                    const SizedBox(height: 8),
                    RichText(
                      text: TextSpan(
                        children: [
                          TextSpan(text: '${_completedAhzab.length}', style: const TextStyle(color: Colors.white, fontSize: 32, fontWeight: FontWeight.bold)),
                          const TextSpan(text: ' / 60 حزب', style: TextStyle(color: Colors.white70, fontSize: 16, fontWeight: FontWeight.bold)),
                        ]
                      )
                    ),
                  ]
                )
              ]
            )
          ),
          const SizedBox(height: 24),
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              const Text('خارطة الأحزاب', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
              _buildHizbLegend(),
            ],
          ),
          const SizedBox(height: 16),
          GridView.builder(
            shrinkWrap: true,
            physics: const NeverScrollableScrollPhysics(),
            gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
              crossAxisCount: 2,
              mainAxisSpacing: 10,
              crossAxisSpacing: 10,
              childAspectRatio: 2.3,
            ),
            itemCount: 60,
            itemBuilder: (context, index) {
              final hizbNumber = index + 1;
              
              // Use ONLY hifz data for hizb map (no revision)
              final progress = getHizbProgress(hizbNumber, _hifzHistory, _plans);
              final percentage = (progress['percentage'] as double);
              final memorizedSurahs = progress['memorizedSurahs'] as int;
              final totalSurahs = progress['totalSurahs'] as int;
              final hizbRange = formatHizbRange(hizbNumber);
              
              final hasStarted = percentage > 0;
              // Match desktop: completed if in set or if surah coverage is exactly 100%
              final isCompleted = _completedAhzab.contains(hizbNumber) || percentage == 100.0;

              return Container(
                clipBehavior: Clip.antiAlias,
                decoration: BoxDecoration(
                  color: Colors.white,
                  borderRadius: BorderRadius.circular(8),
                  border: Border.all(
                    color: isCompleted ? const Color(0xFFDCFCE7) : Colors.grey[200]!,
                    width: 1,
                  ),
                  boxShadow: [
                    BoxShadow(color: Colors.black.withOpacity(0.02), blurRadius: 4, offset: const Offset(0, 1)),
                  ],
                ),
                child: Stack(
                  children: [
                    // Green left border for completed
                    if (isCompleted)
                      Positioned(
                        right: 0, top: 0, bottom: 0,
                        child: Container(width: 4, color: const Color(0xFF22C55E)),
                      ),
                    // Progress bar at bottom for partial
                    if (hasStarted && !isCompleted)
                      Positioned(
                        bottom: 0, left: 0, right: 0,
                        child: Container(
                          height: 3,
                          color: const Color(0xFF10B981).withOpacity(0.1),
                          child: FractionallySizedBox(
                            alignment: Alignment.centerRight,
                            widthFactor: percentage / 100,
                            child: Container(
                              decoration: BoxDecoration(
                                color: const Color(0xFF10B981),
                                borderRadius: BorderRadius.circular(2),
                              ),
                            ),
                          ),
                        ),
                      ),
                    Padding(
                      padding: const EdgeInsets.all(8),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                        children: [
                          Row(
                            mainAxisAlignment: MainAxisAlignment.spaceBetween,
                            children: [
                              Row(
                                children: [
                                  // Surah progress indicator
                                  if (hasStarted && totalSurahs > 0)
                                    Text(
                                      '$memorizedSurahs/$totalSurahs سور',
                                      style: TextStyle(
                                        color: isCompleted ? const Color(0xFF10B981) : Colors.orange[700],
                                        fontSize: 9,
                                        fontWeight: FontWeight.bold,
                                      ),
                                    ),
                                  const SizedBox(width: 4),
                                  Container(
                                    width: 6, height: 6,
                                    decoration: BoxDecoration(
                                      color: isCompleted ? const Color(0xFF22C55E) : (hasStarted ? Colors.orange : Colors.grey[300]),
                                      shape: BoxShape.circle,
                                    ),
                                  ),
                                  if (isCompleted) ...[
                                    const SizedBox(width: 4),
                                    const Text('مكتمل', style: TextStyle(color: Color(0xFF10B981), fontSize: 9, fontWeight: FontWeight.bold)),
                                  ]
                                ]
                              ),
                              Text(
                                'الحزب $hizbNumber',
                                style: TextStyle(
                                  fontWeight: FontWeight.bold,
                                  fontSize: 13,
                                  color: isCompleted ? const Color(0xFF15803D) : Colors.black87,
                                ),
                              ),
                            ],
                          ),
                          Text(
                            hizbRange,
                            style: TextStyle(color: Colors.grey[500], fontSize: 9, height: 1.2),
                            textAlign: TextAlign.right,
                            maxLines: 2,
                            overflow: TextOverflow.ellipsis,
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
              );
            },
          ),
        ],
      ),
    );
  }

  Widget _buildHizbLegend() {
    return Row(
      children: [
        Row(
          children: [
            Container(width: 8, height: 8, decoration: const BoxDecoration(color: Color(0xFF22C55E), shape: BoxShape.circle)),
            const SizedBox(width: 4),
            Text('مكتمل (${_completedAhzab.length})', style: const TextStyle(fontSize: 11, color: Colors.grey)),
          ],
        ),
        const SizedBox(width: 12),
        Row(
          children: [
            Container(width: 8, height: 8, decoration: BoxDecoration(color: Colors.grey[300], shape: BoxShape.circle)),
            const SizedBox(width: 4),
            Text('لم يكتمل (${60 - _completedAhzab.length})', style: const TextStyle(fontSize: 11, color: Colors.grey)),
          ],
        ),
      ],
    );
  }

  Widget _buildMemorizationTab(List<dynamic> items, String emptyMsg) {
    final isRevisionTab = emptyMsg.contains('مراجعة');
    
    return Column(
      children: [
        if (isRevisionTab) ...[
          _buildRevisionSummaryCards(),
        ],
        Expanded(
          child: items.isEmpty 
              ? Center(child: Text(emptyMsg))
              : Column(
                  children: [
                    Padding(
                      padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 12),
                      child: Row(
                        children: [
                          const SizedBox(width: 25, child: Text('#', style: TextStyle(color: Colors.grey, fontWeight: FontWeight.bold, fontSize: 13))),
                          const Expanded(flex: 2, child: Center(child: Text('التاريخ', style: TextStyle(color: Colors.grey, fontWeight: FontWeight.bold, fontSize: 13)))),
                          const Expanded(flex: 3, child: Center(child: Text('المقدار', style: TextStyle(color: Colors.grey, fontWeight: FontWeight.bold, fontSize: 13)))),
                          const Expanded(flex: 2, child: Center(child: Text('التقييم', style: TextStyle(color: Colors.grey, fontWeight: FontWeight.bold, fontSize: 13)))),
                          const Expanded(flex: 2, child: Center(child: Text('الملاحظات', style: TextStyle(color: Colors.grey, fontWeight: FontWeight.bold, fontSize: 13)))),
                          if (!isRevisionTab)
                            const Expanded(flex: 2, child: Align(alignment: Alignment.centerLeft, child: Text('الحالة', style: TextStyle(color: Colors.grey, fontWeight: FontWeight.bold, fontSize: 13)))),
                        ],
                      ),
                    ),
                    Expanded(
                      child: ListView.builder(
                        padding: const EdgeInsets.symmetric(horizontal: 16),
                        itemCount: items.length,
                        itemBuilder: (context, index) {
                          final entry = items[index];
                          
                          // Surah from
                          final fromSurah = entry['surah'] ?? entry['title'] ?? '-';
                          final fromAyah = entry['from_ayah'] ?? entry['fromAyah'] ?? entry['ayah_from'];
                          String fromText = fromSurah;
                          if (fromAyah != null) fromText += ' الآية $fromAyah';
                          
                          // Surah to
                          final toSurah = entry['to_surah'] ?? entry['toSurah'] ?? fromSurah;
                          final toAyah = entry['to_ayah'] ?? entry['toAyah'] ?? entry['ayah_to'];
                          String? toText;
                          if (toAyah != null || toSurah != fromSurah) {
                            toText = toSurah.toString();
                            if (toAyah != null) toText = '$toText الآية $toAyah';
                          }

                          // Date
                          String dateStr = '-';
                          if (entry['date'] != null) {
                            dateStr = DateFormat('yyyy/M/d', 'en').format(DateTime.parse(entry['date']).toLocal());
                          }

                          // Eval
                          final evaluation = entry['evaluation'] ?? entry['quality'];
                          final notes = entry['notes'] ?? '-';
                          
                          // Status
                          final isCompleted = entry['is_completed'] == true || entry['isCompleted'] == true;
                          final statusText = isCompleted ? 'مكتمل' : 'جاري';
                          final statusColor = isCompleted ? const Color(0xFF10B981) : Colors.orange;

                          return Container(
                            margin: const EdgeInsets.only(bottom: 8),
                            padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 16),
                            decoration: BoxDecoration(
                              color: Colors.white,
                              borderRadius: BorderRadius.circular(12),
                              border: Border.all(color: Colors.grey[100]!),
                            ),
                            child: Row(
                              children: [
                                SizedBox(
                                  width: 25,
                                  child: Text('${(index + 1).toString().padLeft(2, '0')}', style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 13, color: Colors.black87)),
                                ),
                                Expanded(
                                  flex: 2,
                                  child: Center(child: Text(dateStr, style: const TextStyle(fontSize: 12, color: Colors.black87))),
                                ),
                                Expanded(
                                  flex: 3,
                                  child: Column(
                                    crossAxisAlignment: CrossAxisAlignment.center,
                                    mainAxisAlignment: MainAxisAlignment.center,
                                    children: [
                                      Container(
                                        padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                                        decoration: BoxDecoration(color: Colors.grey[100], borderRadius: BorderRadius.circular(16)),
                                        child: Text(fromText, style: const TextStyle(fontSize: 10), textAlign: TextAlign.center),
                                      ),
                                      if (toText != null) ...[
                                        const SizedBox(height: 4),
                                        Container(
                                          padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                                          decoration: BoxDecoration(color: Colors.grey[100], borderRadius: BorderRadius.circular(16)),
                                          child: Text(toText, style: const TextStyle(fontSize: 10), textAlign: TextAlign.center),
                                        ),
                                      ]
                                    ],
                                  ),
                                ),
                                Expanded(
                                  flex: 2,
                                  child: Center(
                                    child: evaluation != null ? _buildEvaluationBadge(evaluation.toString(), isRevisionTab) : const Text('-'),
                                  ),
                                ),
                                Expanded(
                                  flex: 2,
                                  child: Center(
                                    child: Text(notes.toString().isEmpty ? '-' : notes.toString(), overflow: TextOverflow.ellipsis, maxLines: 1, style: const TextStyle(fontSize: 12, color: Colors.black54)),
                                  ),
                                ),
                                if (!isRevisionTab)
                                  Expanded(
                                    flex: 2,
                                    child: Align(
                                      alignment: Alignment.centerLeft,
                                      child: Container(
                                        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                                        decoration: BoxDecoration(color: statusColor.withOpacity(0.1), borderRadius: BorderRadius.circular(16)),
                                        child: Text(statusText, style: TextStyle(color: statusColor, fontSize: 11, fontWeight: FontWeight.bold)),
                                      ),
                                    ),
                                  ),
                              ],
                            ),
                          );
                        },
                      ),
                    ),
                  ],
                ),
        ),
      ],
    );
  }

  Widget _buildRevisionSummaryCards() {
    return Container(
      height: 100,
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
      child: ListView(
        scrollDirection: Axis.horizontal,
        reverse: false, 
        children: [
          _buildDesktopStatCard('مراجعات مكتملة', _revisionHistory.where((i) => i['is_completed'] == true || i['isCompleted'] == true).length.toString(), const Color(0xFF10B981), Icons.check_circle_outline),
          const SizedBox(width: 12),
          _buildDesktopStatCard('مراجعات قادمة', _upcomingReviews.toString(), Colors.blue[400]!, Icons.calendar_today),
          const SizedBox(width: 12),
          _buildDesktopStatCard('مراجعات اليوم', _todayReviews.toString(), Colors.orange[400]!, Icons.access_time),
          const SizedBox(width: 12),
          _buildDesktopStatCard('مراجعات متأخرة', _overdueReviews.toString(), Colors.red[400]!, Icons.error_outline),
        ],
      ),
    );
  }

  Widget _buildDesktopStatCard(String label, String value, Color color, IconData icon) {
    return Container(
      width: 180,
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: Colors.grey[200]!),
        boxShadow: [BoxShadow(color: Colors.black.withOpacity(0.02), blurRadius: 4, offset: const Offset(0, 2))],
      ),
      child: Row(
        children: [
          Container(
            margin: const EdgeInsets.only(right: 12),
            padding: const EdgeInsets.all(10),
            decoration: BoxDecoration(
              color: color.withOpacity(0.1),
              borderRadius: BorderRadius.circular(8),
            ),
            child: Icon(icon, color: color, size: 24),
          ),
          Expanded(
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                Text(value, style: TextStyle(color: color, fontWeight: FontWeight.bold, fontSize: 24)),
                const SizedBox(height: 4),
                Text(label, style: const TextStyle(color: Colors.black87, fontSize: 11, fontWeight: FontWeight.bold)),
              ],
            ),
          ),
          Container(
            width: 4,
            decoration: BoxDecoration(
              color: color,
              borderRadius: const BorderRadius.only(topLeft: Radius.circular(12), bottomLeft: Radius.circular(12)),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildEvaluationBadge(String eval, [bool showStars = false]) {
    final color = _getEvalColor(eval);
    final text = _getArabicEval(eval);
    final isExcellent = text == 'ممتاز' || eval == '5';
    
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
      decoration: BoxDecoration(
        color: color.withOpacity(0.1),
        borderRadius: BorderRadius.circular(16),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          Text(text, style: TextStyle(color: color, fontWeight: FontWeight.bold, fontSize: 11)),
          if (showStars && isExcellent) ...[
            const SizedBox(width: 6),
            Row(
              mainAxisSize: MainAxisSize.min,
              children: List.generate(5, (index) => Icon(Icons.star, color: color, size: 10)),
            )
          ]
        ],
      )
    );
  }

  String _getArabicEval(String eval) {
    if (RegExp(r'^\d+$').hasMatch(eval)) {
      final score = int.tryParse(eval) ?? 0;
      if (score >= 5) return 'ممتاز';
      if (score >= 4) return 'جيد جداً';
      if (score >= 3) return 'جيد';
      if (score >= 2) return 'مقبول';
      return 'ضعيف';
    }
    if (eval.toLowerCase() == 'excellent') return 'ممتاز';
    if (eval.toLowerCase() == 'três bien' || eval.toLowerCase() == 'tres bien') return 'جيد جداً';
    if (eval.toLowerCase() == 'bien') return 'جيد';
    if (eval.toLowerCase() == 'moyen') return 'مقبول';
    if (eval.toLowerCase() == 'faible') return 'ضعيف';
    return eval;
  }

  Widget _buildGenericListTab(List<dynamic> items, String emptyMsg) {
    if (items.isEmpty) return Center(child: Text(emptyMsg));
    return ListView.builder(
      padding: const EdgeInsets.all(16),
      itemCount: items.length,
      itemBuilder: (context, index) {
        final entry = items[index];
        String title = entry['surah'] ?? entry['title'] ?? entry['name'] ?? '-';
        String? subtitle;
        
        if (entry['date'] != null) {
          subtitle = DateFormat('dd/MM/yyyy').format(DateTime.parse(entry['date']).toLocal());
        } else if (entry['issued_at'] != null) {
           subtitle = DateFormat('dd/MM/yyyy').format(DateTime.parse(entry['issued_at']).toLocal());
        } else if (entry['created_at'] != null) {
           subtitle = DateFormat('dd/MM/yyyy').format(DateTime.parse(entry['created_at']).toLocal());
        }

        return Card(
          elevation: 0,
          margin: const EdgeInsets.only(bottom: 12),
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12), side: BorderSide(color: Colors.grey[100]!)),
          child: ListTile(
            title: Text(title, style: const TextStyle(fontWeight: FontWeight.bold)),
            subtitle: subtitle != null ? Text(subtitle) : null,
            trailing: entry['evaluation'] != null 
              ? Container(
                  padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                  decoration: BoxDecoration(color: _getEvalColor(entry['evaluation']).withOpacity(0.1), borderRadius: BorderRadius.circular(12)),
                  child: Text(entry['evaluation'], style: TextStyle(color: _getEvalColor(entry['evaluation']), fontWeight: FontWeight.bold, fontSize: 12)),
                )
              : null,
          ),
        );
      },
    );
  }

  Widget _buildPlansTab() {
    if (_plans.isEmpty) return const Center(child: Text('لا توجد خطط حالية'));
    return ListView.builder(
      padding: const EdgeInsets.all(16),
      itemCount: _plans.length,
      itemBuilder: (context, index) {
        final plan = _plans[index];
        final title = plan['title'] ?? 'خطة حفظ';
        final desc = plan['description'];
        final status = plan['status'] ?? 'pending';
        final progress = plan['progress'] ?? 0;
        final targetInfo = [
          if (plan['target_surah'] != null) 'سورة ${plan['target_surah']}',
          if (plan['target_hizb'] != null) 'الحزب ${plan['target_hizb']}',
          if (plan['target_pages'] != null) '${plan['target_pages']} صفحة',
        ].join(' • ');

        Color statusColor = Colors.orange;
        String statusText = 'قيد التنفيذ';
        if (status == 'completed') {
          statusColor = Colors.green;
          statusText = 'مكتملة';
        } else if (status == 'cancelled') {
          statusColor = Colors.red;
          statusText = 'ملغاة';
        }

        return Card(
          elevation: 0,
          margin: const EdgeInsets.only(bottom: 12),
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12), side: BorderSide(color: Colors.grey[200]!)),
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Expanded(
                      child: Text(title, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
                    ),
                    Container(
                      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                      decoration: BoxDecoration(color: statusColor.withOpacity(0.1), borderRadius: BorderRadius.circular(8)),
                      child: Text(statusText, style: TextStyle(color: statusColor, fontSize: 12, fontWeight: FontWeight.bold)),
                    ),
                  ],
                ),
                if (desc != null && desc.toString().isNotEmpty) ...[
                  const SizedBox(height: 4),
                  Text(desc.toString(), style: TextStyle(color: Colors.grey[600], fontSize: 13)),
                ],
                const SizedBox(height: 12),
                if (targetInfo.isNotEmpty) ...[
                  Row(
                    children: [
                      const Icon(Icons.flag_outlined, size: 16, color: Colors.grey),
                      const SizedBox(width: 6),
                      Text(targetInfo, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w600)),
                    ],
                  ),
                  const SizedBox(height: 12),
                ],
                Row(
                  children: [
                    Expanded(
                      child: ClipRRect(
                        borderRadius: BorderRadius.circular(4),
                        child: LinearProgressIndicator(
                          value: progress / 100,
                          backgroundColor: Colors.grey[200],
                          color: const Color(0xFF10B981),
                          minHeight: 6,
                        ),
                      ),
                    ),
                    const SizedBox(width: 12),
                    Text('$progress%', style: const TextStyle(fontSize: 12, fontWeight: FontWeight.bold, color: Colors.grey)),
                  ],
                ),
              ],
            ),
          ),
        );
      },
    );
  }

  Widget _buildIjazahsTab() {
    if (_ijazahs.isEmpty) return const Center(child: Text('لا توجد إجازات مسجلة'));
    return ListView.builder(
      padding: const EdgeInsets.all(16),
      itemCount: _ijazahs.length,
      itemBuilder: (context, index) {
        final ijazah = _ijazahs[index];
        final title = ijazah['title'] ?? 'إجازة';
        final surah = ijazah['surah'];
        final riwaya = ijazah['riwaya'] ?? 'حفص عن عاصم';
        final type = ijazah['type'] ?? 'غيب';
        final date = ijazah['issued_at'] != null 
            ? DateFormat('dd/MM/yyyy').format(DateTime.parse(ijazah['issued_at']).toLocal()) 
            : null;

        return Card(
          elevation: 0,
          margin: const EdgeInsets.only(bottom: 12),
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12), side: BorderSide(color: Colors.amber[200]!)),
          color: Colors.amber[50],
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Expanded(
                      child: Row(
                        children: [
                          const Icon(Icons.workspace_premium, color: Colors.amber, size: 24),
                          const SizedBox(width: 8),
                          Expanded(child: Text(title, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 16, color: Colors.black87))),
                        ],
                      ),
                    ),
                    if (date != null)
                      Text(date, style: TextStyle(color: Colors.grey[700], fontSize: 12)),
                  ],
                ),
                const SizedBox(height: 12),
                Wrap(
                  spacing: 8,
                  runSpacing: 8,
                  children: [
                    if (surah != null)
                      _buildIjazahBadge('السورة', surah),
                    _buildIjazahBadge('الرواية', riwaya),
                    _buildIjazahBadge('النوع', type),
                  ],
                ),
              ],
            ),
          ),
        );
      },
    );
  }

  Widget _buildIjazahBadge(String label, String value) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
      decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(8), border: Border.all(color: Colors.amber[100]!)),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Text('$label: ', style: TextStyle(color: Colors.grey[600], fontSize: 11)),
          Text(value, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 12, color: Colors.black87)),
        ],
      ),
    );
  }

  Widget _buildAttendanceTab() {
    final filteredData = _filterAttendance(_attendance);
    if (filteredData.isEmpty) return const Center(child: Text('لا توجد سجلات حضور تطابق البحث'));
    return Column(
      children: [
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 12),
          child: Row(
            children: const [
              Expanded(flex: 2, child: Text('التاريخ', style: TextStyle(color: Colors.grey, fontWeight: FontWeight.bold, fontSize: 13))),
              Expanded(flex: 2, child: Center(child: Text('الحالة', style: TextStyle(color: Colors.grey, fontWeight: FontWeight.bold, fontSize: 13)))),
              Expanded(flex: 3, child: Align(alignment: Alignment.centerLeft, child: Text('السبب', style: TextStyle(color: Colors.grey, fontWeight: FontWeight.bold, fontSize: 13)))),
            ],
          ),
        ),
        Expanded(
          child: ListView.builder(
            padding: const EdgeInsets.symmetric(horizontal: 16),
            itemCount: filteredData.length,
            itemBuilder: (context, index) {
              final entry = filteredData[index];
              final date = DateTime.parse(entry['date']).toLocal();
              final status = entry['status'];
              final isPresent = status.toLowerCase() == 'present' || status == 'حاضر' || status.toLowerCase() == 'p';
              final isAbsent = status.toLowerCase() == 'absent' || status == 'غائب' || status.toLowerCase() == 'a';
              
              final statusText = isPresent ? 'حاضر' : (isAbsent ? 'غائب' : status);
              final statusColor = isPresent ? Colors.green[600]! : (isAbsent ? Colors.red[600]! : Colors.orange[600]!);
              final statusBgColor = isPresent ? Colors.green[50]! : (isAbsent ? Colors.red[50]! : Colors.orange[50]!);

              return Container(
                margin: const EdgeInsets.only(bottom: 8),
                padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 16),
                decoration: BoxDecoration(
                  color: Colors.white,
                  borderRadius: BorderRadius.circular(12),
                  border: Border.all(color: Colors.grey[100]!),
                ),
                child: Row(
                  children: [
                    Expanded(
                      flex: 2,
                      child: Text(DateFormat('yyyy/M/d', 'en').format(date), style: const TextStyle(fontSize: 14, color: Colors.black87)),
                    ),
                    Expanded(
                      flex: 2,
                      child: Center(
                        child: Container(
                          padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 6),
                          decoration: BoxDecoration(color: statusBgColor, borderRadius: BorderRadius.circular(8)),
                          child: Text(statusText, style: TextStyle(color: statusColor, fontWeight: FontWeight.bold, fontSize: 12)),
                        ),
                      ),
                    ),
                    Expanded(
                      flex: 3,
                      child: Align(
                        alignment: Alignment.centerLeft,
                        child: Text(entry['reason'] ?? '-', style: const TextStyle(color: Colors.grey, fontSize: 13), maxLines: 1, overflow: TextOverflow.ellipsis),
                      ),
                    ),
                  ],
                ),
              );
            },
          ),
        ),
      ],
    );
  }

  Color _getEvalColor(String eval) {
    switch (eval) {
      case 'Excellent': 
      case 'ممتاز': return Colors.green[700]!;
      case 'Très Bien': 
      case 'جيد جدا': return Colors.lightGreen[700]!;
      case 'Bien': 
      case 'جيد': return Colors.orange[700]!;
      case 'Moyen': 
      case 'مقبول': return Colors.amber[800]!;
      case 'Faible': 
      case 'ضعيف': return Colors.red[700]!;
      default: return Colors.grey[600]!;
    }
  }

  Widget _buildFilterBar() {
    return Container(
      margin: const EdgeInsets.fromLTRB(16, 16, 16, 0),
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(12),
        boxShadow: [BoxShadow(color: Colors.black.withOpacity(0.05), blurRadius: 10)],
      ),
      child: Column(
        children: [
          TextField(
            controller: _searchController,
            decoration: InputDecoration(
              hintText: 'بحث في السجلات...',
              prefixIcon: const Icon(Icons.search, size: 20),
              suffixIcon: _searchController.text.isNotEmpty 
                ? IconButton(icon: const Icon(Icons.clear, size: 18), onPressed: () => _searchController.clear())
                : null,
              contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
              border: OutlineInputBorder(borderRadius: BorderRadius.circular(8), borderSide: BorderSide(color: Colors.grey[200]!)),
              enabledBorder: OutlineInputBorder(borderRadius: BorderRadius.circular(8), borderSide: BorderSide(color: Colors.grey[200]!)),
              focusedBorder: OutlineInputBorder(borderRadius: BorderRadius.circular(8), borderSide: const BorderSide(color: Color(0xFF10B981))),
              filled: true,
              fillColor: Colors.grey[50],
            ),
          ),
          const SizedBox(height: 12),
          Row(
            children: [
              Expanded(
                child: OutlinedButton.icon(
                  onPressed: () async {
                    final picked = await showDateRangePicker(
                      context: context,
                      firstDate: DateTime(2020),
                      lastDate: DateTime.now(),
                      initialDateRange: _startDate != null && _endDate != null 
                        ? DateTimeRange(start: _startDate!, end: _endDate!) 
                        : null,
                      builder: (context, child) {
                        return Theme(
                          data: Theme.of(context).copyWith(
                            colorScheme: const ColorScheme.light(
                              primary: Color(0xFF10B981),
                              onPrimary: Colors.white,
                              onSurface: Colors.black,
                            ),
                          ),
                          child: child!,
                        );
                      },
                    );
                    if (picked != null) {
                      setState(() {
                        _startDate = picked.start;
                        _endDate = picked.end;
                      });
                    }
                  },
                  icon: const Icon(Icons.date_range, size: 18),
                  label: Text(
                    _startDate == null ? 'تصفية بالتاريخ' : '${DateFormat('dd/MM').format(_startDate!)} - ${DateFormat('dd/MM').format(_endDate!)}',
                    style: const TextStyle(fontSize: 12),
                  ),
                  style: OutlinedButton.styleFrom(
                    foregroundColor: _startDate == null ? Colors.grey[700] : const Color(0xFF10B981),
                    side: BorderSide(color: _startDate == null ? Colors.grey[300]! : const Color(0xFF10B981)),
                    shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(8)),
                  ),
                ),
              ),
              const SizedBox(width: 8),
              OutlinedButton(
                onPressed: () {
                  setState(() {
                    final now = DateTime.now();
                    _startDate = DateTime(now.year, now.month, now.day);
                    _endDate = DateTime(now.year, now.month, now.day);
                  });
                },
                style: OutlinedButton.styleFrom(
                  foregroundColor: const Color(0xFF10B981),
                  side: const BorderSide(color: Color(0xFF10B981)),
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(8)),
                ),
                child: const Text('اليوم', style: TextStyle(fontSize: 12)),
              ),
              if (_startDate != null || _searchController.text.isNotEmpty) ...[
                const SizedBox(width: 8),
                TextButton(
                  onPressed: () {
                    setState(() {
                      _startDate = null;
                      _endDate = null;
                      _searchController.clear();
                    });
                  },
                  child: const Text('إعادة تعيين', style: TextStyle(color: Colors.red, fontSize: 12)),
                ),
              ],
            ],
          ),
        ],
      ),
    );
  }

  List<dynamic> _filterHistory(List<dynamic> data) {
    return data.where((item) {
      final dateStr = item['date'] ?? item['created_at'] ?? item['scheduled_for'] ?? item['scheduledFor'] ?? item['earned_at'] ?? item['issued_at'];
      if (dateStr != null) {
        final date = DateTime.parse(dateStr).toLocal();
        final dayOnly = DateTime(date.year, date.month, date.day);
        if (_startDate != null) {
          final startDay = DateTime(_startDate!.year, _startDate!.month, _startDate!.day);
          if (dayOnly.isBefore(startDay)) return false;
        }
        if (_endDate != null) {
          final endDay = DateTime(_endDate!.year, _endDate!.month, _endDate!.day);
          if (dayOnly.isAfter(endDay)) return false;
        }
      }
      if (_searchController.text.isNotEmpty) {
        final query = _searchController.text.toLowerCase();
        final surah = (item['surah'] ?? '').toString().toLowerCase();
        final notes = (item['notes'] ?? '').toString().toLowerCase();
        final hizb = (item['hizb'] ?? '').toString().toLowerCase();
        return surah.contains(query) || notes.contains(query) || hizb.contains(query);
      }
      return true;
    }).toList();
  }

  List<dynamic> _filterAttendance(List<dynamic> data) {
    return data.where((item) {
      if (item['date'] != null) {
        final date = DateTime.parse(item['date']).toLocal();
        final dayOnly = DateTime(date.year, date.month, date.day);
        if (_startDate != null) {
          final startDay = DateTime(_startDate!.year, _startDate!.month, _startDate!.day);
          if (dayOnly.isBefore(startDay)) return false;
        }
        if (_endDate != null) {
          final endDay = DateTime(_endDate!.year, _endDate!.month, _endDate!.day);
          if (dayOnly.isAfter(endDay)) return false;
        }
      }
      if (_searchController.text.isNotEmpty) {
        final query = _searchController.text.toLowerCase();
        final status = (item['status'] ?? '').toString().toLowerCase();
        final reason = (item['reason'] ?? '').toString().toLowerCase();
        return status.contains(query) || reason.contains(query);
      }
      return true;
    }).toList();
  }
}

class _SliverAppBarDelegate extends SliverPersistentHeaderDelegate {
  _SliverAppBarDelegate(this._tabBar);

  final TabBar _tabBar;

  @override
  double get minExtent => _tabBar.preferredSize.height;
  @override
  double get maxExtent => _tabBar.preferredSize.height;

  @override
  Widget build(BuildContext context, double shrinkOffset, bool overlapsContent) {
    return Container(
      color: Colors.white,
      child: _tabBar,
    );
  }

  @override
  bool shouldRebuild(_SliverAppBarDelegate oldDelegate) {
    return false;
  }
}

