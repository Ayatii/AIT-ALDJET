// Type declarations for the exposed API
export interface DatabaseAPI {
    // Students
    getAllStudents: () => Promise<any[]>
    getLatestStudentUID: () => Promise<string | null>
    getStudentById: (id: number) => Promise<any>
    createStudent: (data: any) => Promise<any>
    updateStudent: (id: number, data: any) => Promise<any>
    deleteStudent: (id: number) => Promise<any>
    generateStudentLinkCode: (id: number) => Promise<any>

    // Teachers
    getAllTeachers: () => Promise<any[]>
    getTeacherById: (id: number) => Promise<any>
    createTeacher: (data: any) => Promise<any>
    updateTeacher: (id: number, data: any) => Promise<any>
    deleteTeacher: (id: number) => Promise<any>

    // Groups
    getAllGroups: () => Promise<any[]>
    getGroupById: (id: number) => Promise<any>
    createGroup: (data: any) => Promise<any>
    updateGroup: (id: number, data: any) => Promise<any>
    deleteGroup: (id: number) => Promise<any>

    // Attendance
    getAttendanceByDate: (date: string) => Promise<any[]>
    createAttendance: (data: any) => Promise<any>
    updateAttendance: (id: number, data: any) => Promise<any>
    deleteAttendance: (id: number) => Promise<any>
    bulkCreateAttendance: (records: any[]) => Promise<any>

    // Memorization
    getAllMemorization: () => Promise<any[]>
    getMemorizationByStudent: (studentId: number) => Promise<any[]>
    createMemorization: (data: any) => Promise<any>
    updateMemorization: (id: number, data: any) => Promise<any>
    deleteMemorization: (id: number) => Promise<any>

    // Certificates
    getAllCertificates: () => Promise<any[]>
    getCertificatesByStudent: (studentId: number) => Promise<any[]>
    createCertificate: (data: any) => Promise<any>
    updateCertificate: (id: number, data: any) => Promise<any>
    deleteCertificate: (id: number) => Promise<any>

    // Library
    getAllLibraryItems: () => Promise<any[]>
    getLibraryItemsByCategory: (category: string) => Promise<any[]>
    createLibraryItem: (data: any) => Promise<any>
    updateLibraryItem: (id: number, data: any) => Promise<any>
    deleteLibraryItem: (id: number) => Promise<any>

    // Settings
    getSettings: () => Promise<any>
    updateSettings: (data: any) => Promise<any>

    // Dashboard
    getDashboardStats: () => Promise<any>

    // Categories
    getAllCategories: () => Promise<any[]>
    createCategory: (name: string) => Promise<any>
    deleteCategory: (id: number) => Promise<any>

    // Memorization Plans
    getMemorizationPlansByStudent: (studentId: number) => Promise<any[]>
    createMemorizationPlan: (data: any) => Promise<any>
    updateMemorizationPlan: (id: number, data: any) => Promise<any>
    updatePlanProgress: (id: number, progress: number) => Promise<any>
    deleteMemorizationPlan: (id: number) => Promise<any>

    // App utilities
    getAppPath: () => Promise<string>
    readFileAsBase64: (filePath: string) => Promise<string>
    saveStudentFile: (studentId: number, fileName: string, base64Data: string, type: 'photo' | 'document') => Promise<string>
    deleteStudentFile: (filePath: string) => Promise<boolean>
    downloadFile: (sourcePath: string, fileName: string) => Promise<boolean>

    // Student Documents
    getStudentDocuments: (studentId: number) => Promise<any[]>
    createStudentDocument: (data: any) => Promise<any>
    deleteStudentDocument: (id: number) => Promise<any>

    // Student-Group Management
    addStudentToGroup: (studentId: number, groupId: number) => Promise<any>
    removeStudentFromGroup: (studentId: number, groupId: number) => Promise<any>
    getStudentGroups: (studentId: number) => Promise<any[]>
    exportDatabase: () => Promise<boolean>
    importDatabase: () => Promise<boolean>
    globalSearch: (query: string) => Promise<{ students: any[], teachers: any[] }>
    getAllEvents: () => Promise<any[]>
    createEvent: (data: any) => Promise<any>
    updateEvent: (id: number, data: any) => Promise<any>
    toggleEventStatus: (id: number, isCompleted: boolean) => Promise<any>
    toggleEventImportance: (id: number, isImportant: boolean) => Promise<any>
    deleteEvent: (id: number) => Promise<boolean>
    restartApp: () => Promise<void>
    selectFile: () => Promise<string | null>
    openFile: (filePath: string) => Promise<boolean>

    // ==================== نظام المراجعة - REVIEW SESSIONS ====================
    getReviewSessionsByStudent: (studentId: number) => Promise<any[]>
    getPendingReviewSessions: (studentId: number) => Promise<any[]>
    createReviewSession: (data: any) => Promise<any>
    updateReviewSession: (id: number, data: any) => Promise<any>
    completeReviewSession: (id: number, quality: number, notes?: string, portion?: any) => Promise<any>
    deleteReviewSession: (id: number) => Promise<any>
    generateReviewSchedule: (studentId: number, surah: string, hizb?: string) => Promise<any>

    // ==================== الأهداف اليومية - DAILY GOALS ====================
    getDailyGoalsByStudent: (studentId: number) => Promise<any[]>
    getTodayGoal: (studentId: number) => Promise<any>
    createDailyGoal: (data: any) => Promise<any>
    updateDailyGoal: (id: number, data: any) => Promise<any>
    updateGoalProgress: (id: number, achievedAmount: number) => Promise<any>
    getGoalStreak: (studentId: number) => Promise<number>
    deleteDailyGoal: (id: number) => Promise<any>
    deleteReviewSession: (id: number) => Promise<any>
    getCompletedReviewSessions: (studentId: number) => Promise<any[]>

    // ==================== الإنجازات - ACHIEVEMENTS ====================
    getAchievementsByStudent: (studentId: number) => Promise<any[]>
    createAchievement: (data: any) => Promise<any>
    checkAndAwardAchievements: (studentId: number) => Promise<any[]>

    // ==================== سجل التلاوة - RECITATION LOG ====================
    getRecitationLogsByStudent: (studentId: number) => Promise<any[]>
    createRecitationLog: (data: any) => Promise<any>
    updateRecitationLog: (id: number, data: any) => Promise<any>
    deleteRecitationLog: (id: number) => Promise<any>

    // ==================== أخطاء التلاوة - RECITATION ERRORS ====================
    addRecitationError: (data: any) => Promise<any>
    resolveRecitationError: (id: number) => Promise<any>
    getCommonErrors: (studentId: number) => Promise<any[]>

    // ==================== الإحصائيات - STATISTICS ====================
    getMemorizationStats: (studentId: number) => Promise<any>
    getLeaderboard: (limit?: number) => Promise<any[]>

    // Ijazahs
    getIjazahsByStudent: (studentId: number) => Promise<any[]>
    createIjazah: (data: any) => Promise<any>
    updateIjazah: (id: number, data: any) => Promise<any>
    deleteIjazah: (id: number) => Promise<any>
    pullGroupFromSupabase: (groupId: number) => Promise<{ memorization: number; attendance: number; reviews: number }>
    triggerManualSync: () => Promise<boolean>
}
declare global {
    interface Window {
        api: DatabaseAPI
    }
}

export { }

