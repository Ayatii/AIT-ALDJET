const { createClient } = require('@supabase/supabase-js');

const SUPABASE_URL = 'https://dtfuzqmvntnzgaorrbqq.supabase.co'
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR0ZnV6cW12bnRuemdhb3JyYnFxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI0MDE2NzcsImV4cCI6MjA4Nzk3NzY3N30.YiVjZCY8a5psqskUge_EIAUr6K7GY-4_4kTGzcYa6cM'
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

async function check() {
    const { data: students } = await supabase.from('students').select('*').ilike('first_name', '%ايمن%');
    if (!students || students.length === 0) { console.log("Student not found"); return; }
    const aymenId = students[0].id;
    console.log("Found student:", students[0].first_name, students[0].last_name, "ID:", aymenId);

    const { data } = await supabase.from('memorization').select('*').eq('student_id', aymenId).order('date', { ascending: false }).limit(5);
    console.log("Memorization:", JSON.stringify(data, null, 2));

    const { data: rev } = await supabase.from('review_sessions').select('*').eq('student_id', aymenId).order('date', { ascending: false }).limit(5);
    console.log("Reviews:", JSON.stringify(rev, null, 2));
}
check();
