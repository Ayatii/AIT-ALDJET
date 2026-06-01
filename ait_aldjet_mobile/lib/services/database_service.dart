import 'package:supabase_flutter/supabase_flutter.dart';
import '../models/models.dart';

class DatabaseService {
  final _supabase = Supabase.instance.client;

  Future<List<Group>> getTeacherGroups() async {
    final user = _supabase.auth.currentUser;
    if (user == null) return [];

    // Get the teacher ID linked to this user
    final teacherData = await _supabase
        .from('teachers')
        .select('id')
        .eq('user_id', user.id)
        .single();

    final teacherId = teacherData['id'];

    final response = await _supabase
        .from('groups')
        .select('*')
        .eq('teacher_id', teacherId);

    return (response as List).map((json) => Group.fromJson(json)).toList();
  }

  Future<List<Student>> getGroupStudents(int groupId) async {
    final response = await _supabase
        .from('student_groups')
        .select('students (*)')
        .eq('group_id', groupId);

    return (response as List)
        .map((item) => Student.fromJson(item['students']))
        .toList();
  }

  Future<void> addMemorizationEntry({
    required int studentId,
    required String surah,
    required String evaluation,
    String? notes,
    int? pages,
    int? fromAyah,
    int? toAyah,
    String type = 'memorization',
  }) async {
    await _supabase.from('memorization').insert({
      'student_id': studentId,
      'surah': surah,
      'evaluation': evaluation,
      'notes': notes,
      'pages': pages,
      'from_ayah': fromAyah,
      'to_ayah': toAyah,
      'type': type,
      'date': DateTime.now().toIso8601String(),
    });
  }
}
