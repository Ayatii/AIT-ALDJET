import { app, BrowserWindow, ipcMain, protocol, Menu, dialog } from 'electron';
import * as path from 'path';
import * as fs from 'fs';
import * as db from './database';

// Simple logger for production
function logToFile(message: string) {
    try {
        if (app && app.isReady()) {
            const userDataPath = app.getPath('userData');
            const logPath = path.join(userDataPath, 'app.log');
            const timestamp = new Date().toISOString();
            fs.appendFileSync(logPath, `[${timestamp}] ${message}\n`);
        } else {
            console.log(`[Main] ${message}`);
        }
    } catch (e) {
        console.error('Logging failed:', e);
    }
}

logToFile('App starting...');

// Migration logic for app name change
function migrateOldData() {
    try {
        const appData = app.getPath('appData');
        const oldName = 'Quran School Manager';
        const newName = 'المدرسة الطاهرية';
        const oldPath = path.join(appData, oldName);
        const newPath = path.join(appData, newName);

        if (fs.existsSync(oldPath) && oldPath !== newPath) {
            logToFile(`Checking for migration from ${oldPath} to ${newPath}...`);
            const oldDb = path.join(oldPath, 'quran_school.db');
            const newDb = path.join(newPath, 'quran_school.db');

            // Only migrate if new DB doesn't exist or is tiny (fresh)
            if (fs.existsSync(oldDb) && (!fs.existsSync(newDb) || fs.statSync(newDb).size < 50000)) {
                logToFile('Old database found. Migrating data...');

                if (!fs.existsSync(newPath)) {
                    fs.mkdirSync(newPath, { recursive: true });
                }

                // Copy database
                fs.copyFileSync(oldDb, newDb);
                logToFile('Database migrated successfully.');

                // Copy students media folder
                const oldMedia = path.join(oldPath, 'students');
                const newMedia = path.join(newPath, 'students');
                if (fs.existsSync(oldMedia)) {
                    logToFile('Migrating student media...');
                    // Simple recursive copy (shell command for reliability on Windows)
                    const { execSync } = require('child_process');
                    try {
                        execSync(`xcopy /E /I /Y "${oldMedia}" "${newMedia}"`);
                        logToFile('Student media migrated successfully.');
                    } catch (mediaErr: any) {
                        logToFile(`Media migration warning: ${mediaErr.message}`);
                    }
                }
            } else {
                logToFile('Migration skipped (No old data or new data already exists).');
            }
        }
    } catch (err: any) {
        logToFile(`Migration error: ${err.message}`);
    }
}

let mainWindow: BrowserWindow | null = null;

function createWindow() {
    const isDev = !app.isPackaged;

    mainWindow = new BrowserWindow({
        width: 1400,
        height: 900,
        minWidth: 1024,
        minHeight: 700,
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true,
            preload: path.join(__dirname, 'preload.js'),
        },
        icon: isDev
            ? path.join(process.cwd(), 'public', 'logo.png')
            : path.join(__dirname, '../renderer/logo.png'),
        title: 'المدرسة الطاهرية',
        titleBarStyle: 'default',
        show: false,
    });

    if (isDev) {
        mainWindow.loadURL('http://localhost:5173');
        mainWindow.webContents.openDevTools();
    } else {
        mainWindow.loadFile(path.join(__dirname, '../renderer/index.html'));
    }

    mainWindow.once('ready-to-show', () => {
        mainWindow?.show();
    });

    mainWindow.on('closed', () => {
        mainWindow = null;
    });
}

