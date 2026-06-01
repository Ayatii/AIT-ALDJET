// Sync link codes from SQLite to Supabase
// 1. Reads students from SQLite (via Prisma)
// 2. Updates each student in Supabase with their link_code

const { PrismaClient } = require('./src/main/generated/prisma')
const { createClient } = require('@supabase/supabase-js')

const prisma = new PrismaClient()
const supabase = createClient(
    'https://dtfuzqmvntnzgaorrbqq.supabase.co',
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR0ZnV6cW12bnRuemdhb3JyYnFxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI0MDE2NzcsImV4cCI6MjA4Nzk3NzY3N30.YiVjZCY8a5psqskUge_EIAUr6K7GY-4_4kTGzcYa6cM'
)

async function main() {
    // Step 1: Add link_code column to Supabase if it doesn't exist
    console.log('🔧 Adding link_code column to Supabase students table...')
    const { error: alterError } = await supabase.rpc('exec_sql', {
        query: 'ALTER TABLE students ADD COLUMN IF NOT EXISTS link_code TEXT UNIQUE'
    }).maybeSingle()

    // If rpc doesn't work, try direct — the column might need to be added via SQL editor
    // Let's just try to update and see if it works

    // Step 2: Get students from SQLite with their link codes
    const students = await prisma.student.findMany({
        where: { linkCode: { not: null } },
        select: { id: true, uid: true, firstName: true, lastName: true, linkCode: true }
    })
    console.log(`\n📋 Found ${students.length} students with link codes in SQLite\n`)

    let success = 0, failed = 0
    for (const s of students) {
        // Match by uid (Supabase UID matches SQLite uid)
        if (!s.uid) {
            console.log(`  ⚠️ ${s.firstName} ${s.lastName} — no UID, skipping`)
            failed++
            continue
        }

        const { error } = await supabase
            .from('students')
            .update({ link_code: s.linkCode })
            .eq('uid', s.uid)

        if (error) {
            console.log(`  ❌ ${s.firstName} ${s.lastName} — ${error.message}`)
            failed++
        } else {
            console.log(`  ✅ ${s.firstName} ${s.lastName} → ${s.linkCode}`)
            success++
        }
    }

    console.log(`\n📊 Results: ${success} synced, ${failed} failed`)
    await prisma.$disconnect()
}

main().catch(e => { console.error(e); process.exit(1) })
