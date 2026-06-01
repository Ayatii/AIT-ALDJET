// Seed script for memorization test data
// Run this after the app is running to populate test data

import { PrismaClient } from '../main/generated/prisma'

const prisma = new PrismaClient()

async function seedMemorizationData() {
    console.log('🌱 Seeding memorization test data...')

    // Get first student
    const student = await prisma.student.findFirst()
    if (!student) {
        console.log('❌ No students found. Please add a student first.')
        return
    }

    console.log(`📚 Using student: ${student.firstName} ${student.lastName}`)

    // 1. Create Daily Goals
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    const goals = [
        { date: today, targetType: 'pages', targetAmount: 3, achievedAmount: 1, isCompleted: false },
        { date: new Date(today.getTime() - 24 * 60 * 60 * 1000), targetType: 'pages', targetAmount: 2, achievedAmount: 2, isCompleted: true },
        { date: new Date(today.getTime() - 2 * 24 * 60 * 60 * 1000), targetType: 'pages', targetAmount: 2, achievedAmount: 3, isCompleted: true },
    ]

    for (const goal of goals) {
        await prisma.dailyGoal.upsert({
            where: { id: -1 }, // Force create
            update: {},
            create: {
                ...goal,
                studentId: student.id,
            },
        }).catch(() => {
            // Create if not exists
            return prisma.dailyGoal.create({
                data: {
                    ...goal,
                    studentId: student.id,
                },
            })
        })
    }
    console.log('✅ Created daily goals')

    // 2. Create Review Sessions
    const reviews = [
        { scheduledFor: today, surah: 'الفاتحة', hizb: 'الحزب 1', isCompleted: false },
        { scheduledFor: today, surah: 'البقرة', hizb: 'الحزب 1', fromAyah: 1, toAyah: 25, isCompleted: false },
        { scheduledFor: new Date(today.getTime() + 24 * 60 * 60 * 1000), surah: 'البقرة', hizb: 'الحزب 1', fromAyah: 26, toAyah: 50, isCompleted: false },
        { scheduledFor: new Date(today.getTime() + 3 * 24 * 60 * 60 * 1000), surah: 'آل عمران', hizb: 'الحزب 6', isCompleted: false },
        { scheduledFor: new Date(today.getTime() - 24 * 60 * 60 * 1000), surah: 'النساء', hizb: 'الحزب 8', isCompleted: false }, // Overdue
    ]

    for (const review of reviews) {
        await prisma.reviewSession.create({
            data: {
                ...review,
                studentId: student.id,
            },
        })
    }
    console.log('✅ Created review sessions')

    // 3. Create Achievements
    const achievements = [
        { type: 'first_memorization', title: 'بداية الرحلة', description: 'سجل أول حفظ في المنظومة', icon: '🌟', points: 10 },
        { type: 'streak_3', title: '3 أيام متتالية', description: 'أكمل 3 أيام من الحفظ دون انقطاع', icon: '🔥', points: 25 },
        { type: 'first_hizb', title: 'أول حزب', description: 'أتم حفظ حزب كامل', icon: '📖', points: 50 },
    ]

    for (const achievement of achievements) {
        await prisma.achievement.create({
            data: {
                ...achievement,
                studentId: student.id,
                earnedAt: new Date(),
            },
        })
    }
    console.log('✅ Created achievements')

    // 4. Create some memorization entries
    const memorizations = [
        { surah: 'الفاتحة', hizb: 'الحزب 1', pages: 1, isCompleted: true, evaluation: 'ممتاز' },
        { surah: 'البقرة', hizb: 'الحزب 1', fromAyah: 1, toAyah: 25, pages: 2, isCompleted: true, evaluation: 'جيد جداً' },
        { surah: 'البقرة', hizb: 'الحزب 1', fromAyah: 26, toAyah: 50, pages: 2, isCompleted: false, evaluation: 'جيد' },
    ]

    for (const mem of memorizations) {
        await prisma.memorization.create({
            data: {
                ...mem,
                studentId: student.id,
            },
        })
    }
    console.log('✅ Created memorization entries')

    // 5. Update student total points
    await prisma.student.update({
        where: { id: student.id },
        data: { totalPoints: 85 },
    })
    console.log('✅ Updated student points')

    console.log('\n🎉 Seeding complete! Refresh the app to see the data.')
}

seedMemorizationData()
    .catch(console.error)
    .finally(() => prisma.$disconnect())
