const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://dtfuzqmvntnzgaorrbqq.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR0ZnV6cW12bnRuemdhb3JyYnFxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI0MDE2NzcsImV4cCI6MjA4Nzk3NzY3N30.YiVjZCY8a5psqskUge_EIAUr6K7GY-4_4kTGzcYa6cM';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function main() {
    console.log('--- Simulating StudentListScreen.tsx ---');
    const { data: students, error } = await supabase.from('students').select('*').order('first_name');
    if (error) console.error(error);
    else {
        const tahar = students.find(s => s.first_name === 'طاهر');
        if (tahar) console.log('Found Tahar in full list:', tahar.id);
        else console.log('Tahar NOT found in full list');
    }

    console.log('--- Simulating GroupStudentsScreen.tsx (Group 3) ---');
    const { data: sgData } = await supabase.from('student_groups').select('student_id').eq('group_id', 3);
    const ids = (sgData || []).map(r => r.student_id);
    console.log('IDs in Group 3:', ids);

    if (ids.length > 0) {
        const { data: sInGroup, error: sErr } = await supabase.from('students').select('*').in('id', ids).order('first_name');
        if (sErr) console.error(sErr);
        else {
            const tahar = sInGroup.find(s => s.first_name === 'طاهر');
            if (tahar) console.log('Found Tahar in group list!');
            else console.log('Tahar NOT found in group list!');
        }
    }
}

main();
