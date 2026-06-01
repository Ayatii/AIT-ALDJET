// Seed script for memorization test data - ALL STUDENTS
import { PrismaClient } from '../src/main/generated/prisma'
import path from 'path'

// Set database path
const dbPath = path.join(__dirname, 'quran_school.db')
process.env.DATABASE_URL = `file:${dbPath}`

const prisma = new PrismaClient()

async function main() {
    console.log('🌱 Seeding memorization test data for ALL students...')
    console.log('📂 Database path:', dbPath)

    // Get ALL students
    const students = await prisma.student.findMany()
    if (students.length === 0) {
        console.log('❌ No students found. Please add students first.')
        return
    }

    console.log(`📚 Found ${students.length} students`)

    const today = new Date()
    today.setHours(0, 0, 0, 0)

    let totalGoals = 0
    let totalReviews = 0
    let totalAchievements = 0

    for (const student of students) {
        console.log(`\n👤 Processing: ${student.firstName} ${student.lastName} (ID: ${student.id})`)

        // Random progress for variety
        const achievedAmount = Math.floor(Math.random() * 3)
        const isCompleted = achievedAmount >= 2

        // 1. Create Daily Goals
        try {
            await prisma.dailyGoal.createMany({
                data: [
                    {
                        date: today,
                        targetType: 'pages',
                        targetAmount: 2,
                        achievedAmount,
                        isCompleted,
                        studentId: student.id
                    },
                    {
                        date: new Date(today.getTime() - 24 * 60 * 60 * 1000),
                        targetType: 'pages',
                        targetAmount: 2,
                        achievedAmount: 2,
                        isCompleted: true,
                        studentId: student.id
                    },
                ],
            })
            totalGoals += 2
            console.log('  ✅ Daily goals created')
        } catch (e) {
            console.log('  ⚠️ Goals already exist, skipping')
        }

        // 2. Create Review Sessions
        try {
            const surahs = ['الفاتحة', 'البقرة', 'آل عمران', 'النساء', 'المائدة']
            const randomSurah = surahs[Math.floor(Math.random() * surahs.length)]
            const randomSurah2 = surahs[Math.floor(Math.random() * surahs.length)]

            await prisma.reviewSession.createMany({
                data: [
                    {
                        scheduledFor: today,
                        surah: randomSurah,
                        hizb: 'الحزب 1',
                        isCompleted: false,
                        studentId: student.id
                    },
                    {
                        scheduledFor: new Date(today.getTime() + 24 * 60 * 60 * 1000),
                        surah: randomSurah2,
                        isCompleted: false,
                        studentId: student.id
                    },
                    {
                        scheduledFor: new Date(today.getTime() - 24 * 60 * 60 * 1000),
                        surah: 'النور',
                        isCompleted: false,
                        studentId: student.id
                    },
                ],
            })
            totalReviews += 3
            console.log('  ✅ Review sessions created')
        } catch (e) {
            console.log('  ⚠️ Reviews error:', e)
        }

        // 3. Create Achievements
        try {
            await prisma.achievement.createMany({
                data: [
                    {
                        type: 'first_memorization',
                        title: 'بداية الرحلة',
                        description: 'سجل أول حفظ في المنظومة',
                        icon: '🌟',
                        points: 10,
                        studentId: student.id
                    },
                ],
            })
            totalAchievements += 1
            console.log('  ✅ Achievements created')
        } catch (e) {
            console.log('  ⚠️ Achievements already exist, skipping')
        }

        // 4. Update student points
        const randomPoints = Math.floor(Math.random() * 100)
        await prisma.student.update({
            where: { id: student.id },
            data: { totalPoints: randomPoints },
        })
        console.log(`  ✅ Points updated: ${randomPoints}`)
    }

    console.log('\n========================================')
    console.log(`🎉 Seeding complete!`)
    console.log(`   📊 Goals created: ${totalGoals}`)
    console.log(`   📅 Reviews created: ${totalReviews}`)
    console.log(`   🏆 Achievements created: ${totalAchievements}`)
    console.log('\nRefresh the app to see the data.')
}

main()
    .catch(console.error)
    .finally(() => prisma.$disconnect())
