// Database API - uses IPC to communicate with main process
// All functions call window.api which is exposed by the preload script

// ==================== STUDENTS ====================

export async function getAllStudents() {
    const students = await window.api.getAllStudents()
    // Transform the structure to flatten groups junction table
    return students.map((student: any) => ({
        ...student,
        groups: student.groups?.map((sg: any) => sg.group) || []
    }))
}

export async function getLatestStudentUID() {
    return window.api.getLatestStudentUID()
}

export async function getStudentById(id: number) {
    const student = await window.api.getStudentById(id)
    if (!student) return null
    return {
        ...student,
        groups: student.groups?.map((sg: any) => sg.group) || []
    }
}

export async function createStudent(data: {
    firstName: string
    lastName: string
    birthDate?: Date
    phone?: string
    address?: string
    guardian?: string
    groupId?: number
    uid?: string
    parentEmail?: string
    parentUid?: string
    enrolledAt?: Date
}) {
    return window.api.createStudent({
        ...data,
        birthDate: data.birthDate?.toISOString(),
        enrolledAt: data.enrolledAt?.toISOString(),
    })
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
    enrolledAt?: Date
}) {
    return window.api.updateStudent(id, {
        ...data,
        birthDate: data.birthDate?.toISOString(),
        enrolledAt: data.enrolledAt?.toISOString(),
    })
}

export async function deleteStudent(id: number) {
    return window.api.deleteStudent(id)
}

export async function generateStudentLinkCode(id: number) {
    return window.api.generateStudentLinkCode(id)
}

// ==================== TEACHERS ====================

export async function getAppPath() {
    return window.api.getAppPath()
}

export async function readFileAsBase64(filePath: string): Promise<string> {
    return window.api.readFileAsBase64(filePath)
}

export async function getAllTeachers() {
    return window.api.getAllTeachers()
}

export async function getTeacherById(id: number) {
    return window.api.getTeacherById(id)
}

export async function createTeacher(data: {
    name: string
    email?: string
    phone?: string
    specialty?: string
}) {
    return window.api.createTeacher(data)
}

export async function updateTeacher(id: number, data: {
    name?: string
    email?: string
    phone?: string
    specialty?: string
}) {
    return window.api.updateTeacher(id, data)
}

export async function deleteTeacher(id: number) {
    return window.api.deleteTeacher(id)
}

// ==================== GROUPS ====================

export async function getAllGroups() {
    return window.api.getAllGroups()
}

export async function getGroupById(id: number) {
    return window.api.getGroupById(id)
}

export async function createGroup(data: {
    name: string
    subject?: string
    schedule?: string
    teacherId?: number
}) {
    return window.api.createGroup(data)
}

export async function updateGroup(id: number, data: {
    name?: string
    subject?: string
    schedule?: string
    teacherId?: number
}) {
    return window.api.updateGroup(id, data)
}

export async function deleteGroup(id: number) {
    return window.api.deleteGroup(id)
}

// ==================== ATTENDANCE ====================

export async function getAttendanceByDate(date: Date) {
    return window.api.getAttendanceByDate(date.toISOString())
}

export async function createAttendance(data: {
    date: Date
    status: string
    reason?: string
    studentId: number
}) {
    return window.api.createAttendance({
        ...data,
        date: data.date.toISOString(),
    })
}

export async function updateAttendance(id: number, data: {
    status?: string
    reason?: string
}) {
    return window.api.updateAttendance(id, data)
}

export async function deleteAttendance(id: number) {
    return window.api.deleteAttendance(id)
}

export async function bulkCreateAttendance(records: Array<{
    date: Date
    status: string
    reason?: string
    studentId: number
}>) {
    return window.api.bulkCreateAttendance(
        records.map(r => ({
            ...r,
            date: r.date.toISOString(),
        }))
    )
}

// ==================== MEMORIZATION ====================

export async function getAllMemorization() {
    return window.api.getAllMemorization()
}

export async function getMemorizationByStudent(studentId: number) {
    return window.api.getMemorizationByStudent(studentId)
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
    date?: Date
    startDate?: Date
    endDate?: Date
    evaluation?: string
    notes?: string
    type?: string
    studentId: number
    ijazahId?: number
}) {
    return window.api.createMemorization({
        ...data,
        date: data.date?.toISOString(),
        startDate: data.startDate?.toISOString(),
        endDate: data.endDate?.toISOString(),
    })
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
    date?: Date
    startDate?: Date
    endDate?: Date
    evaluation?: string
    notes?: string
    type?: string
    ijazahId?: number
}) {
    return window.api.updateMemorization(id, {
        ...data,
        date: data.date?.toISOString(),
        startDate: data.startDate?.toISOString(),
        endDate: data.endDate?.toISOString(),
    })
}

