// Sync attendance records from local SQLite to Supabase
const { PrismaClient } = require('./node_modules/.prisma/client')
const { createClient } = require('@supabase/supabase-js')

const prisma = new PrismaClient()
const supabase = createClient(
    'https://dtfuzqmvntnzgaorrbqq.supabase.co',
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR0ZnV6cW12bnRuemdhb3JyYnFxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI0MDE2NzcsImV4cCI6MjA4Nzk3NzY3N30.YiVjZCY8a5psqskUge_EIAUr6K7GY-4_4kTGzcYa6cM'
)

async function main() {
    // Get all students mapping (local id → supabase id via uid)
    const localStudents = await prisma.student.findMany({ select: { id: true, uid: true, firstName: true, lastName: true } })
    console.log(`📋 Found ${localStudents.length} students in SQLite`)

    // Get Supabase students
    const { data: supaStudents } = await supabase.from('students').select('id, uid')
    const uidToSupaId = {}
    for (const s of (supaStudents || [])) {
        if (s.uid) uidToSupaId[s.uid] = s.id
    }

    // Get all attendance records from SQLite
    const localAtt = await prisma.attendance.findMany({
        include: { student: { select: { uid: true, firstName: true, lastName: true } } }
    })
    console.log(`📋 Found ${localAtt.length} attendance records in SQLite`)

    let synced = 0, skipped = 0, failed = 0

    for (const att of localAtt) {
        const supaStudentId = uidToSupaId[att.student?.uid]
        if (!supaStudentId) {
            skipped++
            continue
        }

        const record = {
            student_id: supaStudentId,
            date: new Date(att.date).toISOString().split('T')[0],
            status: att.status,
            reason: att.reason || null,
        }

        const { error } = await supabase.from('attendances').upsert(record, {
            onConflict: 'student_id,date'
        })

        if (error) {
            if (error.message.includes('schema cache')) {
                console.log('❌ Table "attendances" does not exist in Supabase!')
                console.log('\n📋 Run this SQL in Supabase SQL Editor:\n')
                console.log(`CREATE TABLE IF NOT EXISTS attendances (
    id SERIAL PRIMARY KEY,
    student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    group_id INTEGER REFERENCES groups(id),
    date DATE NOT NULL,
    status TEXT NOT NULL DEFAULT 'present',
    reason TEXT,
    marked_by UUID,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(student_id, date)
);

ALTER TABLE attendances ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow all for authenticated" ON attendances
    FOR ALL USING (true) WITH CHECK (true);`)
                break
            }
            console.log(`  ❌ ${att.student?.firstName} ${att.student?.lastName} (${record.date}): ${error.message}`)
            failed++
        } else {
            synced++
        }
    }

    console.log(`\n📊 Results: ${synced} synced, ${skipped} skipped (no Supabase match), ${failed} failed`)
    await prisma.$disconnect()
}

main().catch(e => { console.error(e); prisma.$disconnect() })