app.whenReady().then(() => {
    migrateOldData();
    // Remove default menu bar
    Menu.setApplicationMenu(null);
    // Register custom protocol for local files
    protocol.registerFileProtocol('app-data', (request: any, callback: any) => {
        const url = request.url.replace('app-data://', '');
        const decodedUrl = decodeURIComponent(url);
        const userDataPath = app.getPath('userData');
        try {
            return callback(path.join(userDataPath, decodedUrl));
        } catch (error) {
            console.error('Failed to register protocol', error);
        }
    });

    // Initialize Database in Production
    if (app.isPackaged) {
        const userDataPath = app.getPath('userData');
        const dbPath = path.join(userDataPath, 'quran_school.db');
        const templateDbPath = path.join((process as any).resourcesPath, 'prisma', 'quran_school.db');

        const initializeFreshDb = () => {
            try {
                if (fs.existsSync(templateDbPath)) {
                    // Create backup if old db exists
                    if (fs.existsSync(dbPath)) {
                        const backupPath = `${dbPath}.bak_${Date.now()}`;
                        fs.renameSync(dbPath, backupPath);
                        logToFile(`Old database backed up to: ${backupPath}`);
                    }
                    fs.copyFileSync(templateDbPath, dbPath);
                    logToFile('Database initialized/reset from template');
                } else {
                    logToFile(`CRITICAL: Template database not found at: ${templateDbPath}`);
                }
            } catch (err: any) {
                logToFile(`Error during DB initialization: ${err.message}`);
            }
        };

        if (!fs.existsSync(dbPath)) {
            logToFile('No database found. Initializing fresh...');
            initializeFreshDb();
        } else {
            // Check if DB is old/missing tables (Forced Reset based on user request)
            // In a real scenario, we might check version, but here we fulfill "Reset as New"
            // or fix the missing SchoolSettings issue.
            logToFile('Database exists. Checking integrity...');
            // Simple check: if it's the first run after this fix, we could reset.
            // For this specific v1.4 build, we will force a reset if SchoolSettings is missing
            // (handled via the try-catch in database initialization or just force once)

            // To be safe and fulfill "reset", we can look for a "reset_done" file
            const resetFlag = path.join(userDataPath, '.reset_v2_0_done');
            if (!fs.existsSync(resetFlag)) {
                logToFile('Forcing v1.4 reset as requested...');
                initializeFreshDb();
                fs.writeFileSync(resetFlag, 'done');
            }
        }
    }

    // Register IPC handlers
    logToFile('Registering db:download_student_file handler...');
    ipcMain.handle('db:download_student_file', async (_event: any, sourcePath: string, fileName: string) => {
        try {
            const { filePath } = await dialog.showSaveDialog(mainWindow!, {
                title: 'حفظ الملف',
                defaultPath: fileName,
                buttonLabel: 'حفظ'
            });

            if (filePath && fs.existsSync(sourcePath)) {
                fs.copyFileSync(sourcePath, filePath);
                return true;
            }
            return false;
        } catch (error) {
            console.error('Download error:', error);
            throw error;
        }
    });

    ipcMain.handle('dialog:selectFile', async () => {
        const { canceled, filePaths } = await dialog.showOpenDialog(mainWindow!, {
            properties: ['openFile']
        });
        if (canceled) {
            return null;
        } else {
            return filePaths[0];
        }
    });

    ipcMain.handle('app:openFile', async (_event, filePath: string) => {
        const { shell } = require('electron');
        try {
            await shell.openPath(filePath);
            return true;
        } catch (error) {
            console.error('Error opening file:', error);
            return false;
        }
    });

    createWindow();

    // ✅ مزامنة تلقائية مع Supabase عند بدء التشغيل (في الخلفية)
    setTimeout(async () => {
        try {
            const electron = require('electron');
            const appRef = electron.app || (electron.remote && electron.remote.app);
            const isDev = !appRef || !appRef.isPackaged;
            const currentDbPath = isDev
                ? path.join(process.cwd(), 'prisma', 'quran_school.db')
                : path.join(appRef.getPath('userData'), 'quran_school.db')

            logToFile(`[Sync] Starting background sync to Supabase (Database: ${currentDbPath})...`);
            // eslint-disable-next-line @typescript-eslint/no-var-requires
            const { supabase } = require('./supabase') as typeof import('./supabase');
            const p = db.prisma;

            const chunk = (arr: any[], n: number) => {
                const r: any[][] = [];
                for (let i = 0; i < arr.length; i += n) r.push(arr.slice(i, i + n));
                return r;
            };

            const toLocalString = (d: any) => {
                if (!d) return null;
                const date = new Date(d);
                return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
            };

            // Sync students
            const students = await p.student.findMany();
            for (const batch of chunk(students, 50)) {
                await supabase.from('students').upsert(
                    batch.map((s: any) => ({
                        id: s.id, uid: s.uid, first_name: s.firstName, last_name: s.lastName,
                        birth_date: s.birthDate, phone: s.phone, address: s.address,
                        guardian: s.guardian, photo: s.photo, parent_email: s.parentEmail,
                        parent_id: s.parentUid, link_code: s.linkCode,
                        enrolled_at: s.enrolledAt, total_points: s.totalPoints,
                        updated_at: s.updatedAt, created_at: s.createdAt
                    })),
                    { onConflict: 'id' }
                );
            }

            // Sync teachers
            const teachers = await p.teacher.findMany();
            for (const batch of chunk(teachers, 50)) {
                await supabase.from('teachers').upsert(
                    batch.map((t: any) => ({
                        id: t.id, name: t.name, email: t.email,
                        phone: t.phone, specialty: t.specialty, created_at: t.createdAt
                    })),
                    { onConflict: 'id' }
                );
            }

            // Sync groups
            const groups = await p.group.findMany();
            for (const batch of chunk(groups, 50)) {
                await supabase.from('groups').upsert(
                    batch.map((g: any) => ({
                        id: g.id, name: g.name, subject: g.subject ?? null,
                        schedule: g.schedule ?? null, teacher_id: g.teacherId ?? null,
                        created_at: g.createdAt
                    })),
                    { onConflict: 'id' }
                );
            }

            // Sync memorization
            const mems = await p.memorization.findMany();
            for (const batch of chunk(mems, 50)) {
                await supabase.from('memorization').upsert(
                    batch.map((m: any) => ({
                        id: m.id, student_id: m.studentId, surah: m.surah,
                        to_surah: m.toSurah ?? null, from_ayah: m.fromAyah ?? null,
                        to_ayah: m.toAyah ?? null, hizb: m.hizb ?? null,
                        to_hizb: m.toHizb ?? null, pages: m.pages ?? null,
                        is_completed: m.isCompleted,
                        date: toLocalString(m.date),
                        start_date: toLocalString(m.startDate),
                        end_date: toLocalString(m.endDate),
                        evaluation: m.evaluation ?? null, notes: m.notes ?? null,
                        type: m.type ?? 'memorization', created_at: m.createdAt,
                    })),
                    { onConflict: 'id' }
                );
            }

            // Sync attendance
            const atts = await p.attendance.findMany();
            for (const batch of chunk(atts, 100)) {
                await supabase.from('attendance').upsert(
                    batch.map((a: any) => ({
                        id: a.id, student_id: a.studentId,
                        date: toLocalString(a.date),
                        status: a.status, reason: a.reason ?? null,
                    })),
                    { onConflict: 'id' }
                );
            }

            // Sync review sessions
            const revs = await p.reviewSession.findMany();
            for (const batch of chunk(revs, 50)) {
                await supabase.from('review_sessions').upsert(
                    batch.map((r: any) => ({
                        id: r.id, student_id: r.studentId,
                        scheduled_for: toLocalString(r.scheduledFor),
                        date: toLocalString(r.date),
                        surah: r.surah, to_surah: r.toSurah ?? null,
                        from_ayah: r.fromAyah ?? null, to_ayah: r.toAyah ?? null,
                        hizb: r.hizb ?? null, to_hizb: r.toHizb ?? null,
                        notes: r.notes ?? null, is_completed: r.isCompleted,
                        quality: r.quality ?? null, created_at: r.createdAt,
                    })),
                    { onConflict: 'id' }
                );
            }

            await p.$disconnect();
            logToFile(`[Sync] Done. mem=${mems.length} att=${atts.length} rev=${revs.length}`);
        } catch (e: any) {
            logToFile(`[Sync] Startup sync error: ${e.message}`);
        }
    }, 3000);

    // ✅ تشغيل المزامنة الشاملة دورياً كل 10 دقائق
    setInterval(async () => {
        logToFile('[Sync] Running periodic auto-sync (syncAllGroups)...');
        await db.syncAllGroups();
    }, 10 * 60 * 1000); // 10 minutes

    // ✅ استماع للتغييرات الفورية من Supabase (Realtime) للتبليغ عن أي إضافة للموبايل
    try {
        logToFile('[Sync] Subscribing to Supabase Realtime changes...');
        // eslint-disable-next-line @typescript-eslint/no-var-requires
        const { supabase } = require('./supabase') as typeof import('./supabase');

        // Debounce mechanism to prevent spamming syncAllGroups
        let syncTimeout: NodeJS.Timeout | null = null;

        supabase.channel('custom-all-channel')
            .on(
                'postgres_changes',
                { event: '*', schema: 'public' },
                (payload) => {
                    logToFile(`[Realtime] Detected change in table: ${payload.table}`);
                    if (syncTimeout) clearTimeout(syncTimeout);
                    syncTimeout = setTimeout(async () => {
                        logToFile(`[Realtime] Triggering auto-sync due to remote change...`);
                        await db.syncAllGroups();
                    }, 5000); // 5 seconds debounce
                }
            )
            .subscribe((status) => {
                logToFile(`[Realtime] Subscription status: ${status}`);
            });

    } catch (e: any) {
        logToFile(`[Realtime] Failed to subscribe: ${e.message}`);
    }
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});

