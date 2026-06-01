import { PrismaClient } from './generated/prisma'
import path from 'path'
import fs from 'fs'
import { supabase } from './supabase'

// Simple logger for production
function logToMain(message: string) {
    console.log(`[DB] ${message}`);
    try {
        const electron = require('electron');
        const app = electron.app || (electron.remote && electron.remote.app);

        if (app && app.isReady()) {
            const userDataPath = app.getPath('userData');
            const logPath = path.join(userDataPath, 'app.log');
            fs.appendFileSync(logPath, `[DB] ${message}\n`);
        }
    } catch (e) {
        // Fallback to console only
    }
}

logToMain('Initializing Prisma Client...');

// Get database path for production (AppData)
const electron = require('electron');
const appRef = electron.app || (electron.remote && electron.remote.app);
const isDev = !appRef || !appRef.isPackaged;
const dbPath = isDev
    ? path.join(process.cwd(), 'prisma', 'quran_school.db')
    : path.join(appRef.getPath('userData'), 'quran_school.db')

logToMain(`Database path: ${dbPath}`);

// Get Prisma engine path for production
let enginePath = isDev
    ? undefined
    : path.join(appRef.getAppPath(), '..', 'app.asar.unpacked', 'dist', 'main', 'generated', 'prisma', 'query_engine-windows.dll.node')

// Fallback search for engine in production
if (!isDev && enginePath && !fs.existsSync(enginePath)) {
    logToMain(`Engine not found at primary path: ${enginePath}. Trying fallback...`);
    const fallbackPath = path.join((process as any).resourcesPath, 'app.asar.unpacked', 'dist', 'main', 'generated', 'prisma', 'query_engine-windows.dll.node');
    if (fs.existsSync(fallbackPath)) {
        enginePath = fallbackPath;
        logToMain(`Engine found at fallback: ${enginePath}`);
    }
}

// Handle database initialization in production
if (!isDev) {
    if (!fs.existsSync(dbPath)) {
        logToMain('Initial database not found in AppData. Copying from resources...');
        try {
            // In production, the initial DB is in extraResources (which goes to parent of app.asar)
            const initialDbPath = path.join(appRef.getAppPath(), '..', 'prisma', 'quran_school.db');

            // Ensure directory exists
            const dbDir = path.dirname(dbPath);
            if (!fs.existsSync(dbDir)) {
                fs.mkdirSync(dbDir, { recursive: true });
            }

            if (fs.existsSync(initialDbPath)) {
                fs.copyFileSync(initialDbPath, dbPath);
                logToMain('Initial database copied successfully.');
            } else {
                // Secondary fallback for initial DB
                const secondInitialDbPath = path.join((process as any).resourcesPath, 'prisma', 'quran_school.db');
                if (fs.existsSync(secondInitialDbPath)) {
                    fs.copyFileSync(secondInitialDbPath, dbPath);
                    logToMain('Initial database copied from secondary path.');
                } else {
                    logToMain('ERROR: Initial database NOT found in any resource path!');
                }
            }
        } catch (error: any) {
            logToMain(`ERROR copying database: ${error.message}`);
        }
    } else {
        logToMain('Database already exists in AppData.');
    }
}

if (!isDev) {
    logToMain(`Engine path: ${enginePath}`);
    if (enginePath && fs.existsSync(enginePath)) {
        logToMain('Engine file exists');
    } else {
        logToMain('ERROR: Engine file NOT found!');
    }
}

// Initialize Prisma Client with dynamic path
const prisma = new PrismaClient({
    datasources: {
        db: {
            url: `file:${dbPath}`,
        },
    },
    // @ts-ignore - Point to the unpacked engine in production
    __internal: isDev ? undefined : {
        engine: {
            binaryPath: enginePath,
        },
    },
}) as any;

// Set engine path via environment variables for extra reliability
if (!isDev && enginePath) {
    process.env.PRISMA_QUERY_ENGINE_BINARY = enginePath;
    process.env.PRISMA_QUERY_ENGINE_LIBRARY = enginePath;
    logToMain('Environment variables set');
}

// Set Database URL environment variable
process.env.DATABASE_URL = `file:${dbPath}`;
logToMain(`DATABASE_URL set to: ${process.env.DATABASE_URL}`);

export { prisma };

// Apply naive schema migrations if missing
async function applySchemaUpdates() {
    try {
        await prisma.$executeRawUnsafe(`ALTER TABLE SchoolSettings ADD COLUMN appPassword TEXT;`);
        logToMain('Added appPassword column to SchoolSettings');
    } catch (e) {
        // Ignored if exists
    }
}
applySchemaUpdates();

// ==================== STUDENTS ====================

export async function getAllStudents() {
    return prisma.student.findMany({
        include: {
            groups: {
                include: {
                    group: true,
                },
            },
        },
        orderBy: { createdAt: 'desc' },
    })
}

export async function getLatestStudentUID() {
    const student = await prisma.student.findFirst({
        where: {
            uid: {
                startsWith: 'AG-'
            }
        },
        orderBy: [
            { id: 'desc' }
        ],
        select: { uid: true }
    })
    return student?.uid || null
}

export async function getStudentById(id: number) {
    return prisma.student.findUnique({
        where: { id },
        include: {
            groups: {
                include: {
                    group: {
                        include: { teacher: true },
                    },
                },
            },
            attendances: {
                orderBy: { date: 'desc' },
                take: 30,
            },
            memorization: {
                orderBy: { createdAt: 'desc' },
            },
            certificates: {
                orderBy: { issuedAt: 'desc' },
            },
            memorizationPlans: {
                orderBy: { createdAt: 'desc' },
            },
            documents: {
                orderBy: { createdAt: 'desc' },
            },
            ijazahs: {
                orderBy: { issuedAt: 'desc' },
                include: { teacher: true }
            },
            recitationLogs: {
                include: { errors: true },
                orderBy: { date: 'desc' }
            }
        },
    })
}

export async function createStudent(data: {
    firstName: string
    lastName: string
    birthDate?: Date
    phone?: string
    address?: string
    guardian?: string
    uid?: string
    photo?: string
    parentEmail?: string
    parentUid?: string
    groupId?: number
    enrolledAt?: Date | string
}) {
    const { groupId, ...studentData } = data

    // Auto-generate a unique 6-char link code for parent linking
    const generateCode = () => {
        const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789' // no I/O/0/1 to avoid confusion
        let code = ''
        for (let i = 0; i < 6; i++) {
            code += chars.charAt(Math.floor(Math.random() * chars.length))
        }
        return code
    }

    let linkCode = generateCode()
    // Ensure uniqueness
    let exists = await prisma.student.findUnique({ where: { linkCode } })
    while (exists) {
        linkCode = generateCode()
        exists = await prisma.student.findUnique({ where: { linkCode } })
    }

    const newStudent = await prisma.student.create({
        data: {
            ...studentData,
            linkCode,
            enrolledAt: studentData.enrolledAt ? new Date(studentData.enrolledAt) : undefined,
            groups: groupId ? {
                create: {
                    groupId: groupId
                }
            } : undefined
        },
    })

    // Sync to Supabase cloud so mobile app sees the new student
    try {
        const { error: supaError } = await supabase.from('students').upsert({
            id: newStudent.id,
            uid: newStudent.uid,
            first_name: newStudent.firstName,
            last_name: newStudent.lastName,
            birth_date: newStudent.birthDate ?? null,
            phone: newStudent.phone ?? null,
            address: newStudent.address ?? null,
            guardian: newStudent.guardian ?? null,
            photo: newStudent.photo ?? null,
            parent_email: newStudent.parentEmail ?? null,
            parent_id: newStudent.parentUid ?? null,
            link_code: newStudent.linkCode ?? null,
            enrolled_at: newStudent.enrolledAt ?? null,
            total_points: newStudent.totalPoints ?? 0,
            created_at: newStudent.createdAt,
            updated_at: newStudent.updatedAt,
        }, { onConflict: 'id' })
        if (supaError) {
            logToMain(`[Supabase] Error syncing new student ${newStudent.id}: ${supaError.message}`)
        } else {
            logToMain(`[Supabase] Synced new student ${newStudent.id} to cloud.`)
            // Sync group assignment if provided
            if (groupId) {
                const { error: sgError } = await supabase.from('student_groups').upsert({
                    student_id: newStudent.id,
                    group_id: groupId,
                });
                if (sgError) logToMain(`[Supabase] Error syncing new student_group for ${newStudent.id}: ${sgError.message}`)
            }
        }
    } catch (e: any) {
        logToMain(`[Supabase] Exception when syncing new student: ${e.message}`)
    }

    return newStudent
}

