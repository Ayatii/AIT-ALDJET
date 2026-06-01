const { PrismaClient } = require('./src/main/generated/prisma');
const { createClient } = require('@supabase/supabase-js');

const prisma = new PrismaClient();
const supabaseUrl = 'https://dtfuzqmvntnzgaorrbqq.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR0ZnV6cW12bnRuemdhb3JyYnFxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI0MDE2NzcsImV4cCI6MjA4Nzk3NzY3N30.YiVjZCY8a5psqskUge_EIAUr6K7GY-4_4kTGzcYa6cM';
const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function migrate() {
    console.log('--- Démarrage de la Migration Complète vers Supabase ---');

    // 1. Teachers
    console.log('Migration des enseignants...');
    const localTeachers = await prisma.teacher.findMany();
    for (const t of localTeachers) {
        await supabase.from('teachers').upsert({
            id: t.id,
            name: t.name,
            phone: t.phone,
            specialty: t.specialty,
            created_at: t.createdAt
        });
    }

    // 2. Students
    console.log('Migration des étudiants...');
    const localStudents = await prisma.student.findMany();
    for (const s of localStudents) {
        await supabase.from('students').upsert({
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
    }

    // 3. Groups
    console.log('Migration des groupes...');
    const localGroups = await prisma.group.findMany();
    for (const g of localGroups) {
        await supabase.from('groups').upsert({
            id: g.id,
            name: g.name,
            subject: g.subject,
            schedule: g.schedule,
            teacher_id: g.teacherId,
            created_at: g.createdAt
        });
    }

    // 4. StudentGroups
    console.log('Migration des liens groupes-étudiants...');
    const localSG = await prisma.studentGroup.findMany();
    for (const sg of localSG) {
        await supabase.from('student_groups').upsert({
            id: sg.id,
            student_id: sg.studentId,
            group_id: sg.groupId,
            enrolled_at: sg.enrolledAt
        });
    }

    // 5. Attendance
    console.log('Migration de l’assiduité...');
    const localAttendance = await prisma.attendance.findMany();
    for (const chunk of chunkArray(localAttendance, 100)) {
        await supabase.from('attendance').upsert(chunk.map(a => ({
            id: a.id,
            student_id: a.studentId,
            date: a.date,
            status: a.status,
            reason: a.reason
        })));
    }

    // 6. Memorization
    console.log('Migration de la mémorisation...');
    const localMem = await prisma.memorization.findMany();
    for (const chunk of chunkArray(localMem, 100)) {
        await supabase.from('memorization').upsert(chunk.map(m => ({
            id: m.id,
            student_id: m.studentId,
            surah: m.surah,
            to_surah: m.toSurah,
            from_ayah: m.fromAyah,
            to_ayah: m.toAyah,
            hizb: m.hizb,
            to_hizb: m.toHizb,
            pages: m.pages,
            is_completed: m.isCompleted,
            start_date: m.startDate,
            end_date: m.endDate,
            evaluation: m.evaluation,
            notes: m.notes,
            type: m.type,
            date: m.date,
            created_at: m.createdAt,
            ijazah_id: m.ijazahId
        })));
    }

    // 7. ReviewSessions
    console.log('Migration des sessions de révision...');
    const localReview = await prisma.reviewSession.findMany();
    for (const chunk of chunkArray(localReview, 100)) {
        await supabase.from('review_sessions').upsert(chunk.map(r => ({
            id: r.id,
            student_id: r.studentId,
            date: r.date,
            scheduled_for: r.scheduledFor,
            surah: r.surah,
            to_surah: r.toSurah,
            from_ayah: r.fromAyah,
            to_ayah: r.toAyah,
            hizb: r.hizb,
            to_hizb: r.toHizb,
            quality: r.quality,
            notes: r.notes,
            is_completed: r.isCompleted,
            created_at: r.createdAt
        })));
    }

    // 8. MemorizationPlans
    console.log('Migration des plans...');
    const localPlans = await prisma.memorizationPlan.findMany();
    for (const p of localPlans) {
        await supabase.from('memorization_plans').upsert({
            id: p.id,
            student_id: p.studentId,
            title: p.title,
            description: p.description,
            target_surah: p.targetSurah,
            target_to_surah: p.targetToSurah,
            target_from_ayah: p.targetFromAyah,
            target_to_ayah: p.targetToAyah,
            target_hizb: p.targetHizb,
            target_to_hizb: p.targetToHizb,
            target_pages: p.targetPages,
            start_date: p.startDate,
            deadline: p.deadline,
            status: p.status,
            progress: p.progress,
            notes: p.notes,
            created_at: p.createdAt,
            updated_at: p.updatedAt
        });
    }

    // 9. Ijazahs
    console.log('Migration des ijazahs...');
    const localIjazahs = await prisma.ijazah.findMany();
    for (const i of localIjazahs) {
        await supabase.from('ijazahs').upsert({
            id: i.id,
            student_id: i.studentId,
            teacher_id: i.teacherId,
            title: i.title,
            surah: i.surah,
            riwaya: i.riwaya,
            type: i.type,
            issued_at: i.issuedAt,
            notes: i.notes,
            created_at: i.createdAt
        });
    }

    // 10. Certificates
    console.log('Migration des certificats...');
    const localCert = await prisma.certificate.findMany();
    for (const c of localCert) {
        await supabase.from('certificates').upsert({
            id: c.id,
            student_id: c.studentId,
            title: c.title,
            description: c.description,
            issued_at: c.issuedAt,
            hizb_number: c.hizbNumber,
            is_full_quran: c.isFullQuran,
            show_description: c.showDescription,
            show_hizb: c.showHizb,
            show_type: c.showType
        });
    }

    // 11. Achievements
    console.log('Migration des exploits...');
    const localAch = await prisma.achievement.findMany();
    for (const a of localAch) {
        await supabase.from('achievements').upsert({
            id: a.id,
            student_id: a.studentId,
            type: a.type,
            title: a.title,
            description: a.description,
            icon: a.icon,
            points: a.points,
            earned_at: a.earnedAt
        });
    }

    // 12. DailyGoals
    console.log('Migration des objectifs quotidiens...');
    const localGoals = await prisma.dailyGoal.findMany();
    for (const chunk of chunkArray(localGoals, 100)) {
        await supabase.from('daily_goals').upsert(chunk.map(g => ({
            id: g.id,
            student_id: g.studentId,
            date: g.date,
            target_type: g.targetType,
            target_amount: g.targetAmount,
            achieved_amount: g.achievedAmount,
            is_completed: g.isCompleted,
            created_at: g.createdAt
        })));
    }

    // 13. RecitationLogs & Errors
    console.log('Migration des logs de récitation...');
    const localLogs = await prisma.recitationLog.findMany();
    for (const chunk of chunkArray(localLogs, 50)) {
        await supabase.from('recitation_logs').upsert(chunk.map(l => ({
            id: l.id,
            student_id: l.studentId,
            date: l.date,
            duration: l.duration,
            surah: l.surah,
            to_surah: l.toSurah,
            from_ayah: l.fromAyah,
            to_ayah: l.toAyah,
            evaluation: l.evaluation,
            notes: l.notes,
            created_at: l.createdAt
        })));
    }

    console.log('Migration des erreurs de récitation...');
    const localErrors = await prisma.recitationError.findMany();
    for (const chunk of chunkArray(localErrors, 100)) {
        await supabase.from('recitation_errors').upsert(chunk.map(e => ({
            id: e.id,
            recitation_id: e.recitationId,
            surah: e.surah,
            ayah: e.ayah,
            error_type: e.errorType,
            description: e.description,
            is_resolved: e.isResolved,
            created_at: e.createdAt
        })));
    }

    // 14. Student Documents
    console.log('Migration des documents...');
    const localDocs = await prisma.studentDocument.findMany();
    for (const d of localDocs) {
        await supabase.from('student_documents').upsert({
            id: d.id,
            student_id: d.studentId,
            title: d.title,
            file_path: d.filePath,
            file_type: d.fileType,
            created_at: d.createdAt
        });
    }

    // 15. Other Settings & Events
    console.log('Migration des paramètres et événements...');
    const localSettings = await prisma.schoolSettings.findMany();
    for (const s of localSettings) {
        await supabase.from('school_settings').upsert({
            id: s.id,
            school_name: s.schoolName,
            school_address: s.schoolAddress,
            school_phone: s.schoolPhone,
            evaluation_system: s.evaluationSystem,
            certificate_rules: s.certificateRules,
            school_logo: s.schoolLogo,
            created_at: s.createdAt,
            updated_at: s.updatedAt
        });
    }

    const localEvents = await prisma.calendarEvent.findMany();
    for (const e of localEvents) {
        await supabase.from('calendar_events').upsert({
            id: e.id,
            title: e.title,
            description: e.description,
            start_date: e.startDate,
            end_date: e.endDate,
            type: e.type,
            color: e.color,
            is_important: e.isImportant,
            is_completed: e.isCompleted,
            created_at: e.createdAt,
            updated_at: e.updatedAt
        });
    }

    console.log('--- Migration Terminée avec Succès ! ---');
}

function chunkArray(array, size) {
    const chunks = [];
    for (let i = 0; i < array.length; i += size) {
        chunks.push(array.slice(i, i + size));
    }
    return chunks;
}

migrate().catch(e => console.error(e)).finally(async () => { await prisma.$disconnect(); });