app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
        createWindow();
    }
});

// ==================== IPC HANDLERS ====================

// App utilities
ipcMain.handle('get-app-path', () => {
    return app.getPath('userData');
});

ipcMain.handle('get-asset-path', (_event: any, assetName: string) => {
    return !app.isPackaged
        ? path.join(process.cwd(), 'resources', 'assets', assetName)
        : path.join((process as any).resourcesPath, 'resources', 'assets', assetName);
});

ipcMain.handle('db:readFileAsBase64', async (_event: any, filePath: string) => {
    try {
        const data = fs.readFileSync(filePath);
        const extension = path.extname(filePath).toLowerCase().replace('.', '');
        let mimeType = 'application/octet-stream';
        if (extension === 'png') mimeType = 'image/png';
        else if (extension === 'jpg' || extension === 'jpeg') mimeType = 'image/jpeg';
        else if (extension === 'pdf') mimeType = 'application/pdf';

        return `data:${mimeType};base64,${data.toString('base64')}`;
    } catch (error) {
        console.error('Error reading file as base64:', error);
        throw error;
    }
});

ipcMain.handle('db:saveStudentFile', async (_event: any, studentId: number, fileName: string, base64Data: string, type: 'photo' | 'document') => {
    try {
        const userDataPath = app.getPath('userData');
        const studentsDir = path.join(userDataPath, 'students', String(studentId), type === 'photo' ? 'profile' : 'documents');

        if (!fs.existsSync(studentsDir)) {
            fs.mkdirSync(studentsDir, { recursive: true });
        }

        const filePath = path.join(studentsDir, fileName);
        // Remove base64 prefix if present
        const data = base64Data.split(';base64,').pop() || '';
        fs.writeFileSync(filePath, data, { encoding: 'base64' });

        return filePath;
    } catch (error) {
        console.error('Error saving student file:', error);
        throw error;
    }
});