export async function updateStudent(id: number, data: {
    firstName?: string
    lastName?: string
    birthDate?: Date
    phone?: string
    address?: string
    guardian?: string
    uid?: string
    photo?: string
    parentEmail?: string
    parentUid?: string
    groupId?: number
}) {
    const { groupId, ...studentData } = data

    const updatedStudent = await prisma.student.update({
        where: { id },
        data: {
            ...studentData,
            groups: groupId !== undefined ? {
                deleteMany: {},
                create: groupId ? { groupId: groupId } : undefined
            } : undefined
        },
    })

    // Sync updates to Supabase cloud so mobile app sees the latest personal info
    try {
        const supaPayload: Record<string, any> = {
            id: updatedStudent.id,
            uid: updatedStudent.uid,
            first_name: updatedStudent.firstName,
            last_name: updatedStudent.lastName,
            birth_date: updatedStudent.birthDate ?? null,
            phone: updatedStudent.phone ?? null,
            address: updatedStudent.address ?? null,
            guardian: updatedStudent.guardian ?? null,
            photo: updatedStudent.photo ?? null,
            parent_email: updatedStudent.parentEmail ?? null,
            parent_id: updatedStudent.parentUid ?? null,
            link_code: updatedStudent.linkCode ?? null,
            enrolled_at: updatedStudent.enrolledAt ?? null,
            total_points: updatedStudent.totalPoints ?? 0,
            updated_at: updatedStudent.updatedAt,
        }
        const { error: supaError } = await supabase.from('students').upsert(supaPayload, { onConflict: 'id' })
        if (supaError) {
            logToMain(`[Supabase] Error syncing student update ${updatedStudent.id}: ${supaError.message}`)
        } else {
            logToMain(`[Supabase] Synced student update ${updatedStudent.id} to cloud.`)
            // Sync group assignment changes
            if (groupId !== undefined) {
                // Remove existing assignments first for simplicity, matching SQLite behavior
                await supabase.from('student_groups').delete().eq('student_id', updatedStudent.id)
                if (groupId) {
                    const { error: sgError } = await supabase.from('student_groups').upsert({
                        student_id: updatedStudent.id,
                        group_id: groupId,
                    });
                    if (sgError) logToMain(`[Supabase] Error syncing student_group update for ${updatedStudent.id}: ${sgError.message}`)
                }
            }
        }
    } catch (e: any) {
        logToMain(`[Supabase] Exception when syncing student update: ${e.message}`)
    }

    return updatedStudent
}

export async function deleteStudent(id: number) {
    const deleted = await prisma.student.delete({
        where: { id },
    })

    // Also remove from Supabase cloud so mobile app stays consistent
    try {
        const { error: supaError } = await supabase.from('students').delete().eq('id', id)
        if (supaError) {
            logToMain(`[Supabase] Error deleting student ${id} from cloud: ${supaError.message}`)
        } else {
            logToMain(`[Supabase] Deleted student ${id} from cloud.`)
        }
    } catch (e: any) {
        logToMain(`[Supabase] Exception when deleting student from cloud: ${e.message}`)
    }

    return deleted
}

export async function generateStudentLinkCode(id: number) {
    const generateCode = () => {
        const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
        let code = ''
        for (let i = 0; i < 6; i++) {
            code += chars.charAt(Math.floor(Math.random() * chars.length))
        }
        return code
    }

    let linkCode = generateCode()
    let exists = await prisma.student.findUnique({ where: { linkCode } })
    while (exists) {
        linkCode = generateCode()
        exists = await prisma.student.findUnique({ where: { linkCode } })
    }

    const updatedStudent = await prisma.student.update({
        where: { id },
        data: { linkCode },
    })

    try {
        const { error: supaError } = await supabase.from('students').update({
            link_code: linkCode
        }).eq('id', id)
        if (supaError) {
            logToMain(`[Supabase] Error syncing link_code for student ${id}: ${supaError.message}`)
        } else {
            logToMain(`[Supabase] Synced link_code for student ${id} to cloud.`)
        }
    } catch (e: any) {
        logToMain(`[Supabase] Exception when syncing link_code: ${e.message}`)
    }

    return updatedStudent
}

// ==================== TEACHERS ====================

export async function getAllTeachers() {
    return prisma.teacher.findMany({
        include: {
            groups: true,
        },
        orderBy: { createdAt: 'desc' },
    })
}

export async function getTeacherById(id: number) {
    return prisma.teacher.findUnique({
        where: { id },
        include: {
            groups: {
                include: { students: true },
            },
        },
    })
}

export async function createTeacher(data: {
    name: string
    email?: string
    phone?: string
    specialty?: string
}) {
    const teacher = await prisma.teacher.create({
        data,
    })

    try {
        const { error: supaError } = await supabase.from('teachers').upsert({
            id: teacher.id,
            name: teacher.name,
            email: (teacher as any).email ?? null,
            phone: teacher.phone ?? null,
            specialty: teacher.specialty ?? null,
            created_at: teacher.createdAt,
        }, { onConflict: 'id' })
        if (supaError) logToMain(`[Supabase] Error syncing new teacher ${teacher.id}: ${supaError.message}`)
    } catch (e: any) { logToMain(`[Supabase] Exception when syncing new teacher: ${e.message}`) }

    return teacher
}

export async function updateTeacher(id: number, data: {
    name?: string
    email?: string
    phone?: string
    specialty?: string
}) {
    const teacher = await prisma.teacher.update({
        where: { id },
        data,
    })

    try {
        const supaPayload: Record<string, any> = { id: teacher.id }
        if (data.name !== undefined) supaPayload.name = teacher.name
        if (data.email !== undefined) supaPayload.email = (teacher as any).email ?? null
        if (data.phone !== undefined) supaPayload.phone = teacher.phone ?? null
        if (data.specialty !== undefined) supaPayload.specialty = teacher.specialty ?? null

        const { error: supaError } = await supabase.from('teachers').upsert(supaPayload, { onConflict: 'id' })
        if (supaError) logToMain(`[Supabase] Error syncing teacher update ${teacher.id}: ${supaError.message}`)
    } catch (e: any) { logToMain(`[Supabase] Exception when syncing teacher update: ${e.message}`) }

    return teacher
}

export async function deleteTeacher(id: number) {
    const deleted = await prisma.teacher.delete({
        where: { id },
    })

    try {
        const { error: supaError } = await supabase.from('teachers').delete().eq('id', id)
        if (supaError) logToMain(`[Supabase] Error deleting teacher ${id} from cloud: ${supaError.message}`)
    } catch (e: any) { logToMain(`[Supabase] Exception when deleting teacher from cloud: ${e.message}`) }

    return deleted
}

// ==================== GROUPS ====================

export async function getAllGroups() {
    return prisma.group.findMany({
        include: {
            teacher: true,
            students: true,
        },
        orderBy: { createdAt: 'desc' },
    })
}

export async function getGroupById(id: number) {
    return prisma.group.findUnique({
        where: { id },
        include: {
            teacher: true,
            students: {
                include: {
                    student: {
                        include: {
                            attendances: true,
                            memorization: true,
                            reviewSessions: {
                                orderBy: { scheduledFor: 'desc' }
                            }
                        }
                    }
                }
            },
        },
    })
}

export async function createGroup(data: {
    name: string
    subject?: string
    schedule?: string
    teacherId?: number
}) {
    const group = await prisma.group.create({
        data,
    })

    try {
        const { error: supaError } = await supabase.from('groups').upsert({
            id: group.id,
            name: group.name,
            subject: group.subject ?? null,
            schedule: group.schedule ?? null,
            teacher_id: group.teacherId ?? null,
            created_at: group.createdAt,
        }, { onConflict: 'id' })
        if (supaError) logToMain(`[Supabase] Error syncing new group ${group.id}: ${supaError.message}`)
    } catch (e: any) { logToMain(`[Supabase] Exception when syncing new group: ${e.message}`) }

    return group
}

export async function updateGroup(id: number, data: {
    name?: string
    subject?: string
    schedule?: string
    teacherId?: number
}) {
    const group = await prisma.group.update({
        where: { id },
        data,
    })

    try {
        const supaPayload: Record<string, any> = { id: group.id }
        if (data.name !== undefined) supaPayload.name = group.name
        if (data.subject !== undefined) supaPayload.subject = group.subject ?? null
        if (data.schedule !== undefined) supaPayload.schedule = group.schedule ?? null
        if (data.teacherId !== undefined) supaPayload.teacher_id = group.teacherId ?? null

        const { error: supaError } = await supabase.from('groups').upsert(supaPayload, { onConflict: 'id' })
        if (supaError) logToMain(`[Supabase] Error syncing group update ${group.id}: ${supaError.message}`)
    } catch (e: any) { logToMain(`[Supabase] Exception when syncing group update: ${e.message}`) }

    return group
}

export async function deleteGroup(id: number) {
    const deleted = await prisma.group.delete({
        where: { id },
    })

    try {
        const { error: supaError } = await supabase.from('groups').delete().eq('id', id)
        if (supaError) logToMain(`[Supabase] Error deleting group ${id} from cloud: ${supaError.message}`)
    } catch (e: any) { logToMain(`[Supabase] Exception when deleting group from cloud: ${e.message}`) }

    return deleted
}

// ==================== ATTENDANCE ====================

