const { PrismaClient } = require('./src/main/generated/prisma');
const prisma = new PrismaClient();

async function main() {
    const newReview = await prisma.reviewSession.create({
        data: {
            scheduledFor: new Date('2026-02-25T00:00:00.000Z'),
            surah: 'الكهف',
            studentId: 9, // Replace with valid ID if 9 doesn't exist
            isCompleted: false
        }
    });
    console.log("Successfully inserted:", JSON.stringify(newReview));
}

main()
    .catch(console.error)
    .finally(() => prisma.$disconnect());
