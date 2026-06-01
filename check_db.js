const { PrismaClient } = require('./src/main/generated/prisma');
const path = require('path');
const fs = require('fs');

async function main() {
    const dbPath = path.join(process.cwd(), 'prisma', 'quran_school.db');
    process.env.DATABASE_URL = `file:${dbPath}`;

    const prisma = new PrismaClient();

    try {
        console.log('--- Checking Students ---');
        const students = await prisma.student.findMany({
            include: {
                groups: {
                    include: {
                        group: true
                    }
                }
            }
        });

        students.forEach(s => {
            console.log(`ID: ${s.id} | UID: ${s.uid} | Name: ${s.firstName} ${s.lastName} | LinkCode: ${s.linkCode}`);
            s.groups.forEach(g => {
                console.log(`  - Group ID: ${g.groupId} | Name: ${g.group.name}`);
            });
        });

        console.log('--- Checking Groups ---');
        const groups = await prisma.group.findMany({
            include: {
                teacher: true
            }
        });
        groups.forEach(g => {
            console.log(`ID: ${g.id} | Name: ${g.name} | Teacher: ${g.teacher?.name || 'None'} (ID: ${g.teacherId})`);
        });

        console.log('--- Checking Teachers ---');
        const teachers = await prisma.teacher.findMany();
        teachers.forEach(t => {
            console.log(`ID: ${t.id} | Name: ${t.name} | Email: ${t.email}`);
        });
    } catch (e) {
        console.error(e);
    } finally {
        await prisma.$disconnect();
    }
}

main();
