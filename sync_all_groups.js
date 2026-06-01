const { PrismaClient } = require('./src/main/generated/prisma');
const { createClient } = require('@supabase/supabase-js');

const prisma = new PrismaClient();
const supabaseUrl = 'https://dtfuzqmvntnzgaorrbqq.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR0ZnV6cW12bnRuemdhb3JyYnFxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI0MDE2NzcsImV4cCI6MjA4Nzk3NzY3N30.YiVjZCY8a5psqskUge_EIAUr6K7GY-4_4kTGzcYa6cM';
const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function syncAllData() {
    try {
        console.log('--- Syncing Teachers ---');
        const teachers = await prisma.teacher.findMany();
        for (const t of teachers) {
            const { error } = await supabase.from('teachers').upsert({
                id: t.id,
                name: t.name,
                phone: t.phone ?? null,
                specialty: t.specialty ?? null,
                created_at: t.createdAt,
            }, { onConflict: 'id' });
            if (error) console.error(`Error syncing teacher ${t.id}:`, error.message);
        }
        console.log(`Synced ${teachers.length} teachers.`);

        console.log('\n--- Syncing Groups ---');
        const groups = await prisma.group.findMany();
        for (const g of groups) {
            const { error } = await supabase.from('groups').upsert({
                id: g.id,
                name: g.name,
                subject: g.subject ?? null,
                schedule: g.schedule ?? null,
                teacher_id: g.teacherId ?? null,
                created_at: g.createdAt,
            }, { onConflict: 'id' });
            if (error) console.error(`Error syncing group ${g.id}:`, error.message);
        }
        console.log(`Synced ${groups.length} groups.`);

        console.log('\n--- Syncing Student Groups ---');
        const studentGroups = await prisma.studentGroup.findMany();
        for (const sg of studentGroups) {
            const { error } = await supabase.from('student_groups').upsert({
                student_id: sg.studentId,
                group_id: sg.groupId,
            });
            if (error) console.error(`Error syncing student_group for student ${sg.studentId}:`, error.message);
        }
        console.log(`Synced ${studentGroups.length} student_group bindings.`);

        console.log('\n✅ All data synced successfully!');
    } catch (e) {
        console.error('An error occurred during sync:', e);
    } finally {
        await prisma.$disconnect();
    }
}

syncAllData();
