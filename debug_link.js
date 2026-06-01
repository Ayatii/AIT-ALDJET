// Debug: Check if parent_student_links table exists and test the link_code query
const { createClient } = require('@supabase/supabase-js')

const supabase = createClient(
    'https://dtfuzqmvntnzgaorrbqq.supabase.co',
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR0ZnV6cW12bnRuemdhb3JyYnFxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI0MDE2NzcsImV4cCI6MjA4Nzk3NzY3N30.YiVjZCY8a5psqskUge_EIAUr6K7GY-4_4kTGzcYa6cM'
)

async function main() {
    // Test 1: Check if link_code column exists
    console.log('=== Test 1: Query link_code column ===')
    const { data: s1, error: e1 } = await supabase.from('students').select('id, first_name, link_code').limit(3)
    console.log('Students with link_code:', JSON.stringify(s1, null, 2))
    if (e1) console.log('Error:', e1.message)

    // Test 2: Try finding a student by link_code
    console.log('\n=== Test 2: Find student by link_code ===')
    const { data: s2, error: e2 } = await supabase.from('students').select('*').eq('link_code', 'YHBEW2').single()
    console.log('Found:', s2 ? `${s2.first_name} ${s2.last_name}` : 'NOT FOUND')
    if (e2) console.log('Error:', e2.message)

    // Test 3: Check parent_student_links table
    console.log('\n=== Test 3: Check parent_student_links table ===')
    const { data: links, error: e3 } = await supabase.from('parent_student_links').select('*').limit(5)
    console.log('Links:', JSON.stringify(links, null, 2))
    if (e3) console.log('Error:', e3.message)
}

main().catch(e => console.error(e))
