// Create parent_student_links table in Supabase and test linking
const { createClient } = require('@supabase/supabase-js')

const supabase = createClient(
    'https://dtfuzqmvntnzgaorrbqq.supabase.co',
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR0ZnV6cW12bnRuemdhb3JyYnFxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI0MDE2NzcsImV4cCI6MjA4Nzk3NzY3N30.YiVjZCY8a5psqskUge_EIAUr6K7GY-4_4kTGzcYa6cM'
)

async function main() {
    // Create the table using Supabase SQL
    console.log('Creating parent_student_links table...')

    const { error } = await supabase.rpc('exec_sql', {
        sql: `
            CREATE TABLE IF NOT EXISTS parent_student_links (
                id SERIAL PRIMARY KEY,
                parent_uid UUID NOT NULL,
                student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
                parent_email TEXT,
                created_at TIMESTAMPTZ DEFAULT NOW(),
                UNIQUE(parent_uid, student_id)
            );
        `
    })

    if (error) {
        console.log('RPC failed (expected), need to create via SQL editor')
        console.log('Error:', error.message)
        console.log('\n📋 Run this SQL in Supabase SQL Editor:\n')
        console.log(`CREATE TABLE IF NOT EXISTS parent_student_links (
    id SERIAL PRIMARY KEY,
    parent_uid UUID NOT NULL,
    student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    parent_email TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(parent_uid, student_id)
);

-- Enable Row Level Security  
ALTER TABLE parent_student_links ENABLE ROW LEVEL SECURITY;

-- Allow authenticated users to read their own links
CREATE POLICY "Users can read own links" ON parent_student_links
    FOR SELECT USING (auth.uid() = parent_uid);

-- Allow authenticated users to insert their own links
CREATE POLICY "Users can insert own links" ON parent_student_links
    FOR INSERT WITH CHECK (auth.uid() = parent_uid);
`)
    } else {
        console.log('✅ Table created successfully!')
    }
}

main().catch(e => console.error(e))