ipcMain.handle('db:deleteStudentFile', async (_event: any, filePath: string) => {
    try {
        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
            return true;
        }
        return false;
    } catch (error) {
        console.error('Error deleting student file:', error);
        throw error;
    }
});

// Students
ipcMain.handle('db:getAllStudents', async () => {
    return db.getAllStudents();
});

ipcMain.handle('db:getLatestStudentUID', async () => {
    return db.getLatestStudentUID();
});

ipcMain.handle('db:getStudentById', async (_event: any, id: number) => {
    return db.getStudentById(id);
});

ipcMain.handle('db:createStudent', async (_event: any, data: any) => {
    return db.createStudent(data);
});

ipcMain.handle('db:updateStudent', async (_event: any, id: number, data: any) => {
    return db.updateStudent(id, data);
});

ipcMain.handle('db:deleteStudent', async (_event: any, id: number) => {
    return db.deleteStudent(id);
});

ipcMain.handle('db:generateStudentLinkCode', async (_event: any, id: number) => {
    return db.generateStudentLinkCode(id);
});

// Teachers
ipcMain.handle('db:getAllTeachers', async () => {
    return db.getAllTeachers();
});

ipcMain.handle('db:getTeacherById', async (_event: any, id: number) => {
    return db.getTeacherById(id);
});

ipcMain.handle('db:createTeacher', async (_event: any, data: any) => {
    return db.createTeacher(data);
});

ipcMain.handle('db:updateTeacher', async (_event: any, id: number, data: any) => {
    return db.updateTeacher(id, data);
});

ipcMain.handle('db:deleteTeacher', async (_event: any, id: number) => {
    return db.deleteTeacher(id);
});

// Groups
ipcMain.handle('db:getAllGroups', async () => {
    return db.getAllGroups();
});

ipcMain.handle('db:getGroupById', async (_event: any, id: number) => {
    return db.getGroupById(id);
});

ipcMain.handle('db:createGroup', async (_event: any, data: any) => {
    return db.createGroup(data);
});

ipcMain.handle('db:updateGroup', async (_event: any, id: number, data: any) => {
    return db.updateGroup(id, data);
});

