// Compare hizb count between SQLite and Supabase for سيدعلي (id=7)
const { PrismaClient } = require('./node_modules/.prisma/client')
const { createClient } = require('@supabase/supabase-js')

const prisma = new PrismaClient()
const supabase = createClient(
    'https://dtfuzqmvntnzgaorrbqq.supabase.co',
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR0ZnV6cW12bnRuemdhb3JyYnFxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI0MDE2NzcsImV4cCI6MjA4Nzk3NzY3N30.YiVjZCY8a5psqskUge_EIAUr6K7GY-4_4kTGzcYa6cM'
)

async function main() {
    // SQLite — find سيدعلي
    const student = await prisma.student.findFirst({
        where: { firstName: { contains: 'سيدعلي' } },
        include: { memorization: true }
    })
    if (!student) { console.log('NOT FOUND'); return }

    console.log(`=== SQLite: ${student.firstName} ${student.lastName} (id=${student.id}) ===`)
    const localHifz = student.memorization.filter(m => {
        const t = (m.type || '').toLowerCase()
        return t !== 'revision' && t !== 'مراجعة' && t !== 'ijazah_khitmah'
    })
    console.log(`Hifz records: ${localHifz.length}`)
    localHifz.forEach((h, i) => console.log(`  ${i + 1}. ${h.surah}${h.toSurah ? ' → ' + h.toSurah : ''} | hizb:${h.hizb || '-'}→${h.toHizb || '-'} | completed:${h.isCompleted}`))

    // Supabase — find same student
    const { data: supaStudent } = await supabase.from('students').select('id').eq('uid', student.uid).single()
    if (!supaStudent) { console.log('NOT FOUND IN SUPABASE'); return }

    console.log(`\n=== Supabase: student_id=${supaStudent.id} ===`)
    const { data: supaMem } = await supabase.from('memorization').select('*').eq('student_id', supaStudent.id)
    const supaHifz = (supaMem || []).filter(m => {
        const t = (m.type || '').toLowerCase()
        return t !== 'revision' && t !== 'مراجعة' && t !== 'ijazah_khitmah'
    })
    console.log(`Hifz records: ${supaHifz.length}`)
    supaHifz.forEach((h, i) => console.log(`  ${i + 1}. ${h.surah}${h.to_surah ? ' → ' + h.to_surah : ''} | hizb:${h.hizb || '-'}→${h.to_hizb || '-'} | completed:${h.is_completed}`))

    // Compare
    console.log(`\n=== COMPARISON ===`)
    console.log(`SQLite hifz: ${localHifz.length} records`)
    console.log(`Supabase hifz: ${supaHifz.length} records`)

    // Check what's in SQLite but not Supabase
    for (const lh of localHifz) {
        const dateStr = new Date(lh.date).toISOString().split('T')[0]
        const match = supaHifz.find(sh => sh.surah === lh.surah && sh.date === dateStr)
        if (!match) {
            console.log(`  ⚠️ Missing in Supabase: ${lh.surah} (${dateStr}) hizb:${lh.hizb}`)
        }
    }

    await prisma.$disconnect()
}

main().catch(e => { console.error(e); prisma.$disconnect() })
