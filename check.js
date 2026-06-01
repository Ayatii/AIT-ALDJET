const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://dtfuzqmvntnzgaorrbqq.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR0ZnV6cW12bnRuemdhb3JyYnFxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI0MDE2NzcsImV4cCI6MjA4Nzk3NzY3N30.YiVjZCY8a5psqskUge_EIAUr6K7GY-4_4kTGzcYa6cM';
const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function check() {
    const { data: students, error: sErr } = await supabase.from('students').select('*').ilike('first_name', '%سيدعلي%');
    if (sErr) throw sErr;
    if (!students || students.length === 0) return;
    const student = students[0];

    const { data: mems, error: mErr } = await supabase.from('memorization').select('*').eq('student_id', student.id);
    if (mErr) throw mErr;
    mems.forEach(m => {
        console.log(Object.keys(m).join(', '));
        console.log(`id:${m.id}, isCompleted:${m.isCompleted}, is_completed:${m.is_completed}, hizb:${m.hizb}`);
    });
}
check().catch(console.error);
