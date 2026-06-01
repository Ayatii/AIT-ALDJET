const { PrismaClient } = require('./src/main/generated/prisma');
const prisma = new PrismaClient();
const uid = process.argv[2];

async function main() {
    if (!uid) {
        console.log('Please provide a UID');
        return;
    }
    const student = await prisma.student.findUnique({
        where: { uid: uid }
    });
    console.log(JSON.stringify(student, null, 2));
}

main()
    .catch(console.error)
    .finally(() => prisma.$disconnect());
