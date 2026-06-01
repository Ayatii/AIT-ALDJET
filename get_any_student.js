const { PrismaClient } = require('./src/main/generated/prisma');
const prisma = new PrismaClient();

async function main() {
    const student = await prisma.student.findFirst({
        where: {
            photo: {
                not: null
            }
        }
    });
    console.log(JSON.stringify(student, null, 2));
}

main()
    .catch(console.error)
    .finally(() => prisma.$disconnect());
