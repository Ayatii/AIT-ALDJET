// Generate link codes using raw SQLite via prisma $executeRaw
const { PrismaClient } = require('./src/main/generated/prisma')

const prisma = new PrismaClient()

const generateCode = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
    let code = ''
    for (let i = 0; i < 6; i++) {
        code += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    return code
}

async function main() {
    const students = await prisma.student.findMany({
        where: { OR: [{ linkCode: null }, { linkCode: '' }] },
        select: { id: true, firstName: true, lastName: true }
    })
    console.log(`Found ${students.length} students without link codes\n`)

    const existingRows = await prisma.student.findMany({
        where: { linkCode: { not: null } },
        select: { linkCode: true }
    })
    const usedCodes = new Set(existingRows.map(r => r.linkCode).filter(Boolean))

    for (const s of students) {
        let code = generateCode()
        while (usedCodes.has(code)) code = generateCode()
        usedCodes.add(code)
        await prisma.student.update({ where: { id: s.id }, data: { linkCode: code } })
        console.log(`  ${s.firstName} ${s.lastName} → ${code}`)
    }

    console.log(`\n✅ Done! ${students.length} students now have link codes.`)
    await prisma.$disconnect()
}

main().catch(e => { console.error(e); prisma.$disconnect(); process.exit(1) })