ipcMain.handle('db:deleteGroup', async (_event: any, id: number) => {
    return db.deleteGroup(id);
});

// Attendance
ipcMain.handle('db:getAttendanceByDate', async (_event: any, date: string) => {
    return db.getAttendanceByDate(date);
});

ipcMain.handle('db:createAttendance', async (_event: any, data: any) => {
    return db.createAttendance(data);
});

ipcMain.handle('db:updateAttendance', async (_event: any, id: number, data: any) => {
    return db.updateAttendance(id, data);
});

ipcMain.handle('db:deleteAttendance', async (_event: any, id: number) => {
    return db.deleteAttendance(id);
});

ipcMain.handle('db:bulkCreateAttendance', async (_event: any, records: any[]) => {
    return db.bulkCreateAttendance(records);
});

ipcMain.handle('db:pullGroupFromSupabase', async (_event: any, groupId: number) => {
    return db.pullGroupFromSupabase(groupId);
});


// Memorization
ipcMain.handle('db:getAllMemorization', async () => {
    return db.getAllMemorization();
});

ipcMain.handle('db:getMemorizationByStudent', async (_event: any, studentId: number) => {
    return db.getMemorizationByStudent(studentId);
});

ipcMain.handle('db:createMemorization', async (_event: any, data: any) => {
    return db.createMemorization(data);
});

ipcMain.handle('db:updateMemorization', async (_event: any, id: number, data: any) => {
    return db.updateMemorization(id, data);
});

ipcMain.handle('db:deleteMemorization', async (_event: any, id: number) => {
    return db.deleteMemorization(id);
});

// Certificates
ipcMain.handle('db:getAllCertificates', async () => {
    return db.getAllCertificates();
});

ipcMain.handle('db:getCertificatesByStudent', async (_event: any, studentId: number) => {
    return db.getCertificatesByStudent(studentId);
});

ipcMain.handle('db:createCertificate', async (_event: any, data: any) => {
    return db.createCertificate(data);
});

ipcMain.handle('db:updateCertificate', async (_event: any, id: number, data: any) => {
    return db.updateCertificate(id, data);
});

ipcMain.handle('db:deleteCertificate', async (_event: any, id: number) => {
    return db.deleteCertificate(id);
});

// Library
ipcMain.handle('db:getAllLibraryItems', async () => {
    return db.getAllLibraryItems();
});

ipcMain.handle('db:getLibraryItemsByCategory', async (_event: any, category: string) => {
    return db.getLibraryItemsByCategory(category);
});

ipcMain.handle('db:createLibraryItem', async (_event: any, data: any) => {
    return db.createLibraryItem(data);
});

ipcMain.handle('db:updateLibraryItem', async (_event: any, id: number, data: any) => {
    return db.updateLibraryItem(id, data);
});

ipcMain.handle('db:deleteLibraryItem', async (_event: any, id: number) => {
    return db.deleteLibraryItem(id);
});

// Settings
ipcMain.handle('db:getSettings', async () => {
    return db.getSettings();
});

ipcMain.handle('db:updateSettings', async (_event: any, data: any) => {
    return db.updateSettings(data);
});

// Dashboard
ipcMain.handle('db:getDashboardStats', async () => {
    return db.getDashboardStats();
});

// Categories
ipcMain.handle('db:getAllCategories', async () => {
    return db.getAllCategories();
});

ipcMain.handle('db:createCategory', async (_event: any, name: string) => {
    return db.createCategory(name);
});

ipcMain.handle('db:deleteCategory', async (_event: any, id: number) => {
    return db.deleteCategory(id);
});

// Memorization Plans
ipcMain.handle('db:getMemorizationPlansByStudent', async (_event: any, studentId: number) => {
    return db.getMemorizationPlansByStudent(studentId);
});

ipcMain.handle('db:createMemorizationPlan', async (_event: any, data: any) => {
    return db.createMemorizationPlan(data);
});

ipcMain.handle('db:updateMemorizationPlan', async (_event: any, id: number, data: any) => {
    return db.updateMemorizationPlan(id, data);
});

ipcMain.handle('db:updatePlanProgress', async (_event: any, id: number, progress: number) => {
    return db.updatePlanProgress(id, progress);
});

ipcMain.handle('db:deleteMemorizationPlan', async (_event: any, id: number) => {
    return db.deleteMemorizationPlan(id);
});

