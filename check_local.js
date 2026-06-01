const { PrismaClient } = require('./src/main/generated/prisma');
const prisma = new PrismaClient();

async function check() {
    let s = await prisma.student.findUnique({
        where: { uid: 'AG-0006' },
        include: { memorization: true, memorizationPlans: true }
    });
    if (!s) {
        const students = await prisma.student.findMany({
            where: { firstName: { contains: 'سيدعلي' } },
            include: { memorization: true, memorizationPlans: true, reviewSessions: true }
        });
        if (students.length > 0) s = students[0];
    }
    if (!s) return;

    console.log('--- LOCAL PRISMA ---');
    console.log('Mem count:', s.memorization.length);
    s.memorization.forEach(m => {
        console.log(`id:${m.id}, isCompleted:${m.isCompleted}, hizb:${m.hizb}, surah:${m.surah}`);
    });
    console.log('Rev count:', s.reviewSessions.length);
    s.reviewSessions.forEach(r => {
        console.log(`id:${r.id}, isCompleted:${r.isCompleted}, hizb:${r.hizb}, surah:${r.surah}`);
    });
}
check().catch(console.error).finally(() => prisma.$disconnect());
