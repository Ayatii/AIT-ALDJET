const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://dtfuzqmvntnzgaorrbqq.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR0ZnV6cW12bnRuemdhb3JyYnFxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI0MDE2NzcsImV4cCI6MjA4Nzk3NzY3N30.YiVjZCY8a5psqskUge_EIAUr6K7GY-4_4kTGzcYa6cM';
const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function checkSupabase() {
    const { data: students, error: sError } = await supabase.from('students').select('group_name, teacher_name').limit(1);
    if (sError) {
        console.error("Error fetching 'students':", sError.message);
    } else {
        console.log("Student 1:", students[0]);
    }
}

checkSupabase();
