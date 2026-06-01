const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://dtfuzqmvntnzgaorrbqq.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR0ZnV6cW12bnRuemdhb3JyYnFxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI0MDE2NzcsImV4cCI6MjA4Nzk3NzY3N30.YiVjZCY8a5psqskUge_EIAUr6K7GY-4_4kTGzcYa6cM';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function main() {
    // We can't query information_schema with anon key, but we can try to guess or use RPC if available.
    // Alternatively, just select one row and see all keys.
    const { data, error } = await supabase.from('students').select('*').limit(1);

    if (error) {
        console.error('Error:', error);
        return;
    }

    if (data && data.length > 0) {
        const uids = data.map(s => s.uid);
        const duplicates = uids.filter((item, index) => uids.indexOf(item) !== index);
        if (duplicates.length > 0) console.log('Duplicate UIDs found in Supabase:', duplicates);
        else console.log('No duplicate UIDs in Supabase');
    }
}

main();
