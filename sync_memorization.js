// Force-sync ALL missing memorization + review_sessions from SQLite to Supabase
const { PrismaClient } = require('./node_modules/.prisma/client')
const { createClient } = require('@supabase/supabase-js')

const prisma = new PrismaClient()
const supabase = createClient(
    'https://dtfuzqmvntnzgaorrbqq.supabase.co',
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR0ZnV6cW12bnRuemdhb3JyYnFxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI0MDE2NzcsImV4cCI6MjA4Nzk3NzY3N30.YiVjZCY8a5psqskUge_EIAUr6K7GY-4_4kTGzcYa6cM'
)

async function main() {
    // Build uid → supabase id map
    const { data: supaStudents } = await supabase.from('students').select('id, uid')
    const uidMap = {}
    for (const s of (supaStudents || [])) { if (s.uid) uidMap[s.uid] = s.id }

    // Get ALL local memorization
    const localMem = await prisma.memorization.findMany({
        include: { student: { select: { uid: true, firstName: true, lastName: true } } }
    })
    console.log(`📋 SQLite: ${localMem.length} memorization records`)

    // Get ALL Supabase memorization
    const { data: supaMem } = await supabase.from('memorization').select('student_id, date, surah, type, from_ayah, to_surah, to_ayah')

    // Build fast lookup
    const supaKeys = new Set()
    for (const m of (supaMem || [])) {
        supaKeys.add(`${m.student_id}|${m.date}|${m.surah}|${m.from_ayah || ''}|${m.to_surah || ''}|${m.to_ayah || ''}`)
    }
    console.log(`📋 Supabase: ${supaMem?.length || 0} existing records`)

    let synced = 0, skipped = 0, exists = 0, failed = 0

    for (const m of localMem) {
        const supaId = uidMap[m.student?.uid]
        if (!supaId) { skipped++; continue }

        const dateStr = new Date(m.date).toISOString().split('T')[0]
        const key = `${supaId}|${dateStr}|${m.surah}|${m.fromAyah || ''}|${m.toSurah || ''}|${m.toAyah || ''}`

        if (supaKeys.has(key)) { exists++; continue }

        const record = {
            student_id: supaId,
            date: dateStr,
            surah: m.surah || null,
            from_ayah: m.fromAyah || null,
            to_surah: m.toSurah || null,
            to_ayah: m.toAyah || null,
            hizb: m.hizb || null,
            to_hizb: m.toHizb || null,
            pages: m.pages || null,
            evaluation: m.evaluation || null,
            notes: m.notes || null,
            type: m.type || 'memorization',
            is_completed: m.isCompleted || false,
        }

        const { error } = await supabase.from('memorization').insert(record)
        if (error) {
            console.log(`  ❌ ${m.student?.firstName} ${m.surah} ${dateStr}: ${error.message}`)
            failed++
        } else {
            console.log(`  ✅ ${m.student?.firstName} ${m.surah} (${dateStr})`)
            synced++
        }
    }

    console.log(`\n📊 Memorization: ${synced} new, ${exists} already exist, ${skipped} skipped, ${failed} failed`)

    // Also sync review_sessions
    console.log('\n--- Syncing review_sessions ---')
    const localRev = await prisma.reviewSession.findMany({
        include: { student: { select: { uid: true, firstName: true } } }
    })
    console.log(`📋 SQLite: ${localRev.length} review sessions`)

    let rSynced = 0, rExists = 0, rSkipped = 0, rFailed = 0

    const { data: supaRev } = await supabase.from('review_sessions').select('student_id, date, surah')
    const revKeys = new Set()
    for (const r of (supaRev || [])) { revKeys.add(`${r.student_id}|${r.date}|${r.surah}`) }

    for (const r of localRev) {
        const supaId = uidMap[r.student?.uid]
        if (!supaId) { rSkipped++; continue }

        const dateStr = r.date ? new Date(r.date).toISOString().split('T')[0] : (r.scheduledFor ? new Date(r.scheduledFor).toISOString().split('T')[0] : null)
        if (!dateStr) { rSkipped++; continue }

        const key = `${supaId}|${dateStr}|${r.surah}`
        if (revKeys.has(key)) { rExists++; continue }

        const rec = {
            student_id: supaId,
            date: dateStr,
            surah: r.surah || null,
            evaluation: r.evaluation || null,
            notes: r.notes || null,
            status: r.status || 'pending',
            scheduled_for: r.scheduledFor ? new Date(r.scheduledFor).toISOString().split('T')[0] : null,
        }

        const { error } = await supabase.from('review_sessions').insert(rec)
        if (error) {
            console.log(`  ❌ rev: ${r.student?.firstName} ${r.surah} ${dateStr}: ${error.message}`)
            rFailed++
        } else {
            console.log(`  ✅ rev: ${r.student?.firstName} ${r.surah} (${dateStr})`)
            rSynced++
        }
    }

    console.log(`\n📊 Reviews: ${rSynced} new, ${rExists} already exist, ${rSkipped} skipped, ${rFailed} failed`)
    await prisma.$disconnect()
}

main().catch(e => { console.error(e); prisma.$disconnect() })
