const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://dtfuzqmvntnzgaorrbqq.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR0ZnV6cW12bnRuemdhb3JyYnFxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI0MDE2NzcsImV4cCI6MjA4Nzk3NzY3N30.YiVjZCY8a5psqskUge_EIAUr6K7GY-4_4kTGzcYa6cM';
const supabase = createClient(supabaseUrl, supabaseAnonKey);
const uid = process.argv[2];

async function main() {
    if (!uid) {
        console.log('Please provide a UID');
        return;
    }
    const { data, error } = await supabase
        .from('students')
        .select('*')
        .eq('uid', uid)
        .maybeSingle();

    if (error) {
        console.error('Error:', error);
    } else {
        console.log(JSON.stringify(data, null, 2));
    }
}

main();