// Student Documents
ipcMain.handle('db:getStudentDocuments', async (_event: any, studentId: number) => {
    return db.getStudentDocuments(studentId);
});

ipcMain.handle('db:createStudentDocument', async (_event: any, data: any) => {
    return db.createStudentDocument(data);
});

ipcMain.handle('db:deleteStudentDocument', async (_event: any, id: number) => {
    return db.deleteStudentDocument(id);
});

// Student-Group Junction
ipcMain.handle('db:addStudentToGroup', async (_event: any, studentId: number, groupId: number) => {
    return db.addStudentToGroup(studentId, groupId);
});

ipcMain.handle('db:removeStudentFromGroup', async (_event: any, studentId: number, groupId: number) => {
    return db.removeStudentFromGroup(studentId, groupId);
});

ipcMain.handle('db:getStudentGroups', async (_event: any, studentId: number) => {
    return db.getStudentGroups(studentId);
});

// Database Backup & Restore
ipcMain.handle('trigger-manual-sync', async () => {
    return db.triggerManualSync();
});

ipcMain.handle('db:export', async () => {
    const { filePath } = await dialog.showSaveDialog(mainWindow!, {
        title: 'تصدير قاعدة البيانات',
        defaultPath: 'quran_school_backup.db',
        filters: [{ name: 'SQLite Database', extensions: ['db'] }]
    });

    if (filePath) {
        try {
            const sourceDb = !app.isPackaged
                ? path.join(process.cwd(), 'prisma', 'quran_school.db')
                : path.join(app.getPath('userData'), 'quran_school.db')

            if (fs.existsSync(sourceDb)) {
                fs.copyFileSync(sourceDb, filePath);
                return true;
            }
            return false;
        } catch (error) {
            console.error('Export error:', error);
            throw error;
        }
    }
    return false;
});

ipcMain.handle('db:import', async () => {
    const { filePaths } = await dialog.showOpenDialog(mainWindow!, {
        title: 'استيراد قاعدة البيانات',
        filters: [{ name: 'SQLite Database', extensions: ['db'] }],
        properties: ['openFile']
    });

    if (filePaths && filePaths.length > 0) {
        try {
            const destDb = !app.isPackaged
                ? path.join(process.cwd(), 'prisma', 'quran_school.db')
                : path.join(app.getPath('userData'), 'quran_school.db')

            fs.copyFileSync(filePaths[0], destDb);
            return true;
        } catch (error) {
            console.error('Import error:', error);
            throw error;
        }
    }
    return false;
});

ipcMain.handle('db:getAllEvents', async () => {
    return db.getAllEvents();
});

ipcMain.handle('db:createEvent', async (_event: any, data: any) => {
    return db.createEvent(data);
});

ipcMain.handle('db:updateEvent', async (_event: any, id: number, data: any) => {
    return db.updateEvent(id, data);
});

ipcMain.handle('db:toggleEventStatus', async (_event: any, id: number, status: boolean) => {
    return db.toggleEventStatus(id, status);
});

ipcMain.handle('db:toggleEventImportance', async (_event: any, id: number, importance: boolean) => {
    return db.toggleEventImportance(id, importance);
});

ipcMain.handle('db:deleteEvent', async (_event: any, id: number) => {
    return db.deleteEvent(id);
});

ipcMain.handle('db:globalSearch', async (_event: any, query: string) => {
    return db.globalSearch(query);
});

ipcMain.handle('app:restart', () => {
    app.relaunch();
    app.exit();
});

ipcMain.handle('app:log', (_event: any, message: string) => {
    logToFile(`[Renderer] ${message}`);
});

// ==================== نظام المراجعة - REVIEW SESSIONS ====================

ipcMain.handle('db:getReviewSessionsByStudent', async (_event: any, studentId: number) => {
    return db.getReviewSessionsByStudent(studentId);
});

ipcMain.handle('db:getPendingReviewSessions', async (_event: any, studentId: number) => {
    return db.getPendingReviewSessions(studentId);
});

ipcMain.handle('db:createReviewSession', async (_event: any, data: any) => {
    return db.createReviewSession(data);
});

ipcMain.handle('db:updateReviewSession', async (_event: any, id: number, data: any) => {
    return db.updateReviewSession(id, data);
});

ipcMain.handle('db:completeReviewSession', async (_event: any, id: number, quality: number, notes?: string, portion?: any) => {
    return db.completeReviewSession(id, quality, notes, portion);
});

