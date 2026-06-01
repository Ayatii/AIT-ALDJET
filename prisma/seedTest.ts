import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    const student = await prisma.student.create({
        data: {
            firstName: 'أحمد',
            lastName: 'محمود',
            birthDate: new Date('2005-01-01'),
        }
    })
    console.log('Created student:', student.id)
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
