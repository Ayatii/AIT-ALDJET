const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://dtfuzqmvntnzgaorrbqq.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR0ZnV6cW12bnRuemdhb3JyYnFxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI0MDE2NzcsImV4cCI6MjA4Nzk3NzY3N30.YiVjZCY8a5psqskUge_EIAUr6K7GY-4_4kTGzcYa6cM';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function main() {
    console.log('--- Checking Supabase Students ---');
    const { data: students, error } = await supabase.from('students').select('*').order('id');

    if (error) {
        console.error('Error:', error);
        return;
    }

    students.forEach(s => {
        console.log(`ID: ${s.id} | UID: ${s.uid} | Name: ${s.first_name} ${s.last_name}`);
    });

    console.log('--- Details for Student 2 ---');
    const { data: s2, error: s2Err } = await supabase.from('students').select('*').eq('id', 2).single();
    if (s2Err) console.error(s2Err);
    else {
        const fs = require('fs');
        fs.writeFileSync('s2_details.json', JSON.stringify(s2, null, 2));
        console.log('Saved to s2_details.json');
    }

    console.log('--- Checking Supabase Groups ---');
    const { data: groups, error: gError } = await supabase.from('groups').select('*');
    if (gError) console.error(gError);
    else groups.forEach(g => console.log(`ID: ${g.id} | Name: ${g.name} | Teacher ID: ${g.teacher_id}`));

    console.log('--- Checking Supabase Teachers ---');
    const { data: teachers, error: tError } = await supabase.from('teachers').select('*');
    if (tError) console.error(tError);
    else teachers.forEach(t => console.log(`ID: ${t.id} | Name: ${t.name} | Email: ${t.email}`));

    console.log('--- Checking Supabase Student-Group Assignments ---');
    const { data: junctions, error: jError } = await supabase.from('student_groups').select('*');
    if (jError) console.error(jError);
    else junctions.forEach(j => console.log(`Student ID: ${j.student_id} | Group ID: ${j.group_id}`));
}

main();