export async function deleteMemorization(id: number) {
    return window.api.deleteMemorization(id)
}

// ==================== CERTIFICATES ====================

export async function getAllCertificates() {
    return window.api.getAllCertificates()
}

export async function getCertificatesByStudent(studentId: number) {
    return window.api.getCertificatesByStudent(studentId)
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
    return window.api.createCertificate(data)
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
    return window.api.updateCertificate(id, data)
}

export async function deleteCertificate(id: number) {
    return window.api.deleteCertificate(id)
}

// ==================== LIBRARY ====================

export async function getAllLibraryItems() {
    return window.api.getAllLibraryItems()
}

export async function getLibraryItemsByCategory(category: string) {
    return window.api.getLibraryItemsByCategory(category)
}

export async function createLibraryItem(data: {
    title: string
    type: string
    category: string
    filePath: string
}) {
    return window.api.createLibraryItem(data)
}

export async function updateLibraryItem(id: number, data: {
    title?: string
    type?: string
    category?: string
    filePath?: string
}) {
    return window.api.updateLibraryItem(id, data)
}

export async function deleteLibraryItem(id: number) {
    return window.api.deleteLibraryItem(id)
}

// ==================== SETTINGS ====================

export async function getSettings() {
    return window.api.getSettings()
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
    return window.api.updateSettings(data)
}

// ==================== CATEGORIES ====================

export async function getAllCategories() {
    return window.api.getAllCategories()
}

export async function createCategory(name: string) {
    return window.api.createCategory(name)
}

export async function deleteCategory(id: number) {
    return window.api.deleteCategory(id)
}

// ==================== MEMORIZATION PLANS ====================

export async function getMemorizationPlansByStudent(studentId: number) {
    return window.api.getMemorizationPlansByStudent(studentId)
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
    startDate: Date
    deadline: Date
    studentId: number
}) {
    return window.api.createMemorizationPlan({
        ...data,
        startDate: data.startDate.toISOString(),
        deadline: data.deadline.toISOString(),
    })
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
    startDate?: Date
    deadline?: Date
    status?: string
    progress?: number
    notes?: string
}) {
    return window.api.updateMemorizationPlan(id, {
        ...data,
        startDate: data.startDate?.toISOString(),
        deadline: data.deadline?.toISOString(),
    })
}

export async function updatePlanProgress(id: number, progress: number) {
    return window.api.updatePlanProgress(id, progress)
}

export async function deleteMemorizationPlan(id: number) {
    return window.api.deleteMemorizationPlan(id)
}

// ==================== STATISTICS ====================

export async function getDashboardStats() {
    return window.api.getDashboardStats()
}

// ==================== STUDENT-GROUP MANAGEMENT ====================

export async function addStudentToGroup(studentId: number, groupId: number) {
    return window.api.addStudentToGroup(studentId, groupId)
}

export async function removeStudentFromGroup(studentId: number, groupId: number) {
    return window.api.removeStudentFromGroup(studentId, groupId)
}

export async function getStudentGroups(studentId: number) {
    return window.api.getStudentGroups(studentId)
}

// Student Documents & File Utilities
export async function saveStudentFile(studentId: number, fileName: string, base64Data: string, type: 'photo' | 'document') {
    return window.api.saveStudentFile(studentId, fileName, base64Data, type)
}

export async function deleteStudentFile(filePath: string) {
    return window.api.deleteStudentFile(filePath)
}

export async function getStudentDocuments(studentId: number) {
    return window.api.getStudentDocuments(studentId)
}

export async function createStudentDocument(data: {
    title: string
    filePath: string
    fileType: string
    studentId: number
}) {
    return window.api.createStudentDocument(data)
}

export async function deleteStudentDocument(id: number) {
    return window.api.deleteStudentDocument(id)
}

// ==================== BACKUP & APP ====================

export async function exportDatabase() {
    return window.api.exportDatabase()
}

export async function importDatabase() {
    return window.api.importDatabase()
}

export async function restartApp() {
    return window.api.restartApp()
}

// ==================== نظام المراجعة - REVIEW SESSIONS ====================

export async function getReviewSessionsByStudent(studentId: number) {
    return window.api.getReviewSessionsByStudent(studentId)
}

export async function getPendingReviewSessions(studentId: number) {
    return window.api.getPendingReviewSessions(studentId)
}

export async function createReviewSession(data: {
    scheduledFor: Date
    surah: string
    toSurah?: string
    fromAyah?: number
    toAyah?: number
    hizb?: string
    toHizb?: string
    notes?: string
    studentId: number
}) {
    return window.api.createReviewSession({
        ...data,
        scheduledFor: data.scheduledFor.toISOString(),
    })
}

