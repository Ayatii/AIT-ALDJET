import 'package:flutter/material.dart';
import 'package:supabase_flutter/supabase_flutter.dart';
import '../../models/models.dart';
import 'student_history_screen.dart';

class ParentDashboard extends StatefulWidget {
  const ParentDashboard({super.key});

  @override
  State<ParentDashboard> createState() => _ParentDashboardState();
}

class _ParentDashboardState extends State<ParentDashboard> {
  final _supabase = Supabase.instance.client;
  bool _isLoading = true;
  List<Student> _children = [];

  @override
  void initState() {
    super.initState();
    _loadChildren();
  }

  Future<void> _loadChildren() async {
    final user = _supabase.auth.currentUser;
    if (user == null) return;

    if (mounted) setState(() => _isLoading = true);

    try {
      print('DEBUG: Loading children for parent UUID: ${user.id}');
      final response = await _supabase
          .from('students')
          .select('*')
          .eq('parent_id', user.id);
      
      print('DEBUG: Response received: $response');

      if (mounted) {
        setState(() {
          _children = (response as List).map((json) => Student.fromJson(json)).toList();
          print('DEBUG: Parsed ${_children.length} children');
          _isLoading = false;
        });
      }
    } catch (e) {
      print('DEBUG: Error loading children: $e');
      if (mounted) setState(() => _isLoading = false);
    }
  }

