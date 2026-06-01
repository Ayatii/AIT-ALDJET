const { PrismaClient } = require('./node_modules/.prisma/client')
const { createClient } = require('@supabase/supabase-js')

const supaUrl = 'https://dtfuzqmvntnzgaorrbqq.supabase.co';
const supaKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR0ZnV6cW12bnRuemdhb3JyYnFxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI0MDE2NzcsImV4cCI6MjA4Nzk3NzY3N30.YiVjZCY8a5psqskUge_EIAUr6K7GY-4_4kTGzcYa6cM';

const prisma = new PrismaClient()
const supabase = createClient(supaUrl, supaKey)

async function syncStudents() {
    console.log('🔄 Syncing missing student fields from SQLite to Supabase...')
    try {
        const students = await prisma.student.findMany({
            include: {
                parent: true,
                group: true
            }
        })

        let updated = 0
        for (const stu of students) {
            const updatePayload = {
                birth_date: stu.dateOfBirth,
                guardian: stu.parent ? stu.parent.name : null,
                parent_email: stu.parent ? stu.parent.email : null,
                parent_phone: stu.parent ? stu.parent.phone : null,
                group_id: stu.groupId
            }
            // Remove undefined/nulls
            Object.keys(updatePayload).forEach(key => updatePayload[key] == null && delete updatePayload[key])

            if (Object.keys(updatePayload).length > 0) {
                const { error } = await supabase.from('students').update(updatePayload).eq('id', stu.id)
                if (error) {
                    console.error(`❌ Error updating student ${stu.id}:`, error.message)
                } else {
                    updated++
                }
            }
        }
        console.log(`✅ Synced missing fields for ${updated} students.`)

        // Also we need to make sure the Groups and Teachers are synced so the ID matches
        const groups = await prisma.group.findMany({ include: { teacher: true } })
        let gSynced = 0
        for (const g of groups) {
            const { error: gErr } = await supabase.from('groups').upsert({
                id: g.id,
                name: g.name,
                teacher_id: g.teacherId,
                schedule: g.schedule || null
            }, { onConflict: 'id' })
            if (!gErr) gSynced++

            if (g.teacher) {
                await supabase.from('teachers').upsert({
                    id: g.teacher.id,
                    name: g.teacher.name,
                    phone: g.teacher.phone,
                    specialty: g.teacher.specialization
                }, { onConflict: 'id' }).catch(e => { })
            }
        }
        console.log(`✅ Synced ${gSynced} groups and their teachers.`)

    } catch (e) {
        console.error('Fatal error:', e)
    } finally {
        await prisma.$disconnect()
    }
}

syncStudents()