export async function updateReviewSession(id: number, data: {
    scheduledFor?: Date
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
    return window.api.updateReviewSession(id, {
        ...data,
        scheduledFor: data.scheduledFor?.toISOString(),
    })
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
    return window.api.completeReviewSession(id, quality, notes, portion)
}

export async function deleteReviewSession(id: number) {
    return window.api.deleteReviewSession(id)
}

export async function generateReviewSchedule(studentId: number, surah: string, hizb?: string) {
    return window.api.generateReviewSchedule(studentId, surah, hizb)
}

// ==================== الأهداف اليومية - DAILY GOALS ====================

export async function getDailyGoalsByStudent(studentId: number) {
    return window.api.getDailyGoalsByStudent(studentId)
}

export async function getTodayGoal(studentId: number) {
    return window.api.getTodayGoal(studentId)
}

export async function createDailyGoal(data: {
    date: Date
    targetType: string
    targetAmount: number
    studentId: number
}) {
    return window.api.createDailyGoal({
        ...data,
        date: data.date.toISOString(),
    })
}

export async function updateDailyGoal(id: number, data: {
    targetType?: string
    targetAmount?: number
    achievedAmount?: number
    isCompleted?: boolean
}) {
    return window.api.updateDailyGoal(id, data)
}

export async function updateGoalProgress(id: number, achievedAmount: number) {
    return window.api.updateGoalProgress(id, achievedAmount)
}

export async function getGoalStreak(studentId: number) {
    return window.api.getGoalStreak(studentId)
}

export async function deleteDailyGoal(id: number) {
    return window.api.deleteDailyGoal(id)
}

export async function getCompletedReviewSessions(studentId: number) {
    return window.api.getCompletedReviewSessions(studentId)
}

// ==================== الإنجازات - ACHIEVEMENTS ====================

export async function getAchievementsByStudent(studentId: number) {
    return window.api.getAchievementsByStudent(studentId)
}

export async function createAchievement(data: {
    type: string
    title: string
    description?: string
    icon?: string
    points: number
    studentId: number
}) {
    return window.api.createAchievement(data)
}

export async function checkAndAwardAchievements(studentId: number) {
    return window.api.checkAndAwardAchievements(studentId)
}

// ==================== سجل التلاوة - RECITATION LOG ====================

export async function getRecitationLogsByStudent(studentId: number) {
    return window.api.getRecitationLogsByStudent(studentId)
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
    return window.api.createRecitationLog(data)
}

export async function updateRecitationLog(id: number, data: {
    duration?: number
    evaluation?: string
    notes?: string
}) {
    return window.api.updateRecitationLog(id, data)
}

export async function deleteRecitationLog(id: number) {
    return window.api.deleteRecitationLog(id)
}

// ==================== أخطاء التلاوة - RECITATION ERRORS ====================

export async function addRecitationError(data: {
    surah: string
    ayah: number
    errorType: string
    description?: string
    recitationId: number
}) {
    return window.api.addRecitationError(data)
}

export async function resolveRecitationError(id: number) {
    return window.api.resolveRecitationError(id)
}

export async function getCommonErrors(studentId: number) {
    return window.api.getCommonErrors(studentId)
}

// ==================== الإحصائيات - STATISTICS ====================

export async function getMemorizationStats(studentId: number) {
    return window.api.getMemorizationStats(studentId)
}

export async function getLeaderboard(limit?: number) {
    return window.api.getLeaderboard(limit)
}

// Ijazahs
export async function getIjazahsByStudent(studentId: number) {
    return window.api.getIjazahsByStudent(studentId)
}

export async function createIjazah(data: {
    title: string
    studentId: number
    teacherId?: number
    surah?: string
    riwaya?: string
    type?: string
    issuedAt?: Date
    notes?: string
}) {
    return window.api.createIjazah({
        ...data,
        issuedAt: data.issuedAt?.toISOString()
    })
}

export async function updateIjazah(id: number, data: {
    title?: string
    teacherId?: number
    surah?: string
    riwaya?: string
    type?: string
    issuedAt?: Date
    notes?: string
}) {
    return window.api.updateIjazah(id, {
        ...data,
        issuedAt: data.issuedAt?.toISOString()
    })
}

export async function deleteIjazah(id: number) {
    return window.api.deleteIjazah(id)
}

// ==================== مزامنة من السحابة - PULL FROM CLOUD ====================
export async function pullGroupFromSupabase(groupId: number) {
    return window.api.pullGroupFromSupabase(groupId)
}