export async function getAttendanceByDate(dateStr: string) {
    const date = new Date(dateStr)
    const startOfDay = new Date(date)
    startOfDay.setHours(0, 0, 0, 0)
    const endOfDay = new Date(date)
    endOfDay.setHours(23, 59, 59, 999)

    return prisma.attendance.findMany({
        where: {
            date: {
                gte: startOfDay,
                lte: endOfDay,
            },
        },
        include: {
            student: {
                include: {
                    groups: {
                        include: {
                            group: true
                        }
                    }
                },
            },
        },
    })
}

export async function createAttendance(data: {
    date: string
    status: string
    reason?: string
    studentId: number
}) {
    const record = await prisma.attendance.create({
        data: {
            ...data,
            date: new Date(data.date),
        },
    })
    // Sync to Supabase
    try {
        const { error } = await supabase.from('attendance').upsert({
            id: record.id,
            student_id: record.studentId,
            date: record.date,
            status: record.status,
            reason: record.reason ?? null,
        }, { onConflict: 'id' })
        if (error) logToMain(`[Supabase] Attendance create error: ${error.message}`)
    } catch (e: any) { logToMain(`[Supabase] Attendance create exception: ${e.message}`) }
    return record
}

export async function updateAttendance(id: number, data: {
    status?: string
    reason?: string
}) {
    const record = await prisma.attendance.update({
        where: { id },
        data,
    })
    // Sync to Supabase
    try {
        const { error } = await supabase.from('attendance').update({
            status: record.status,
            reason: record.reason ?? null,
        }).eq('id', id)
        if (error) logToMain(`[Supabase] Attendance update error: ${error.message}`)
    } catch (e: any) { logToMain(`[Supabase] Attendance update exception: ${e.message}`) }
    return record
}

export async function deleteAttendance(id: number) {
    const deleted = await prisma.attendance.delete({
        where: { id },
    })
    // Sync to Supabase
    try {
        const { error } = await supabase.from('attendance').delete().eq('id', id)
        if (error) logToMain(`[Supabase] Attendance delete error: ${error.message}`)
    } catch (e: any) { logToMain(`[Supabase] Attendance delete exception: ${e.message}`) }
    return deleted
}

export async function bulkCreateAttendance(records: Array<{
    date: string
    status: string
    reason?: string
    studentId: number
}>) {
    // Use upsert to update existing or create new attendance records
    const results = []
    for (const record of records) {
        const recordDate = new Date(record.date)
        // Set time to midnight for consistent comparison
        recordDate.setHours(0, 0, 0, 0)

        // Check if attendance already exists for this student on this date
        const existing = await prisma.attendance.findFirst({
            where: {
                studentId: record.studentId,
                date: {
                    gte: recordDate,
                    lt: new Date(recordDate.getTime() + 24 * 60 * 60 * 1000)
                }
            }
        })

        let savedRecord: any
        if (existing) {
            // Update existing record
            savedRecord = await prisma.attendance.update({
                where: { id: existing.id },
                data: {
                    status: record.status,
                    reason: record.reason
                }
            })
        } else {
            // Create new record
            savedRecord = await prisma.attendance.create({
                data: {
                    ...record,
                    date: recordDate
                }
            })
        }
        results.push(savedRecord)

        // Sync each record to Supabase cloud
        try {
            // تحويل التاريخ إلى نص محلي YYYY-MM-DD لتجنب مشكلة تغيير اليوم بسبب الـ Timezone في Supabase
            const d = new Date(savedRecord.date)
            const dateString = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

            await supabase.from('attendance').upsert({
                id: savedRecord.id,
                student_id: savedRecord.studentId,
                date: dateString,
                status: savedRecord.status,
                reason: savedRecord.reason ?? null,
            }, { onConflict: 'id' })
        } catch (e: any) { logToMain(`[Supabase] bulkAttendance sync error: ${e.message}`) }
    }
    return results
}


// ==================== MEMORIZATION ====================

export async function getAllMemorization() {
    return prisma.memorization.findMany({
        include: {
            student: true,
        },
        orderBy: { createdAt: 'desc' },
    })
}

export async function getMemorizationByStudent(studentId: number) {
    return prisma.memorization.findMany({
        where: { studentId },
        orderBy: { createdAt: 'desc' },
    })
}

export async function createMemorization(data: {
    surah: string
    toSurah?: string
    fromAyah?: number
    toAyah?: number
    hizb?: string
    toHizb?: string
    pages?: number
    isCompleted?: boolean
    date?: string
    startDate?: string
    endDate?: string
    evaluation?: string
    notes?: string
    type?: string
    studentId: number
    ijazahId?: number
}) {
    const rec = await prisma.memorization.create({
        data: {
            ...data,
            date: data.date ? new Date(data.date) : new Date(),
            startDate: data.startDate ? new Date(data.startDate) : undefined,
            endDate: data.endDate ? new Date(data.endDate) : undefined,
            type: data.type || 'memorization'
        },
    })
    try {
        await supabase.from('memorization').upsert({
            id: rec.id, student_id: rec.studentId, surah: rec.surah,
            to_surah: rec.toSurah ?? null, from_ayah: rec.fromAyah ?? null,
            to_ayah: rec.toAyah ?? null, hizb: rec.hizb ?? null,
            to_hizb: rec.toHizb ?? null, pages: rec.pages ?? null,
            is_completed: rec.isCompleted, date: rec.date,
            start_date: rec.startDate ?? null, end_date: rec.endDate ?? null,
            evaluation: rec.evaluation ?? null, notes: rec.notes ?? null,
            type: rec.type ?? 'memorization', created_at: rec.createdAt,
        }, { onConflict: 'id' })
    } catch (e: any) { logToMain(`[Supabase] createMemorization error: ${e.message}`) }
    return rec
}

export async function updateMemorization(id: number, data: {
    surah?: string
    toSurah?: string
    fromAyah?: number
    toAyah?: number
    hizb?: string
    toHizb?: string
    pages?: number
    isCompleted?: boolean
    date?: string
    startDate?: string
    endDate?: string
    evaluation?: string
    notes?: string
    type?: string
    ijazahId?: number
}) {
    const rec = await prisma.memorization.update({
        where: { id },
        data: {
            ...data,
            date: data.date ? new Date(data.date) : undefined,
            startDate: data.startDate ? new Date(data.startDate) : undefined,
            endDate: data.endDate ? new Date(data.endDate) : undefined,
        },
    })
    try {
        await supabase.from('memorization').upsert({
            id: rec.id, student_id: rec.studentId, surah: rec.surah,
            to_surah: rec.toSurah ?? null, from_ayah: rec.fromAyah ?? null,
            to_ayah: rec.toAyah ?? null, hizb: rec.hizb ?? null,
            to_hizb: rec.toHizb ?? null, pages: rec.pages ?? null,
            is_completed: rec.isCompleted, date: rec.date,
            start_date: rec.startDate ?? null, end_date: rec.endDate ?? null,
            evaluation: rec.evaluation ?? null, notes: rec.notes ?? null,
            type: rec.type ?? 'memorization',
        }, { onConflict: 'id' })
    } catch (e: any) { logToMain(`[Supabase] updateMemorization error: ${e.message}`) }
    return rec
}

export async function deleteMemorization(id: number) {
    const deleted = await prisma.memorization.delete({ where: { id } })
    try { await supabase.from('memorization').delete().eq('id', id) } catch (e: any) { logToMain(`[Supabase] deleteMemorization error: ${e.message}`) }
    return deleted
}

// ==================== CERTIFICATES ====================

export async function getAllCertificates() {
    return prisma.certificate.findMany({
        include: {
            student: true,
        },
        orderBy: { issuedAt: 'desc' },
    })
}

export async function getCertificatesByStudent(studentId: number) {
    return prisma.certificate.findMany({
        where: { studentId },
        orderBy: { issuedAt: 'desc' },
    })
}

export async function createCertificate(data: {
    title: string
    description?: string
    hizbNumber?: number
    isFullQuran?: boolean
    showDescription?: boolean
    showHizb?: boolean
    showType?: boolean
    studentId: number
}) {
    const rec = await prisma.certificate.create({
        data,
    })
    try {
        await supabase.from('certificates').upsert({
            id: rec.id, student_id: rec.studentId, title: rec.title,
            description: rec.description ?? null,
            hizb_number: rec.hizbNumber ?? null,
            is_full_quran: rec.isFullQuran ?? false,
            show_description: rec.showDescription ?? true,
            show_hizb: rec.showHizb ?? true,
            show_type: rec.showType ?? true,
            issued_at: rec.issuedAt,
        }, { onConflict: 'id' })
    } catch (e: any) { logToMain(`[Supabase] createCertificate error: ${e.message}`) }
    return rec
}