ipcMain.handle('db:deleteReviewSession', async (_event: any, id: number) => {
    return db.deleteReviewSession(id);
});

ipcMain.handle('db:generateReviewSchedule', async (_event: any, studentId: number, surah: string, hizb?: string) => {
    return db.generateReviewSchedule(studentId, surah, hizb);
});

// ==================== الأهداف اليومية - DAILY GOALS ====================

ipcMain.handle('db:getDailyGoalsByStudent', async (_event: any, studentId: number) => {
    return db.getDailyGoalsByStudent(studentId);
});

ipcMain.handle('db:getTodayGoal', async (_event: any, studentId: number) => {
    return db.getTodayGoal(studentId);
});

ipcMain.handle('db:createDailyGoal', async (_event: any, data: any) => {
    return db.createDailyGoal(data);
});

ipcMain.handle('db:updateDailyGoal', async (_event: any, id: number, data: any) => {
    return db.updateDailyGoal(id, data);
});

ipcMain.handle('db:updateGoalProgress', async (_event: any, id: number, achievedAmount: number) => {
    return db.updateGoalProgress(id, achievedAmount);
});

ipcMain.handle('db:getGoalStreak', async (_event: any, studentId: number) => {
    return db.getGoalStreak(studentId);
});

ipcMain.handle('db:deleteDailyGoal', async (_event: any, id: number) => {
    return db.deleteDailyGoal(id);
});

ipcMain.handle('db:getCompletedReviewSessions', async (_event: any, studentId: number) => {
    return db.getCompletedReviewSessions(studentId);
});

// ==================== الإنجازات - ACHIEVEMENTS ====================

ipcMain.handle('db:getAchievementsByStudent', async (_event: any, studentId: number) => {
    return db.getAchievementsByStudent(studentId);
});

ipcMain.handle('db:createAchievement', async (_event: any, data: any) => {
    return db.createAchievement(data);
});

ipcMain.handle('db:checkAndAwardAchievements', async (_event: any, studentId: number) => {
    return db.checkAndAwardAchievements(studentId);
});

// ==================== سجل التلاوة - RECITATION LOG ====================

ipcMain.handle('db:getRecitationLogsByStudent', async (_event: any, studentId: number) => {
    return db.getRecitationLogsByStudent(studentId);
});

ipcMain.handle('db:createRecitationLog', async (_event: any, data: any) => {
    return db.createRecitationLog(data);
});

ipcMain.handle('db:updateRecitationLog', async (_event: any, id: number, data: any) => {
    return db.updateRecitationLog(id, data);
});

ipcMain.handle('db:deleteRecitationLog', async (_event: any, id: number) => {
    return db.deleteRecitationLog(id);
});

// ==================== أخطاء التلاوة - RECITATION ERRORS ====================

ipcMain.handle('db:addRecitationError', async (_event: any, data: any) => {
    return db.addRecitationError(data);
});

ipcMain.handle('db:resolveRecitationError', async (_event: any, id: number) => {
    return db.resolveRecitationError(id);
});

ipcMain.handle('db:getCommonErrors', async (_event: any, studentId: number) => {
    return db.getCommonErrors(studentId);
});

// ==================== الإحصائيات - STATISTICS ====================

ipcMain.handle('db:getMemorizationStats', async (_event: any, studentId: number) => {
    return db.getMemorizationStats(studentId);
});

ipcMain.handle('db:getLeaderboard', async (_event: any, limit?: number) => {
    return db.getLeaderboard(limit);
});

// ==================== الإجازات - IJAZAHS ====================

ipcMain.handle('db:getIjazahsByStudent', async (_event: any, studentId: number) => {
    return db.getIjazahsByStudent(studentId);
});

ipcMain.handle('db:createIjazah', async (_event: any, data: any) => {
    return db.createIjazah(data);
});

ipcMain.handle('db:updateIjazah', async (_event: any, id: number, data: any) => {
    return db.updateIjazah(id, data);
});

ipcMain.handle('db:deleteIjazah', async (_event: any, id: number) => {
    return db.deleteIjazah(id);
});

process.on('uncaughtException', (error) => {
    logToFile(`Uncaught Exception: ${error.message}\n${error.stack}`);
});

process.on('unhandledRejection', (reason: any) => {
    logToFile(`Unhandled Rejection: ${reason}`);
});

