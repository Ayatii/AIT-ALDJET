import 'package:supabase/supabase.dart';

Future<void> main() async {
  final supabase = SupabaseClient(
    'https://dtfuzqmvntnzgaorrbqq.supabase.co',
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR0ZnV6cW12bnRuemdhb3JyYnFxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI0MDE2NzcsImV4cCI6MjA4Nzk3NzY3N30.YiVjZCY8a5psqskUge_EIAUr6K7GY-4_4kTGzcYa6cM',
  );

  try {
    final response = await supabase
        .from('memorization')
        .select('*')
        .eq('studentId', 6)
        .order('date', ascending: false);
    
    print('Student 6 memorization using studentId:');
    print(response);
  } catch (e) {
    print('Error with studentId: \$e');
  }
  
  try {
    final response2 = await supabase
        .from('memorization')
        .select('*')
        .eq('student_id', 6)
        .order('date', ascending: false);
    
    print('Student 6 memorization using student_id:');
    print(response2);
  } catch (e) {
    print('Error with student_id: \$e');
  }
}
