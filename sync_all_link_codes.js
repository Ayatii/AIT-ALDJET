const { PrismaClient } = require('./src/main/generated/prisma');
const { createClient } = require('@supabase/supabase-js');

const prisma = new PrismaClient();
const supabaseUrl = 'https://dtfuzqmvntnzgaorrbqq.supabase.co';
// Using the same anon key seen in user's sync_student.js
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR0ZnV6cW12bnRuemdhb3JyYnFxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI0MDE2NzcsImV4cCI6MjA4Nzk3NzY3N30.YiVjZCY8a5psqskUge_EIAUr6K7GY-4_4kTGzcYa6cM';
const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function syncAll() {
    console.log('Fetching all students from local DB...');
    const students = await prisma.student.findMany();

    console.log(`Found ${students.length} students. Syncing link_code to Supabase...`);

    let successCount = 0;
    for (const s of students) {
        if (!s.linkCode) continue;

        const { error } = await supabase.from('students').upsert({
            id: s.id,
            uid: s.uid,
            first_name: s.firstName,
            last_name: s.lastName,
            birth_date: s.birthDate,
            phone: s.phone,
            address: s.address,
            guardian: s.guardian,
            photo: s.photo,
            parent_email: s.parentEmail,
            parent_id: s.parentUid,
            link_code: s.linkCode, // THE MISSING FIELD
            enrolled_at: s.enrolledAt,
            total_points: s.totalPoints,
            created_at: s.createdAt,
            updated_at: s.updatedAt
        }, { onConflict: 'id' });

        if (error) {
            console.error(`Error syncing student ${s.uid}:`, error);
        } else {
            successCount++;
        }
    }

    console.log(`Successfully synced ${successCount} students to Supabase!`);
}

syncAll()
    .catch(console.error)
    .finally(() => prisma.$disconnect());