export async function updateCertificate(id: number, data: {
    title?: string
    description?: string
    hizbNumber?: number
    isFullQuran?: boolean
    showDescription?: boolean
    showHizb?: boolean
    showType?: boolean
    studentId?: number
}) {
    const rec = await prisma.certificate.update({
        where: { id },
        data,
    })
    try {
        await supabase.from('certificates').upsert({
            id: rec.id, student_id: rec.studentId, title: rec.title,
            description: rec.description ?? null,
            hizb_number: rec.hizbNumber ?? null,
            is_full_quran: rec.isFullQuran ?? false,
            show_description: rec.showDescription ?? true,
            show_hizb: rec.showHizb ?? true,
            show_type: rec.showType ?? true,
            issued_at: rec.issuedAt,
        }, { onConflict: 'id' })
    } catch (e: any) { logToMain(`[Supabase] updateCertificate error: ${e.message}`) }
    return rec
}

export async function deleteCertificate(id: number) {
    const deleted = await prisma.certificate.delete({
        where: { id },
    })
    try { await supabase.from('certificates').delete().eq('id', id) } catch (e: any) { logToMain(`[Supabase] deleteCertificate error: ${e.message}`) }
    return deleted
}

// ==================== STUDENT DOCUMENTS ====================

export async function getStudentDocuments(studentId: number) {
    return prisma.studentDocument.findMany({
        where: { studentId },
        orderBy: { createdAt: 'desc' },
    })
}

export async function createStudentDocument(data: {
    title: string
    filePath: string
    fileType: string
    studentId: number
}) {
    return prisma.studentDocument.create({
        data,
    })
}

export async function deleteStudentDocument(id: number) {
    return prisma.studentDocument.delete({
        where: { id },
    })
}

// ==================== STUDENT-GROUP JUNCTION ====================

export async function addStudentToGroup(studentId: number, groupId: number) {
    // Prevent unique constraint error by checking existence first
    const existing = await prisma.studentGroup.findUnique({
        where: {
            studentId_groupId: { studentId, groupId }
        }
    })

    if (existing) return existing

    const newSg = await prisma.studentGroup.create({
        data: { studentId, groupId }
    })

    // Sync to Supabase cloud
    try {
        const { error } = await supabase.from('student_groups').upsert({
            student_id: studentId,
            group_id: groupId
        });
        if (error) logToMain(`[Supabase] addStudentToGroup sync error: ${error.message}`)
    } catch (e: any) {
        logToMain(`[Supabase] addStudentToGroup sync exception: ${e.message}`)
    }

    return newSg
}

export async function removeStudentFromGroup(studentId: number, groupId: number) {
    const res = await prisma.studentGroup.deleteMany({
        where: {
            studentId,
            groupId
        }
    })

    // Sync removal to Supabase cloud
    try {
        const { error } = await supabase.from('student_groups')
            .delete()
            .eq('student_id', studentId)
            .eq('group_id', groupId)
        if (error) logToMain(`[Supabase] removeStudentFromGroup sync error: ${error.message}`)
    } catch (e: any) {
        logToMain(`[Supabase] removeStudentFromGroup sync exception: ${e.message}`)
    }

    return res
}

export async function getStudentGroups(studentId: number) {
    return prisma.studentGroup.findMany({
        where: { studentId },
        include: {
            group: {
                include: { teacher: true }
            }
        }
    })
}

// ==================== LIBRARY ====================

export async function getAllLibraryItems() {
    return prisma.libraryItem.findMany({
        orderBy: { createdAt: 'desc' },
    })
}

export async function getLibraryItemsByCategory(category: string) {
    return prisma.libraryItem.findMany({
        where: { category },
        orderBy: { createdAt: 'desc' },
    })
}

export async function createLibraryItem(data: {
    title: string
    type: string
    category: string
    filePath: string
}) {
    return prisma.libraryItem.create({
        data,
    })
}

export async function updateLibraryItem(id: number, data: {
    title?: string
    type?: string
    category?: string
    filePath?: string
}) {
    return prisma.libraryItem.update({
        where: { id },
        data,
    })
}

export async function deleteLibraryItem(id: number) {
    return prisma.libraryItem.delete({
        where: { id },
    })
}

// ==================== CATEGORIES ====================

export async function getAllCategories() {
    return prisma.category.findMany({
        orderBy: { name: 'asc' },
    })
}

export async function createCategory(name: string) {
    return prisma.category.create({
        data: { name },
    })
}

export async function deleteCategory(id: number) {
    return prisma.category.delete({
        where: { id },
    })
}

// ==================== SETTINGS ====================

export async function getSettings() {
    const settings = await prisma.schoolSettings.findFirst()
    if (!settings) {
        return prisma.schoolSettings.create({
            data: {
                schoolName: 'المدرسة القرآنية',
            },
        })
    }
    return settings
}

export async function updateSettings(data: {
    schoolName?: string
    schoolAddress?: string
    schoolPhone?: string
    schoolLogo?: string
    evaluationSystem?: string
    certificateRules?: string
    appPassword?: string
}) {
    try {
        const settings = await getSettings()
        logToMain(`[Settings] Updating local settings for ID: ${settings.id}`);

        // Handle Logo Upload to Supabase Storage if it's a base64 string
        if (data.schoolLogo && data.schoolLogo.startsWith('data:image')) {
            try {
                logToMain('[Supabase] Detected base64 logo, starting upload...');
                const base64Data = data.schoolLogo.split(';base64,').pop() || '';
                const buffer = Buffer.from(base64Data, 'base64');

                // We always save school logo as 'logo.png' in 'school-assets' bucket
                const { error: uploadError } = await supabase.storage
                    .from('school-assets')
                    .upload('logo.png', buffer, {
                        contentType: 'image/png',
                        upsert: true
                    });

                if (uploadError) {
                    logToMain(`[Supabase] CRITICAL: Logo upload failed: ${uploadError.message}`);
                } else {
                    logToMain('[Supabase] Logo uploaded successfully to storage.');
                    // Get public URL to store in database instead of base64
                    const { data: publicUrlData } = supabase.storage
                        .from('school-assets')
                        .getPublicUrl('logo.png');

                    data.schoolLogo = publicUrlData.publicUrl;
                    logToMain(`[Supabase] Logo public URL: ${data.schoolLogo}`);
                }
            } catch (e: any) {
                logToMain(`[Supabase] Exception during logo upload: ${e.message}`);
            }
        }

        const updated = await prisma.schoolSettings.update({
            where: { id: settings.id },
            data,
        })
        logToMain('[Settings] Local settings updated successfully.');

        // Sync to Supabase cloud table with robust ID handling
        try {
            logToMain('[Supabase] Syncing settings to cloud...');
            // First, try to find the existing row to get the correct ID
            const { data: existingRow } = await supabase
                .from('school_settings')
                .select('id')
                .limit(1)
                .maybeSingle();

            const syncId = existingRow?.id || 1;
            logToMain(`[Supabase] Using sync ID: ${syncId}`);

            const { error: syncError } = await supabase.from('school_settings').upsert({
                id: syncId,
                school_name: updated.schoolName,
                school_address: updated.schoolAddress,
                school_phone: updated.schoolPhone,
                school_logo: updated.schoolLogo,
                evaluation_system: updated.evaluationSystem,
                certificate_rules: updated.certificateRules,
            }, { onConflict: 'id' });

            if (syncError) {
                logToMain(`[Supabase] Sync error: ${syncError.message}`);
            } else {
                logToMain('[Supabase] School settings synced successfully to cloud table.');
            }
        } catch (e: any) {
            logToMain(`[Supabase] Unexpected error during sync: ${e.message}`);
        }

        return updated
    } catch (error: any) {
        logToMain(`[Settings] Error in updateSettings: ${error.message}\n${error.stack}`);
        throw error;
    }
}

export async function syncSchoolSettings() {
    logToMain('[Sync] Starting school settings sync...');
    try {
        const settings = await getSettings();

        // Find existing row ID in Supabase
        const { data: existingRow } = await supabase
            .from('school_settings')
            .select('id')
            .limit(1)
            .maybeSingle();

        const syncId = existingRow?.id || 1;
        logToMain(`[Sync] Using sync ID: ${syncId}`);

        const { error } = await supabase.from('school_settings').upsert({
            id: syncId,
            school_name: settings.schoolName,
            school_address: settings.schoolAddress,
            school_phone: settings.schoolPhone,
            school_logo: settings.schoolLogo,
            evaluation_system: settings.evaluationSystem,
            certificate_rules: settings.certificateRules,
        }, { onConflict: 'id' });

        if (error) {
            logToMain(`[Sync] School settings sync error: ${error.message}`);
            return false;
        }

        logToMain('[Sync] School settings synced successfully.');
        return true;
    } catch (e: any) {
        logToMain(`[Sync] School settings sync exception: ${e.message}`);
        return false;
    }
}

// ==================== الإجازات - IJAZAHS ====================

export async function getIjazahsByStudent(studentId: number) {
    return prisma.ijazah.findMany({
        where: { studentId },
        include: { teacher: true },
        orderBy: { issuedAt: 'desc' },
    })
}

