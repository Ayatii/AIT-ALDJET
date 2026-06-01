const { PrismaClient } = require('./src/main/generated/prisma');
const { createClient } = require('@supabase/supabase-js');

const prisma = new PrismaClient();
const supabaseUrl = 'https://dtfuzqmvntnzgaorrbqq.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR0ZnV6cW12bnRuemdhb3JyYnFxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI0MDE2NzcsImV4cCI6MjA4Nzk3NzY3N30.YiVjZCY8a5psqskUge_EIAUr6K7GY-4_4kTGzcYa6cM';
const supabase = createClient(supabaseUrl, supabaseAnonKey);
const uid = process.argv[2];

async function sync() {
    if (!uid) {
        console.log('Please provide a UID');
        return;
    }

    console.log(`Syncing student ${uid}...`);
    const s = await prisma.student.findUnique({
        where: { uid: uid }
    });

    if (!s) {
        console.log('Student not found in local DB');
        return;
    }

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
        enrolled_at: s.enrolledAt,
        total_points: s.totalPoints,
        created_at: s.createdAt,
        updated_at: s.updatedAt
    });

    if (error) {
        console.error('Error syncing:', error);
    } else {
        console.log('Successfully synced to Supabase!');
    }
}

sync()
    .catch(console.error)
    .finally(() => prisma.$disconnect());