  Future<void> _addChildByCode() async {
    final codeController = TextEditingController();
    final user = _supabase.auth.currentUser;
    if (user == null) return;

    await showDialog(
      context: context,
      builder: (context) => Directionality(
        textDirection: TextDirection.rtl,
        child: AlertDialog(
          title: const Text('ربط ابن جديد'),
          content: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              const Text('أدخل رمز الطالب (مثلاً AG-0001) لربط حسابه بحسابك.'),
              const SizedBox(height: 16),
              TextField(
                controller: codeController,
                decoration: const InputDecoration(
                  labelText: 'رمز الطالب',
                  border: OutlineInputBorder(),
                  hintText: 'AG-0000',
                ),
                autofocus: true,
                textCapitalization: TextCapitalization.characters,
              ),
            ],
          ),
          actions: [
            TextButton(
              onPressed: () => Navigator.pop(context),
              child: const Text('إلغاء'),
            ),
            ElevatedButton(
              onPressed: () async {
                final code = codeController.text.trim().toUpperCase();
                if (code.isEmpty) return;

                try {
                  // 1. Check if student exists with this code
                  final response = await _supabase
                      .from('students')
                      .select('id, first_name, last_name, parent_id')
                      .eq('uid', code)
                      .maybeSingle();

                  if (response == null) {
                    if (context.mounted) {
                      ScaffoldMessenger.of(context).showSnackBar(
                        const SnackBar(content: Text('رمز الطالب غير صحيح أو غير موجود')),
                      );
                    }
                    return;
                  }

                  if (response['parent_id'] != null) {
                    if (context.mounted) {
                      ScaffoldMessenger.of(context).showSnackBar(
                        const SnackBar(content: Text('هذا الطالب مرتبط بحساب ولي أمر آخر بالفعل')),
                      );
                    }
                    return;
                  }

                  // 2. Update parent_id
                  await _supabase
                      .from('students')
                      .update({'parent_id': user.id})
                      .eq('id', response['id']);

                  if (context.mounted) {
                    Navigator.pop(context);
                    ScaffoldMessenger.of(context).showSnackBar(
                      SnackBar(content: Text('تم ربط الطالب ${response['first_name']} بنجاح')),
                    );
                    _loadChildren(); // Refresh list
                  }
                } catch (e) {
                  if (context.mounted) {
                    ScaffoldMessenger.of(context).showSnackBar(
                      SnackBar(content: Text('حدث خطأ: $e')),
                    );
                  }
                }
              },
              child: const Text('ربط الحساب'),
            ),
          ],
        ),
      ),
    );
  }

  Future<void> _autoLinkByEmail() async {
    final user = _supabase.auth.currentUser;
    if (user == null || user.email == null) return;

    setState(() => _isLoading = true);

    try {
      // 1. Find unlinked students with this parent email
      final response = await _supabase
          .from('students')
          .select('id, first_name')
          .eq('parent_email', user.email!)
          .isFilter('parent_id', null);

      final List unlinkedStudents = response as List;

      if (unlinkedStudents.isEmpty) {
        if (mounted) {
          ScaffoldMessenger.of(context).showSnackBar(
            const SnackBar(content: Text('لم يتم العثور على أبناء جدد مرتبطين ببريدك الإلكتروني')),
          );
        }
      } else {
        // 2. Link them all
        for (var student in unlinkedStudents) {
          await _supabase
              .from('students')
              .update({'parent_id': user.id})
              .eq('id', student['id']);
        }

        if (mounted) {
          ScaffoldMessenger.of(context).showSnackBar(
            SnackBar(content: Text('تم ربط ${unlinkedStudents.length} من الأبناء بنجاح!')),
          );
        }
      }
      _loadChildren(); // Refresh the list
    } catch (e) {
      print('DEBUG: Error in auto-link: $e');
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(content: Text('حدث خطأ أثناء الربط التلقائي: $e')),
        );
      }
    } finally {
      if (mounted) setState(() => _isLoading = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Directionality(
      textDirection: TextDirection.rtl,
      child: Scaffold(
        appBar: AppBar(
          title: const Text('أبنائي'),
          actions: [
            IconButton(
              icon: const Icon(Icons.sync),
              onPressed: _autoLinkByEmail,
              tooltip: 'ربط تلقائي بالإيميل',
            ),
            IconButton(
              icon: const Icon(Icons.person_add),
              onPressed: _addChildByCode,
              tooltip: 'ربط ابن جديد',
            ),
            IconButton(
              icon: const Icon(Icons.logout),
              onPressed: () async {
                await _supabase.auth.signOut();
                if (mounted) Navigator.pushReplacementNamed(context, '/login');
              },
            ),
          ],
        ),
        body: _isLoading
            ? const Center(child: CircularProgressIndicator())
            : _children.isEmpty
                ? Center(
                    child: Column(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        const Icon(Icons.child_care, size: 80, color: Colors.grey),
                        const SizedBox(height: 16),
                        const Text('لا يوجد أبناء مرتبطون بهذا الحساب'),
                        const SizedBox(height: 24),
                        ElevatedButton.icon(
                          onPressed: _autoLinkByEmail,
                          icon: const Icon(Icons.sync),
                          label: const Text('ربط تلقائي عبر الإيميل'),
                          style: ElevatedButton.styleFrom(
                            padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 12),
                          ),
                        ),
                        const SizedBox(height: 12),
                        OutlinedButton.icon(
                          onPressed: _addChildByCode,
                          icon: const Icon(Icons.add),
                          label: const Text('ربط يدوي عبر الكود'),
                        ),
                      ],
                    ),
                  )
                : ListView.builder(
                    padding: const EdgeInsets.all(16),
                    itemCount: _children.length,
                    itemBuilder: (context, index) {
                      final child = _children[index];
                      return Card(
                        elevation: 2,
                        margin: const EdgeInsets.only(bottom: 12),
                        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                        child: ListTile(
                          contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
                          leading: CircleAvatar(
                            backgroundColor: Theme.of(context).colorScheme.primaryContainer,
                            child: const Icon(Icons.person),
                          ),
                          title: Text(
                            child.fullName,
                            style: const TextStyle(fontWeight: FontWeight.bold),
                          ),
                          subtitle: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text('الرمز: ${child.uid ?? "-"}'),
                              Text('النقاط: ${child.totalPoints}'),
                            ],
                          ),
                          trailing: const Icon(Icons.arrow_back_ios, size: 16), // RTL back icon
                          onTap: () {
                            Navigator.push(
                              context,
                              MaterialPageRoute(
                                builder: (_) => StudentHistoryScreen(student: child),
                              ),
                            );
                          },
                        ),
                      );
                    },
                  ),
      ),
    );
  }
}