export async function createIjazah(data: {
    title: string
    studentId: number
    teacherId?: number
    surah?: string
    riwaya?: string
    type?: string
    issuedAt?: string
    notes?: string
}) {
    const rec = await prisma.ijazah.create({
        data: {
            ...data,
            issuedAt: data.issuedAt ? new Date(data.issuedAt) : new Date(),
        },
    })
    try {
        await supabase.from('ijazahs').upsert({
            id: rec.id, student_id: rec.studentId, teacher_id: rec.teacherId ?? null,
            title: rec.title, surah: rec.surah ?? null, riwaya: rec.riwaya ?? null,
            type: rec.type ?? null, issued_at: rec.issuedAt, notes: rec.notes ?? null,
        }, { onConflict: 'id' })
    } catch (e: any) { logToMain(`[Supabase] createIjazah error: ${e.message}`) }
    return rec
}

export async function updateIjazah(id: number, data: {
    title?: string
    teacherId?: number
    surah?: string
    riwaya?: string
    type?: string
    issuedAt?: string
    notes?: string
}) {
    const rec = await prisma.ijazah.update({
        where: { id },
        data: {
            ...data,
            issuedAt: data.issuedAt ? new Date(data.issuedAt) : undefined,
        },
    })
    try {
        await supabase.from('ijazahs').upsert({
            id: rec.id, student_id: rec.studentId, teacher_id: rec.teacherId ?? null,
            title: rec.title, surah: rec.surah ?? null, riwaya: rec.riwaya ?? null,
            type: rec.type ?? null, issued_at: rec.issuedAt, notes: rec.notes ?? null,
        }, { onConflict: 'id' })
    } catch (e: any) { logToMain(`[Supabase] updateIjazah error: ${e.message}`) }
    return rec
}

export async function deleteIjazah(id: number) {
    const deleted = await prisma.ijazah.delete({
        where: { id },
    })
    try { await supabase.from('ijazahs').delete().eq('id', id) } catch (e: any) { logToMain(`[Supabase] deleteIjazah error: ${e.message}`) }
    return deleted
}

// ==================== الإحصائيات - STATISTICS ====================

export async function getDashboardStats() {
    const [totalStudents, totalGroups, totalTeachers] = await Promise.all([
        prisma.student.count(),
        prisma.group.count(),
        prisma.teacher.count(),
    ])

    // Get today and tomorrow for date range
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)

    // Get recent memorization entries
    const recentMemorization = await prisma.memorization.findMany({
        take: 5,
        orderBy: { createdAt: 'desc' },
        include: {
            student: true,
        },
    })

    // Get last 7 days attendance stats
    const sevenDaysAgo = new Date(today)
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6)

    const lastSevenDaysAttendance = await prisma.attendance.findMany({
        where: {
            date: {
                gte: sevenDaysAgo,
                lt: tomorrow,
            },
        },
        orderBy: { date: 'asc' },
    })

    const attendanceStats = []
    for (let i = 0; i < 7; i++) {
        const d = new Date(sevenDaysAgo)
        d.setDate(d.getDate() + i)
        
        const dayRecords = lastSevenDaysAttendance.filter((a: any) => {
            const ad = new Date(a.date)
            return ad.getFullYear() === d.getFullYear() && 
                   ad.getMonth() === d.getMonth() && 
                   ad.getDate() === d.getDate()
        })

        attendanceStats.push({
            date: d.toISOString(),
            displayDate: `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`,
            present: dayRecords.filter((a: any) => a.status === 'present').length,
            absent: dayRecords.filter((a: any) => a.status === 'absent').length,
            late: dayRecords.filter((a: any) => a.status === 'late').length,
        })
    }

    const lastDayStats = attendanceStats[attendanceStats.length - 1]
    const presentCount = lastDayStats?.present || 0
    const totalToday = (lastDayStats?.present || 0) + (lastDayStats?.absent || 0) + (lastDayStats?.late || 0)
    const attendanceRate = totalToday > 0 
        ? Math.round((presentCount / totalToday) * 100)
        : 0

    return {
        totalStudents,
        totalGroups,
        totalTeachers,
        attendanceRate,
        presentCount,
        recentMemorization,
        attendanceStats
    }
}

// ==================== MEMORIZATION PLANS ====================

export async function getMemorizationPlansByStudent(studentId: number) {
    return prisma.memorizationPlan.findMany({
        where: { studentId },
        orderBy: { createdAt: 'desc' },
    })
}

export async function createMemorizationPlan(data: {
    title: string
    description?: string
    targetSurah?: string
    targetToSurah?: string
    targetFromAyah?: number
    targetToAyah?: number
    targetHizb?: string
    targetPages?: number
    startDate: string
    deadline: string
    studentId: number
}) {
    const rec = await prisma.memorizationPlan.create({
        data: { ...data, startDate: new Date(data.startDate), deadline: new Date(data.deadline) },
    })
    try {
        await supabase.from('memorization_plans').upsert({
            id: rec.id, student_id: rec.studentId, title: rec.title,
            description: rec.description ?? null,
            target_surah: rec.targetSurah ?? null, target_to_surah: rec.targetToSurah ?? null,
            target_from_ayah: rec.targetFromAyah ?? null, target_to_ayah: rec.targetToAyah ?? null,
            target_hizb: rec.targetHizb ?? null, target_pages: rec.targetPages ?? null,
            start_date: rec.startDate, deadline: rec.deadline,
            status: rec.status, progress: rec.progress,
            notes: rec.notes ?? null, created_at: rec.createdAt,
        }, { onConflict: 'id' })
    } catch (e: any) { logToMain(`[Supabase] createMemorizationPlan error: ${e.message}`) }
    return rec
}

export async function updateMemorizationPlan(id: number, data: {
    title?: string
    description?: string
    targetSurah?: string
    targetToSurah?: string
    targetFromAyah?: number
    targetToAyah?: number
    targetHizb?: string
    targetPages?: number
    startDate?: string
    deadline?: string
    status?: string
    progress?: number
    notes?: string
}) {
    const rec = await prisma.memorizationPlan.update({
        where: { id },
        data: { ...data, startDate: data.startDate ? new Date(data.startDate) : undefined, deadline: data.deadline ? new Date(data.deadline) : undefined },
    })
    try {
        await supabase.from('memorization_plans').upsert({
            id: rec.id, student_id: rec.studentId, title: rec.title,
            description: rec.description ?? null,
            target_surah: rec.targetSurah ?? null, target_hizb: rec.targetHizb ?? null,
            target_pages: rec.targetPages ?? null, start_date: rec.startDate,
            deadline: rec.deadline, status: rec.status, progress: rec.progress,
            notes: rec.notes ?? null,
        }, { onConflict: 'id' })
    } catch (e: any) { logToMain(`[Supabase] updateMemorizationPlan error: ${e.message}`) }
    return rec
}

export async function updatePlanProgress(id: number, progress: number) {
    let status = 'in_progress'
    if (progress === 0) status = 'pending'
    else if (progress >= 100) status = 'completed'
    const rec = await prisma.memorizationPlan.update({ where: { id }, data: { progress, status } })
    try {
        await supabase.from('memorization_plans').update({ progress, status }).eq('id', id)
    } catch (e: any) { logToMain(`[Supabase] updatePlanProgress error: ${e.message}`) }
    return rec
}

export async function deleteMemorizationPlan(id: number) {
    const deleted = await prisma.memorizationPlan.delete({ where: { id } })
    try { await supabase.from('memorization_plans').delete().eq('id', id) } catch (e: any) { logToMain(`[Supabase] deleteMemorizationPlan error: ${e.message}`) }
    return deleted
}

// ==================== CALENDAR = ::::: ====================

export async function getAllEvents() {
    return prisma.calendarEvent.findMany({
        orderBy: { startDate: 'asc' },
    })
}

export async function createEvent(data: {
    title: string
    description?: string
    startDate: string
    endDate?: string
    type?: string
    color?: string
    isImportant?: boolean
    isCompleted?: boolean
}) {
    return prisma.calendarEvent.create({
        data: {
            ...data,
            startDate: new Date(data.startDate),
            endDate: data.endDate ? new Date(data.endDate) : undefined,
        },
    })
}

export async function updateEvent(id: number, data: any) {
    if (data.startDate) data.startDate = new Date(data.startDate)
    if (data.endDate) data.endDate = new Date(data.endDate)
    return prisma.calendarEvent.update({
        where: { id },
        data,
    })
}

export async function toggleEventStatus(id: number, isCompleted: boolean) {
    return prisma.calendarEvent.update({
        where: { id },
        data: { isCompleted },
    })
}

export async function toggleEventImportance(id: number, isImportant: boolean) {
    return prisma.calendarEvent.update({
        where: { id },
        data: { isImportant },
    })
}

export async function deleteEvent(id: number) {
    return prisma.calendarEvent.delete({
        where: { id },
    })
}

export async function globalSearch(query: string) {
    const students = await prisma.student.findMany({
        where: {
            OR: [
                { firstName: { contains: query } },
                { lastName: { contains: query } },
                { uid: { contains: query } },
            ],
        },
        take: 5,
        select: { id: true, firstName: true, lastName: true, uid: true, photo: true }
    })

    const teachers = await prisma.teacher.findMany({
        where: {
            name: { contains: query },
        },
        take: 3,
        select: { id: true, name: true, phone: true }
    })

    return { students, teachers }
}

