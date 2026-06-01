const { contextBridge, ipcRenderer } = require('electron')

// Expose database API to renderer via contextBridge
contextBridge.exposeInMainWorld('api', {
    // Students
    getAllStudents: () => ipcRenderer.invoke('db:getAllStudents'),
    getLatestStudentUID: () => ipcRenderer.invoke('db:getLatestStudentUID'),
    getStudentById: (id: number) => ipcRenderer.invoke('db:getStudentById', id),
    createStudent: (data: any) => ipcRenderer.invoke('db:createStudent', data),
    updateStudent: (id: number, data: any) => ipcRenderer.invoke('db:updateStudent', id, data),
    deleteStudent: (id: number) => ipcRenderer.invoke('db:deleteStudent', id),
    generateStudentLinkCode: (id: number) => ipcRenderer.invoke('db:generateStudentLinkCode', id),

    // Teachers
    getAllTeachers: () => ipcRenderer.invoke('db:getAllTeachers'),
    getTeacherById: (id: number) => ipcRenderer.invoke('db:getTeacherById', id),
    createTeacher: (data: any) => ipcRenderer.invoke('db:createTeacher', data),
    updateTeacher: (id: number, data: any) => ipcRenderer.invoke('db:updateTeacher', id, data),
    deleteTeacher: (id: number) => ipcRenderer.invoke('db:deleteTeacher', id),

    // Groups
    getAllGroups: () => ipcRenderer.invoke('db:getAllGroups'),
    getGroupById: (id: number) => ipcRenderer.invoke('db:getGroupById', id),
    createGroup: (data: any) => ipcRenderer.invoke('db:createGroup', data),
    updateGroup: (id: number, data: any) => ipcRenderer.invoke('db:updateGroup', id, data),
    deleteGroup: (id: number) => ipcRenderer.invoke('db:deleteGroup', id),

    // Attendance
    getAttendanceByDate: (date: string) => ipcRenderer.invoke('db:getAttendanceByDate', date),
    createAttendance: (data: any) => ipcRenderer.invoke('db:createAttendance', data),
    updateAttendance: (id: number, data: any) => ipcRenderer.invoke('db:updateAttendance', id, data),
    deleteAttendance: (id: number) => ipcRenderer.invoke('db:deleteAttendance', id),
    bulkCreateAttendance: (records: any[]) => ipcRenderer.invoke('db:bulkCreateAttendance', records),

    // Memorization
    getAllMemorization: () => ipcRenderer.invoke('db:getAllMemorization'),
    getMemorizationByStudent: (studentId: number) => ipcRenderer.invoke('db:getMemorizationByStudent', studentId),
    createMemorization: (data: any) => ipcRenderer.invoke('db:createMemorization', data),
    updateMemorization: (id: number, data: any) => ipcRenderer.invoke('db:updateMemorization', id, data),
    deleteMemorization: (id: number) => ipcRenderer.invoke('db:deleteMemorization', id),

    // Certificates
    getAllCertificates: () => ipcRenderer.invoke('db:getAllCertificates'),
    getCertificatesByStudent: (studentId: number) => ipcRenderer.invoke('db:getCertificatesByStudent', studentId),
    createCertificate: (data: any) => ipcRenderer.invoke('db:createCertificate', data),
    updateCertificate: (id: number, data: any) => ipcRenderer.invoke('db:updateCertificate', id, data),
    deleteCertificate: (id: number) => ipcRenderer.invoke('db:deleteCertificate', id),

    // Library
    getAllLibraryItems: () => ipcRenderer.invoke('db:getAllLibraryItems'),
    getLibraryItemsByCategory: (category: string) => ipcRenderer.invoke('db:getLibraryItemsByCategory', category),
    createLibraryItem: (data: any) => ipcRenderer.invoke('db:createLibraryItem', data),
    updateLibraryItem: (id: number, data: any) => ipcRenderer.invoke('db:updateLibraryItem', id, data),
    deleteLibraryItem: (id: number) => ipcRenderer.invoke('db:deleteLibraryItem', id),

    // Settings
    getSettings: () => ipcRenderer.invoke('db:getSettings'),
    updateSettings: (data: any) => ipcRenderer.invoke('db:updateSettings', data),

    // Dashboard
    getDashboardStats: () => ipcRenderer.invoke('db:getDashboardStats'),

    // Categories
    getAllCategories: () => ipcRenderer.invoke('db:getAllCategories'),
    createCategory: (name: string) => ipcRenderer.invoke('db:createCategory', name),
    deleteCategory: (id: number) => ipcRenderer.invoke('db:deleteCategory', id),

    // Memorization Plans
    getMemorizationPlansByStudent: (studentId: number) => ipcRenderer.invoke('db:getMemorizationPlansByStudent', studentId),
    createMemorizationPlan: (data: any) => ipcRenderer.invoke('db:createMemorizationPlan', data),
    updateMemorizationPlan: (id: number, data: any) => ipcRenderer.invoke('db:updateMemorizationPlan', id, data),
    updatePlanProgress: (id: number, progress: number) => ipcRenderer.invoke('db:updatePlanProgress', id, progress),
    deleteMemorizationPlan: (id: number) => ipcRenderer.invoke('db:deleteMemorizationPlan', id),

    // App utilities
    getAppPath: () => ipcRenderer.invoke('get-app-path'),
    readFileAsBase64: (filePath: string) => ipcRenderer.invoke('db:readFileAsBase64', filePath),
    saveStudentFile: (studentId: number, fileName: string, base64Data: string, type: 'photo' | 'document') =>
        ipcRenderer.invoke('db:saveStudentFile', studentId, fileName, base64Data, type),
    deleteStudentFile: (filePath: string) => ipcRenderer.invoke('db:deleteStudentFile', filePath),
    downloadFile: (sourcePath: string, fileName: string) => ipcRenderer.invoke('db:download_student_file', sourcePath, fileName),

    // Student Documents
    getStudentDocuments: (studentId: number) => ipcRenderer.invoke('db:getStudentDocuments', studentId),
    createStudentDocument: (data: any) => ipcRenderer.invoke('db:createStudentDocument', data),
    deleteStudentDocument: (id: number) => ipcRenderer.invoke('db:deleteStudentDocument', id),

    // Student-Group Management
    addStudentToGroup: (studentId: number, groupId: number) => ipcRenderer.invoke('db:addStudentToGroup', studentId, groupId),
    removeStudentFromGroup: (studentId: number, groupId: number) => ipcRenderer.invoke('db:removeStudentFromGroup', studentId, groupId),
    getStudentGroups: (studentId: number) => ipcRenderer.invoke('db:getStudentGroups', studentId),
    exportDatabase: () => ipcRenderer.invoke('db:export'),
    importDatabase: () => ipcRenderer.invoke('db:import'),
    globalSearch: (query: string) => ipcRenderer.invoke('db:globalSearch', query),

    // Calendar
    getAllEvents: () => ipcRenderer.invoke('db:getAllEvents'),
    createEvent: (data: any) => ipcRenderer.invoke('db:createEvent', data),
    updateEvent: (id: number, data: any) => ipcRenderer.invoke('db:updateEvent', id, data),
    toggleEventStatus: (id: number, status: boolean) => ipcRenderer.invoke('db:toggleEventStatus', id, status),
    toggleEventImportance: (id: number, importance: boolean) => ipcRenderer.invoke('db:toggleEventImportance', id, importance),
    deleteEvent: (id: number) => ipcRenderer.invoke('db:deleteEvent', id),

    restartApp: () => ipcRenderer.invoke('app:restart'),
    selectFile: () => ipcRenderer.invoke('dialog:selectFile'),
    openFile: (filePath: string) => ipcRenderer.invoke('app:openFile', filePath),

    // ==================== نظام المراجعة - REVIEW SESSIONS ====================
    getReviewSessionsByStudent: (studentId: number) => ipcRenderer.invoke('db:getReviewSessionsByStudent', studentId),
    getPendingReviewSessions: (studentId: number) => ipcRenderer.invoke('db:getPendingReviewSessions', studentId),
    createReviewSession: (data: any) => ipcRenderer.invoke('db:createReviewSession', data),
    updateReviewSession: (id: number, data: any) => ipcRenderer.invoke('db:updateReviewSession', id, data),
    completeReviewSession: (id: number, quality: number, notes?: string, portion?: any) => ipcRenderer.invoke('db:completeReviewSession', id, quality, notes, portion),
    deleteReviewSession: (id: number) => ipcRenderer.invoke('db:deleteReviewSession', id),
    generateReviewSchedule: (studentId: number, surah: string, hizb?: string) => ipcRenderer.invoke('db:generateReviewSchedule', studentId, surah, hizb),

    // ==================== الأهداف اليومية - DAILY GOALS ====================
    getDailyGoalsByStudent: (studentId: number) => ipcRenderer.invoke('db:getDailyGoalsByStudent', studentId),
    getTodayGoal: (studentId: number) => ipcRenderer.invoke('db:getTodayGoal', studentId),
    createDailyGoal: (data: any) => ipcRenderer.invoke('db:createDailyGoal', data),
    updateDailyGoal: (id: number, data: any) => ipcRenderer.invoke('db:updateDailyGoal', id, data),
    updateGoalProgress: (id: number, achievedAmount: number) => ipcRenderer.invoke('db:updateGoalProgress', id, achievedAmount),
    getGoalStreak: (studentId: number) => ipcRenderer.invoke('db:getGoalStreak', studentId),
    deleteDailyGoal: (id: number) => ipcRenderer.invoke('db:deleteDailyGoal', id),
    getCompletedReviewSessions: (studentId: number) => ipcRenderer.invoke('db:getCompletedReviewSessions', studentId),

    // ==================== الإنجازات - ACHIEVEMENTS ====================
    getAchievementsByStudent: (studentId: number) => ipcRenderer.invoke('db:getAchievementsByStudent', studentId),
    createAchievement: (data: any) => ipcRenderer.invoke('db:createAchievement', data),
    checkAndAwardAchievements: (studentId: number) => ipcRenderer.invoke('db:checkAndAwardAchievements', studentId),

    // ==================== سجل التلاوة - RECITATION LOG ====================
    getRecitationLogsByStudent: (studentId: number) => ipcRenderer.invoke('db:getRecitationLogsByStudent', studentId),
    createRecitationLog: (data: any) => ipcRenderer.invoke('db:createRecitationLog', data),
    updateRecitationLog: (id: number, data: any) => ipcRenderer.invoke('db:updateRecitationLog', id, data),
    deleteRecitationLog: (id: number) => ipcRenderer.invoke('db:deleteRecitationLog', id),

    // ==================== أخطاء التلاوة - RECITATION ERRORS ====================
    addRecitationError: (data: any) => ipcRenderer.invoke('db:addRecitationError', data),
    resolveRecitationError: (id: number) => ipcRenderer.invoke('db:resolveRecitationError', id),
    getCommonErrors: (studentId: number) => ipcRenderer.invoke('db:getCommonErrors', studentId),

    // ==================== الإحصائيات - STATISTICS ====================
    getMemorizationStats: (studentId: number) => ipcRenderer.invoke('db:getMemorizationStats', studentId),
    getLeaderboard: (limit?: number) => ipcRenderer.invoke('db:getLeaderboard', limit),

    // ==================== الإجازات - IJAZAHS ====================
    getIjazahsByStudent: (studentId: number) => ipcRenderer.invoke('db:getIjazahsByStudent', studentId),
    createIjazah: (data: any) => ipcRenderer.invoke('db:createIjazah', data),
    updateIjazah: (id: number, data: any) => ipcRenderer.invoke('db:updateIjazah', id, data),
    deleteIjazah: (id: number) => ipcRenderer.invoke('db:deleteIjazah', id),
    pullGroupFromSupabase: (groupId: number) => ipcRenderer.invoke('db:pullGroupFromSupabase', groupId),
    triggerManualSync: () => ipcRenderer.invoke('trigger-manual-sync'),
})
