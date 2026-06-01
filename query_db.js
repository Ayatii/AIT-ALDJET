const { PrismaClient } = require('./src/main/generated/prisma');
const prisma = new PrismaClient();

async function main() {
    const rs = await prisma.reviewSession.findMany({
        orderBy: { id: 'desc' },
        take: 5
    });
    console.log(JSON.stringify(rs, null, 2));
}

main()
    .catch(console.error)
    .finally(() => prisma.$disconnect());