// ==================== نظام المراجعة - REVIEW SESSIONS ====================

export async function getReviewSessionsByStudent(studentId: number) {
    return prisma.reviewSession.findMany({
        where: { studentId },
        orderBy: { scheduledFor: 'desc' },
    })
}

export async function getPendingReviewSessions(studentId: number) {
    return prisma.reviewSession.findMany({
        where: {
            studentId,
            isCompleted: false,
        },
        orderBy: { scheduledFor: 'asc' },
    })
}

export async function createReviewSession(data: {
    scheduledFor: string
    surah: string
    toSurah?: string
    fromAyah?: number
    toAyah?: number
    hizb?: string
    toHizb?: string
    notes?: string
    studentId: number
}) {
    const rec = await prisma.reviewSession.create({
        data: { ...data, scheduledFor: new Date(data.scheduledFor) },
    })
    try {
        await supabase.from('review_sessions').upsert({
            id: rec.id, student_id: rec.studentId,
            scheduled_for: rec.scheduledFor, date: rec.date,
            surah: rec.surah, to_surah: rec.toSurah ?? null,
            from_ayah: rec.fromAyah ?? null, to_ayah: rec.toAyah ?? null,
            hizb: rec.hizb ?? null, to_hizb: rec.toHizb ?? null,
            notes: rec.notes ?? null, is_completed: rec.isCompleted,
            quality: rec.quality ?? null, created_at: rec.createdAt,
        }, { onConflict: 'id' })
    } catch (e: any) { logToMain(`[Supabase] createReviewSession error: ${e.message}`) }
    return rec
}

export async function updateReviewSession(id: number, data: {
    scheduledFor?: string
    surah?: string
    toSurah?: string
    fromAyah?: number
    toAyah?: number
    hizb?: string
    toHizb?: string
    quality?: number
    notes?: string
    isCompleted?: boolean
}) {
    const rec = await prisma.reviewSession.update({
        where: { id },
        data: { ...data, scheduledFor: data.scheduledFor ? new Date(data.scheduledFor) : undefined },
    })
    try {
        await supabase.from('review_sessions').upsert({
            id: rec.id, student_id: rec.studentId,
            scheduled_for: rec.scheduledFor, date: rec.date,
            surah: rec.surah, to_surah: rec.toSurah ?? null,
            from_ayah: rec.fromAyah ?? null, to_ayah: rec.toAyah ?? null,
            hizb: rec.hizb ?? null, to_hizb: rec.toHizb ?? null,
            notes: rec.notes ?? null, is_completed: rec.isCompleted,
            quality: rec.quality ?? null,
        }, { onConflict: 'id' })
    } catch (e: any) { logToMain(`[Supabase] updateReviewSession error: ${e.message}`) }
    return rec
}

export async function completeReviewSession(
    id: number,
    quality: number,
    notes?: string,
    portion?: {
        surah?: string
        toSurah?: string
        fromAyah?: number
        toAyah?: number
        hizb?: string
        toHizb?: string
    }
) {
    const rec = await prisma.reviewSession.update({
        where: { id },
        data: {
            isCompleted: true, quality, notes, date: new Date(),
            surah: portion?.surah, toSurah: portion?.toSurah,
            fromAyah: portion?.fromAyah, toAyah: portion?.toAyah,
            hizb: portion?.hizb, toHizb: portion?.toHizb
        },
    })
    try {
        await supabase.from('review_sessions').upsert({
            id: rec.id, student_id: rec.studentId,
            scheduled_for: rec.scheduledFor, date: rec.date,
            surah: rec.surah ?? null, to_surah: rec.toSurah ?? null,
            from_ayah: rec.fromAyah ?? null, to_ayah: rec.toAyah ?? null,
            hizb: rec.hizb ?? null, to_hizb: rec.toHizb ?? null,
            notes: rec.notes ?? null, is_completed: rec.isCompleted,
            quality: rec.quality ?? null,
        }, { onConflict: 'id' })
    } catch (e: any) { logToMain(`[Supabase] completeReviewSession error: ${e.message}`) }
    return rec
}

export async function deleteReviewSession(id: number) {
    const deleted = await prisma.reviewSession.delete({ where: { id } })
    try { await supabase.from('review_sessions').delete().eq('id', id) } catch (e: any) { logToMain(`[Supabase] deleteReviewSession error: ${e.message}`) }
    return deleted
}

// Generate smart review schedule based on spaced repetition
export async function generateReviewSchedule(studentId: number, surah: string, hizb?: string) {
    const intervals = [1, 3, 7, 14, 30, 90] // Days
    const baseDate = new Date()

    const sessions = intervals.map((days, index) => {
        const scheduledFor = new Date(baseDate)
        scheduledFor.setDate(scheduledFor.getDate() + days)

        return {
            scheduledFor,
            surah,
            hizb,
            studentId,
        }
    })

    return prisma.reviewSession.createMany({
        data: sessions,
    })
}

// ==================== الأهداف اليومية - DAILY GOALS ====================

export async function getDailyGoalsByStudent(studentId: number) {
    return prisma.dailyGoal.findMany({
        where: { studentId },
        orderBy: { date: 'desc' },
        take: 30, // Last 30 days
    })
}

export async function getTodayGoal(studentId: number) {
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    return prisma.dailyGoal.findUnique({
        where: {
            studentId_date: {
                studentId,
                date: today,
            },
        },
    })
}

export async function createDailyGoal(data: {
    date: string
    targetType: string
    targetAmount: number
    studentId: number
}) {
    return prisma.dailyGoal.create({
        data: {
            ...data,
            date: new Date(data.date),
        },
    })
}

export async function updateDailyGoal(id: number, data: {
    targetType?: string
    targetAmount?: number
    achievedAmount?: number
    isCompleted?: boolean
}) {
    // Auto-complete if achieved >= target
    const goal = await prisma.dailyGoal.findUnique({ where: { id } })
    if (goal && data.achievedAmount !== undefined) {
        const target = data.targetAmount ?? goal.targetAmount
        if (data.achievedAmount >= target) {
            data.isCompleted = true
        }
    }

    return prisma.dailyGoal.update({
        where: { id },
        data,
    })
}

export async function updateGoalProgress(id: number, achievedAmount: number) {
    const goal = await prisma.dailyGoal.findUnique({ where: { id } })
    if (!goal) return null

    return prisma.dailyGoal.update({
        where: { id },
        data: {
            achievedAmount,
            isCompleted: achievedAmount >= goal.targetAmount,
        },
    })
}

export async function getGoalStreak(studentId: number) {
    const goals = await prisma.dailyGoal.findMany({
        where: { studentId, isCompleted: true },
        orderBy: { date: 'desc' },
    })

    let streak = 0
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    for (let i = 0; i < goals.length; i++) {
        const expectedDate = new Date(today)
        expectedDate.setDate(expectedDate.getDate() - i)
        expectedDate.setHours(0, 0, 0, 0)

        const goalDate = new Date(goals[i].date)
        goalDate.setHours(0, 0, 0, 0)

        if (goalDate.getTime() === expectedDate.getTime()) {
            streak++
        } else {
            break
        }
    }

    return streak
}

export async function deleteDailyGoal(id: number) {
    return prisma.dailyGoal.delete({
        where: { id },
    })
}

export async function getCompletedReviewSessions(studentId: number) {
    return prisma.reviewSession.findMany({
        where: { studentId, isCompleted: true },
        orderBy: { date: 'desc' },
        take: 50,
    })
}

// ==================== الإنجازات - ACHIEVEMENTS ====================

export async function getAchievementsByStudent(studentId: number) {
    return prisma.achievement.findMany({
        where: { studentId },
        orderBy: { earnedAt: 'desc' },
    })
}

export async function createAchievement(data: {
    type: string
    title: string
    description?: string
    icon?: string
    points: number
    studentId: number
}) {
    // First create the achievement
    const achievement = await prisma.achievement.create({
        data,
    })

    // Then update student's total points
    await prisma.student.update({
        where: { id: data.studentId },
        data: {
            totalPoints: { increment: data.points },
        },
    })

    return achievement
}

export async function checkAndAwardAchievements(studentId: number) {
    const achievements: any[] = []

    // Get student data
    const student = await prisma.student.findUnique({
        where: { id: studentId },
        include: {
            memorization: true,
            dailyGoals: { where: { isCompleted: true } },
            achievements: true,
        },
    })

    if (!student) return achievements

    const existingTypes = student.achievements.map((a: { type: string }) => a.type)

    // Check for first hizb completion
    const completedHizbs = new Set(student.memorization.filter((m: { isCompleted: boolean }) => m.isCompleted).map((m: { hizb?: string | null }) => m.hizb))
    if (completedHizbs.size >= 1 && !existingTypes.includes('first_hizb')) {
        achievements.push(await createAchievement({
            type: 'first_hizb',
            title: 'الحزب الأول',
            description: 'أتممت حفظ أول حزب من القرآن الكريم',
            icon: '🌟',
            points: 100,
            studentId,
        }))
    }

    // Check for 7-day streak
    const streak = await getGoalStreak(studentId)
    if (streak >= 7 && !existingTypes.includes('streak_7')) {
        achievements.push(await createAchievement({
            type: 'streak_7',
            title: 'أسبوع من الالتزام',
            description: 'حققت أهدافك اليومية لمدة 7 أيام متتالية',
            icon: '🔥',
            points: 50,
            studentId,
        }))
    }

    // Check for 30-day streak
    if (streak >= 30 && !existingTypes.includes('streak_30')) {
        achievements.push(await createAchievement({
            type: 'streak_30',
            title: 'شهر من الالتزام',
            description: 'حققت أهدافك اليومية لمدة 30 يوماً متتالياً',
            icon: '🏆',
            points: 200,
            studentId,
        }))
    }

    return achievements
}

// ==================== سجل التلاوة - RECITATION LOG ====================

export async function getRecitationLogsByStudent(studentId: number) {
    return prisma.recitationLog.findMany({
        where: { studentId },
        include: { errors: true },
        orderBy: { date: 'desc' },
    })
}

export async function createRecitationLog(data: {
    duration: number
    surah: string
    toSurah?: string
    fromAyah?: number
    toAyah?: number
    evaluation?: string
    notes?: string
    studentId: number
    errors?: Array<{
        surah: string
        ayah: number
        errorType: string
        description?: string
    }>
}) {
    const { errors, ...logData } = data

    return prisma.recitationLog.create({
        data: {
            ...logData,
            errors: errors ? {
                create: errors,
            } : undefined,
        },
        include: { errors: true },
    })
}

export async function updateRecitationLog(id: number, data: {
    duration?: number
    evaluation?: string
    notes?: string
}) {
    return prisma.recitationLog.update({
        where: { id },
        data,
    })
}

export async function deleteRecitationLog(id: number) {
    return prisma.recitationLog.delete({
        where: { id },
    })
}

// ==================== أخطاء التلاوة - RECITATION ERRORS ====================

export async function addRecitationError(data: {
    surah: string
    ayah: number
    errorType: string
    description?: string
    recitationId: number
}) {
    return prisma.recitationError.create({
        data,
    })
}

export async function resolveRecitationError(id: number) {
    return prisma.recitationError.update({
        where: { id },
        data: { isResolved: true },
    })
}

export async function getCommonErrors(studentId: number) {
    const logs = await prisma.recitationLog.findMany({
        where: { studentId },
        include: { errors: true },
    })

    const errorMap = new Map<string, number>()
    logs.forEach((log: { errors: Array<{ surah: string; ayah: number }> }) => {
        log.errors.forEach((error: { surah: string; ayah: number }) => {
            const key = `${error.surah}:${error.ayah}`
            errorMap.set(key, (errorMap.get(key) || 0) + 1)
        })
    })

    return Array.from(errorMap.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10)
        .map(([key, count]) => {
            const [surah, ayah] = key.split(':')
            return { surah, ayah: parseInt(ayah), count }
        })
}

// ==================== إحصائيات الحفظ - MEMORIZATION STATISTICS ====================

export async function getMemorizationStats(studentId: number) {
    const [memorization, reviews, goals, recitations] = await Promise.all([
        prisma.memorization.findMany({ where: { studentId } }),
        prisma.reviewSession.findMany({ where: { studentId } }),
        prisma.dailyGoal.findMany({ where: { studentId } }),
        prisma.recitationLog.findMany({ where: { studentId } }),
    ])

    // Calculate total pages memorized
    const totalPages = memorization.reduce((sum: number, m: { pages?: number | null }) => sum + (m.pages || 0), 0)

    // Calculate completion rate
    const completedCount = memorization.filter((m: { isCompleted: boolean }) => m.isCompleted).length
    const completionRate = memorization.length > 0
        ? Math.round((completedCount / memorization.length) * 100)
        : 0

    // Calculate review quality average
    const completedReviews = reviews.filter((r: { isCompleted: boolean; quality?: number | null }) => r.isCompleted && r.quality)
    const avgReviewQuality = completedReviews.length > 0
        ? completedReviews.reduce((sum: number, r: { quality?: number | null }) => sum + (r.quality || 0), 0) / completedReviews.length
        : 0

    // Calculate goal achievement rate
    const completedGoals = goals.filter((g: { isCompleted: boolean }) => g.isCompleted).length
    const goalAchievementRate = goals.length > 0
        ? Math.round((completedGoals / goals.length) * 100)
        : 0

    // Calculate total recitation time
    const totalRecitationMinutes = recitations.reduce((sum: number, r: { duration: number }) => sum + r.duration, 0)

    // Get weekly progress (last 7 days)
    const weekAgo = new Date()
    weekAgo.setDate(weekAgo.getDate() - 7)
    const weeklyMemorization = memorization.filter((m: { createdAt: Date }) => new Date(m.createdAt) >= weekAgo)
    const weeklyPages = weeklyMemorization.reduce((sum: number, m: { pages?: number | null }) => sum + (m.pages || 0), 0)

    return {
        totalPages,
        completedCount,
        completionRate,
        avgReviewQuality: Math.round(avgReviewQuality * 10) / 10,
        goalAchievementRate,
        totalRecitationMinutes,
        weeklyPages,
        streak: await getGoalStreak(studentId),
    }
}

// Get leaderboard
export async function getLeaderboard(limit: number = 10) {
    return prisma.student.findMany({
        orderBy: { totalPoints: 'desc' },
        take: limit,
        select: {
            id: true,
            firstName: true,
            lastName: true,
            photo: true,
            totalPoints: true,
        },
    })
}

export async function pullGroupFromSupabase(groupId: number): Promise<{ pulledStudents: number; pushedStudents: number; memorization: number; attendance: number; reviews: number }> {
    let pulledStudents = 0, pushedStudents = 0, memCount = 0, attCount = 0, revCount = 0

    try {
        logToMain(`[Sync] Starting bi-directional sync for Group ${groupId}`)

        // 1. Get all student assignments for this group from Supabase
        const { data: supaJunctions, error: junctionErr } = await supabase
            .from('student_groups')
            .select('student_id')
            .eq('group_id', groupId)

        if (junctionErr) throw junctionErr
        const supaStudentIds = (supaJunctions || []).map(j => j.student_id)

        // 2. DOWNLOAD: Fetch students from Supabase and upsert locally
        if (supaStudentIds.length > 0) {
            const { data: supaStudents, error: studErr } = await supabase
                .from('students')
                .select('*')
                .in('id', supaStudentIds)

            if (studErr) throw studErr

            for (const s of (supaStudents || [])) {
                try {
                    // Update or Create Student locally
                    await prisma.student.upsert({
                        where: { id: s.id },
                        update: {
                            firstName: s.first_name, lastName: s.last_name,
                            uid: s.uid, phone: s.phone, address: s.address, guardian: s.guardian,
                            photo: s.photo, parentEmail: s.parent_email, parentUid: s.parent_id,
                            enrolledAt: s.enrolled_at ? new Date(s.enrolled_at) : undefined,
                            totalPoints: s.total_points || 0
                        },
                        create: {
                            id: s.id, firstName: s.first_name, lastName: s.last_name,
                            uid: s.uid, phone: s.phone, address: s.address, guardian: s.guardian,
                            photo: s.photo, parentEmail: s.parent_email, parentUid: s.parent_id,
                            enrolledAt: s.enrolled_at ? new Date(s.enrolled_at) : undefined,
                            totalPoints: s.total_points || 0
                        }
                    })
                    // Ensure they are in the group locally
                    await prisma.studentGroup.upsert({
                        where: { studentId_groupId: { studentId: s.id, groupId } },
                        update: {},
                        create: { studentId: s.id, groupId }
                    })
                    pulledStudents++
                } catch (e: any) { logToMain(`[Sync] Local upsert error for student ${s.id}: ${e.message}`) }
            }
        }

        // 3. UPLOAD: Find local students in this group and push to Supabase if missing
        const localJunctions = await prisma.studentGroup.findMany({ where: { groupId }, include: { student: true } })
        for (const lj of localJunctions) {
            const s = lj.student
            // If student is local and has an ID but wasn't in the Supabase group list, push them
            // We use upsert anyway to be safe and update any changes from desktop to cloud
            try {
                const { error: pushErr } = await supabase.from('students').upsert({
                    id: s.id, uid: s.uid, first_name: s.firstName, last_name: s.lastName,
                    birth_date: s.birthDate, phone: s.phone, address: s.address, guardian: s.guardian,
                    photo: s.photo, parent_email: s.parentEmail, parent_id: s.parentUid,
                    link_code: s.linkCode, enrolled_at: s.enrolledAt, total_points: s.totalPoints,
                    updated_at: s.updatedAt
                }, { onConflict: 'id' })

                if (pushErr) {
                    logToMain(`[Sync] Error pushing student ${s.id}: ${pushErr.message}`)
                } else {
                    // Also ensure junction exists in Supabase
                    await supabase.from('student_groups').upsert({ student_id: s.id, group_id: groupId }, { onConflict: 'student_id,group_id' })
                    if (!supaStudentIds.includes(s.id)) pushedStudents++
                }
            } catch (e: any) { logToMain(`[Sync] Push exception for student ${s.id}: ${e.message}`) }
        }

        // 4. SYNC DATA (Memorization, Attendance, Reviews) for ALL students now in group
        const finalStudents = await prisma.studentGroup.findMany({ where: { groupId }, select: { studentId: true } })
        const studentIds = finalStudents.map((fs: any) => fs.studentId)

        if (studentIds.length > 0) {
            // -- Memorization --
            const { data: memRows } = await supabase.from('memorization').select('*').in('student_id', studentIds)
            for (const row of (memRows || [])) {
                try {
                    const rowDate = new Date(row.date || row.created_at)
                    const dayStart = new Date(rowDate); dayStart.setHours(0, 0, 0, 0)
                    const dayEnd = new Date(rowDate); dayEnd.setHours(23, 59, 59, 999)
                    const existing = await prisma.memorization.findFirst({
                        where: { studentId: row.student_id, surah: row.surah, date: { gte: dayStart, lte: dayEnd } }
                    })
                    const memData = {
                        studentId: row.student_id, surah: row.surah, toSurah: row.to_surah ?? undefined,
                        fromAyah: row.from_ayah ?? undefined, toAyah: row.to_ayah ?? undefined,
                        hizb: row.hizb ?? undefined, toHizb: row.to_hizb ?? undefined,
                        pages: row.pages ?? undefined, isCompleted: row.is_completed ?? false,
                        date: rowDate, evaluation: row.evaluation ?? undefined, notes: row.notes ?? undefined,
                        type: row.type ?? 'memorization',
                    }
                    if (existing) await prisma.memorization.update({ where: { id: existing.id }, data: memData })
                    else await prisma.memorization.create({ data: memData })
                    memCount++
                } catch (e: any) { /* silent */ }
            }

            // -- Attendance --
            const { data: attData1 } = await supabase.from('attendance').select('*').in('student_id', studentIds)
            const { data: attData2 } = await supabase.from('attendances').select('*').in('student_id', studentIds)
            const attMap = new Map<string, any>()
            const mergeAtt = (rows: any[]) => {
                for (const r of (rows || [])) {
                    const d = new Date(r.date).toISOString().split('T')[0]
                    attMap.set(`${r.student_id}_${d}`, r)
                }
            }
            mergeAtt(attData1 || []); mergeAtt(attData2 || [])
            for (const row of Array.from(attMap.values())) {
                try {
                    const rowDate = new Date(row.date)
                    const dayStart = new Date(rowDate); dayStart.setHours(0, 0, 0, 0)
                    const dayEnd = new Date(rowDate); dayEnd.setHours(23, 59, 59, 999)
                    const existing = await prisma.attendance.findFirst({
                        where: { studentId: row.student_id, date: { gte: dayStart, lte: dayEnd } }
                    })
                    if (existing) await prisma.attendance.update({ where: { id: existing.id }, data: { status: row.status, reason: row.reason ?? undefined } })
                    else await prisma.attendance.create({ data: { studentId: row.student_id, date: rowDate, status: row.status, reason: row.reason ?? undefined } })
                    attCount++
                } catch (e: any) { /* silent */ }
            }

            // -- Reviews --
            const { data: revRows } = await supabase.from('review_sessions').select('*').in('student_id', studentIds)
            for (const row of (revRows || [])) {
                try {
                    const schedDate = new Date(row.scheduled_for)
                    const dayStart = new Date(schedDate); dayStart.setHours(0, 0, 0, 0)
                    const dayEnd = new Date(schedDate); dayEnd.setHours(23, 59, 59, 999)
                    const existing = await prisma.reviewSession.findFirst({
                        where: { studentId: row.student_id, surah: row.surah || 'غير محدد', scheduledFor: { gte: dayStart, lte: dayEnd } }
                    })
                    const revData = {
                        studentId: row.student_id, scheduledFor: schedDate, date: row.date ? new Date(row.date) : undefined,
                        surah: row.surah ?? 'غير محدد', toSurah: row.to_surah ?? undefined,
                        fromAyah: row.from_ayah ?? undefined, toAyah: row.to_ayah ?? undefined,
                        hizb: row.hizb ?? undefined, toHizb: row.to_hizb ?? undefined,
                        notes: row.notes ?? undefined, isCompleted: row.is_completed ?? false, quality: row.quality ?? undefined,
                    }
                    if (existing) await prisma.reviewSession.update({ where: { id: existing.id }, data: revData })
                    else await prisma.reviewSession.create({ data: revData })
                    revCount++
                } catch (e: any) { /* silent */ }
            }
        }

        logToMain(`[Sync] Group ${groupId} Bi-Sync complete: pushed=${pushedStudents}, pulled=${pulledStudents}, mem=${memCount}, att=${attCount}, rev=${revCount}`)
    } catch (error: any) {
        logToMain(`[Sync] CRITICAL SYNC ERROR for Group ${groupId}: ${error.message}`)
        throw error
    }

    return { pulledStudents, pushedStudents, memorization: memCount, attendance: attCount, reviews: revCount }
}

export async function syncAllStudentsAndTeachers() {
    logToMain('[Sync] Starting full student and teacher sync...')
    try {
        // 1. Sync all Students
        const students = await prisma.student.findMany()
        if (students.length > 0) {
            const { error: stuError } = await supabase.from('students').upsert(
                students.map((s: any) => ({
                    id: s.id,
                    uid: s.uid,
                    first_name: s.firstName,
                    last_name: s.lastName,
                    birth_date: s.birthDate,
                    phone: s.phone,
                    address: s.address,
                    guardian: s.guardian,
                    photo: s.photo,
                    parent_email: s.parentEmail,
                    parent_id: s.parentUid,
                    link_code: s.linkCode,
                    enrolled_at: s.enrolledAt,
                    total_points: s.totalPoints,
                    updated_at: s.updatedAt
                })),
                { onConflict: 'id' }
            )
            if (stuError) logToMain(`[Sync] Error syncing all students: ${stuError.message}`)
        }

        // 2. Sync all Teachers
        const teachers = await prisma.teacher.findMany()
        if (teachers.length > 0) {
            const { error: teaError } = await supabase.from('teachers').upsert(
                teachers.map((t: any) => ({
                    id: t.id,
                    name: t.name,
                    email: t.email,
                    phone: t.phone,
                    specialty: t.specialty,
                    created_at: t.createdAt
                })),
                { onConflict: 'id' }
            )
            if (teaError) logToMain(`[Sync] Error syncing all teachers: ${teaError.message}`)
        }

        logToMain(`[Sync] Full student (${students.length}) and teacher (${teachers.length}) sync complete.`)
    } catch (e: any) {
        logToMain(`[Sync] Exception in syncAllStudentsAndTeachers: ${e.message}`)
    }
}

export async function syncAllGroupsBasicInfo() {
    logToMain('[Sync] Starting group basic info sync...')
    try {
        const groups = await prisma.group.findMany()
        if (groups.length > 0) {
            const { error } = await supabase.from('groups').upsert(
                groups.map((g: any) => ({
                    id: g.id,
                    name: g.name,
                    subject: g.subject ?? null,
                    schedule: g.schedule ?? null,
                    teacher_id: g.teacherId ?? null,
                    created_at: g.createdAt
                })),
                { onConflict: 'id' }
            )
            if (error) logToMain(`[Sync] Error syncing groups basic info: ${error.message}`)
        }
        logToMain(`[Sync] Group basic info (${groups.length}) sync complete.`)
    } catch (e: any) {
        logToMain(`[Sync] Exception in syncAllGroupsBasicInfo: ${e.message}`)
    }
}

export async function syncAllGroups() {
    logToMain(`[Sync] Starting syncAllGroups...`)
    try {
        // Sync School Settings first
        await syncSchoolSettings();

        // Sync all students and teachers first to ensure they exist for group junctions
        await syncAllStudentsAndTeachers();

        // Sync group metadata (names, teacher IDs)
        await syncAllGroupsBasicInfo();

        const groups = await prisma.group.findMany({ select: { id: true } })
        let successCount = 0
        let failCount = 0
        for (const g of groups) {
            try {
                await pullGroupFromSupabase(g.id)
                successCount++
            } catch (e: any) {
                logToMain(`[Sync] syncAllGroups failed for group ${g.id}: ${e.message}`)
                failCount++
            }
        }
        logToMain(`[Sync] syncAllGroups completed. Success: ${successCount}, Failed: ${failCount}`)
        return { success: successCount, failed: failCount }
    } catch (error: any) {
        logToMain(`[Sync] CRITICAL ERROR in syncAllGroups: ${error.message}`)
        return { success: 0, failed: 0 }
    }
}

export async function triggerManualSync() {
    logToMain('[Sync] Manual Sync explicitly triggered by user...')
    return await syncAllGroups()
}

export default prisma
