import { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import {
    ArrowRight,
    Edit,
    Calendar,
    BookOpen,
    Award,
    User,
    Phone,
    MapPin,
    Users,
    Plus,
    Save,
    X,
    Check,
    Edit2,
    Trash2,
    Target,
    Clock,
    CheckCircle,
    Download,
    FileText,
    Printer,
    Eye,
    TrendingUp,
    Cake,
    ShieldAlert,
    Activity,
    RefreshCw,
    Star
} from 'lucide-react'
import { calculateCompletedAhzab, formatHizbRange, getHizbBySurah, surahNames, ahzabNames, getHizbInfo, getHizbProgress } from '../../data/quranMapping'
import { useTheme } from '../../context/ThemeContext'
import { useNotification } from '../../context/NotificationContext'
import { useConfirm } from '../../context/ConfirmContext'
import { drawPDFHeader } from '../../utils/pdfHeader'
import {
    getStudentById,
    createMemorization,
    updateMemorization,
    deleteMemorization,
    createAttendance,
    updateAttendance,
    deleteAttendance,
    createCertificate,
    updateCertificate,
    deleteCertificate,
    getSettings,
    generateStudentLinkCode,
    createMemorizationPlan,
    updateMemorizationPlan,
    updatePlanProgress,
    updateGoalProgress,
    deleteMemorizationPlan,
    bulkCreateAttendance,
    getMemorizationStats,
    getAchievementsByStudent,
    createAchievement,
    getPendingReviewSessions,
    getTodayGoal,
    getGoalStreak,
    getCompletedReviewSessions,
    getIjazahsByStudent,
    createIjazah,
    updateIjazah,
    deleteIjazah,
    getAllTeachers,
    completeReviewSession,
    deleteReviewSession,
    createReviewSession,
    updateReviewSession
} from '../../services/database'
import { formatAppPath } from '../../utils/path'

interface StudentData {
    id: number
    firstName: string
    lastName: string
    birthDate?: Date
    phone?: string
    address?: string
    guardian?: string
    parentEmail?: string
    groups: Array<{
        id: number
        name: string
        teacher?: { name: string }
    }>
    attendances: Array<{
        id: number
        date: Date
        status: string
        reason?: string
    }>
    memorization: Array<{
        id: number
        surah: string
        toSurah?: string
        fromAyah?: number
        toAyah?: number
        hizb?: string
        toHizb?: string
        pages?: number
        notes?: string
        evaluation?: string
        isCompleted?: boolean
        type?: string
        date: Date
        createdAt: Date
        ijazahId?: number
    }>
    certificates: Array<{
        id: number
        title: string
        description?: string
        hizbNumber?: number
        isFullQuran?: boolean
        issuedAt: Date
    }>
    memorizationPlans: Array<{
        id: number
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
        status: string
        progress: number
        notes?: string
        createdAt: Date
    }>
    uid?: string
    photo?: string
    documents: Array<{
        id: number
        title: string
        filePath: string
        fileType: string
        createdAt: Date
        displayPath?: string
    }>
    ijazahs: Array<{
        id: number
        title: string
        surah?: string
        riwaya?: string
        teacherId?: number
        type?: string
        issuedAt: Date
        notes?: string
        teacher?: { id: number, name: string }
    }>
    recitationLogs: Array<{
        id: number
        date: Date
        duration: number
        surah: string
        toSurah?: string
        evaluation?: string
        notes?: string
    }>
}

const surahs = surahNames
const ahzab = ahzabNames

function getEvaluationBadge(evaluation: string): string {
    switch (evaluation) {
        case 'excellent': return 'success'
        case 'good': return 'info'
        case 'acceptable': return 'warning'
        case 'weak': return 'error'
        default: return 'info'
    }
}

function getEvaluationLabel(evaluation: string): string {
    switch (evaluation) {
        case 'excellent': return 'ممتاز'
        case 'good': return 'جيد'
        case 'acceptable': return 'مقبول'
        case 'weak': return 'ضعيف'
        default: return evaluation
    }
}

export default function StudentProfile() {
    const { id } = useParams()
    const navigate = useNavigate()
    const { darkMode } = useTheme()
    const [student, setStudent] = useState<StudentData | null>(null)
    const [loading, setLoading] = useState(true)
    const [activeTab, setActiveTab] = useState('info')
    const [saving, setSaving] = useState(false)
    const [generatingLink, setGeneratingLink] = useState(false)
    const { showNotification } = useNotification()
    const { showConfirm } = useConfirm()

    // Memorization stats state
    const [memStats, setMemStats] = useState<{
        totalPages: number
        completedCount: number
        completionRate: number
        avgReviewQuality: number
        goalAchievementRate: number
        totalRecitationMinutes: number
        weeklyPages: number
        streak: number
    } | null>(null)
    const [achievements, setAchievements] = useState<any[]>([])
    const [pendingReviews, setPendingReviews] = useState<any[]>([])
    const [completedReviews, setCompletedReviews] = useState<any[]>([])
    const [showCompletedReviewsModal, setShowCompletedReviewsModal] = useState(false)
    const [completedFilterDate, setCompletedFilterDate] = useState('')
    const [completedFilterDateTo, setCompletedFilterDateTo] = useState('')
    const [deletingCompletedId, setDeletingCompletedId] = useState<number | null>(null)
    const [todayGoal, setTodayGoal] = useState<any>(null)
    const [teachers, setTeachers] = useState<any[]>([])

    // Form states
    const [showMemorizationForm, setShowMemorizationForm] = useState(false)
    const [showAttendanceForm, setShowAttendanceForm] = useState(false)
    const [showCertificateForm, setShowCertificateForm] = useState(false)
    const [showRevisionForm, setShowRevisionForm] = useState(false)
    const [showIjazahForm, setShowIjazahForm] = useState(false)
    const [showEditModal, setShowEditModal] = useState(false)
    const [showEvaluationModal, setShowEvaluationModal] = useState(false)
    const [isEditingCompleted, setIsEditingCompleted] = useState(false)
    const [evaluationData, setEvaluationData] = useState<{
        revId: number | null,
        quality: number,
        notes: string,
        surah: string,
        toSurah: string,
        fromAyah: string,
        toAyah: string,
        hizb: string,
        toHizb: string,
        type: 'revision' | 'ijazah',
        ijazahId?: number
    }>({
        revId: null,
        quality: 5,
        notes: '',
        surah: '',
        toSurah: '',
        fromAyah: '',
        toAyah: '',
        hizb: '',
        toHizb: '',
        type: 'revision'
    })
    const [reportDates, setReportDates] = useState({
        fromDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        toDate: new Date().toISOString().split('T')[0]
    })

    // Edit states
    const [editingMemorizationId, setEditingMemorizationId] = useState<number | null>(null)
    const [editingAttendanceId, setEditingAttendanceId] = useState<number | null>(null)
    const [memorizationForm, setMemorizationForm] = useState({
        surah: '',
        toSurah: '',
        fromAyah: '',
        toAyah: '',
        hizb: '',
        toHizb: '',
        pages: '',
        notes: '',
        evaluation: '',
        isCompleted: false,
        date: new Date().toISOString().split('T')[0]
    })

    const [revisionForm, setRevisionForm] = useState({
        surah: '',
        toSurah: '',
        fromAyah: '',
        toAyah: '',
        hizb: '',
        toHizb: '',
        notes: '',
        scheduledFor: new Date().toISOString().split('T')[0],
        quality: 5
    })
    const [editingRevisionId, setEditingRevisionId] = useState<number | null>(null)

    const [ijazahForm, setIjazahForm] = useState({
        title: '',
        surah: '',
        teacherId: '',
        riwaya: 'حفص عن عاصم',
        type: 'إتقان',
        issuedAt: new Date().toISOString().split('T')[0],
        notes: ''
    })
    const [editingIjazahId, setEditingIjazahId] = useState<number | null>(null)


    const [attendanceForm, setAttendanceForm] = useState({
        date: new Date().toISOString().split('T')[0],
        status: 'present',
        reason: ''
    })

    const [certificateForm, setCertificateForm] = useState({
        title: '',
        description: '',
        type: 'hizb', // hizb | full
        hizbNumber: '',
        showDescription: true,
        showHizb: true,
        showType: true
    })

    const [previewUrl, setPreviewUrl] = useState<string | null>(null)
    const [previewCert, setPreviewCert] = useState<any | null>(null)
    const [bulletinPreviewUrl, setBulletinPreviewUrl] = useState<string | null>(null)
    const [bulletinDates, setBulletinDates] = useState<{ start: Date, end: Date } | null>(null)

    // Document states
    const [filePreview, setFilePreview] = useState<{ url: string; type: string; title: string } | null>(null)
    const [uploadingFile, setUploadingFile] = useState(false)

    // Plan states
    const [showPlanForm, setShowPlanForm] = useState(false)
    const [showProgressModal, setShowProgressModal] = useState<number | null>(null)
    const [progressValue, setProgressValue] = useState(0)
    const [editingPlanId, setEditingPlanId] = useState<number | null>(null)
    const [linkedPlanId, setLinkedPlanId] = useState<number | null>(null) // Tracks the plan that triggered memorization
    const [planForm, setPlanForm] = useState({
        title: '',
        description: '',
        targetSurah: '',
        targetToSurah: '',
        targetFromAyah: '',
        targetToAyah: '',
        targetHizb: '',
        targetPages: '',
        startDate: new Date().toISOString().split('T')[0],
        endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0] // Default to 1 week from now
    })

    useEffect(() => {
        loadStudent()
    }, [id])

    async function loadStudent() {
        try {
            const data = await getStudentById(Number(id))
            if (data) {
                // Map photos and documents to secure protocol
                if (data.photo) data.photo = formatAppPath(data.photo)

                if (data.documents) {
                    data.documents = data.documents.map((doc: any) => ({
                        ...doc,
                        displayPath: doc.fileType === 'image' ? formatAppPath(doc.filePath) : undefined
                    }))
                }

                // Load additional data in parallel
                try {
                    const [statsData, achievementsData, reviewsData, completedData, goalData, teachersData] = await Promise.all([
                        getMemorizationStats(Number(id)),
                        getAchievementsByStudent(Number(id)),
                        getPendingReviewSessions(Number(id)),
                        getCompletedReviewSessions(Number(id)),
                        getTodayGoal(Number(id)),
                        getAllTeachers()
                    ])
                    setMemStats(statsData)
                    setAchievements(achievementsData || [])
                    setPendingReviews(reviewsData || [])
                    setCompletedReviews(completedData || [])
                    setTodayGoal(goalData)
                    setTeachers(teachersData || [])
                } catch (statsError) {
                    console.error('Error loading stats:', statsError)
                }
            }
            setStudent(data)

        } catch (error) {
            console.error('Error loading student:', error)
        } finally {
            setLoading(false)
        }
    }

    async function handleGenerateLinkCode() {
        if (!student) return
        setGeneratingLink(true)
        try {
            const updated = await generateStudentLinkCode(student.id)
            if (updated) {
                setStudent({ ...student, linkCode: updated.linkCode } as any)
                showNotification('تم إنشاء رمز الربط بنجاح', 'success')
            }
        } catch (error) {
            console.error('Error generating link code:', error)
            showNotification('حدث خطأ أثناء إنشاء رمز الربط', 'error')
        } finally {
            setGeneratingLink(false)
        }
    }

    // Reset forms
    function resetMemorizationForm() {
        setMemorizationForm({ surah: '', toSurah: '', fromAyah: '', toAyah: '', hizb: '', toHizb: '', pages: '', notes: '', evaluation: '', isCompleted: false, date: new Date().toISOString().split('T')[0] })
        setLinkedPlanId(null)
        setShowMemorizationForm(false)
        setEditingMemorizationId(null)
    }

    function resetAttendanceForm() {
        setAttendanceForm({ date: new Date().toISOString().split('T')[0], status: 'present', reason: '' })
        setShowAttendanceForm(false)
        setEditingAttendanceId(null)
    }

    // Edit handlers
    function handleEditMemorization(item: StudentData['memorization'][0]) {
        setEditingMemorizationId(item.id)
        setMemorizationForm({
            surah: item.surah,
            toSurah: item.toSurah || '',
            fromAyah: item.fromAyah ? String(item.fromAyah) : '',
            toAyah: item.toAyah ? String(item.toAyah) : '',
            hizb: item.hizb || '',
            toHizb: item.toHizb || '',
            pages: item.pages ? String(item.pages) : '',
            notes: item.notes || '',
            evaluation: item.evaluation || '',
            isCompleted: item.isCompleted || false,
            date: new Date(item.date).toISOString().split('T')[0]
        })
        setShowMemorizationForm(true)
    }

    function handleEditAttendance(item: StudentData['attendances'][0]) {
        setEditingAttendanceId(item.id)
        setAttendanceForm({
            date: new Date(item.date).toISOString().split('T')[0],
            status: item.status,
            reason: item.reason || ''
        })
        setShowAttendanceForm(true)
    }

    async function handleSaveMemorization(e: React.FormEvent) {
        e.preventDefault()
        if (!memorizationForm.surah) return

        setSaving(true)
        try {
            // Auto-register attendance for the student
            const targetDate = memorizationForm.date ? new Date(memorizationForm.date) : new Date()
            targetDate.setHours(0, 0, 0, 0)

            await bulkCreateAttendance([{
                date: targetDate,
                status: 'present',
                studentId: Number(id)
            }])

            const data = {
                surah: memorizationForm.surah,
                toSurah: memorizationForm.toSurah || undefined,
                fromAyah: memorizationForm.fromAyah ? Number(memorizationForm.fromAyah) : undefined,
                toAyah: memorizationForm.toAyah ? Number(memorizationForm.toAyah) : undefined,
                hizb: memorizationForm.hizb || undefined,
                toHizb: memorizationForm.toHizb || undefined,
                pages: memorizationForm.pages ? Number(memorizationForm.pages) : undefined,
                notes: memorizationForm.notes || undefined,
                evaluation: memorizationForm.evaluation || undefined,
                isCompleted: memorizationForm.isCompleted,
                date: new Date(memorizationForm.date)
            }

            if (editingMemorizationId) {
                await updateMemorization(editingMemorizationId, data)
            } else {
                const newRecord = await createMemorization({ ...data, studentId: Number(id) })

                // === SYNCHRONIZATION ===
                const studentIdId = Number(id)
                const pagesAdded = memorizationForm.pages ? Number(memorizationForm.pages) : 0

                // 1. Update Daily Goal Progress
                try {
                    const todayGoal = await getTodayGoal(studentIdId)
                    if (todayGoal && !todayGoal.isCompleted) {
                        let increment = 0
                        if (todayGoal.targetType === 'pages' && pagesAdded > 0) {
                            increment = pagesAdded
                        } else if (todayGoal.targetType === 'verses' && memorizationForm.toAyah && memorizationForm.fromAyah) {
                            increment = Number(memorizationForm.toAyah) - Number(memorizationForm.fromAyah) + 1
                        }
                        if (increment > 0) {
                            await updateGoalProgress(todayGoal.id, todayGoal.achievedAmount + increment)
                        }
                    }
                } catch (err) {
                    console.error('Error updating goal:', err)
                }

                // 2. Schedule Review Sessions (Spaced Repetition)
                if (memorizationForm.isCompleted && newRecord) {
                    try {
                        const reviewDates = [1, 3, 7, 14, 30] // Days after memorization
                        for (const days of reviewDates) {
                            const reviewDate = new Date()
                            reviewDate.setDate(reviewDate.getDate() + days)
                            await createReviewSession({
                                studentId: studentIdId,
                                surah: memorizationForm.surah,
                                hizb: memorizationForm.hizb || undefined,
                                fromAyah: memorizationForm.fromAyah ? Number(memorizationForm.fromAyah) : undefined,
                                toAyah: memorizationForm.toAyah ? Number(memorizationForm.toAyah) : undefined,
                                scheduledFor: reviewDate,
                                notes: `مراجعة ${reviewDates.indexOf(days) + 1}`
                            })
                        }
                    } catch (err) {
                        console.error('Error creating reviews:', err)
                    }
                }

                // 3. Check for Achievements
                try {
                    const existingAchievements = await getAchievementsByStudent(studentIdId)
                    const achievementTypes = existingAchievements.map((a: any) => a.type)

                    // First memorization achievement
                    if (!achievementTypes.includes('first_memorization')) {
                        await createAchievement({
                            studentId: studentIdId,
                            type: 'first_memorization',
                            title: 'بداية الرحلة',
                            description: 'سجل أول حفظ في المنظومة',
                            icon: '🌟',
                            points: 10
                        })
                    }
                } catch (err) {
                    console.error('Error checking achievements:', err)
                }

                // Handle plan progress synchronization
                if (student && student.memorizationPlans) {
                    let planToUpdate: any = null

                    for (const plan of student.memorizationPlans) {
                        if (plan.status === 'completed') continue

                        const matchesSurah = plan.targetSurah && (plan.targetSurah === memorizationForm.surah)
                        const matchesHizb = plan.targetHizb && memorizationForm.hizb && memorizationForm.hizb.includes(plan.targetHizb)
                        const isLinked = linkedPlanId === plan.id

                        if (matchesSurah || matchesHizb || isLinked) {
                            planToUpdate = plan
                            break // Found the relevant plan
                        }
                    }

                    // Manual Progress Trigger: If we found a matching plan, open the progress modal
                    if (planToUpdate) {
                        setTimeout(() => {
                            setShowProgressModal(planToUpdate.id)
                            setProgressValue(planToUpdate.progress)
                            setActiveTab('plans') // Switch to plans to see the update
                        }, 500)
                    }
                }
            }
            setLinkedPlanId(null)
            resetMemorizationForm()
            await loadStudent()
        } catch (error) {
            console.error('Error saving memorization:', error)
            showNotification('حدث خطأ أثناء الحفظ', 'error')
        } finally {
            setSaving(false)
        }
    }

    async function handleDeleteMemorization(memId: number) {
        const isConfirmed = await showConfirm('هل أنت متأكد من حذف هذا التسجيل؟')
        if (isConfirmed) {
            try {
                await deleteMemorization(memId)
                await loadStudent()
            } catch (error) {
                console.error('Error deleting:', error)
            }
        }
    }

    // Attendance handlers
    async function handleSaveAttendance(e: React.FormEvent) {
        e.preventDefault()
        if (!attendanceForm.date) return

        setSaving(true)
        try {
            if (editingAttendanceId) {
                await updateAttendance(editingAttendanceId, {
                    status: attendanceForm.status,
                    reason: attendanceForm.reason || undefined,
                })
            } else {
                await createAttendance({
                    studentId: Number(id),
                    date: new Date(attendanceForm.date),
                    status: attendanceForm.status,
                    reason: attendanceForm.reason || undefined,
                })
            }
            resetAttendanceForm()
            await loadStudent()
        } catch (error) {
            console.error('Error saving attendance:', error)
            showNotification('حدث خطأ أثناء الحفظ', 'error')
        } finally {
            setSaving(false)
        }
    }

    async function handleDeleteAttendance(attId: number) {
        const isConfirmed = await showConfirm('هل أنت متأكد من حذف هذا التسجيل؟')
        if (isConfirmed) {
            try {
                await deleteAttendance(attId)
                await loadStudent()
            } catch (error) {
                console.error('Error deleting:', error)
            }
        }
    }

    // Revision handlers
    async function handleSaveRevision(e: React.FormEvent) {
        e.preventDefault()
        if (!revisionForm.surah || !revisionForm.scheduledFor) return
        setSaving(true)
        try {
            if (editingRevisionId) {
                await updateReviewSession(editingRevisionId, {
                    surah: revisionForm.surah,
                    toSurah: revisionForm.toSurah || undefined,
                    fromAyah: revisionForm.fromAyah ? Number(revisionForm.fromAyah) : undefined,
                    toAyah: revisionForm.toAyah ? Number(revisionForm.toAyah) : undefined,
                    hizb: revisionForm.hizb || undefined,
                    toHizb: revisionForm.toHizb || undefined,
                    notes: revisionForm.notes || undefined,
                    quality: revisionForm.quality || 5,
                    scheduledFor: new Date(revisionForm.scheduledFor)
                })
            } else {
                await createReviewSession({
                    surah: revisionForm.surah,
                    toSurah: revisionForm.toSurah || undefined,
                    fromAyah: revisionForm.fromAyah ? Number(revisionForm.fromAyah) : undefined,
                    toAyah: revisionForm.toAyah ? Number(revisionForm.toAyah) : undefined,
                    hizb: revisionForm.hizb || undefined,
                    toHizb: revisionForm.toHizb || undefined,
                    notes: revisionForm.notes || undefined,
                    studentId: Number(id),
                    scheduledFor: new Date(revisionForm.scheduledFor)
                })
            }
            setShowRevisionForm(false)
            setEditingRevisionId(null)
            setRevisionForm({
                surah: '', toSurah: '', fromAyah: '', toAyah: '', hizb: '', toHizb: '', notes: '', scheduledFor: new Date().toISOString().split('T')[0], quality: 5
            })
            await loadStudent()
        } catch (error) {
            console.error('Error saving revision:', error)
            showNotification('حدث خطأ أثناء الحفظ', 'error')
        } finally {
            setSaving(false)
        }
    }

    async function handleCompleteRevision() {
        setSaving(true)
        try {
            // Auto-register attendance for the student
            const today = new Date()
            today.setHours(0, 0, 0, 0)
            await bulkCreateAttendance([{
                date: today,
                status: 'present',
                studentId: Number(id)
            }])

            const portionData = {
                surah: evaluationData.surah,
                toSurah: evaluationData.toSurah,
                fromAyah: evaluationData.fromAyah ? Number(evaluationData.fromAyah) : undefined,
                toAyah: evaluationData.toAyah ? Number(evaluationData.toAyah) : undefined,
                hizb: evaluationData.hizb,
                toHizb: evaluationData.toHizb
            }

            if (evaluationData.type === 'ijazah') {
                if (isEditingCompleted && evaluationData.revId) {
                    await updateMemorization(Number(evaluationData.revId), {
                        ...portionData,
                        evaluation: getEvaluationTypeFromRating(evaluationData.quality),
                        notes: evaluationData.notes,
                        ijazahId: evaluationData.ijazahId
                    })
                } else {
                    // حفظ عرض الإجازة مباشرة في جدول المحفوظ بنوع ijazah_khitmah
                    await createMemorization({
                        studentId: Number(id),
                        ...portionData,
                        evaluation: getEvaluationTypeFromRating(evaluationData.quality),
                        notes: evaluationData.notes,
                        date: new Date(),
                        isCompleted: true,
                        type: 'ijazah_khitmah',
                        ijazahId: evaluationData.ijazahId
                    })
                }
            } else {
                // إتمام جلسة مراجعة مجدولة
                if (!evaluationData.revId) return

                if (isEditingCompleted) {
                    await updateReviewSession(evaluationData.revId, {
                        quality: evaluationData.quality,
                        notes: evaluationData.notes,
                        isCompleted: true,
                        ...portionData
                    })
                } else {
                    await completeReviewSession(
                        evaluationData.revId,
                        evaluationData.quality,
                        evaluationData.notes,
                        portionData
                    )
                }
            }

            setShowEvaluationModal(false)
            setEvaluationData({
                revId: null,
                quality: 5,
                notes: '',
                surah: '',
                toSurah: '',
                fromAyah: '',
                toAyah: '',
                hizb: '',
                toHizb: '',
                type: 'revision'
            })
            setIsEditingCompleted(false)
            await loadStudent()
        } catch (error) {
            console.error('Error completing/updating revision:', error)
            showNotification('حدث خطأ أثناء إتمام/تحديث المراجعة', 'error')
        } finally {
            setSaving(false)
        }
    }

    function getEvaluationTypeFromRating(rating: number): string {
        if (rating >= 5) return 'excellent'
        if (rating >= 4) return 'good'
        if (rating >= 3) return 'acceptable'
        return 'weak'
    }

    async function handleDeleteRevision(revId: number) {
        const isConfirmed = await showConfirm('هل أنت متأكد من حذف هذه المراجعة؟')
        if (isConfirmed) {
            try {
                await deleteReviewSession(revId)
                await loadStudent()
            } catch (error) {
                console.error('Error deleting revision:', error)
            }
        }
    }

    // Ijazah handlers
    async function handleSaveIjazah(e: React.FormEvent) {
        e.preventDefault()
        if (!ijazahForm.title || !ijazahForm.issuedAt) return
        setSaving(true)
        try {
            const data = {
                ...ijazahForm,
                studentId: Number(id),
                teacherId: ijazahForm.teacherId ? Number(ijazahForm.teacherId) : undefined,
                issuedAt: new Date(ijazahForm.issuedAt)
            }
            if (editingIjazahId) {
                await updateIjazah(editingIjazahId, data)
            } else {
                await createIjazah(data)
            }
            setShowIjazahForm(false)
            setEditingIjazahId(null)
            setIjazahForm({
                title: '', surah: '', teacherId: '', riwaya: 'حفص عن عاصم', type: 'إتقان', issuedAt: new Date().toISOString().split('T')[0], notes: ''
            })
            await loadStudent()
        } catch (error) {
            console.error('Error saving ijazah:', error)
            showNotification('حدث خطأ أثناء الحفظ', 'error')
        } finally {
            setSaving(false)
        }
    }

    async function handleDeleteIjazah(ijId: number) {
        const isConfirmed = await showConfirm('هل أنت متأكد من حذف هذه الإجازة؟')
        if (isConfirmed) {
            try {
                await deleteIjazah(ijId)
                await loadStudent()
            } catch (error) {
                console.error('Error deleting ijazah:', error)
            }
        }
    }

    const overdueReviews = pendingReviews.filter(r => {
        const reviewDate = new Date(r.scheduledFor)
        const today = new Date()
        today.setHours(0, 0, 0, 0)
        return reviewDate < today
    })

    const todayReviewsArr = pendingReviews.filter(r => {
        const reviewDate = new Date(r.scheduledFor)
        const today = new Date()
        return reviewDate.toDateString() === today.toDateString()
    })

    const upcomingReviewsArr = pendingReviews.filter(r => {
        const reviewDate = new Date(r.scheduledFor)
        const today = new Date()
        return reviewDate > today && reviewDate.toDateString() !== today.toDateString()
    })

    // Certificate handlers
    async function handleAddCertificate(e: React.FormEvent) {
        e.preventDefault()
        if (!certificateForm.title) return

        setSaving(true)
        try {
            await createCertificate({
                studentId: Number(id),
                title: certificateForm.title,
                description: certificateForm.description || undefined,
                hizbNumber: (certificateForm.type === 'hizb' && certificateForm.hizbNumber) ? Number(certificateForm.hizbNumber) : undefined,
                isFullQuran: certificateForm.type === 'full',
                showDescription: certificateForm.showDescription,
                showHizb: certificateForm.showHizb,
                showType: certificateForm.showType
            })
            setCertificateForm({
                title: '',
                description: '',
                type: 'hizb',
                hizbNumber: '',
                showDescription: true,
                showHizb: true,
                showType: true
            })
            setShowCertificateForm(false)
            await loadStudent()
        } catch (error) {
            console.error('Error adding certificate:', error)
            showNotification('حدث خطأ أثناء الحفظ', 'error')
        } finally {
            setSaving(false)
        }
    }

    async function handleDeleteCertificate(certId: number) {
        const isConfirmed = await showConfirm('هل أنت متأكد من حذف هذه الشهادة؟')
        if (isConfirmed) {
            try {
                await deleteCertificate(certId)
                await loadStudent()
            } catch (error) {
                console.error('Error deleting certificate:', error)
                showNotification('حدث خطأ أثناء الحذف', 'error')
            }
        }
    }

    // Document handlers
    async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0]
        if (!file) return

        setUploadingFile(true)
        try {
            const reader = new FileReader()
            reader.onload = async () => {
                const base64 = reader.result as string
                const savedPath = await window.api.saveStudentFile(Number(id), file.name, base64, 'document')

                await window.api.createStudentDocument({
                    title: file.name,
                    filePath: savedPath,
                    fileType: file.type.includes('pdf') ? 'pdf' : 'image',
                    studentId: Number(id)
                })

                await loadStudent()
            }
            reader.readAsDataURL(file)
        } catch (error) {
            console.error('Error uploading file:', error)
            showNotification('حدث خطأ أثناء رفع الملف', 'error')
        } finally {
            setUploadingFile(false)
        }
    }

    async function handleDeleteDocument(docId: number, filePath: string) {
        const isConfirmed = await showConfirm('هل أنت متأكد من حذف هذا الملف؟')
        if (isConfirmed) {
            try {
                await window.api.deleteStudentFile(filePath)
                await window.api.deleteStudentDocument(docId)
                await loadStudent()
            } catch (error) {
                console.error('Error deleting document:', error)
                showNotification('حدث خطأ أثناء حذف الملف', 'error')
            }
        }
    }

    async function handlePreviewFile(doc: StudentData['documents'][0]) {
        try {
            const base64 = await window.api.readFileAsBase64(doc.filePath)
            setFilePreview({
                url: base64,
                type: doc.fileType,
                title: doc.title
            })
        } catch (error) {
            console.error('Error reading file for preview:', error)
            showNotification('تعذر فتح الملف', 'error')
        }
    }

    async function handleDownloadFile(doc: StudentData['documents'][0]) {
        try {
            const success = await window.api.downloadFile(doc.filePath, doc.title)
            if (success) {
                // Optional: Show a toast or success message
            }
        } catch (error) {
            console.error('Error downloading file:', error)
            showNotification('تعذر تحميل الملف', 'error')
        }
    }

    async function generatePDF(cert: any, isPreview = false) {
        if (!isPreview) setSaving(true)
        try {
            const settings = await getSettings()
            const { jsPDF } = await import('jspdf')

            const canvas = document.createElement('canvas')
            const ctx = canvas.getContext('2d')
            if (!ctx) throw new Error('Could not create canvas context')

            // High resolution for clear text (A4 Landscape)
            canvas.width = 2970
            canvas.height = 2100

            // 1. Load Template
            const templatePath = 'C:/Users/Eskander/.gemini/antigravity/brain/614cf0f8-1799-425c-9983-dc59736e3955/uploaded_image_1769013574517.jpg'
            const templateB64 = await window.api.readFileAsBase64(templatePath)

            const templateImg = new Image()
            await new Promise((resolve, reject) => {
                templateImg.onload = resolve
                templateImg.onerror = reject
                templateImg.src = templateB64
            })

            ctx.drawImage(templateImg, 0, 0, canvas.width, canvas.height)

            // 2. Text Style Configuration
            ctx.direction = 'rtl'
            ctx.textBaseline = 'bottom'
            ctx.fillStyle = '#0f4c81'

            // Line 1: School Name
            ctx.textAlign = 'center'
            ctx.font = 'bold 80px "Cairo", "Segoe UI", Tahoma, serif'
            ctx.fillText(settings.schoolName || 'المدرسة القرآنية', canvas.width * 0.44, 929)

            // Line 2: Student Name
            ctx.font = 'bold 80px "Cairo", "Segoe UI", Tahoma, serif'
            ctx.fillText(`${student!.firstName} ${student!.lastName}`, canvas.width * 0.57, 1100)

            // Line 3: Achievement Details
            ctx.font = 'bold 80px "Cairo", "Segoe UI", Arial, sans-serif'
            let achievementDetail = cert.title

            if (cert.showType) {
                const typeTxt = cert.isFullQuran ? 'القرآن الكريم كاملاً' : (cert.showHizb && cert.hizbNumber ? `الحزب ${cert.hizbNumber}` : '')
                if (typeTxt) achievementDetail += ` - ${typeTxt}`
            } else if (cert.showHizb && cert.hizbNumber && !cert.isFullQuran) {
                achievementDetail += ` - الحزب ${cert.hizbNumber}`
            }

            ctx.fillText(achievementDetail, canvas.width * 0.7, 1400)

            // Line 4: Description
            if (cert.description && cert.showDescription) {
                ctx.font = 'bold 60px "Cairo", "Segoe UI", Arial, sans-serif'
                ctx.fillText(cert.description, canvas.width * 0.6, 1490)
            }

            // Date
            const dateStr = new Date(cert.issuedAt).toLocaleDateString('ar-DZ')
            ctx.font = 'bold 70px "Cairo", "Segoe UI", Arial, sans-serif'
            ctx.fillText(dateStr, canvas.width * 0.27, 1645)

            // 3. School Logo (Overlay)
            if (settings.schoolLogo) {
                const logoImg = new Image()
                await new Promise((resolve, reject) => {
                    logoImg.onload = resolve
                    logoImg.onerror = reject
                    logoImg.src = settings.schoolLogo
                })
                ctx.drawImage(logoImg, 2350, 500, 240, 240)
            }

            const imgQuality = isPreview ? 0.7 : 0.95
            const finalImgData = canvas.toDataURL('image/jpeg', imgQuality)

            if (isPreview) {
                setPreviewUrl(finalImgData)
                setPreviewCert(cert)
                return
            }

            // 4. Save PDF
            const doc = new jsPDF({
                orientation: 'landscape',
                unit: 'mm',
                format: 'a4'
            })

            doc.addImage(finalImgData, 'JPEG', 0, 0, 297, 210)
            doc.save(`شهادة_${student!.firstName}_${student!.lastName}.pdf`)

        } catch (error) {
            console.error('Error generating PDF:', error)
            showNotification('حدث خطأ أثناء معالجة الشهادة.', 'error')
        } finally {
            if (!isPreview) setSaving(false)
        }
    }

    async function generateTrackingReportPDF(startDate: Date, endDate: Date, isPreview = false) {
        if (!student) return
        if (!isPreview) setSaving(true)
        try {
            const { jsPDF } = await import('jspdf')
            const canvas = document.createElement('canvas')
            const ctx = canvas.getContext('2d')
            const margin = 150
            if (!ctx) throw new Error('Could not create canvas context')

            // 4. Data Consolidation Helper
            const getLocalDS = (date: Date) => {
                return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
            }

            const reportPoints: any[] = []
            const current = new Date(startDate)
            current.setHours(0, 0, 0, 0)
            const stop = new Date(endDate)
            stop.setHours(23, 59, 59, 999)

            // Iterate day by day using local date logic
            for (let d = new Date(current); d <= stop; d.setDate(d.getDate() + 1)) {
                const dateStr = getLocalDS(d)
                const attendance = student.attendances.find(a => getLocalDS(new Date(a.date)) === dateStr)

                if (attendance) {
                    const dailyMems = student.memorization.filter(m => getLocalDS(new Date(m.date)) === dateStr)
                    const dailyRevs = completedReviews.filter(r => getLocalDS(new Date(r.date)) === dateStr)

                    if (attendance.status === 'present' || attendance.status === 'late') {
                        const attStatus = attendance.status === 'present' ? 'حاضر' : 'متأخر'
                        const maxRows = Math.max(dailyMems.length, dailyRevs.length, 1)

                        for (let i = 0; i < maxRows; i++) {
                            const m = dailyMems[i]
                            const r = dailyRevs[i]

                            const formatEntry = (e: any) => {
                                if (!e) return '-'
                                const cleanHizb = (h: string) => h ? h.replace(/^(حزب|الحزب)\s+/, '').trim() : ''
                                const startHizb = e.hizb
                                const startSurah = e.surah
                                const startAyah = e.fromAyah || e.ayah

                                const endHizb = e.toHizb || e.hizb
                                const endSurah = e.toSurah || e.surah
                                const endAyah = e.toAyah

                                const startPoint = [
                                    startHizb ? `حزب ${cleanHizb(startHizb)}` : '',
                                    startSurah || '',
                                    startAyah ? `اية (${startAyah})` : ''
                                ].filter(Boolean).join(' ')

                                if (!e.toSurah && !e.toHizb && !e.toAyah) return startPoint || '-'

                                const endPoint = [
                                    endHizb ? `حزب ${cleanHizb(endHizb)}` : '',
                                    endSurah || '',
                                    endAyah ? `اية (${endAyah})` : ''
                                ].filter(Boolean).join(' ')

                                return `${startPoint} ->\n${endPoint}`
                            }

                            const memTxt = formatEntry(m)
                            const revTxt = formatEntry(r)

                            reportPoints.push({
                                date: new Date(d),
                                attStatus: i === 0 ? attStatus : '"', // Only show attendance on first line of the day to avoid visual clutter
                                memTarget: memTxt,
                                pages: m?.pages || '-',
                                memEval: m?.evaluation || '-',
                                memNotes: m?.notes || '-',
                                revTarget: revTxt,
                                revEval: r?.quality ? `${r.quality}★` : '-',
                                revNotes: r?.notes || '-',
                                isAbsent: false
                            })
                        }
                    } else if (attendance.status === 'absent') {
                        reportPoints.push({
                            date: new Date(d),
                            attStatus: 'غائب',
                            memTarget: '-', pages: '-', memEval: '-', memNotes: '-',
                            revTarget: '-', revEval: '-', revNotes: '-',
                            isAbsent: true
                        })
                    }
                }
            }

            const headerHeight = 900 // approximate header height including info
            const progressHeight = 250 // approximate progress bar section
            const rowHeight = 120
            const totalRequiredHeight = headerHeight + progressHeight + (reportPoints.length * rowHeight) + rowHeight + (margin * 2)

            // A4 Landscape resolution (pixels at 300 DPI approx)
            canvas.width = 3508
            canvas.height = Math.max(2480, totalRequiredHeight)

            // Fill background
            ctx.fillStyle = '#ffffff'
            ctx.fillRect(0, 0, canvas.width, canvas.height)

            // Header Section - Arabic RTL
            ctx.direction = 'rtl'

            // Standard Header
            const { headerEndY } = await drawPDFHeader(
                ctx, canvas.width,
                'كشف التتبع الشامل',
                `الفترة: من ${startDate.toLocaleDateString('ar-DZ')} إلى ${endDate.toLocaleDateString('ar-DZ')}`
            )

            // Student & Period Info
            const infoY = headerEndY + 40
            ctx.textAlign = 'right'
            ctx.fillStyle = '#1e293b'
            ctx.font = '50px "Cairo", "Segoe UI", Tahoma, serif'
            ctx.fillText(`اسم الطالب: ${student.firstName} ${student.lastName}`, canvas.width - margin, infoY)
            ctx.fillText(`الفوج: ${student.groups.map(g => g.name).join('، ') || '-'}`, canvas.width - margin, infoY + 80)

            ctx.textAlign = 'left'
            ctx.fillText(`تاريخ الطباعة: ${new Date().toLocaleDateString('ar-DZ')}`, margin, infoY)

            // Calculate overall progress for the student
            const baseCompletedAhzab = calculateCompletedAhzab(student.memorization || [], student.memorizationPlans || [])
            const pdfCompletedAhzab = new Set(baseCompletedAhzab)
            for (let i = 1; i <= 60; i++) {
                if (!pdfCompletedAhzab.has(i)) {
                    const prog = getHizbProgress(i, student.memorization || [])
                    if (prog.percentage === 100) {
                        pdfCompletedAhzab.add(i)
                    }
                }
            }
            const completedCount = pdfCompletedAhzab.size
            const overallPercentage = Math.round((completedCount / 60) * 100)

            // Draw Overall Progress Bar
            const progressY = infoY + 160
            ctx.fillStyle = '#1e293b'
            ctx.font = 'bold 45px "Cairo", "Segoe UI", Tahoma, serif'
            ctx.textAlign = 'right'
            ctx.fillText('إجمالي تقدم حفظ القرآن الكريم:', canvas.width - margin, progressY)

            ctx.textAlign = 'left'
            ctx.fillStyle = '#10b981'
            ctx.fillText(`${overallPercentage}% (${completedCount} أحزاب)`, margin, progressY)

            // Draw Bar
            const barY = progressY + 30
            const barWidth = canvas.width - (margin * 2)
            const barHeight = 40

            // Background
            ctx.fillStyle = '#e2e8f0'
            ctx.beginPath()
            ctx.roundRect(margin, barY, barWidth, barHeight, barHeight / 2)
            ctx.fill()

            // Fill
            if (overallPercentage > 0) {
                ctx.fillStyle = '#10b981'
                ctx.beginPath()
                // Convert percentage to RTL fill: start from right (margin + barWidth), extend leftwards
                const fillWidth = barWidth * (overallPercentage / 100)
                const startX = margin + barWidth - fillWidth
                ctx.roundRect(startX, barY, fillWidth, barHeight, barHeight / 2)
                ctx.fill()
            }


            // 5. Draw Table
            const startY = progressY + 120
            let currentY = startY
            const tableWidth = canvas.width - (margin * 2)

            // Requested Columns: التاريخ | الحضور | المقدار المحفوظ | عدد الصفحات | التقييم | ملاحظات الحفظ | مقدار المراجعة | تقييم المراجعة | ملاحظات المراجعة
            // We have 9 columns. Allocate widths:
            // Date: 10%, Att: 7%, MemTarget: 17%, Pages: 6%, MemEval: 7%, MemNotes: 14%, RevTarget: 17%, RevEval: 8%, RevNotes: 14%
            const colWidths = [0.10, 0.07, 0.17, 0.06, 0.07, 0.14, 0.17, 0.08, 0.14]
            const colStarts: number[] = []
            let tempX = margin + tableWidth
            for (let i = 0; i < colWidths.length; i++) {
                tempX -= tableWidth * colWidths[i]
                colStarts.push(tempX)
            }

            // Headers
            ctx.fillStyle = '#f1f5f9'
            ctx.fillRect(margin, currentY, tableWidth, rowHeight)
            ctx.strokeStyle = '#cbd5e1'
            ctx.lineWidth = 3
            ctx.strokeRect(margin, currentY, tableWidth, rowHeight)

            ctx.fillStyle = '#0f172a'
            ctx.font = 'bold 36px "Cairo", "Segoe UI", Tahoma, serif'
            ctx.textAlign = 'center'

            const headers = ['التاريخ', 'الحضور', 'المقدار المحفوظ', 'الصفحات', 'التقييم', 'ملاحظات الحفظ', 'مقدار المراجعة', 'تقييم المراجعة', 'ملاحظات المراجعة']
            headers.forEach((h, i) => {
                ctx.fillText(h, colStarts[i] + (tableWidth * colWidths[i]) / 2, currentY + rowHeight - 45)
                // Draw separator to the right of the column (logical transition between columns)
                if (i < headers.length - 1) {
                    ctx.beginPath()
                    ctx.moveTo(colStarts[i], currentY)
                    ctx.lineTo(colStarts[i], currentY + rowHeight)
                    ctx.stroke()
                }
            })
            currentY += rowHeight

            // Table Rows
            ctx.font = '32px "Cairo", "Segoe UI", Tahoma, serif'

            // Draw rows, with possible page breaks
            const pageHeight = canvas.height
            const maxBottom = pageHeight - margin

            for (let i = 0; i < reportPoints.length; i++) {
                const row = reportPoints[i]

                if (i % 2 === 1) {
                    ctx.fillStyle = '#f8fafc'
                    ctx.fillRect(margin, currentY, tableWidth, rowHeight)
                }

                ctx.strokeStyle = '#cbd5e1'
                ctx.strokeRect(margin, currentY, tableWidth, rowHeight)

                // Fill Content
                if (row.isAbsent) {
                    ctx.fillStyle = '#ef4444' // Red for absent
                } else {
                    ctx.fillStyle = '#1e293b'
                }

                // Center text helper with wrapping
                const drawCellText = (text: string, colIndex: number, isEval: boolean = false) => {
                    const textStr = String(text || '-');
                    const colWidth = tableWidth * colWidths[colIndex];
                    const x = colStarts[colIndex] + colWidth / 2;
                    const maxWidth = colWidth - 25; // padding

                    if (isEval && textStr !== '-' && textStr !== '"') {
                        const label = textStr.includes('★') ? textStr : getEvaluationLabel(textStr)
                        ctx.fillText(label, x, currentY + rowHeight - 45)
                    } else if (textStr === '-' || textStr === '"') {
                        ctx.fillText(textStr, x, currentY + rowHeight - 45);
                    } else {
                        // Multi-line wrap logic (respects \n)
                        const forcedLines = textStr.split('\n');
                        const lines: string[] = [];

                        forcedLines.forEach(fLine => {
                            const words = fLine.split(/(\s+)/); // Keep spaces
                            let currentLine = "";

                            for (const word of words) {
                                const testLine = currentLine + word;
                                const metrics = ctx.measureText(testLine);
                                if (metrics.width > maxWidth && currentLine.length > 0) {
                                    lines.push(currentLine);
                                    currentLine = word.trim() === "" ? "" : word;
                                } else {
                                    currentLine = testLine;
                                }
                            }
                            if (currentLine.trim() !== "" || lines.length === 0) lines.push(currentLine);
                        });

                        const lineHeight = 42;
                        const totalTextHeight = lines.length * lineHeight;
                        let textY = currentY + (rowHeight - totalTextHeight) / 2 + 35; // Vertical center approx

                        ctx.save();
                        ctx.beginPath();
                        ctx.rect(colStarts[colIndex] + 5, currentY, colWidth - 10, rowHeight);
                        ctx.clip();

                        lines.forEach((line, idx) => {
                            ctx.fillText(line.trim(), x, textY + (idx * lineHeight));
                        });
                        ctx.restore();
                    }
                }

                const dateStr = row.date.toLocaleDateString('ar-DZ')
                drawCellText(dateStr, 0)
                drawCellText(row.attStatus, 1)

                ctx.fillStyle = row.isAbsent ? '#94a3b8' : '#1e293b'
                drawCellText(row.memTarget, 2)
                drawCellText(row.pages, 3)
                drawCellText(row.memEval, 4, true)
                drawCellText(row.memNotes, 5)
                drawCellText(row.revTarget, 6)
                drawCellText(row.revEval, 7, true)
                drawCellText(row.revNotes, 8)

                // Vertical Separators (respecting RTL)
                for (let j = 0; j < colStarts.length - 1; j++) {
                    ctx.beginPath()
                    ctx.moveTo(colStarts[j], currentY)
                    ctx.lineTo(colStarts[j], currentY + rowHeight)
                    ctx.stroke()
                }

                currentY += rowHeight
            }

            const finalImgData = canvas.toDataURL('image/jpeg', isPreview ? 0.8 : 0.95)

            if (isPreview) {
                setBulletinPreviewUrl(finalImgData)
                setBulletinDates({ start: startDate, end: endDate })
                return
            }

            // Determine if we need multiple pages or a continuous long page.
            // A4 ratio is 297/210.
            const a4Ratio = 297 / 210
            const canvasRatio = canvas.height / canvas.width

            // If the canvas is taller than an A4 page, we will output a custom format to show everything continuously.
            let docFormat = 'a4'
            let docHeight = 210
            if (canvasRatio > a4Ratio) {
                // Custom height to fit everything seamlessly
                docHeight = 297 * canvasRatio;
            }

            const pdf = new jsPDF({
                orientation: docHeight > 297 ? 'portrait' : 'landscape',
                unit: 'mm',
                format: [297, docHeight] // width, height (will scale appropriately if custom)
            })

            // If we are standard landscape a4, width is 297 height is 210.
            // If custom, width is 297, height is docHeight.
            pdf.addImage(finalImgData, 'JPEG', 0, 0, 297, docHeight)
            pdf.save(`كشف_تتبع_${student.firstName}_${student.lastName}.pdf`)

        } catch (error) {
            console.error('Error generating report:', error)
            showNotification('حدث خطأ أثناء إنشاء التقرير', 'error')
        } finally {
            setSaving(false)
        }
    }
    function getDurationDays(duration: string): number {
        switch (duration) {
            case '1day': return 1
            case '1week': return 7
            case '2weeks': return 14
            case '1month': return 30
            case '2months': return 60
            case '3months': return 90
            case '6months': return 180
            case '1year': return 365
            default: return 30
        }
    }

    function getDurationLabel(startDate: string, endDate: string): string {
        const start = new Date(startDate)
        const end = new Date(endDate)
        const diffDays = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24))
        if (diffDays <= 0) return 'غير صالح'
        if (diffDays === 1) return 'يوم واحد'
        if (diffDays <= 6) return `${diffDays} أيام`
        if (diffDays === 7) return 'أسبوع واحد'
        if (diffDays <= 13) return `${diffDays} يوم`
        if (diffDays === 14) return 'أسبوعين'
        if (diffDays <= 29) return `${diffDays} يوم`
        if (diffDays <= 31) return 'شهر واحد'
        if (diffDays <= 60) return 'شهرين'
        if (diffDays <= 90) return '3 أشهر'
        if (diffDays <= 180) return '6 أشهر'
        if (diffDays <= 365) return 'سنة واحدة'
        return `${diffDays} يوم`
    }

    function resetPlanForm() {
        setPlanForm({
            title: '',
            description: '',
            targetSurah: '',
            targetToSurah: '',
            targetFromAyah: '',
            targetToAyah: '',
            targetHizb: '',
            targetPages: '',
            startDate: new Date().toISOString().split('T')[0],
            endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
        })
        setEditingPlanId(null)
        setShowPlanForm(false)
    }

    async function handleAddPlan(e: React.FormEvent) {
        e.preventDefault()
        if (!planForm.title) return

        setSaving(true)
        try {
            if (!planForm.title || planForm.title.trim().length < 2) {
                showNotification('الرجاء إدخال عنوان مناسب للخطة (على الأقل حرفين)', 'error')
                return
            }
            const startDate = new Date(planForm.startDate)
            const deadline = new Date(planForm.endDate)

            if (editingPlanId) {
                // Update existing plan
                await updateMemorizationPlan(editingPlanId, {
                    title: planForm.title,
                    description: planForm.description || undefined,
                    targetSurah: planForm.targetSurah || undefined,
                    targetToSurah: planForm.targetToSurah || undefined,
                    targetFromAyah: planForm.targetFromAyah ? Number(planForm.targetFromAyah) : undefined,
                    targetToAyah: planForm.targetToAyah ? Number(planForm.targetToAyah) : undefined,
                    targetHizb: planForm.targetHizb || undefined,
                    targetPages: planForm.targetPages ? Number(planForm.targetPages) : undefined,
                    startDate,
                    deadline,
                })
            } else {
                // Create new plan
                await createMemorizationPlan({
                    title: planForm.title,
                    description: planForm.description || undefined,
                    targetSurah: planForm.targetSurah || undefined,
                    targetToSurah: planForm.targetToSurah || undefined,
                    targetFromAyah: planForm.targetFromAyah ? Number(planForm.targetFromAyah) : undefined,
                    targetToAyah: planForm.targetToAyah ? Number(planForm.targetToAyah) : undefined,
                    targetHizb: planForm.targetHizb || undefined,
                    targetPages: planForm.targetPages ? Number(planForm.targetPages) : undefined,
                    startDate,
                    deadline,
                    studentId: Number(id),
                })
            }
            resetPlanForm()
            await loadStudent()
        } catch (error) {
            console.error('Error saving plan:', error)
            showNotification('حدث خطأ أثناء الحفظ', 'error')
        } finally {
            setSaving(false)
        }
    }

    async function handleUpdateProgress() {
        if (showProgressModal === null) return

        setSaving(true)
        try {
            await updatePlanProgress(showProgressModal, progressValue)
            setShowProgressModal(null)
            setProgressValue(0)
            await loadStudent()
        } catch (error) {
            console.error('Error updating progress:', error)
            showNotification('حدث خطأ أثناء التحديث', 'error')
        } finally {
            setSaving(false)
        }
    }

    async function handleDeletePlan(planId: number) {
        const isConfirmed = await showConfirm('هل أنت متأكد من حذف هذه الخطة؟')
        if (isConfirmed) {
            try {
                await deleteMemorizationPlan(planId)
                await loadStudent()
            } catch (error) {
                console.error('Error deleting:', error)
            }
        }
    }

    function getStatusBadge(status: string, deadline: Date): { class: string; label: string } {
        const now = new Date()
        const deadlineDate = new Date(deadline)

        if (status === 'completed') {
            return { class: 'success', label: '✅ مكتملة' }
        }
        if (deadlineDate < now && status !== 'completed') {
            return { class: 'error', label: '⏰ متأخرة' }
        }
        if (status === 'in_progress') {
            return { class: 'info', label: '🔄 جاري العمل' }
        }
        return { class: 'secondary', label: '⏳ قيد الانتظار' }
    }

    function getDaysRemaining(deadline: Date): number {
        const now = new Date()
        const deadlineDate = new Date(deadline)
        const diff = deadlineDate.getTime() - now.getTime()
        return Math.ceil(diff / (1000 * 60 * 60 * 24))
    }

    if (loading) {
        return <div className="fade-in"><p>جاري التحميل...</p></div>
    }

    if (!student) {
        return (
            <div className="fade-in">
                <div className="card">
                    <div className="empty-state">
                        <p className="empty-state-title">الطالب غير موجود</p>
                        <button type="button" onClick={() => navigate(-1)} className="btn btn-primary" style={{ fontFamily: 'inherit' }}>
                            العودة للطلاب
                        </button>
                    </div>
                </div>
            </div>
        )
    }

    // Calculate attendance rate
    const presentCount = student.attendances.filter(a => a.status === 'present').length
    const attendanceRate = student.attendances.length > 0
        ? Math.round((presentCount / student.attendances.length) * 100)
        : 0

    // Calculate completed Ahzab for maps and progress
    const baseCompletedAhzab = calculateCompletedAhzab(student.memorization || [], student.memorizationPlans || [])
    const completedAhzab = new Set(baseCompletedAhzab)
    for (let i = 1; i <= 60; i++) {
        if (!completedAhzab.has(i)) {
            const prog = getHizbProgress(i, student.memorization || [])
            if (prog.percentage === 100) {
                completedAhzab.add(i)
            }
        }
    }

    return (
        <>
            <div className="fade-in">
                <div className="page-header">
                    <div>
                        <button type="button" onClick={() => navigate(-1)} className="btn-link" style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontFamily: 'inherit', padding: 0 }}>
                            <ArrowRight size={20} />
                            العودة للطلاب
                        </button>
                    </div>
                    <Link to={`/students/${id}/edit`} className="btn btn-secondary">
                        <Edit size={18} />
                        تعديل
                    </Link>
                </div>



                {/* Profile Header Premium */}
                <div className="card glass-card" style={{
                    padding: '40px',
                    borderRadius: '32px',
                    marginBottom: '32px',
                    position: 'relative',
                    border: '1px solid var(--border-light)',
                }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '24px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                            <div style={{
                                width: '100px',
                                height: '100px',
                                borderRadius: '32px',
                                background: 'linear-gradient(135deg, var(--primary), var(--primary-light))',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: 'white',
                                fontSize: '42px',
                                fontWeight: 800,
                                boxShadow: '0 20px 40px rgba(var(--primary-rgb), 0.25)',
                                cursor: student.photo ? 'pointer' : 'default',
                                overflow: 'hidden'
                            }}
                                onClick={() => {
                                    if (student.photo) {
                                        setFilePreview({
                                            url: student.photo,
                                            type: 'image',
                                            title: `صورة: ${student.firstName} ${student.lastName}`
                                        })
                                    }
                                }}
                            >
                                {student.photo ? (
                                    <img src={student.photo} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                ) : (
                                    student.firstName.charAt(0)
                                )}
                            </div>

                            <div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                                    <h1 style={{ fontSize: '32px', fontWeight: 800, lineHeight: 1.2, color: 'var(--text-primary)' }}>
                                        {student.firstName} {student.lastName}
                                    </h1>
                                    <span style={{
                                        background: 'var(--bg-secondary)',
                                        padding: '6px 14px',
                                        borderRadius: '12px',
                                        fontSize: '14px',
                                        fontWeight: 700,
                                        color: 'var(--text-muted)',
                                        fontFamily: 'monospace',
                                        letterSpacing: '0.5px'
                                    }}>
                                        #{student.uid || student.id}
                                    </span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontSize: '15px', fontWeight: 600 }}>
                                    <Users size={18} />
                                    <span>
                                        {student.groups && student.groups.length > 0
                                            ? student.groups.map(g => g.name).join('، ')
                                            : 'غير مسجل في فوج'}
                                    </span>
                                </div>
                            </div>
                        </div>


                    </div>

                    <div className="grid grid-4" style={{ marginTop: '40px', gap: '20px' }}>
                        <div className="card glass" style={{ padding: '20px', textAlign: 'center', borderRadius: '24px', background: 'var(--bg-secondary)', marginBottom: 0 }}>
                            <div style={{ fontSize: '32px', fontWeight: 800, color: 'var(--success)', marginBottom: '4px', lineHeight: 1 }}>{attendanceRate}%</div>
                            <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-muted)' }}>نسبة الحضور</div>
                        </div>
                        <div className="card glass" style={{ padding: '20px', textAlign: 'center', borderRadius: '24px', background: 'var(--bg-secondary)', marginBottom: 0 }}>
                            <div style={{ fontSize: '32px', fontWeight: 800, color: 'var(--primary)', marginBottom: '4px', lineHeight: 1 }}>{student.memorization.filter(m => m.type !== 'ijazah_khitmah').length}</div>
                            <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-muted)' }}>تسجيلات الحفظ</div>
                        </div>
                        <div className="card glass" style={{ padding: '20px', textAlign: 'center', borderRadius: '24px', background: 'var(--bg-secondary)', marginBottom: 0 }}>
                            <div style={{ fontSize: '32px', fontWeight: 800, color: '#f59e0b', marginBottom: '4px', lineHeight: 1 }}>{student.certificates.length}</div>
                            <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-muted)' }}>الشهادات المكتسبة</div>
                        </div>
                        <div className="card glass" style={{ padding: '20px', textAlign: 'center', borderRadius: '24px', background: 'var(--bg-secondary)', marginBottom: 0 }}>
                            <div style={{ fontSize: '32px', fontWeight: 800, color: 'var(--info)', marginBottom: '4px', lineHeight: 1 }}>
                                {student.memorizationPlans.length}
                            </div>
                            <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-muted)' }}>الخطط النشطة</div>
                        </div>
                    </div>
                </div>

                {/* Tabs - Premium Floating Style */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    marginBottom: '32px',
                    position: 'sticky',
                    top: '20px',
                    zIndex: 10
                }}>
                    <div style={{
                        background: 'var(--glass-bg)',
                        backdropFilter: 'blur(16px)',
                        padding: '6px',
                        borderRadius: '20px',
                        display: 'inline-flex',
                        gap: '4px',
                        boxShadow: 'var(--shadow-md)',
                        border: '1px solid var(--glass-border)'
                    }}>
                        {[
                            { id: 'info', icon: User, label: 'المعلومات' },
                            { id: 'attendance', icon: Calendar, label: 'الحضور' },
                            { id: 'memorization', icon: BookOpen, label: 'الحفظ' },
                            { id: 'revision', icon: RefreshCw, label: 'المراجعة' },
                            { id: 'plans', icon: Target, label: 'الخطط' },
                            { id: 'certificates', icon: Award, label: 'الشهادات' },
                            { id: 'ijazah', icon: Star, label: 'الإجازات' },
                            { id: 'reports', icon: FileText, label: 'التقارير' },
                            { id: 'files', icon: FileText, label: 'الملفات' },
                        ].map(tab => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                style={{
                                    padding: '10px 20px',
                                    borderRadius: '14px',
                                    border: 'none',
                                    background: activeTab === tab.id ? (darkMode ? 'var(--bg-tertiary)' : 'var(--bg-primary)') : 'transparent',
                                    color: activeTab === tab.id ? 'var(--primary)' : 'var(--text-muted)',
                                    fontWeight: activeTab === tab.id ? 700 : 600,
                                    fontSize: '14px',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    boxShadow: activeTab === tab.id ? 'var(--shadow-sm)' : 'none',
                                    transition: 'all 0.2s ease'
                                }}
                            >
                                <tab.icon size={18} strokeWidth={activeTab === tab.id ? 2.5 : 2} />
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Tab Content */}
                <div className="card">
                    {activeTab === 'info' && (
                        <div>
                            <h3 className="card-title" style={{ marginBottom: 'var(--spacing-md)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <User size={18} style={{ color: 'var(--primary)' }} />
                                المعلومات الشخصية
                            </h3>
                            <div className="grid grid-2" style={{ gap: 'var(--spacing-lg)' }}>
                                <div style={{ display: 'flex', gap: 'var(--spacing-md)' }}>
                                    <div style={{ color: 'var(--primary)', marginTop: '4px' }}><Edit2 size={16} /></div>
                                    <div>
                                        <p style={{ color: 'var(--text-muted)', fontSize: '13px', margin: 0 }}>الاسم الكامل</p>
                                        <p style={{ fontWeight: 600, margin: 0 }}>{student.firstName} {student.lastName}</p>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', gap: 'var(--spacing-md)' }}>
                                    <div style={{ color: 'var(--primary)', marginTop: '4px' }}><Cake size={16} /></div>
                                    <div>
                                        <p style={{ color: 'var(--text-muted)', fontSize: '13px', margin: 0 }}>تاريخ الميلاد</p>
                                        <p style={{ fontWeight: 600, margin: 0 }}>
                                            {student.birthDate ? new Date(student.birthDate).toLocaleDateString('ar-DZ') : '-'}
                                        </p>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', gap: 'var(--spacing-md)' }}>
                                    <div style={{ color: 'var(--primary)', marginTop: '4px' }}><Phone size={16} /></div>
                                    <div>
                                        <p style={{ color: 'var(--text-muted)', fontSize: '13px', margin: 0 }}>رقم الهاتف</p>
                                        <p style={{ fontWeight: 600, margin: 0 }}>{student.phone || '-'}</p>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', gap: 'var(--spacing-md)' }}>
                                    <div style={{ color: 'var(--primary)', marginTop: '4px' }}><MapPin size={16} /></div>
                                    <div>
                                        <p style={{ color: 'var(--text-muted)', fontSize: '13px', margin: 0 }}>العنوان</p>
                                        <p style={{ fontWeight: 600, margin: 0 }}>{student.address || '-'}</p>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', gap: 'var(--spacing-md)' }}>
                                    <div style={{ color: 'var(--primary)', marginTop: '4px' }}><ShieldAlert size={16} /></div>
                                    <div>
                                        <p style={{ color: 'var(--text-muted)', fontSize: '13px', margin: 0 }}>الوصي</p>
                                        <p style={{ fontWeight: 600, margin: 0 }}>{student.guardian || '-'}</p>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', gap: 'var(--spacing-md)' }}>
                                    <div style={{ color: 'var(--primary)', marginTop: '4px' }}><ShieldAlert size={16} /></div>
                                    <div>
                                        <p style={{ color: 'var(--text-muted)', fontSize: '13px', margin: 0 }}>بريد حساب الولي (للتطبيق)</p>
                                        <p style={{ fontWeight: 600, margin: 0, color: 'var(--primary)' }}>{student.parentEmail || '-'}</p>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', gap: 'var(--spacing-md)' }}>
                                    <div style={{ color: 'var(--primary)', marginTop: '4px' }}><ShieldAlert size={16} /></div>
                                    <div>
                                        <p style={{ color: 'var(--text-muted)', fontSize: '13px', margin: 0 }}>رمز ربط ولي الأمر</p>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            {(student as any).linkCode ? (
                                                <>
                                                    <span style={{
                                                        fontWeight: 800, fontSize: '18px', letterSpacing: '3px',
                                                        background: darkMode ? 'var(--bg-tertiary)' : 'linear-gradient(135deg, #ECFDF5, #D1FAE5)',
                                                        color: darkMode ? 'var(--primary)' : '#065F46', padding: '6px 14px', borderRadius: '10px',
                                                        fontFamily: 'monospace', border: darkMode ? '1px solid var(--primary)' : '1px solid #A7F3D0'
                                                    }}>
                                                        {(student as any).linkCode}
                                                    </span>
                                                    <button
                                                        onClick={() => { navigator.clipboard.writeText((student as any).linkCode); showNotification('تم نسخ رمز الربط', 'success') }}
                                                        style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--primary)', fontSize: '12px', fontWeight: 600 }}
                                                        title="نسخ الرمز"
                                                    >
                                                        📋 نسخ
                                                    </button>
                                                </>
                                            ) : (
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                    <span style={{ color: 'var(--error)', fontSize: '14px', fontWeight: 600, padding: '4px 10px', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '8px' }}>
                                                        غير متوفر
                                                    </span>
                                                    <button
                                                        onClick={handleGenerateLinkCode}
                                                        disabled={generatingLink}
                                                        style={{
                                                            background: 'var(--primary)', color: 'white', border: 'none',
                                                            cursor: generatingLink ? 'not-allowed' : 'pointer', fontSize: '12px',
                                                            fontWeight: 600, padding: '4px 10px', borderRadius: '6px',
                                                            opacity: generatingLink ? 0.7 : 1
                                                        }}
                                                    >
                                                        {generatingLink ? 'جاري...' : 'إنشاء الرمز'}
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', gap: 'var(--spacing-md)' }}>
                                    <div style={{ color: 'var(--primary)', marginTop: '4px' }}><Users size={16} /></div>
                                    <div>
                                        <p style={{ color: 'var(--text-muted)', fontSize: '13px', margin: 0 }}>الأفواج</p>
                                        <p style={{ fontWeight: 600, margin: 0 }}>
                                            {student.groups && student.groups.length > 0
                                                ? student.groups.map(g => g.name).join('، ')
                                                : '-'}
                                        </p>
                                    </div>
                                </div>
                                {student.groups && student.groups.some(g => g.teacher) && (
                                    <div style={{ display: 'flex', gap: 'var(--spacing-md)' }}>
                                        <div style={{ color: 'var(--primary)', marginTop: '4px' }}><User size={16} /></div>
                                        <div>
                                            <p style={{ color: 'var(--text-muted)', fontSize: '13px', margin: 0 }}>المشايخ</p>
                                            <p style={{ fontWeight: 600, margin: 0 }}>
                                                {student.groups.filter(g => g.teacher).map(g => g.teacher?.name).join('، ')}
                                            </p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {activeTab === 'memorization' && (
                        <div>
                            {/* Progress Summary */}
                            {(() => {
                                const completedCount = completedAhzab.size
                                const percentage = Math.round((completedCount / 60) * 100)

                                return (
                                    <>
                                        <div className="premium-progress-banner" style={{
                                            marginBottom: '32px',
                                            padding: '24px 32px',
                                            background: darkMode
                                                ? 'linear-gradient(135deg, #064e3b 0%, #022c22 100%)'
                                                : 'linear-gradient(135deg, #10b981 0%, #047857 100%)',
                                            borderRadius: '24px',
                                            color: 'white',
                                            position: 'relative',
                                            overflow: 'hidden',
                                            boxShadow: darkMode
                                                ? '0 20px 40px rgba(2, 44, 34, 0.4), inset 0 1px 0 rgba(255,255,255,0.1)'
                                                : '0 20px 40px rgba(16, 185, 129, 0.2), inset 0 1px 0 rgba(255,255,255,0.2)',
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center'
                                        }}>
                                            {/* Decorative background circles */}
                                            <div style={{ position: 'absolute', top: '-50%', right: '-10%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />
                                            <div style={{ position: 'absolute', bottom: '-50%', left: '10%', width: '200px', height: '200px', background: 'radial-gradient(circle, rgba(255,255,255,0.05) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />

                                            <div style={{ position: 'relative', zIndex: 1, flex: 1 }}>
                                                <div style={{
                                                    fontSize: '15px',
                                                    opacity: 0.9,
                                                    marginBottom: '8px',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: '8px',
                                                    fontWeight: 600,
                                                    textShadow: '0 2px 4px rgba(0,0,0,0.1)'
                                                }}>
                                                    <div style={{ padding: '6px', background: 'rgba(255,255,255,0.2)', borderRadius: '10px', backdropFilter: 'blur(4px)' }}>
                                                        <Activity size={18} />
                                                    </div>
                                                    إجمالي تقدم حفظ القرآن الكريم
                                                </div>
                                                <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', textShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                                                    <span style={{ fontSize: '42px', fontWeight: 900, letterSpacing: '-1px', lineHeight: 1 }}>
                                                        {completedCount}
                                                    </span>
                                                    <span style={{ fontSize: '18px', opacity: 0.8, fontWeight: 700 }}>/ 60 حزب</span>
                                                </div>
                                            </div>

                                            <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', gap: '20px' }}>
                                                {/* Circular Progress */}
                                                <div style={{ position: 'relative', width: '80px', height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                    <svg width="80" height="80" viewBox="0 0 80 80" style={{ transform: 'rotate(-90deg)' }}>
                                                        <circle cx="40" cy="40" r="34" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="8" />
                                                        <circle cx="40" cy="40" r="34" fill="none" stroke="#ffffff" strokeWidth="8"
                                                            strokeDasharray={`${2 * Math.PI * 34}`}
                                                            strokeDashoffset={`${2 * Math.PI * 34 * (1 - percentage / 100)}`}
                                                            strokeLinecap="round"
                                                            style={{ transition: 'stroke-dashoffset 1s cubic-bezier(0.4, 0, 0.2, 1)' }}
                                                        />
                                                    </svg>
                                                    <div style={{ position: 'absolute', fontSize: '18px', fontWeight: 800, textShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                                                        {percentage}%
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* 60 Hizb Grid */}
                                        <div style={{ marginBottom: '40px' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px', justifyContent: 'space-between' }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                                    <div style={{ width: '4px', height: '24px', background: 'var(--primary)', borderRadius: '4px' }}></div>
                                                    <h4 style={{ margin: 0, fontWeight: 800, fontSize: '20px', color: 'var(--text-primary)' }}>خارطة الأحزاب</h4>
                                                </div>

                                                {/* Legend */}
                                                <div style={{
                                                    display: 'flex',
                                                    gap: '16px',
                                                    padding: '8px 16px',
                                                    background: darkMode ? 'var(--bg-tertiary)' : '#f8fafc',
                                                    borderRadius: '20px',
                                                    fontSize: '13px',
                                                    fontWeight: 600,
                                                    boxShadow: 'var(--shadow-sm)',
                                                    border: '1px solid var(--border-light)'
                                                }}>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                        <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#22c55e', border: darkMode ? '2px solid rgba(34, 197, 94, 0.4)' : '2px solid #bbf7d0' }} />
                                                        <span style={{ color: 'var(--text-primary)' }}>مكتمل ({completedCount})</span>
                                                    </div>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                        <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'transparent', border: darkMode ? '2px solid var(--border-medium)' : '2px solid #cbd5e1' }} />
                                                        <span style={{ color: 'var(--text-muted)' }}>لم يكتمل ({60 - completedCount})</span>
                                                    </div>
                                                </div>
                                            </div>

                                            <div style={{
                                                display: 'grid',
                                                gridTemplateColumns: 'repeat(10, 1fr)',
                                                gap: '8px'
                                            }}>
                                                {Array.from({ length: 60 }, (_, i) => {
                                                    const hizbNum = i + 1
                                                    const isCompleted = completedAhzab.has(hizbNum)
                                                    const hizbRange = formatHizbRange(hizbNum)
                                                    const progress = getHizbProgress(hizbNum, student.memorization || [])
                                                    const percentage = progress.percentage

                                                    return (
                                                        <div
                                                            key={hizbNum}
                                                            title={`الحزب ${hizbNum}: ${hizbRange}`}
                                                            onClick={() => {
                                                                const info = getHizbInfo(hizbNum)
                                                                if (info) {
                                                                    setMemorizationForm({
                                                                        surah: info.fromSurah,
                                                                        toSurah: info.toSurah,
                                                                        fromAyah: String(info.fromAyah),
                                                                        toAyah: String(info.toAyah),
                                                                        hizb: `الحزب ${hizbNum}`,
                                                                        toHizb: `الحزب ${hizbNum}`,
                                                                        pages: '',
                                                                        notes: '',
                                                                        evaluation: '',
                                                                        isCompleted: false,
                                                                        date: new Date().toISOString().split('T')[0]
                                                                    })
                                                                    setEditingMemorizationId(null)
                                                                    setShowMemorizationForm(true)
                                                                    setTimeout(() => {
                                                                        document.getElementById('memorization-form-container')?.scrollIntoView({ behavior: 'smooth' })
                                                                    }, 100)
                                                                }
                                                            }}
                                                            className="hover-shine"
                                                            style={{
                                                                padding: '10px 12px',
                                                                borderRadius: '8px',
                                                                background: isCompleted
                                                                    ? (darkMode ? 'var(--bg-secondary)' : '#f8fafc')
                                                                    : (darkMode ? 'var(--bg-primary)' : '#ffffff'),
                                                                border: isCompleted
                                                                    ? (darkMode ? '1px solid rgba(74, 222, 128, 0.4)' : '1px solid #dcfce7')
                                                                    : (darkMode ? '1px solid var(--border-medium)' : '1px solid #f1f5f9'),
                                                                boxShadow: isCompleted
                                                                    ? (darkMode ? 'inset 4px 0 0 #4ade80, 0 1px 2px rgba(0,0,0,0.2)' : 'inset 4px 0 0 #22c55e, 0 1px 2px rgba(0,0,0,0.02)')
                                                                    : (darkMode ? 'none' : '0 1px 2px rgba(0,0,0,0.02)'),
                                                                cursor: 'pointer',
                                                                position: 'relative',
                                                                display: 'flex',
                                                                flexDirection: 'column',
                                                                alignItems: 'flex-start',
                                                                justifyContent: 'center',
                                                                transition: 'all 0.2s ease',
                                                                minHeight: '64px'
                                                            }}
                                                            onMouseEnter={(e) => {
                                                                e.currentTarget.style.transform = 'translateY(-2px)'
                                                                e.currentTarget.style.boxShadow = isCompleted
                                                                    ? (darkMode ? 'inset 4px 0 0 #4ade80, 0 4px 12px rgba(74, 222, 128, 0.15)' : 'inset 4px 0 0 #22c55e, 0 4px 12px rgba(34, 197, 94, 0.1)')
                                                                    : '0 4px 8px rgba(0,0,0,0.05)'
                                                            }}
                                                            onMouseLeave={(e) => {
                                                                e.currentTarget.style.transform = 'translateY(0)'
                                                                e.currentTarget.style.boxShadow = isCompleted
                                                                    ? (darkMode ? 'inset 4px 0 0 #4ade80, 0 1px 2px rgba(0,0,0,0.02)' : 'inset 4px 0 0 #22c55e, 0 1px 2px rgba(0,0,0,0.02)')
                                                                    : '0 1px 2px rgba(0,0,0,0.02)'
                                                            }}
                                                        >
                                                            {percentage > 0 && !isCompleted && (
                                                                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '4px', background: 'rgba(16, 185, 129, 0.1)', zIndex: 0, overflow: 'hidden', borderBottomLeftRadius: '8px', borderBottomRightRadius: '8px' }}>
                                                                    <div style={{ height: '100%', width: `${percentage}%`, background: '#10b981', transition: 'width 0.3s ease' }} />
                                                                </div>
                                                            )}
                                                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', marginBottom: '6px' }}>
                                                                <span style={{
                                                                    fontWeight: 800,
                                                                    fontSize: '13px',
                                                                    color: isCompleted ? (darkMode ? '#4ade80' : '#15803d') : 'var(--text-primary)',
                                                                    fontFamily: 'Cairo'
                                                                }}>
                                                                    الحزب {hizbNum}
                                                                </span>
                                                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                                    {percentage > 0 && (
                                                                        <span style={{ fontSize: '9px', fontWeight: 'bold', color: '#10b981', zIndex: 1, position: 'relative' }}>
                                                                            {progress.memorizedAyahs}/{progress.totalAyahs} آية
                                                                        </span>
                                                                    )}
                                                                    {isCompleted ? (
                                                                        <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#22c55e' }} />
                                                                    ) : (
                                                                        <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: darkMode ? '#475569' : '#cbd5e1' }} />
                                                                    )}
                                                                </div>
                                                            </div>
                                                            <div style={{
                                                                fontSize: '10px',
                                                                color: 'var(--text-muted)',
                                                                lineHeight: '1.4',
                                                                textAlign: 'right',
                                                                width: '100%',
                                                                fontWeight: 600,
                                                                whiteSpace: 'nowrap',
                                                                overflow: 'hidden',
                                                                textOverflow: 'ellipsis'
                                                            }}>
                                                                {hizbRange}
                                                            </div>
                                                        </div>
                                                    )
                                                })}
                                            </div>
                                        </div>
                                    </>
                                )
                            })()}


                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <div style={{ width: '4px', height: '24px', background: 'var(--primary)', borderRadius: '4px' }}></div>
                                    <h3 style={{ margin: 0, fontWeight: 800, fontSize: '20px', color: 'var(--text-primary)' }}>سجل الحفظ</h3>
                                </div>
                                <button
                                    className="btn btn-primary"
                                    style={{ borderRadius: '12px', padding: '10px 20px', fontWeight: 700, boxShadow: '0 4px 12px rgba(16, 185, 129, 0.2)' }}
                                    onClick={() => { resetMemorizationForm(); setShowMemorizationForm(!showMemorizationForm) }}
                                >
                                    <Plus size={18} />
                                    إضافة حفظ جديد
                                </button>
                            </div>


                            {/* Add/Edit Memorization Form - EhlQuran Style */}
                            {showMemorizationForm && (
                                <form id="memorization-form-container" onSubmit={handleSaveMemorization} style={{ marginBottom: 'var(--spacing-lg)' }}>
                                    <div style={{
                                        border: '1px solid var(--border-light)',
                                        borderRadius: '8px',
                                        overflow: 'hidden',
                                        background: 'var(--bg-secondary)',
                                        boxShadow: darkMode ? '0 10px 30px rgba(0,0,0,0.5)' : '0 2px 4px rgba(0,0,0,0.05)'
                                    }}>
                                        {/* Block 1: Date & General */}
                                        <div style={{
                                            background: darkMode ? 'linear-gradient(135deg, #064e3b 0%, #022c22 100%)' : 'linear-gradient(135deg, #065f46, #10b981)',
                                            borderBottom: darkMode ? '2px solid var(--primary)' : '2px solid #f59e0b',
                                            padding: '12px 20px',
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            color: '#fff',
                                            fontWeight: 'bold',
                                        }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                <BookOpen size={18} />
                                                <span>بيانات الحفظ الجديد</span>
                                            </div>
                                            <span style={{ fontSize: '12px', background: 'rgba(255,255,255,0.2)', padding: '4px 8px', borderRadius: '4px' }}>
                                                {editingMemorizationId ? 'تعديل' : 'إضافة'}
                                            </span>
                                        </div>

                                        <div style={{ padding: '20px' }}>
                                            <div className="grid grid-2" style={{ gap: '20px', marginBottom: '16px' }}>
                                                <div className="form-group" style={{ margin: 0 }}>
                                                    <label className="form-label" style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>التاريخ :</label>
                                                    <input
                                                        type="date"
                                                        value={memorizationForm.date}
                                                        onChange={(e) => setMemorizationForm({ ...memorizationForm, date: e.target.value })}
                                                        className="form-input"
                                                        style={{ borderRadius: '12px' }}
                                                        required
                                                    />
                                                </div>
                                                <div className="form-group" style={{ margin: 0 }}>
                                                    <label className="form-label" style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>العلامة :</label>
                                                    <select
                                                        value={memorizationForm.evaluation}
                                                        onChange={(e) => setMemorizationForm({ ...memorizationForm, evaluation: e.target.value })}
                                                        className="form-input"
                                                        style={{ borderRadius: '12px' }}
                                                    >
                                                        <option value="none">-- اختر العلامة --</option>
                                                        <option value="excellent">ممتاز</option>
                                                        <option value="good">جيد جداً</option>
                                                        <option value="acceptable">مقبول</option>
                                                        <option value="weak">ضعيف</option>
                                                    </select>
                                                </div>
                                            </div>

                                            <div className="grid grid-4" style={{ gap: '16px', marginBottom: '16px', alignItems: 'end' }}>
                                                <div className="form-group" style={{ margin: 0 }}>
                                                    <label className="form-label" style={{ fontSize: '13px', color: darkMode ? 'var(--text-secondary)' : '#4a5568', textAlign: 'center' }}>من سورة :</label>
                                                    <select
                                                        value={memorizationForm.surah}
                                                        onChange={(e) => {
                                                            const surah = e.target.value;
                                                            setMemorizationForm({
                                                                ...memorizationForm,
                                                                surah,
                                                                hizb: getHizbBySurah(surah) ? `الحزب ${getHizbBySurah(surah)}` : memorizationForm.hizb
                                                            });
                                                        }}
                                                        className="form-input"
                                                        style={{ borderRadius: '12px' }}
                                                        required
                                                    >
                                                        <option value="">-- اختر --</option>
                                                        {surahs.map((s, i) => <option key={i} value={s}>{s}</option>)}
                                                    </select>
                                                </div>
                                                <div className="form-group" style={{ margin: 0 }}>
                                                    <label className="form-label" style={{ fontSize: '13px', color: darkMode ? 'var(--text-secondary)' : '#4a5568', textAlign: 'center' }}>من آية :</label>
                                                    <input
                                                        type="number"
                                                        value={memorizationForm.fromAyah}
                                                        onChange={(e) => setMemorizationForm({ ...memorizationForm, fromAyah: e.target.value })}
                                                        className="form-input"
                                                        style={{ borderRadius: '12px', textAlign: 'center' }}
                                                        placeholder="رقم"
                                                    />
                                                </div>
                                                <div className="form-group" style={{ margin: 0 }}>
                                                    <label className="form-label" style={{ fontSize: '13px', color: darkMode ? 'var(--text-secondary)' : '#4a5568', textAlign: 'center' }}>إلى سورة :</label>
                                                    <select
                                                        value={memorizationForm.toSurah}
                                                        onChange={(e) => {
                                                            const toSurah = e.target.value;
                                                            setMemorizationForm({
                                                                ...memorizationForm,
                                                                toSurah,
                                                                toHizb: getHizbBySurah(toSurah) ? `الحزب ${getHizbBySurah(toSurah)}` : memorizationForm.toHizb
                                                            });
                                                        }}
                                                        className="form-input"
                                                        style={{ borderRadius: '12px' }}
                                                    >
                                                        <option value="">-- اختر --</option>
                                                        {surahs.map((s, i) => <option key={i} value={s}>{s}</option>)}
                                                    </select>
                                                </div>
                                                <div className="form-group" style={{ margin: 0 }}>
                                                    <label className="form-label" style={{ fontSize: '13px', color: darkMode ? 'var(--text-secondary)' : '#4a5568', textAlign: 'center' }}>إلى آية :</label>
                                                    <input
                                                        type="number"
                                                        value={memorizationForm.toAyah}
                                                        onChange={(e) => setMemorizationForm({ ...memorizationForm, toAyah: e.target.value })}
                                                        className="form-input"
                                                        style={{ borderRadius: '12px', textAlign: 'center' }}
                                                        placeholder="رقم"
                                                    />
                                                </div>
                                            </div>

                                            <div className="grid grid-2" style={{ gap: '20px', marginBottom: '16px' }}>
                                                <div className="form-group" style={{ margin: 0 }}>
                                                    <label className="form-label" style={{ fontSize: '13px', color: 'var(--text-secondary)', textAlign: 'right' }}>عدد الصفحات :</label>
                                                    <input
                                                        type="number"
                                                        step="0.25"
                                                        min="0"
                                                        value={memorizationForm.pages}
                                                        onChange={(e) => setMemorizationForm({ ...memorizationForm, pages: e.target.value })}
                                                        className="form-input"
                                                        style={{ borderRadius: '12px' }}
                                                        placeholder="مثال: 0.5, 1, 2"
                                                    />
                                                </div>
                                                <div className="form-group" style={{ margin: 0 }}>
                                                    <label className="form-label" style={{ fontSize: '13px', color: 'var(--text-secondary)', textAlign: 'right' }}>ملاحظات :</label>
                                                    <input
                                                        type="text"
                                                        value={memorizationForm.notes}
                                                        onChange={(e) => setMemorizationForm({ ...memorizationForm, notes: e.target.value })}
                                                        className="form-input"
                                                        style={{ borderRadius: '12px' }}
                                                        placeholder="أي ملاحظات حول التسميع..."
                                                    />
                                                </div>
                                            </div>

                                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '20px' }}>
                                                <input
                                                    type="checkbox"
                                                    id="isCompleted"
                                                    checked={memorizationForm.isCompleted}
                                                    onChange={(e) => setMemorizationForm({ ...memorizationForm, isCompleted: e.target.checked })}
                                                    style={{ width: '18px', height: '18px', accentColor: '#16a34a' }}
                                                />
                                                <label htmlFor="isCompleted" style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', cursor: 'pointer' }}>
                                                    تم إنجاز الحفظ
                                                </label>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Action Buttons wrapped in a bottom bar similar to the image */}
                                    <div style={{
                                        background: darkMode ? 'var(--bg-tertiary)' : '#f1f5f9',
                                        padding: '12px 20px',
                                        border: '1px solid var(--border-light)',
                                        borderTop: 'none',
                                        borderRadius: '0 0 8px 8px',
                                        display: 'flex',
                                        justifyContent: 'center',
                                        gap: '12px'
                                    }}>
                                        <button type="submit" style={{
                                            background: 'var(--primary)', color: '#fff', border: 'none', padding: '10px 24px', borderRadius: '6px',
                                            fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px',
                                            boxShadow: '0 2px 6px rgba(16, 185, 129, 0.4)'
                                        }} disabled={saving}>
                                            <Save size={16} />
                                            {saving ? 'جاري الحفظ...' : 'حفظ التغييرات'}
                                        </button>
                                        <button type="button" className="btn btn-secondary" style={{ height: '44px', borderRadius: '12px', padding: '0 24px' }} onClick={resetMemorizationForm}>
                                            إلغاء
                                        </button>
                                    </div>
                                </form>
                            )}

                            {student.memorization.filter(m => m.type !== 'ijazah_khitmah').length > 0 ? (
                                <div className="card glass-card" style={{ padding: '0', borderRadius: '20px', overflow: 'hidden', border: '1px solid var(--border-light)' }}>
                                    <div className="table-responsive" style={{ margin: 0 }}>
                                        <div style={{
                                            display: 'grid',
                                            gridTemplateColumns: '50px 100px 1.5fr 1fr 1.5fr 1fr 100px',
                                            background: darkMode ? 'linear-gradient(135deg, #064e3b 0%, #022c22 100%)' : 'linear-gradient(135deg, #065f46, #10b981)',
                                            borderBottom: darkMode ? '2px solid var(--primary)' : '2px solid #f59e0b',
                                            color: '#fff',
                                            padding: '16px 24px',
                                            fontWeight: 'bold',
                                            fontSize: '14px',
                                            textAlign: 'center',
                                        }}>
                                            <div>#</div>
                                            <div>التاريخ</div>
                                            <div>المقدار المحفوظ</div>
                                            <div>التقييم</div>
                                            <div>ملاحظات</div>
                                            <div>الحالة</div>
                                            <div>الإجراءات</div>
                                        </div>
                                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                                            {student.memorization.filter(m => m.type !== 'ijazah_khitmah').map((item, index, arr) => (
                                                <div key={item.id} className="hover-bg" style={{
                                                    display: 'grid',
                                                    gridTemplateColumns: '50px 100px 1.5fr 1fr 1.5fr 1fr 100px',
                                                    padding: '20px 24px',
                                                    borderBottom: index === arr.length - 1 ? 'none' : '1px solid var(--border-light)',
                                                    alignItems: 'center',
                                                    textAlign: 'center',
                                                    color: 'var(--text-primary)',
                                                    fontSize: '14px',
                                                    fontWeight: 600,
                                                    transition: 'background 0.2s ease'
                                                }}>
                                                    <div style={{ color: 'var(--text-muted)' }}>{index + 1}</div>
                                                    <div style={{ fontFamily: 'monospace', fontSize: '15px' }}>{new Date(item.date || item.createdAt).toLocaleDateString('ar-DZ')}</div>
                                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', alignItems: 'center' }}>
                                                        <span style={{ background: darkMode ? 'var(--bg-tertiary)' : '#f1f5f9', color: 'var(--text-primary)', padding: '6px 16px', borderRadius: '12px', fontSize: '13px', display: 'inline-block' }}>
                                                            {item.surah} {item.fromAyah ? `الآية ${item.fromAyah}` : ''}
                                                        </span>
                                                        {(item.toSurah || item.toAyah) && (
                                                            <>
                                                                <div style={{ width: '2px', height: '10px', background: 'var(--border-color)', margin: '2px 0' }}></div>
                                                                <span style={{ background: darkMode ? 'var(--bg-tertiary)' : '#f1f5f9', color: 'var(--text-primary)', padding: '6px 16px', borderRadius: '12px', fontSize: '13px', display: 'inline-block' }}>
                                                                    {item.toSurah || item.surah} {item.toAyah ? `الآية ${item.toAyah}` : ''}
                                                                </span>
                                                            </>
                                                        )}
                                                    </div>
                                                    <div>
                                                        {item.evaluation ? (
                                                            <span style={{
                                                                background: item.evaluation === 'excellent' || item.evaluation === 'good' ? (darkMode ? 'rgba(16, 185, 129, 0.15)' : '#ecfdf5') : (darkMode ? 'rgba(245, 158, 11, 0.15)' : '#fff7ed'),
                                                                color: item.evaluation === 'excellent' || item.evaluation === 'good' ? '#10b981' : '#f59e0b',
                                                                padding: '6px 16px', borderRadius: '20px', fontSize: '13px', fontWeight: 800,
                                                                border: `1px solid ${item.evaluation === 'excellent' || item.evaluation === 'good' ? 'rgba(16, 185, 129, 0.3)' : 'rgba(245, 158, 11, 0.3)'}`
                                                            }}>
                                                                {getEvaluationLabel(item.evaluation)}
                                                            </span>
                                                        ) : <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>-</span>}
                                                    </div>
                                                    <div style={{ fontSize: '13px', color: 'var(--text-secondary)', padding: '0 10px' }}>
                                                        {item.notes || '-'}
                                                    </div>
                                                    <div>
                                                        {(() => {
                                                            let isCompleted = item.isCompleted;
                                                            let statusText = isCompleted ? 'مكتمل' : 'غير مكتمل';

                                                            if (!isCompleted && item.hizb && student.memorization) {
                                                                const match = item.hizb.match(/\d+/);
                                                                if (match) {
                                                                    const hizbNum = parseInt(match[0]);
                                                                    const progress = getHizbProgress(hizbNum, student.memorization);

                                                                    if (progress.percentage === 100 || progress.isFullyCompleted) {
                                                                        isCompleted = true;
                                                                        statusText = 'مكتمل';
                                                                    } else if (progress.percentage > 0) {
                                                                        statusText = `جاري (${progress.percentage}%)`;
                                                                    }
                                                                }
                                                            }

                                                            return (
                                                                <span style={{
                                                                    background: isCompleted ? (darkMode ? 'rgba(16, 185, 129, 0.1)' : '#ecfdf5') : (darkMode ? 'rgba(245, 158, 11, 0.1)' : '#fff7ed'),
                                                                    color: isCompleted ? '#10b981' : '#f59e0b',
                                                                    padding: '8px 20px', borderRadius: '20px', fontSize: '13px', fontWeight: 'bold'
                                                                }}>
                                                                    {statusText}
                                                                </span>
                                                            );
                                                        })()}
                                                    </div>
                                                    <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                                                        <button
                                                            onClick={() => handleEditMemorization(item)}
                                                            style={{
                                                                width: '38px', height: '44px',
                                                                background: darkMode ? 'var(--bg-tertiary)' : '#f8fafc',
                                                                color: darkMode ? 'var(--text-primary)' : '#475569',
                                                                border: darkMode ? '1px solid var(--border-light)' : 'none',
                                                                borderRadius: '10px',
                                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                                cursor: 'pointer', transition: 'all 0.2s ease', padding: 0
                                                            }}
                                                            onMouseEnter={(e) => { e.currentTarget.style.background = darkMode ? 'var(--primary)' : '#f1f5f9'; e.currentTarget.style.transform = 'translateY(-1px)' }}
                                                            onMouseLeave={(e) => { e.currentTarget.style.background = darkMode ? 'var(--bg-tertiary)' : '#f8fafc'; e.currentTarget.style.transform = 'translateY(0)' }}
                                                        >
                                                            <Edit2 size={18} strokeWidth={2.5} />
                                                        </button>
                                                        <button
                                                            onClick={() => handleDeleteMemorization(item.id)}
                                                            style={{
                                                                width: '38px', height: '44px',
                                                                background: darkMode ? 'rgba(239, 68, 68, 0.1)' : '#fef2f2',
                                                                color: '#ef4444',
                                                                border: darkMode ? '1px solid rgba(239, 68, 68, 0.2)' : 'none',
                                                                borderRadius: '10px',
                                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                                cursor: 'pointer', transition: 'all 0.2s ease', padding: 0
                                                            }}
                                                            onMouseEnter={(e) => { e.currentTarget.style.background = darkMode ? 'rgba(239, 68, 68, 0.2)' : '#fee2e2'; e.currentTarget.style.transform = 'translateY(-1px)' }}
                                                            onMouseLeave={(e) => { e.currentTarget.style.background = darkMode ? 'rgba(239, 68, 68, 0.1)' : '#fef2f2'; e.currentTarget.style.transform = 'translateY(0)' }}
                                                        >
                                                            <Trash2 size={18} strokeWidth={2.5} />
                                                        </button>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                            ) : (
                                <div className="card glass-card" style={{ padding: '60px 20px', textAlign: 'center', borderRadius: '20px' }}>
                                    <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: darkMode ? 'rgba(16, 185, 129, 0.1)' : '#f0fdf4', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                                        <BookOpen size={40} style={{ color: '#10b981' }} />
                                    </div>
                                    <h3 style={{ fontSize: '20px', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '8px' }}>لا توجد تسجيلات حفظ</h3>
                                    <p style={{ color: 'var(--text-muted)' }}>يظهر هنا سجل حفظ الطالب مع التقييمات والحالة</p>
                                </div>
                            )}
                        </div>
                    )}



                    {activeTab === 'revision' && (
                        <div className="fade-in">
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-md)' }}>
                                <h3 className="card-title" style={{ margin: 0 }}>متابعة المراجعة</h3>
                                <button
                                    className="btn btn-primary btn-sm"
                                    onClick={() => { setEditingRevisionId(null); setShowRevisionForm(!showRevisionForm) }}
                                >
                                    <Plus size={16} />
                                    جدولة مراجعة
                                </button>
                            </div>


                            {/* Summary Cards */}
                            <div className="grid grid-4" style={{ gap: 'var(--spacing-md)', marginBottom: 'var(--spacing-lg)' }}>
                                <div className="card glass" style={{
                                    padding: '20px',
                                    background: darkMode ? 'var(--bg-secondary)' : 'linear-gradient(to left, #fef2f2, #ffffff)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '16px',
                                    border: darkMode ? '1px solid var(--border-light)' : 'none',
                                    borderRight: '4px solid #ef4444'
                                }}>
                                    <div style={{ background: darkMode ? 'rgba(239, 68, 68, 0.1)' : '#fee2e2', padding: '12px', borderRadius: '12px', color: '#ef4444' }}><ShieldAlert size={28} /></div>
                                    <div>
                                        <div style={{ fontSize: '28px', fontWeight: 800, color: '#ef4444', lineHeight: 1 }}>{overdueReviews.length}</div>
                                        <div style={{ fontSize: '13px', fontWeight: 700, color: darkMode ? '#f87171' : '#991b1b', marginTop: '4px' }}>مراجعات متأخرة</div>
                                    </div>
                                </div>
                                <div className="card glass" style={{
                                    padding: '20px',
                                    background: darkMode ? 'var(--bg-secondary)' : 'linear-gradient(to left, #fff7ed, #ffffff)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '16px',
                                    border: darkMode ? '1px solid var(--border-light)' : 'none',
                                    borderRight: '4px solid #f59e0b'
                                }}>
                                    <div style={{ background: darkMode ? 'rgba(245, 158, 11, 0.1)' : '#ffedd5', padding: '12px', borderRadius: '12px', color: '#f59e0b' }}><Clock size={28} /></div>
                                    <div>
                                        <div style={{ fontSize: '28px', fontWeight: 800, color: '#f59e0b', lineHeight: 1 }}>{todayReviewsArr.length}</div>
                                        <div style={{ fontSize: '13px', fontWeight: 700, color: darkMode ? '#fbbf24' : '#9a3412', marginTop: '4px' }}>مراجعات اليوم</div>
                                    </div>
                                </div>
                                <div className="card glass" style={{
                                    padding: '20px',
                                    background: darkMode ? 'var(--bg-secondary)' : 'linear-gradient(to left, #eff6ff, #ffffff)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '16px',
                                    border: darkMode ? '1px solid var(--border-light)' : 'none',
                                    borderRight: '4px solid #3b82f6'
                                }}>
                                    <div style={{ background: darkMode ? 'rgba(59, 130, 246, 0.1)' : '#dbeafe', padding: '12px', borderRadius: '12px', color: '#3b82f6' }}><Calendar size={28} /></div>
                                    <div>
                                        <div style={{ fontSize: '28px', fontWeight: 800, color: '#3b82f6', lineHeight: 1 }}>{upcomingReviewsArr.length}</div>
                                        <div style={{ fontSize: '13px', fontWeight: 700, color: darkMode ? '#60a5fa' : '#1e40af', marginTop: '4px' }}>مراجعات قادمة</div>
                                    </div>
                                </div>
                                <div className="card glass" style={{
                                    padding: '20px',
                                    background: darkMode ? 'var(--bg-secondary)' : 'linear-gradient(to left, #ecfdf5, #ffffff)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '16px',
                                    cursor: 'pointer',
                                    border: darkMode ? '1px solid var(--border-light)' : 'none',
                                    borderRight: '4px solid #10b981'
                                }} onClick={() => setShowCompletedReviewsModal(true)}>
                                    <div style={{ background: darkMode ? 'rgba(16, 185, 129, 0.1)' : '#d1fae5', padding: '12px', borderRadius: '12px', color: '#10b981' }}><CheckCircle size={28} /></div>
                                    <div>
                                        <div style={{ fontSize: '28px', fontWeight: 800, color: '#10b981', lineHeight: 1 }}>{completedReviews.length}</div>
                                        <div style={{ fontSize: '13px', fontWeight: 700, color: darkMode ? '#34d399' : '#065f46', marginTop: '4px' }}>مراجعات مكتملة</div>
                                    </div>
                                </div>
                            </div>

                            {showRevisionForm && (
                                <form onSubmit={handleSaveRevision} style={{ marginBottom: 'var(--spacing-lg)' }}>
                                    <div style={{
                                        border: darkMode ? '1px solid var(--border-light)' : '1px solid #e2e8f0',
                                        borderRadius: '8px',
                                        overflow: 'hidden',
                                        background: darkMode ? 'var(--bg-secondary)' : '#fff',
                                        boxShadow: darkMode ? 'none' : '0 2px 4px rgba(0,0,0,0.05)'
                                    }}>
                                        {/* Block 1: Header */}
                                        <div style={{
                                            background: darkMode ? 'linear-gradient(135deg, #064e3b 0%, #022c22 100%)' : 'linear-gradient(135deg, #065f46, #10b981)',
                                            borderBottom: darkMode ? '2px solid var(--primary)' : '2px solid #f59e0b',
                                            padding: '12px 20px',
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            color: '#fff',
                                            fontWeight: 'bold',
                                        }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                <RefreshCw size={18} />
                                                <span>{editingRevisionId ? 'تعديل موعد المراجعة' : 'جدولة مراجعة جديدة'}</span>
                                            </div>
                                        </div>

                                        <div style={{ padding: '20px' }}>
                                            <div className="grid grid-2" style={{ gap: '20px', marginBottom: '16px' }}>
                                                <div className="form-group" style={{ margin: 0 }}>
                                                    <label className="form-label" style={{ fontSize: '13px', color: darkMode ? 'var(--text-secondary)' : '#4a5568' }}>التاريخ المجدول :</label>
                                                    <input
                                                        type="date"
                                                        value={revisionForm.scheduledFor}
                                                        onChange={(e) => setRevisionForm({ ...revisionForm, scheduledFor: e.target.value })}
                                                        className="form-input"
                                                        style={{ borderRadius: '12px' }}
                                                        required
                                                    />
                                                </div>
                                            </div>

                                            <div className="grid grid-4" style={{ gap: '16px', marginBottom: '16px', alignItems: 'end' }}>
                                                <div className="form-group" style={{ margin: 0 }}>
                                                    <label className="form-label" style={{ fontSize: '13px', color: darkMode ? 'var(--text-secondary)' : '#4a5568', textAlign: 'center' }}>من سورة :</label>
                                                    <select
                                                        value={revisionForm.surah}
                                                        onChange={(e) => setRevisionForm({ ...revisionForm, surah: e.target.value })}
                                                        style={{
                                                            width: '100%', padding: '10px 14px', borderRadius: '6px', border: darkMode ? '1px solid var(--border-light)' : '1px solid #cbd5e1', outline: 'none', fontFamily: 'inherit', background: darkMode ? 'var(--bg-tertiary)' : '#fff', color: darkMode ? 'var(--text-primary)' : 'inherit'
                                                        }}
                                                        required
                                                    >
                                                        <option value="">-- اختر --</option>
                                                        {surahs.map(s => <option key={s} value={s}>{s}</option>)}
                                                    </select>
                                                </div>
                                                <div className="form-group" style={{ margin: 0 }}>
                                                    <label className="form-label" style={{ fontSize: '13px', color: darkMode ? 'var(--text-secondary)' : '#4a5568', textAlign: 'center' }}>من آية :</label>
                                                    <input
                                                        type="number"
                                                        value={revisionForm.fromAyah}
                                                        onChange={(e) => setRevisionForm({ ...revisionForm, fromAyah: e.target.value })}
                                                        style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: darkMode ? '1px solid var(--border-light)' : '1px solid #cbd5e1', outline: 'none', textAlign: 'center', background: darkMode ? 'var(--bg-tertiary)' : '#fff', color: darkMode ? 'var(--text-primary)' : 'inherit' }}
                                                        placeholder="رقم"
                                                    />
                                                </div>
                                                <div className="form-group" style={{ margin: 0 }}>
                                                    <label className="form-label" style={{ fontSize: '13px', color: darkMode ? 'var(--text-secondary)' : '#4a5568', textAlign: 'center' }}>إلى سورة :</label>
                                                    <select
                                                        value={revisionForm.toSurah}
                                                        onChange={(e) => setRevisionForm({ ...revisionForm, toSurah: e.target.value })}
                                                        style={{
                                                            width: '100%', padding: '10px 14px', borderRadius: '6px', border: darkMode ? '1px solid var(--border-light)' : '1px solid #cbd5e1', outline: 'none', fontFamily: 'inherit', background: darkMode ? 'var(--bg-tertiary)' : '#fff', color: darkMode ? 'var(--text-primary)' : 'inherit'
                                                        }}
                                                    >
                                                        <option value="">-- اختر --</option>
                                                        {surahs.map(s => <option key={s} value={s}>{s}</option>)}
                                                    </select>
                                                </div>
                                                <div className="form-group" style={{ margin: 0 }}>
                                                    <label className="form-label" style={{ fontSize: '13px', color: darkMode ? 'var(--text-secondary)' : '#4a5568', textAlign: 'center' }}>إلى آية :</label>
                                                    <input
                                                        type="number"
                                                        value={revisionForm.toAyah}
                                                        onChange={(e) => setRevisionForm({ ...revisionForm, toAyah: e.target.value })}
                                                        style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: darkMode ? '1px solid var(--border-light)' : '1px solid #cbd5e1', outline: 'none', textAlign: 'center', background: darkMode ? 'var(--bg-tertiary)' : '#fff', color: darkMode ? 'var(--text-primary)' : 'inherit' }}
                                                        placeholder="رقم"
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Action Buttons wrapped in a bottom bar similar to the image */}
                                    <div style={{
                                        background: darkMode ? 'var(--bg-tertiary)' : '#f1f5f9',
                                        padding: '12px 20px',
                                        border: '1px solid var(--border-light)',
                                        borderTop: 'none',
                                        borderRadius: '0 0 8px 8px',
                                        display: 'flex',
                                        justifyContent: 'center',
                                        gap: '12px'
                                    }}>
                                        <button type="submit" style={{
                                            background: 'var(--primary)', color: '#fff', border: 'none', padding: '10px 24px', borderRadius: '6px',
                                            fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px',
                                            boxShadow: '0 2px 6px rgba(16, 185, 129, 0.4)'
                                        }} disabled={saving}>
                                            <Save size={16} />
                                            {saving ? 'جاري الحفظ...' : 'حفظ الموعد'}
                                        </button>
                                        <button type="button" onClick={() => setShowRevisionForm(false)} style={{
                                            background: darkMode ? 'var(--bg-secondary)' : '#fff',
                                            color: 'var(--text-muted)',
                                            border: '1px solid var(--border-light)',
                                            padding: '10px 24px',
                                            borderRadius: '6px',
                                            fontWeight: 'bold',
                                            cursor: 'pointer',
                                            fontSize: '14px'
                                        }}>
                                            إلغاء
                                        </button>
                                    </div>
                                </form>
                            )}

                            {pendingReviews.length > 0 ? (
                                <div className="card glass-card" style={{ padding: '0', borderRadius: '20px', overflow: 'hidden', border: '1px solid var(--border-light)' }}>
                                    <div className="table-responsive" style={{ margin: 0 }}>
                                        <div style={{
                                            display: 'grid',
                                            gridTemplateColumns: '1fr 2fr 1fr 1fr',
                                            background: darkMode ? 'linear-gradient(135deg, #064e3b 0%, #022c22 100%)' : 'linear-gradient(135deg, #065f46, #10b981)',
                                            borderBottom: darkMode ? '2px solid var(--primary)' : '2px solid #f59e0b',
                                            color: '#fff',
                                            padding: '16px 24px',
                                            fontWeight: 'bold',
                                            fontSize: '14px',
                                            textAlign: 'center',
                                        }}>
                                            <div>الموعد</div>
                                            <div>المحتوى</div>
                                            <div>الحالة</div>
                                            <div>إجراءات</div>
                                        </div>
                                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                                            {pendingReviews.map((rev, index, arr) => {
                                                const isOverdue = new Date(rev.scheduledFor) < new Date(new Date().setHours(0, 0, 0, 0))
                                                return (
                                                    <div key={rev.id} className="hover-bg" style={{
                                                        display: 'grid',
                                                        gridTemplateColumns: '1fr 2fr 1fr 1fr',
                                                        padding: '20px 24px',
                                                        borderBottom: index === arr.length - 1 ? 'none' : '1px solid var(--border-light)',
                                                        alignItems: 'center',
                                                        textAlign: 'center',
                                                        color: 'var(--text-primary)',
                                                        fontSize: '14px',
                                                        fontWeight: 600,
                                                        transition: 'background 0.2s ease'
                                                    }}>
                                                        <div style={{ fontFamily: 'monospace', fontSize: '15px' }}>{new Date(rev.scheduledFor).toLocaleDateString('ar-DZ')}</div>
                                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', alignItems: 'center' }}>
                                                            <span style={{ background: darkMode ? 'var(--bg-tertiary)' : '#f1f5f9', color: 'var(--text-primary)', padding: '6px 16px', borderRadius: '12px', fontSize: '13px', display: 'inline-block' }}>
                                                                {rev.surah} {rev.fromAyah ? `الآية ${rev.fromAyah}` : ''}
                                                            </span>
                                                            {(rev.toSurah || rev.toAyah) && (
                                                                <>
                                                                    <div style={{ width: '2px', height: '10px', background: 'var(--border-color)', margin: '2px 0' }}></div>
                                                                    <span style={{ background: darkMode ? 'var(--bg-tertiary)' : '#f1f5f9', color: 'var(--text-primary)', padding: '6px 16px', borderRadius: '12px', fontSize: '13px', display: 'inline-block' }}>
                                                                        {rev.toSurah || rev.surah} {rev.toAyah ? `الآية ${rev.toAyah}` : ''}
                                                                    </span>
                                                                </>
                                                            )}
                                                        </div>
                                                        <div>
                                                            <span style={{
                                                                background: isOverdue ? (darkMode ? 'rgba(239, 68, 68, 0.1)' : '#fef2f2') : (darkMode ? 'rgba(245, 158, 11, 0.1)' : '#fff7ed'),
                                                                color: isOverdue ? '#ef4444' : '#f59e0b',
                                                                padding: '8px 20px', borderRadius: '20px', fontSize: '13px', fontWeight: 'bold'
                                                            }}>
                                                                {isOverdue ? 'متأخرة' : 'قادمة'}
                                                            </span>
                                                        </div>
                                                        <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                                                            <button onClick={() => {
                                                                setEvaluationData({
                                                                    revId: rev.id,
                                                                    quality: 5,
                                                                    notes: '',
                                                                    surah: rev.surah || '',
                                                                    toSurah: rev.toSurah || '',
                                                                    fromAyah: rev.fromAyah ? String(rev.fromAyah) : '',
                                                                    toAyah: rev.toAyah ? String(rev.toAyah) : '',
                                                                    hizb: rev.hizb || '',
                                                                    toHizb: rev.toHizb || '',
                                                                    type: 'revision'
                                                                })
                                                                setIsEditingCompleted(false)
                                                                setShowEvaluationModal(true)
                                                            }} style={{
                                                                width: '38px', height: '44px',
                                                                background: darkMode ? 'rgba(16, 185, 129, 0.15)' : '#ecfdf5',
                                                                color: '#10b981',
                                                                border: 'none',
                                                                borderRadius: '10px',
                                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                                cursor: 'pointer', transition: 'all 0.2s ease', padding: 0
                                                            }}
                                                                onMouseEnter={(e) => { e.currentTarget.style.background = darkMode ? 'rgba(16, 185, 129, 0.25)' : '#d1fae5'; e.currentTarget.style.transform = 'translateY(-1px)' }}
                                                                onMouseLeave={(e) => { e.currentTarget.style.background = darkMode ? 'rgba(16, 185, 129, 0.15)' : '#ecfdf5'; e.currentTarget.style.transform = 'translateY(0)' }}
                                                                title="إتمام المراجعة">
                                                                <CheckCircle size={18} strokeWidth={2.5} />
                                                            </button>
                                                            <button onClick={() => {
                                                                setRevisionForm({
                                                                    surah: rev.surah,
                                                                    toSurah: rev.toSurah || '',
                                                                    fromAyah: rev.fromAyah ? String(rev.fromAyah) : '',
                                                                    toAyah: rev.toAyah ? String(rev.toAyah) : '',
                                                                    hizb: rev.hizb || '',
                                                                    toHizb: rev.toHizb || '',
                                                                    notes: rev.notes || '',
                                                                    scheduledFor: new Date(rev.scheduledFor).toISOString().split('T')[0],
                                                                    quality: rev.quality || 5
                                                                })
                                                                setEditingRevisionId(rev.id)
                                                                setShowRevisionForm(true)
                                                            }} style={{
                                                                width: '38px', height: '44px',
                                                                background: darkMode ? 'var(--bg-tertiary)' : '#f8fafc',
                                                                color: 'var(--text-secondary)',
                                                                border: 'none',
                                                                borderRadius: '10px',
                                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                                cursor: 'pointer', transition: 'all 0.2s ease', padding: 0
                                                            }}
                                                                onMouseEnter={(e) => { e.currentTarget.style.background = darkMode ? 'rgba(255, 255, 255, 0.1)' : '#f1f5f9'; e.currentTarget.style.transform = 'translateY(-1px)' }}
                                                                onMouseLeave={(e) => { e.currentTarget.style.background = darkMode ? 'var(--bg-tertiary)' : '#f8fafc'; e.currentTarget.style.transform = 'translateY(0)' }}
                                                                title="تعديل">
                                                                <Edit2 size={18} strokeWidth={2.5} />
                                                            </button>
                                                        </div>
                                                    </div>
                                                )
                                            })}
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="empty-state">
                                    <RefreshCw size={48} style={{ color: 'var(--text-muted)' }} />
                                    <p className="empty-state-title">لا توجد مراجعات مجدولة</p>
                                </div>
                            )}


                        </div>
                    )}

                    {activeTab === 'attendance' && (
                        <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-md)' }}>
                                <h3 className="card-title" style={{ margin: 0 }}>سجل الحضور</h3>
                                <button
                                    className="btn btn-primary btn-sm"
                                    onClick={() => { resetAttendanceForm(); setShowAttendanceForm(!showAttendanceForm) }}
                                >
                                    <Plus size={16} />
                                    تسجيل حضور
                                </button>
                            </div>

                            {/* Add/Edit Attendance Form */}
                            {showAttendanceForm && (
                                <form onSubmit={handleSaveAttendance} style={{ marginBottom: 'var(--spacing-md)', padding: 'var(--spacing-md)', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)' }}>
                                    <div style={{ marginBottom: 'var(--spacing-xs)', fontWeight: 500 }}>
                                        {editingAttendanceId ? 'تعديل تسجيل الحضور' : 'تسجيل حضور جديد'}
                                    </div>
                                    <div className="grid grid-3" style={{ marginBottom: 'var(--spacing-sm)' }}>
                                        <input
                                            type="date"
                                            value={attendanceForm.date}
                                            onChange={(e) => setAttendanceForm({ ...attendanceForm, date: e.target.value })}
                                            className="form-input"
                                            required
                                            disabled={!!editingAttendanceId}
                                        />
                                        <select
                                            value={attendanceForm.status}
                                            onChange={(e) => setAttendanceForm({ ...attendanceForm, status: e.target.value })}
                                            className="form-input form-select"
                                        >
                                            <option value="present">حاضر</option>
                                            <option value="late">متأخر</option>
                                            <option value="absent">غائب</option>
                                        </select>
                                        <input
                                            type="text"
                                            placeholder="السبب (اختياري)"
                                            value={attendanceForm.reason}
                                            onChange={(e) => setAttendanceForm({ ...attendanceForm, reason: e.target.value })}
                                            className="form-input"
                                        />
                                    </div>
                                    <div style={{ display: 'flex', gap: 'var(--spacing-xs)' }}>
                                        <button type="submit" className="btn btn-primary btn-sm" disabled={saving}>
                                            <Check size={14} />
                                            {saving ? 'جاري الحفظ...' : editingAttendanceId ? 'تحديث' : 'تسجيل'}
                                        </button>
                                        <button type="button" className="btn btn-secondary btn-sm" onClick={resetAttendanceForm}>
                                            <X size={14} />
                                            إلغاء
                                        </button>
                                    </div>
                                </form>
                            )}

                            {student.attendances.length > 0 ? (
                                <table className="table">
                                    <thead>
                                        <tr>
                                            <th>التاريخ</th>
                                            <th>الحالة</th>
                                            <th>السبب</th>
                                            <th>الإجراءات</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {student.attendances.map((item) => (
                                            <tr key={item.id}>
                                                <td>{new Date(item.date).toLocaleDateString('ar-DZ')}</td>
                                                <td>
                                                    <span className={`badge badge-${item.status === 'present' ? 'success' : item.status === 'late' ? 'warning' : 'error'}`}>
                                                        {item.status === 'present' ? 'حاضر' : item.status === 'late' ? 'متأخر' : 'غائب'}
                                                    </span>
                                                </td>
                                                <td style={{ color: 'var(--text-muted)' }}>{item.reason || '-'}</td>
                                                <td>
                                                    <div style={{ display: 'flex', gap: '4px' }}>
                                                        <button
                                                            className="btn btn-secondary btn-sm btn-icon"
                                                            onClick={() => handleEditAttendance(item)}
                                                            title="تعديل"
                                                        >
                                                            <Edit2 size={14} />
                                                        </button>
                                                        <button
                                                            className="btn btn-danger btn-sm btn-icon"
                                                            onClick={() => handleDeleteAttendance(item.id)}
                                                            title="حذف"
                                                        >
                                                            <Trash2 size={14} />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            ) : (
                                <div className="empty-state">
                                    <Calendar size={48} style={{ color: 'var(--text-muted)' }} />
                                    <p className="empty-state-title">لا توجد سجلات حضور</p>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'certificates' && (
                        <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-md)' }}>
                                <h3 className="card-title" style={{ margin: 0 }}>الشهادات</h3>
                                <button
                                    className="btn btn-primary btn-sm"
                                    onClick={() => setShowCertificateForm(true)}
                                >
                                    <Plus size={16} />
                                    إصدار شهادة
                                </button>
                            </div>


                            {student.certificates.length > 0 ? (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-sm)' }}>
                                    {student.certificates.map((cert) => (
                                        <div
                                            key={cert.id}
                                            style={{
                                                display: 'flex',
                                                justifyContent: 'space-between',
                                                alignItems: 'center',
                                                padding: 'var(--spacing-md)',
                                                background: 'var(--bg-secondary)',
                                                borderRadius: 'var(--radius-md)',
                                                border: '1px solid var(--border-color)'
                                            }}
                                            className="fade-in"
                                        >
                                            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)' }}>
                                                <div className="stat-icon orange" style={{ width: '40px', height: '40px' }}>
                                                    <Award size={20} />
                                                </div>
                                                <div>
                                                    <div style={{ fontWeight: 600, fontSize: '15px' }}>{cert.title}</div>
                                                    <div style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'flex', gap: '8px' }}>
                                                        <span>{cert.isFullQuran ? 'القرآن الكريم كاملاً' : (cert.hizbNumber ? `الحزب ${cert.hizbNumber}` : '')}</span>
                                                        <span>•</span>
                                                        <span>{new Date(cert.issuedAt).toLocaleDateString('ar-DZ')}</span>
                                                    </div>
                                                </div>
                                            </div>

                                            <div style={{ display: 'flex', gap: 'var(--spacing-xs)' }}>
                                                <button
                                                    className="btn btn-secondary btn-sm btn-icon"
                                                    onClick={() => generatePDF(cert, true)}
                                                    title="معاينة"
                                                >
                                                    <FileText size={16} />
                                                </button>
                                                <button
                                                    className="btn btn-secondary btn-sm btn-icon"
                                                    onClick={() => generatePDF(cert, false)}
                                                    title="تحميل الشهادة"
                                                    disabled={saving}
                                                >
                                                    <Download size={16} />
                                                </button>
                                                <button
                                                    className="btn btn-danger btn-sm btn-icon"
                                                    onClick={() => handleDeleteCertificate(cert.id)}
                                                    title="حذف"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="empty-state">
                                    <Award size={48} style={{ color: 'var(--text-muted)' }} />
                                    <p className="empty-state-title">لا توجد شهادات</p>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '13px' }}>أضف شهادة تقدير للطالب لتحفيزه</p>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'ijazah' && (
                        <div className="fade-in">
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-md)' }}>
                                <h3 className="card-title" style={{ margin: 0 }}>سجل الإجازات</h3>
                                <button
                                    className="btn btn-primary btn-sm"
                                    onClick={() => { setEditingIjazahId(null); setShowIjazahForm(!showIjazahForm) }}
                                >
                                    <Plus size={16} />
                                    إضافة إجازة
                                </button>
                            </div>

                            {showIjazahForm && (
                                <form onSubmit={handleSaveIjazah} style={{ marginBottom: 'var(--spacing-lg)' }}>
                                    <div style={{
                                        border: darkMode ? '1px solid var(--border-light)' : '1px solid #e2e8f0',
                                        borderRadius: '8px',
                                        overflow: 'hidden',
                                        background: darkMode ? 'var(--bg-secondary)' : '#fff',
                                        boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
                                    }}>
                                        <div style={{
                                            background: darkMode ? 'linear-gradient(135deg, #064e3b 0%, #022c22 100%)' : 'linear-gradient(135deg, #065f46, #10b981)',
                                            borderBottom: darkMode ? '2px solid var(--primary)' : '2px solid #f59e0b',
                                            padding: '12px 20px',
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            color: '#fff',
                                            fontWeight: 'bold',
                                        }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                <Award size={18} />
                                                <span>{editingIjazahId ? 'تعديل بيانات الإجازة' : 'تسجيل إجازة جديدة'}</span>
                                            </div>
                                        </div>

                                        <div style={{ padding: '20px' }}>
                                            <div className="form-group" style={{ marginBottom: 'var(--spacing-sm)' }}>
                                                <label className="form-label">عنوان الإجازة *</label>
                                                <input
                                                    type="text"
                                                    value={ijazahForm.title}
                                                    onChange={(e) => setIjazahForm({ ...ijazahForm, title: e.target.value })}
                                                    className="form-input"
                                                    required
                                                />
                                            </div>
                                            <div className="grid grid-2" style={{ gap: 'var(--spacing-sm)', marginBottom: 'var(--spacing-sm)' }}>
                                                <div className="form-group">
                                                    <label className="form-label">الرواية</label>
                                                    <input type="text" value={ijazahForm.riwaya} onChange={(e) => setIjazahForm({ ...ijazahForm, riwaya: e.target.value })} className="form-input" />
                                                </div>
                                                <div className="form-group">
                                                    <label className="form-label">تاريخ الصدور *</label>
                                                    <input type="date" value={ijazahForm.issuedAt} onChange={(e) => setIjazahForm({ ...ijazahForm, issuedAt: e.target.value })} className="form-input" required />
                                                </div>
                                            </div>
                                            <div className="form-group" style={{ marginBottom: 'var(--spacing-sm)' }}>
                                                <label className="form-label">الشيخ المجيز</label>
                                                <select
                                                    value={ijazahForm.teacherId}
                                                    onChange={(e) => setIjazahForm({ ...ijazahForm, teacherId: e.target.value })}
                                                    className="form-input"
                                                >
                                                    <option value="">اختر الشيخ</option>
                                                    {teachers.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                                                </select>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Action Buttons wrapped in a bottom bar similar to the image */}
                                    <div style={{
                                        background: darkMode ? 'var(--bg-tertiary)' : '#f1f5f9', padding: '12px 20px', border: darkMode ? '1px solid var(--border-light)' : '1px solid #e2e8f0', borderTop: 'none',
                                        borderRadius: '0 0 8px 8px', display: 'flex', justifyContent: 'center', gap: '12px'
                                    }}>
                                        <button type="submit" style={{
                                            background: 'var(--primary)', color: '#fff', border: 'none', padding: '10px 24px', borderRadius: '6px',
                                            fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px',
                                            boxShadow: '0 2px 6px rgba(16, 185, 129, 0.4)'
                                        }} disabled={saving}>
                                            <Check size={16} />
                                            {saving ? 'جاري الحفظ...' : 'حفظ الإجازة'}
                                        </button>
                                        <button type="button" onClick={() => setShowIjazahForm(false)} style={{
                                            background: darkMode ? 'var(--bg-secondary)' : '#fff', color: darkMode ? 'var(--text-secondary)' : '#64748b', border: darkMode ? '1px solid var(--border-light)' : '1px solid #cbd5e1', padding: '10px 24px', borderRadius: '6px',
                                            fontWeight: 'bold', cursor: 'pointer', fontSize: '14px'
                                        }}>
                                            إلغاء
                                        </button>
                                    </div>
                                </form>
                            )}

                            <div style={{ marginBottom: 'var(--spacing-md)', fontWeight: 700, fontSize: '16px' }}>الشهادات المسجلة</div>
                            {student.ijazahs && student.ijazahs.length > 0 ? (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-lg)' }}>
                                    {student.ijazahs.map(ij => (
                                        <div key={ij.id} className="card glass fade-in" style={{ padding: 'var(--spacing-md)', borderRight: '4px solid #f59e0b' }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--spacing-md)' }}>
                                                <div>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                                                        <Award size={18} style={{ color: '#f59e0b' }} />
                                                        <span style={{ fontWeight: 700, fontSize: '15px' }}>{ij.title}</span>
                                                    </div>
                                                    <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{ij.riwaya}</div>
                                                    {ij.teacher && (
                                                        <div style={{ fontSize: '12px', marginTop: '4px' }}>
                                                            <span style={{ color: 'var(--text-muted)' }}>المجيز:</span> {ij.teacher.name}
                                                        </div>
                                                    )}
                                                    <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>
                                                        {new Date(ij.issuedAt).toLocaleDateString('ar-DZ')}
                                                    </div>
                                                </div>
                                                <div style={{ display: 'flex', gap: '4px' }}>
                                                    <button
                                                        className="btn btn-secondary btn-sm btn-icon"
                                                        onClick={() => {
                                                            setIjazahForm({
                                                                title: ij.title,
                                                                surah: ij.surah || '',
                                                                teacherId: ij.teacherId ? String(ij.teacherId) : '',
                                                                riwaya: ij.riwaya || '',
                                                                type: ij.type || '',
                                                                issuedAt: new Date(ij.issuedAt).toISOString().split('T')[0],
                                                                notes: ij.notes || ''
                                                            })
                                                            setEditingIjazahId(ij.id)
                                                            setShowIjazahForm(true)
                                                        }}
                                                    >
                                                        <Edit2 size={12} />
                                                    </button>
                                                    <button
                                                        className="btn btn-danger btn-sm btn-icon"
                                                        onClick={() => handleDeleteIjazah(ij.id)}
                                                    >
                                                        <Trash2 size={12} />
                                                    </button>
                                                </div>
                                            </div>

                                            {/* Hizb Progress Checklist for this Ijazah */}
                                            <div style={{ marginBottom: 'var(--spacing-md)' }}>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-sm)' }}>
                                                    <div>
                                                        <h5 style={{ margin: 0, fontSize: '14px' }}>سجل عرض المصحف كاملاً</h5>
                                                    </div>
                                                    <div className="badge badge-primary">
                                                        {(() => {
                                                            const completed = Array.from({ length: 60 }).filter((_, i) => {
                                                                const h = i + 1
                                                                return student.memorization.some(m => {
                                                                    if (m.type !== 'ijazah_khitmah' || m.ijazahId !== ij.id) return false
                                                                    const mHizb = m.hizb ? parseInt(m.hizb.replace(/[^0-9]/g, '')) : null
                                                                    const mToHizb = m.toHizb ? parseInt(m.toHizb.replace(/[^0-9]/g, '')) : mHizb
                                                                    return mHizb && h >= mHizb && h <= (mToHizb || mHizb) && m.evaluation && m.evaluation !== 'weak'
                                                                })
                                                            }).length
                                                            return `${completed}/60 حزباً`
                                                        })()}
                                                    </div>
                                                </div>

                                                <div style={{
                                                    display: 'grid',
                                                    gridTemplateColumns: 'repeat(10, 1fr)',
                                                    gap: '6px'
                                                }}>
                                                    {Array.from({ length: 60 }).map((_, i) => {
                                                        const hizbNum = i + 1
                                                        const records = student.memorization.filter(m => {
                                                            if (m.type !== 'ijazah_khitmah' || m.ijazahId !== ij.id) return false
                                                            const mHizb = m.hizb ? parseInt(m.hizb.replace(/[^0-9]/g, '')) : null
                                                            const mToHizb = m.toHizb ? parseInt(m.toHizb.replace(/[^0-9]/g, '')) : mHizb
                                                            return mHizb && hizbNum >= mHizb && hizbNum <= (mToHizb || mHizb)
                                                        }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

                                                        const latest = records[0]
                                                        const evalType = latest?.evaluation || 'none'
                                                        const isCompleted = evalType !== 'none'
                                                        const info = getHizbInfo(hizbNum)
                                                        const hizbRange = info ? formatHizbRange(hizbNum) : ''

                                                        // Calculate surah-based progress from Ijazah records
                                                        const ijazahRecords = student.memorization.filter(m => m.type === 'ijazah_khitmah' && m.ijazahId === ij.id)
                                                        let ijazahPercent = 0
                                                        if (info) {
                                                            const startIdx = surahNames.indexOf(info.fromSurah)
                                                            const endIdx = surahNames.indexOf(info.toSurah)
                                                            if (startIdx !== -1 && endIdx !== -1) {
                                                                const totalSurahs = endIdx - startIdx + 1
                                                                const coveredSurahs = new Set<number>()
                                                                ijazahRecords.forEach(rec => {
                                                                    if (!rec.surah) return
                                                                    const sIdx = surahNames.indexOf(rec.surah)
                                                                    const eIdx = rec.toSurah ? surahNames.indexOf(rec.toSurah) : sIdx
                                                                    if (sIdx !== -1 && eIdx !== -1) {
                                                                        for (let si = Math.min(sIdx, eIdx); si <= Math.max(sIdx, eIdx); si++) {
                                                                            if (si >= startIdx && si <= endIdx) coveredSurahs.add(si)
                                                                        }
                                                                    }
                                                                })
                                                                ijazahPercent = totalSurahs > 0 ? Math.round((coveredSurahs.size / totalSurahs) * 100) : 0
                                                            }
                                                        }

                                                        let bgColor = (darkMode ? 'var(--bg-tertiary)' : '#ffffff')
                                                        let borderColor = (darkMode ? 'var(--border-color)' : '#e2e8f0')
                                                        let textColor = 'var(--text-secondary)'
                                                        let rangeColor = '#94a3b8'
                                                        let iconColor = darkMode ? 'var(--text-muted)' : '#cbd5e1'

                                                        if (evalType === 'excellent') { bgColor = darkMode ? 'rgba(16, 185, 129, 0.1)' : '#f0fdf4'; borderColor = '#86efac'; textColor = darkMode ? '#34d399' : '#15803d'; rangeColor = darkMode ? '#6ee7b7' : '#16a34a'; iconColor = '#22c55e' }
                                                        else if (evalType === 'good') { bgColor = darkMode ? 'rgba(59, 130, 246, 0.1)' : '#eff6ff'; borderColor = '#bfdbfe'; textColor = darkMode ? '#60a5fa' : '#1d4ed8'; rangeColor = darkMode ? '#93c5fd' : '#2563eb'; iconColor = '#3b82f6' }
                                                        else if (evalType === 'acceptable') { bgColor = darkMode ? 'rgba(245, 158, 11, 0.1)' : '#fffbeb'; borderColor = '#fde68a'; textColor = darkMode ? '#fbbf24' : '#b45309'; rangeColor = darkMode ? '#fcd34d' : '#d97706'; iconColor = '#f59e0b' }
                                                        else if (evalType === 'weak') { bgColor = darkMode ? 'rgba(239, 68, 68, 0.1)' : '#fef2f2'; borderColor = '#fecaca'; textColor = darkMode ? '#f87171' : '#b91c1c'; rangeColor = darkMode ? '#fca5a5' : '#dc2626'; iconColor = '#ef4444' }

                                                        return (
                                                            <div
                                                                key={hizbNum}
                                                                title={latest ? `${latest.evaluation === 'excellent' ? 'ممتاز' : latest.evaluation === 'good' ? 'جيد جداً' : latest.evaluation === 'acceptable' ? 'مقبول' : 'ضعيف'}: ${latest.notes || 'بدون ملاحظات'}` : `اضغط لتقييم عرض الحزب ${hizbNum}`}
                                                                onClick={() => {
                                                                    setEvaluationData({
                                                                        revId: null,
                                                                        quality: latest ? (latest.evaluation === 'excellent' ? 5 : latest.evaluation === 'good' ? 4 : latest.evaluation === 'acceptable' ? 3 : 2) : 5,
                                                                        notes: latest?.notes || '',
                                                                        surah: latest?.surah || info?.fromSurah || '',
                                                                        toSurah: latest?.toSurah || info?.toSurah || '',
                                                                        fromAyah: latest?.fromAyah ? String(latest.fromAyah) : (info?.fromAyah ? String(info.fromAyah) : ''),
                                                                        toAyah: latest?.toAyah ? String(latest.toAyah) : (info?.toAyah ? String(info.toAyah) : ''),
                                                                        hizb: `الحزب ${hizbNum}`,
                                                                        toHizb: '',
                                                                        type: 'ijazah',
                                                                        ijazahId: ij.id
                                                                    })
                                                                    setIsEditingCompleted(false)
                                                                    setShowEvaluationModal(true)
                                                                }}
                                                                style={{
                                                                    padding: '8px',
                                                                    borderRadius: '6px',
                                                                    background: bgColor,
                                                                    border: `1px solid ${borderColor}`,
                                                                    cursor: 'pointer',
                                                                    position: 'relative',
                                                                    display: 'flex',
                                                                    flexDirection: 'column',
                                                                    alignItems: 'flex-start',
                                                                    boxShadow: latest ? `0 2px 4px rgba(0,0,0,0.02)` : '0 1px 2px rgba(0,0,0,0.02)',
                                                                    transition: 'all 0.2s',
                                                                }}
                                                                onMouseEnter={(e) => {
                                                                    e.currentTarget.style.transform = 'translateY(-2px)'
                                                                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.05)'
                                                                    e.currentTarget.style.borderColor = evalType !== 'none' ? borderColor : (darkMode ? 'var(--border-light)' : '#cbd5e1')
                                                                }}
                                                                onMouseLeave={(e) => {
                                                                    e.currentTarget.style.transform = 'none'
                                                                    e.currentTarget.style.boxShadow = latest ? `0 2px 4px rgba(0,0,0,0.02)` : '0 1px 2px rgba(0,0,0,0.02)'
                                                                    e.currentTarget.style.borderColor = borderColor
                                                                }}
                                                            >
                                                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', marginBottom: '4px', flexDirection: 'row-reverse' }}>
                                                                    <span style={{
                                                                        fontWeight: 700,
                                                                        fontSize: '12px',
                                                                        color: textColor,
                                                                        fontFamily: 'Cairo'
                                                                    }}>
                                                                        الحزب {hizbNum}
                                                                    </span>
                                                                    {isCompleted ? (
                                                                        <div style={{ width: '16px', height: '16px', borderRadius: '50%', background: iconColor, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                                                                            <Check size={10} strokeWidth={4} />
                                                                        </div>
                                                                    ) : (
                                                                        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: iconColor }} />
                                                                    )}
                                                                </div>
                                                                <div style={{
                                                                    fontSize: '9px',
                                                                    color: rangeColor,
                                                                    lineHeight: '1.4',
                                                                    textAlign: 'center',
                                                                    width: '100%'
                                                                }}>
                                                                    {hizbRange}
                                                                </div>
                                                                {/* Surah-based progress bar */}
                                                                {ijazahPercent > 0 && (() => {
                                                                    const pColor = ijazahPercent === 100 ? '#10b981' : '#3b82f6';
                                                                    return (
                                                                        <div style={{ width: '100%', marginTop: '4px' }}>
                                                                            <div style={{ height: '3px', background: darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.06)', borderRadius: '2px', overflow: 'hidden' }}>
                                                                                <div style={{ width: `${ijazahPercent}%`, height: '100%', background: pColor, borderRadius: '2px', transition: 'width 0.3s ease' }} />
                                                                            </div>
                                                                            <div style={{ fontSize: '8px', fontWeight: 700, color: pColor, textAlign: 'center', marginTop: '2px' }}>
                                                                                {ijazahPercent}%
                                                                            </div>
                                                                        </div>
                                                                    );
                                                                })()}
                                                            </div>
                                                        )
                                                    })}
                                                </div>
                                            </div>

                                            {/* Ijazah Presentation History Log for this Ijazah */}
                                            <div>
                                                <div style={{ marginBottom: 'var(--spacing-xs)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                                    <div>
                                                        <h5 style={{ margin: 0, fontSize: '13px' }}>سجل عرض الإجازة</h5>
                                                    </div>
                                                </div>
                                                {student.memorization.filter(m => m.type === 'ijazah_khitmah' && m.ijazahId === ij.id).length > 0 ? (
                                                    <div className="card glass-card" style={{ padding: '0', borderRadius: '16px', overflow: 'hidden', border: '1px solid var(--border-light)', marginTop: '8px' }}>
                                                        <div className="table-responsive" style={{ margin: 0 }}>
                                                            <div style={{
                                                                display: 'grid',
                                                                gridTemplateColumns: '100px 2fr 100px 120px 1.5fr 100px',
                                                                background: darkMode ? 'linear-gradient(135deg, #064e3b 0%, #022c22 100%)' : 'linear-gradient(135deg, #065f46, #10b981)',
                                                                borderBottom: darkMode ? '2px solid var(--primary)' : '2px solid #f59e0b',
                                                                color: '#fff',
                                                                padding: '12px 20px',
                                                                fontWeight: 'bold',
                                                                fontSize: '13px',
                                                                textAlign: 'center',
                                                            }}>
                                                                <div>التاريخ</div>
                                                                <div>المحتوى</div>
                                                                <div>الحالة</div>
                                                                <div>التقييم</div>
                                                                <div>ملاحظات</div>
                                                                <div>الإجراءات</div>
                                                            </div>
                                                            <div style={{ display: 'flex', flexDirection: 'column' }}>
                                                                {student.memorization.filter(m => m.type === 'ijazah_khitmah' && m.ijazahId === ij.id)
                                                                    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                                                                    .map((record, index, arr) => (
                                                                        <div key={record.id} className="hover-bg" style={{
                                                                            display: 'grid',
                                                                            gridTemplateColumns: '100px 2fr 100px 120px 1.5fr 100px',
                                                                            padding: '16px 20px',
                                                                            borderBottom: index === arr.length - 1 ? 'none' : '1px solid var(--border-light)',
                                                                            alignItems: 'center',
                                                                            textAlign: 'center',
                                                                            color: 'var(--text-primary)',
                                                                            fontSize: '13px',
                                                                            fontWeight: 600,
                                                                            transition: 'background 0.2s ease'
                                                                        }}>
                                                                            <div style={{ fontFamily: 'monospace', fontSize: '13px' }}>{new Date(record.date).toLocaleDateString('ar-DZ')}</div>
                                                                            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', alignItems: 'center' }}>
                                                                                <span style={{ background: darkMode ? 'var(--bg-tertiary)' : '#f1f5f9', color: 'var(--text-primary)', padding: '4px 12px', borderRadius: '12px', fontSize: '13px', display: 'inline-block' }}>
                                                                                    {record.hizb} {record.toHizb && record.toHizb !== record.hizb ? `إلى ${record.toHizb}` : ''}
                                                                                </span>
                                                                                {(record.surah || record.toSurah) && (
                                                                                    <span style={{ background: darkMode ? 'var(--bg-tertiary)' : '#f8fafc', color: 'var(--text-muted)', padding: '2px 8px', borderRadius: '12px', fontSize: '11px', display: 'inline-block', border: '1px solid var(--border-light)' }}>
                                                                                        {record.surah}{record.fromAyah ? ` (آية ${record.fromAyah})` : ''}
                                                                                        {record.toSurah && record.toSurah !== record.surah ? ` إلى ${record.toSurah}` : (record.toAyah ? ' إلى' : '')}
                                                                                        {record.toAyah ? ` (آية ${record.toAyah})` : ''}
                                                                                    </span>
                                                                                )}
                                                                            </div>
                                                                            {/* Status column - based on surah coverage */}
                                                                            {(() => {
                                                                                const hizbMatch = record.hizb ? record.hizb.match(/\d+/) : null;
                                                                                if (hizbMatch) {
                                                                                    const hNum = parseInt(hizbMatch[0]);
                                                                                    const hInfo = getHizbInfo(hNum);
                                                                                    if (hInfo) {
                                                                                        const sIdx = surahNames.indexOf(hInfo.fromSurah);
                                                                                        const eIdx = surahNames.indexOf(hInfo.toSurah);
                                                                                        if (sIdx !== -1 && eIdx !== -1) {
                                                                                            const total = eIdx - sIdx + 1;
                                                                                            const covered = new Set<number>();
                                                                                            const ijRecs = student.memorization.filter(m => m.type === 'ijazah_khitmah' && m.ijazahId === ij.id);
                                                                                            ijRecs.forEach(rec => {
                                                                                                if (!rec.surah) return;
                                                                                                const si = surahNames.indexOf(rec.surah);
                                                                                                const ei = rec.toSurah ? surahNames.indexOf(rec.toSurah) : si;
                                                                                                if (si !== -1 && ei !== -1) {
                                                                                                    for (let x = Math.min(si, ei); x <= Math.max(si, ei); x++) {
                                                                                                        if (x >= sIdx && x <= eIdx) covered.add(x);
                                                                                                    }
                                                                                                }
                                                                                            });
                                                                                            const pct = total > 0 ? Math.round((covered.size / total) * 100) : 0;
                                                                                            return (
                                                                                                <div>
                                                                                                    {pct === 100 ? (
                                                                                                        <span style={{ background: darkMode ? 'rgba(16,185,129,0.15)' : '#ecfdf5', color: '#10b981', padding: '4px 10px', borderRadius: '10px', fontSize: '11px', fontWeight: 800, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                                                                                                            <Check size={10} strokeWidth={4} /> مكتمل
                                                                                                        </span>
                                                                                                    ) : pct > 0 ? (
                                                                                                        <span style={{ background: darkMode ? 'rgba(245,158,11,0.15)' : '#fff7ed', color: '#f59e0b', padding: '4px 10px', borderRadius: '10px', fontSize: '11px', fontWeight: 800, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                                                                                                            <Clock size={10} /> جاري ({pct}%)
                                                                                                        </span>
                                                                                                    ) : (
                                                                                                        <span style={{ background: darkMode ? 'rgba(100,116,139,0.15)' : '#f1f5f9', color: '#94a3b8', padding: '4px 10px', borderRadius: '10px', fontSize: '11px', fontWeight: 800 }}>
                                                                                                            لم يبدأ
                                                                                                        </span>
                                                                                                    )}
                                                                                                </div>
                                                                                            );
                                                                                        }
                                                                                    }
                                                                                }
                                                                                return <div>-</div>;
                                                                            })()}
                                                                            <div>
                                                                                <span style={{
                                                                                    background: record.evaluation === 'excellent' || record.evaluation === 'good' ? (darkMode ? 'rgba(16, 185, 129, 0.15)' : '#ecfdf5') : (record.evaluation === 'acceptable' ? (darkMode ? 'rgba(245, 158, 11, 0.15)' : '#fff7ed') : (darkMode ? 'rgba(239, 68, 68, 0.15)' : '#fef2f2')),
                                                                                    color: record.evaluation === 'excellent' || record.evaluation === 'good' ? '#10b981' : (record.evaluation === 'acceptable' ? '#f59e0b' : '#ef4444'),
                                                                                    padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 800,
                                                                                    border: `1px solid ${record.evaluation === 'excellent' || record.evaluation === 'good' ? 'rgba(16, 185, 129, 0.3)' : (record.evaluation === 'acceptable' ? 'rgba(245, 158, 11, 0.3)' : 'rgba(239, 68, 68, 0.3)')}`
                                                                                }}>
                                                                                    {getEvaluationLabel(record.evaluation || 'none')}
                                                                                </span>
                                                                            </div>
                                                                            <div style={{ fontSize: '13px', color: 'var(--text-secondary)', padding: '0 10px' }} title={record.notes || ''}>
                                                                                {record.notes || '-'}
                                                                            </div>
                                                                            <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                                                                                <button
                                                                                    onClick={() => {
                                                                                        setEvaluationData({
                                                                                            revId: record.id,
                                                                                            quality: record.evaluation === 'excellent' ? 5 : record.evaluation === 'good' ? 4 : record.evaluation === 'acceptable' ? 3 : 2,
                                                                                            notes: record.notes || '',
                                                                                            surah: record.surah || '',
                                                                                            toSurah: record.toSurah || '',
                                                                                            fromAyah: record.fromAyah ? String(record.fromAyah) : '',
                                                                                            toAyah: record.toAyah ? String(record.toAyah) : '',
                                                                                            hizb: record.hizb || '',
                                                                                            toHizb: record.toHizb || '',
                                                                                            type: 'ijazah',
                                                                                            ijazahId: ij.id
                                                                                        } as any)
                                                                                        setIsEditingCompleted(true)
                                                                                        setShowEvaluationModal(true)
                                                                                    }}
                                                                                    style={{
                                                                                        width: '32px', height: '36px',
                                                                                        background: darkMode ? 'var(--bg-tertiary)' : '#f8fafc',
                                                                                        color: 'var(--text-secondary)',
                                                                                        border: 'none',
                                                                                        borderRadius: '8px',
                                                                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                                                        cursor: 'pointer', transition: 'all 0.2s ease', padding: 0
                                                                                    }}
                                                                                    onMouseEnter={(e) => { e.currentTarget.style.background = darkMode ? 'rgba(255, 255, 255, 0.1)' : '#f1f5f9'; e.currentTarget.style.transform = 'translateY(-1px)' }}
                                                                                    onMouseLeave={(e) => { e.currentTarget.style.background = darkMode ? 'var(--bg-tertiary)' : '#f8fafc'; e.currentTarget.style.transform = 'translateY(0)' }}
                                                                                    title="تعديل"
                                                                                >
                                                                                    <Edit2 size={16} strokeWidth={2.5} />
                                                                                </button>
                                                                                <button
                                                                                    onClick={() => handleDeleteMemorization(record.id)}
                                                                                    style={{
                                                                                        width: '32px', height: '36px',
                                                                                        background: darkMode ? 'rgba(239, 68, 68, 0.1)' : '#fef2f2',
                                                                                        color: '#ef4444',
                                                                                        border: 'none',
                                                                                        borderRadius: '8px',
                                                                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                                                        cursor: 'pointer', transition: 'all 0.2s ease', padding: 0
                                                                                    }}
                                                                                    onMouseEnter={(e) => { e.currentTarget.style.background = darkMode ? 'rgba(239, 68, 68, 0.15)' : '#fee2e2'; e.currentTarget.style.transform = 'translateY(-1px)' }}
                                                                                    onMouseLeave={(e) => { e.currentTarget.style.background = darkMode ? 'rgba(239, 68, 68, 0.1)' : '#fef2f2'; e.currentTarget.style.transform = 'translateY(0)' }}
                                                                                    title="حذف"
                                                                                >
                                                                                    <Trash2 size={16} strokeWidth={2.5} />
                                                                                </button>
                                                                            </div>
                                                                        </div>
                                                                    ))}
                                                            </div>
                                                        </div>
                                                    </div>
                                                ) : (
                                                    <div style={{ textAlign: 'center', padding: '10px', color: 'var(--text-muted)', fontSize: '12px' }}>
                                                        لا توجد عروض مسجلة بعد. اضغط على رقم الحزب في الشبكة أعلاه لتسجيل عرض.
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="empty-state">
                                    <Star size={48} style={{ color: 'var(--text-muted)' }} />
                                    <p className="empty-state-title">لا توجد إجازات مسجلة</p>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'plans' && (
                        <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-md)' }}>
                                <h3 className="card-title" style={{ margin: 0 }}>خطط الحفظ</h3>
                                <button
                                    className="btn btn-primary btn-sm"
                                    onClick={() => { resetPlanForm(); setShowPlanForm(!showPlanForm) }}
                                >
                                    <Plus size={16} />
                                    إضافة خطة
                                </button>
                            </div>

                            {/* Add Plan Form */}
                            {showPlanForm && (
                                <div className="card glass-card fade-in" style={{
                                    marginBottom: '32px',
                                    padding: '0',
                                    borderRadius: '8px',
                                    overflow: 'hidden',
                                    border: '1px solid var(--border-light)',
                                    boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
                                }}>
                                    <div style={{
                                        background: darkMode ? 'linear-gradient(135deg, #064e3b 0%, #022c22 100%)' : 'linear-gradient(135deg, #065f46, #10b981)',
                                        borderBottom: darkMode ? '4px solid var(--primary)' : '4px solid #f59e0b',
                                        padding: '12px 20px',
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        color: '#fff',
                                        fontWeight: 'bold',
                                    }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <Target size={18} />
                                            <span>{editingPlanId ? 'تعديل الخطة' : 'إضافة خطة حفظ جديدة'}</span>
                                        </div>
                                    </div>

                                    <form onSubmit={handleAddPlan} style={{ padding: '20px' }}>
                                        {/* Basic Info */}
                                        <div className="grid grid-2" style={{ marginBottom: '24px', gap: '16px' }}>
                                            <div className="form-group" style={{ margin: 0 }}>
                                                <label className="form-label" style={{ fontSize: '13px', color: darkMode ? 'var(--text-secondary)' : '#4a5568' }}>عنوان الخطة * :</label>
                                                <input
                                                    type="text"
                                                    placeholder="مثال: حفظ سورة البقرة"
                                                    value={planForm.title}
                                                    onChange={(e) => setPlanForm({ ...planForm, title: e.target.value })}
                                                    className="form-input"
                                                    style={{ borderRadius: '6px' }}
                                                    required
                                                />
                                            </div>
                                            <div className="form-group" style={{ margin: 0 }}>
                                                <label className="form-label" style={{ fontSize: '13px', color: darkMode ? 'var(--text-secondary)' : '#4a5568' }}>وصف الخطة (اختياري) :</label>
                                                <input
                                                    type="text"
                                                    placeholder="تفاصيل إضافية للخطة..."
                                                    value={planForm.description}
                                                    onChange={(e) => setPlanForm({ ...planForm, description: e.target.value })}
                                                    className="form-input"
                                                    style={{ borderRadius: '6px' }}
                                                />
                                            </div>
                                        </div>

                                        {/* Hizb Map for Quick Selection */}
                                        <div style={{ marginBottom: '24px' }}>
                                            <h4 style={{ fontSize: '14px', color: darkMode ? 'var(--text-secondary)' : '#4a5568', marginBottom: '12px', paddingBottom: '8px', borderBottom: darkMode ? '1px solid var(--border-light)' : '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                <BookOpen size={16} />
                                                تعيين الخطة من خريطة الأحزاب (اختيار سريع)
                                            </h4>

                                            <div style={{
                                                display: 'grid',
                                                gridTemplateColumns: 'repeat(10, 1fr)',
                                                gap: '8px'
                                            }}>
                                                {Array.from({ length: 60 }, (_, i) => {
                                                    const hizbNum = i + 1
                                                    const isCompleted = completedAhzab.has(hizbNum)
                                                    const hizbRange = formatHizbRange(hizbNum)
                                                    const progress = getHizbProgress(hizbNum, student.memorization || [])
                                                    const percentage = progress.percentage

                                                    // Highlight if it's the currently selected hizb in the form
                                                    const isSelected = planForm.targetHizb === `الحزب ${hizbNum}`

                                                    return (
                                                        <div
                                                            key={hizbNum}
                                                            title={`الحزب ${hizbNum}\n${hizbRange}\nنسبة الحفظ: ${percentage}%`}
                                                            onClick={() => {
                                                                const info = getHizbInfo(hizbNum)
                                                                if (info) {
                                                                    setPlanForm(prev => ({
                                                                        ...prev,
                                                                        title: prev.title || `حفظ الحزب ${hizbNum}`,
                                                                        targetSurah: info.fromSurah,
                                                                        targetToSurah: info.toSurah,
                                                                        targetFromAyah: String(info.fromAyah),
                                                                        targetToAyah: String(info.toAyah),
                                                                        targetHizb: `الحزب ${hizbNum}`
                                                                    }))
                                                                }
                                                            }}
                                                            className="hover-shine"
                                                            style={{
                                                                padding: '8px 10px',
                                                                borderRadius: '8px',
                                                                background: isSelected
                                                                    ? '#fef3c7'
                                                                    : isCompleted
                                                                        ? (darkMode ? 'var(--bg-tertiary)' : '#f8fafc')
                                                                        : (darkMode ? 'var(--bg-tertiary)' : '#ffffff'),
                                                                border: isSelected
                                                                    ? '1px solid #f59e0b'
                                                                    : isCompleted
                                                                        ? (darkMode ? '1px solid rgba(74, 222, 128, 0.4)' : '1px solid #dcfce7')
                                                                        : (darkMode ? '1px solid var(--border-color)' : '1px solid #f1f5f9'),
                                                                boxShadow: isSelected
                                                                    ? 'inset 3px 0 0 #f59e0b, 0 1px 2px rgba(0,0,0,0.02)'
                                                                    : isCompleted
                                                                        ? (darkMode ? 'inset 3px 0 0 #4ade80, 0 1px 2px rgba(0,0,0,0.02)' : 'inset 3px 0 0 #22c55e, 0 1px 2px rgba(0,0,0,0.02)')
                                                                        : '0 1px 2px rgba(0,0,0,0.02)',
                                                                cursor: 'pointer',
                                                                position: 'relative',
                                                                display: 'flex',
                                                                flexDirection: 'column',
                                                                alignItems: 'flex-start',
                                                                justifyContent: 'center',
                                                                transition: 'all 0.2s ease',
                                                                minHeight: '56px'
                                                            }}
                                                            onMouseEnter={(e) => {
                                                                e.currentTarget.style.transform = 'translateY(-2px)'
                                                                if (!isSelected) {
                                                                    e.currentTarget.style.boxShadow = isCompleted
                                                                        ? (darkMode ? 'inset 3px 0 0 #4ade80, 0 4px 12px rgba(74, 222, 128, 0.15)' : 'inset 3px 0 0 #22c55e, 0 4px 12px rgba(34, 197, 94, 0.1)')
                                                                        : '0 4px 8px rgba(0,0,0,0.05)'
                                                                }
                                                            }}
                                                            onMouseLeave={(e) => {
                                                                e.currentTarget.style.transform = 'translateY(0)'
                                                                if (!isSelected) {
                                                                    e.currentTarget.style.boxShadow = isCompleted
                                                                        ? (darkMode ? 'inset 3px 0 0 #4ade80, 0 1px 2px rgba(0,0,0,0.02)' : 'inset 3px 0 0 #22c55e, 0 1px 2px rgba(0,0,0,0.02)')
                                                                        : '0 1px 2px rgba(0,0,0,0.02)'
                                                                }
                                                            }}
                                                        >
                                                            {percentage > 0 && !isCompleted && !isSelected && (
                                                                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '4px', background: 'rgba(16, 185, 129, 0.1)', zIndex: 0, overflow: 'hidden', borderBottomLeftRadius: '8px', borderBottomRightRadius: '8px' }}>
                                                                    <div style={{ height: '100%', width: `${percentage}%`, background: '#10b981', transition: 'width 0.3s ease' }} />
                                                                </div>
                                                            )}
                                                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', marginBottom: '4px' }}>
                                                                <span style={{
                                                                    fontWeight: 800,
                                                                    fontSize: '12px',
                                                                    color: isSelected ? '#b45309' : isCompleted ? (darkMode ? '#4ade80' : '#15803d') : 'var(--text-primary)',
                                                                    fontFamily: 'Cairo'
                                                                }}>
                                                                    الحزب {hizbNum}
                                                                </span>
                                                            </div>

                                                            <div style={{
                                                                fontSize: '9px',
                                                                color: isSelected ? '#b45309' : 'var(--text-muted)',
                                                                lineHeight: '1.4',
                                                                textAlign: 'right',
                                                                whiteSpace: 'nowrap',
                                                                overflow: 'hidden',
                                                                textOverflow: 'ellipsis',
                                                                width: '100%',
                                                                direction: 'rtl'
                                                            }}>
                                                                {hizbRange}
                                                            </div>
                                                        </div>
                                                    )
                                                })}
                                            </div>
                                        </div>

                                        {/* Target Details */}
                                        <div style={{ marginBottom: '24px' }}>
                                            <h4 style={{ fontSize: '14px', color: darkMode ? 'var(--text-secondary)' : '#4a5568', marginBottom: '12px', paddingBottom: '8px', borderBottom: darkMode ? '1px solid var(--border-light)' : '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                <Target size={16} />
                                                النطاق والمقدار
                                            </h4>

                                            <div className="grid grid-2" style={{ gap: '16px', marginBottom: '16px' }}>
                                                <div className="form-group" style={{ margin: 0 }}>
                                                    <label className="form-label" style={{ fontSize: '13px', color: darkMode ? 'var(--text-secondary)' : '#4a5568' }}>من سورة :</label>
                                                    <select
                                                        value={planForm.targetSurah}
                                                        onChange={(e) => {
                                                            const surah = e.target.value
                                                            const autoHizb = getHizbBySurah(surah)
                                                            setPlanForm({
                                                                ...planForm,
                                                                targetSurah: surah,
                                                                targetHizb: autoHizb ? `الحزب ${autoHizb}` : planForm.targetHizb
                                                            })
                                                        }}
                                                        className="form-input form-select"
                                                        style={{ borderRadius: '6px' }}
                                                    >
                                                        <option value="">-- اختر السورة --</option>
                                                        {surahs.map((surah, i) => <option key={i} value={surah}>{surah}</option>)}
                                                    </select>
                                                </div>

                                                <div className="form-group" style={{ margin: 0 }}>
                                                    <label className="form-label" style={{ fontSize: '13px', color: darkMode ? 'var(--text-secondary)' : '#4a5568' }}>إلى سورة :</label>
                                                    <select
                                                        value={planForm.targetToSurah}
                                                        onChange={(e) => setPlanForm({ ...planForm, targetToSurah: e.target.value })}
                                                        className="form-input form-select"
                                                        style={{ borderRadius: '6px' }}
                                                    >
                                                        <option value="">-- اختر السورة --</option>
                                                        {surahs.map((surah, i) => <option key={i} value={surah}>{surah}</option>)}
                                                    </select>
                                                </div>
                                            </div>

                                            <div className="grid grid-3" style={{ gap: '16px' }}>
                                                <div className="form-group" style={{ margin: 0 }}>
                                                    <label className="form-label" style={{ fontSize: '13px', color: darkMode ? 'var(--text-secondary)' : '#4a5568' }}>من آية :</label>
                                                    <input
                                                        type="number"
                                                        placeholder="رقم الآية"
                                                        value={planForm.targetFromAyah}
                                                        onChange={(e) => setPlanForm({ ...planForm, targetFromAyah: e.target.value })}
                                                        className="form-input"
                                                        style={{ borderRadius: '6px' }}
                                                        min="1"
                                                    />
                                                </div>

                                                <div className="form-group" style={{ margin: 0 }}>
                                                    <label className="form-label" style={{ fontSize: '13px', color: darkMode ? 'var(--text-secondary)' : '#4a5568' }}>إلى آية :</label>
                                                    <input
                                                        type="number"
                                                        placeholder="رقم الآية"
                                                        value={planForm.targetToAyah}
                                                        onChange={(e) => setPlanForm({ ...planForm, targetToAyah: e.target.value })}
                                                        className="form-input"
                                                        style={{ borderRadius: '6px' }}
                                                        min="1"
                                                    />
                                                </div>

                                                <div className="form-group" style={{ margin: 0 }}>
                                                    <label className="form-label" style={{ fontSize: '13px', color: darkMode ? 'var(--text-secondary)' : '#4a5568' }}>الحزب المستهدف :</label>
                                                    <select
                                                        value={planForm.targetHizb}
                                                        onChange={(e) => setPlanForm({ ...planForm, targetHizb: e.target.value })}
                                                        className="form-input form-select"
                                                        style={{ borderRadius: '6px' }}
                                                    >
                                                        <option value="">-- اختر الحزب --</option>
                                                        {ahzab.map((hizb, i) => <option key={i} value={hizb}>{hizb}</option>)}
                                                    </select>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Date and Timeline */}
                                        <div style={{ marginBottom: '24px' }}>
                                            <h4 style={{ fontSize: '14px', color: darkMode ? 'var(--text-secondary)' : '#4a5568', marginBottom: '12px', paddingBottom: '8px', borderBottom: darkMode ? '1px solid var(--border-light)' : '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                <Calendar size={16} />
                                                الإطار الزمني
                                            </h4>

                                            <div className="grid grid-4" style={{ gap: '16px' }}>
                                                <div className="form-group" style={{ margin: 0 }}>
                                                    <label className="form-label" style={{ fontSize: '13px', color: darkMode ? 'var(--text-secondary)' : '#4a5568' }}>تاريخ البداية :</label>
                                                    <input
                                                        type="date"
                                                        value={planForm.startDate}
                                                        onChange={(e) => setPlanForm({ ...planForm, startDate: e.target.value })}
                                                        className="form-input"
                                                        style={{ borderRadius: '6px' }}
                                                        required
                                                    />
                                                </div>
                                                <div className="form-group" style={{ margin: 0 }}>
                                                    <label className="form-label" style={{ fontSize: '13px', color: darkMode ? 'var(--text-secondary)' : '#4a5568' }}>تاريخ النهاية :</label>
                                                    <input
                                                        type="date"
                                                        value={planForm.endDate}
                                                        onChange={(e) => setPlanForm({ ...planForm, endDate: e.target.value })}
                                                        className="form-input"
                                                        style={{ borderRadius: '6px' }}
                                                        required
                                                    />
                                                </div>
                                                <div className="form-group" style={{ margin: 0 }}>
                                                    <label className="form-label" style={{ fontSize: '13px', color: darkMode ? 'var(--text-secondary)' : '#4a5568' }}>المدة المتوقعة (تلقائي) :</label>
                                                    <input
                                                        type="text"
                                                        value={getDurationLabel(planForm.startDate, planForm.endDate)}
                                                        className="form-input"
                                                        disabled
                                                        style={{ background: 'var(--bg-tertiary)', cursor: 'not-allowed', textAlign: 'center', fontWeight: 'bold', borderRadius: '6px' }}
                                                    />
                                                </div>
                                                <div className="form-group" style={{ margin: 0 }}>
                                                    <label className="form-label" style={{ fontSize: '13px', color: darkMode ? 'var(--text-secondary)' : '#4a5568' }}>عدد الصفحات (الورد) :</label>
                                                    <input
                                                        type="number"
                                                        placeholder="اختياري"
                                                        value={planForm.targetPages}
                                                        onChange={(e) => setPlanForm({ ...planForm, targetPages: e.target.value })}
                                                        className="form-input"
                                                        style={{ borderRadius: '6px' }}
                                                        min="1"
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        {/* Actions */}
                                        <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', paddingTop: '16px', borderTop: '1px solid var(--border-light)' }}>
                                            <button type="button" className="btn btn-secondary" onClick={resetPlanForm} style={{ borderRadius: '8px' }}>
                                                <X size={16} />
                                                إلغاء
                                            </button>
                                            <button type="submit" className="btn btn-primary" disabled={saving} style={{ borderRadius: '8px' }}>
                                                <Save size={16} />
                                                {saving ? 'جاري الحفظ...' : 'حفظ الخطة'}
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            )}


                            {/* Plans List */}
                            {student.memorizationPlans && student.memorizationPlans.length > 0 ? (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
                                    {student.memorizationPlans.map((plan) => {
                                        const statusBadge = getStatusBadge(plan.status, plan.deadline)
                                        const daysRemaining = getDaysRemaining(plan.deadline)

                                        return (
                                            <div
                                                key={plan.id}
                                                style={{
                                                    padding: 'var(--spacing-md)',
                                                    background: 'var(--bg-secondary)',
                                                    borderRadius: 'var(--radius-md)',
                                                    border: '1px solid var(--border-color)'
                                                }}
                                            >
                                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--spacing-sm)' }}>
                                                    <div>
                                                        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)', marginBottom: '4px' }}>
                                                            <Target size={18} color="var(--primary)" />
                                                            <span style={{ fontWeight: 600, fontSize: '16px' }}>{plan.title}</span>
                                                        </div>
                                                        {plan.description && (
                                                            <p style={{ color: 'var(--text-muted)', fontSize: '13px', margin: 0 }}>{plan.description}</p>
                                                        )}
                                                    </div>
                                                    <span className={`badge badge-${statusBadge.class}`}>{statusBadge.label}</span>
                                                </div>

                                                {/* Target Info */}
                                                <div style={{ display: 'flex', gap: 'var(--spacing-md)', marginBottom: 'var(--spacing-sm)', flexWrap: 'wrap' }}>
                                                    {plan.targetSurah && (
                                                        <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                                                            📖 {plan.targetSurah}
                                                            {plan.targetFromAyah && plan.targetToAyah && ` (${plan.targetFromAyah}-${plan.targetToAyah})`}
                                                        </span>
                                                    )}
                                                    {plan.targetHizb && (
                                                        <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>الحزب: {plan.targetHizb}</span>
                                                    )}
                                                    {plan.targetPages && (
                                                        <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{plan.targetPages} صفحة</span>
                                                    )}
                                                </div>

                                                {/* Progress Bar */}
                                                <div style={{ marginBottom: 'var(--spacing-sm)' }}>
                                                    <div style={{
                                                        height: '8px',
                                                        background: 'var(--bg-tertiary)',
                                                        borderRadius: '4px',
                                                        overflow: 'hidden'
                                                    }}>
                                                        <div style={{
                                                            height: '100%',
                                                            width: `${plan.progress}%`,
                                                            background: plan.progress >= 100 ? 'var(--success)' : 'var(--primary)',
                                                            borderRadius: '4px',
                                                            transition: 'width 0.3s ease'
                                                        }} />
                                                    </div>
                                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4px' }}>
                                                        <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{plan.progress}% مكتمل</span>
                                                        <span style={{ fontSize: '12px', color: daysRemaining < 0 ? 'var(--error)' : 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                                            <Clock size={12} />
                                                            {daysRemaining >= 0 ? `متبقي ${daysRemaining} يوم` : `متأخر بـ ${Math.abs(daysRemaining)} يوم`}
                                                        </span>
                                                    </div>
                                                </div>

                                                {/* Actions */}
                                                <div style={{ display: 'flex', gap: 'var(--spacing-xs)', justifyContent: 'flex-end' }}>
                                                    <button
                                                        className="btn btn-success btn-sm"
                                                        onClick={() => {
                                                            // Pre-fill memorization form with plan's target and switch to memorization tab
                                                            setMemorizationForm({
                                                                ...memorizationForm,
                                                                surah: plan.targetSurah || '',
                                                                toSurah: plan.targetToSurah || '',
                                                                fromAyah: plan.targetFromAyah ? String(plan.targetFromAyah) : '',
                                                                toAyah: plan.targetToAyah ? String(plan.targetToAyah) : '',
                                                                hizb: plan.targetHizb || '',
                                                                isCompleted: false, // User requested not to auto-complete
                                                                evaluation: 'ممتاز' // Default evaluation
                                                            })
                                                            setLinkedPlanId(plan.id)
                                                            setShowMemorizationForm(true)
                                                            setActiveTab('memorization')
                                                        }}
                                                        disabled={plan.status === 'completed'}
                                                        title="تسجيل حفظ مرتبط بالخطة"
                                                        style={{ background: 'var(--info)', color: 'white', border: 'none' }}
                                                    >
                                                        <BookOpen size={14} />
                                                        تسجيل حفظ
                                                    </button>
                                                    <button
                                                        className="btn btn-primary btn-sm"
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            setProgressValue(plan.progress);
                                                            setShowProgressModal(plan.id);
                                                        }}
                                                        disabled={plan.status === 'completed'}
                                                    >
                                                        تحديث التقدم
                                                    </button>
                                                    <button
                                                        className="btn btn-secondary btn-sm btn-icon"
                                                        onClick={() => {
                                                            // Pre-fill plan form for editing (basic implementation)
                                                            setPlanForm({
                                                                title: plan.title,
                                                                description: plan.description || '',
                                                                targetSurah: plan.targetSurah || '',
                                                                targetToSurah: plan.targetToSurah || '',
                                                                targetFromAyah: plan.targetFromAyah ? String(plan.targetFromAyah) : '',
                                                                targetToAyah: plan.targetToAyah ? String(plan.targetToAyah) : '',
                                                                targetHizb: plan.targetHizb || '',
                                                                targetPages: plan.targetPages ? String(plan.targetPages) : '',
                                                                startDate: new Date(plan.startDate).toISOString().split('T')[0],
                                                                endDate: new Date(plan.deadline).toISOString().split('T')[0]
                                                            })
                                                            setEditingPlanId(plan.id)
                                                            setShowPlanForm(true)
                                                        }}
                                                        title="تعديل"
                                                    >
                                                        <Edit2 size={14} />
                                                    </button>
                                                    <button
                                                        className="btn btn-danger btn-sm btn-icon"
                                                        onClick={() => handleDeletePlan(plan.id)}
                                                        title="حذف"
                                                    >
                                                        <Trash2 size={14} />
                                                    </button>
                                                </div>
                                            </div>
                                        )
                                    })}
                                </div>
                            ) : (
                                <div className="empty-state">
                                    <Target size={48} style={{ color: 'var(--text-muted)' }} />
                                    <p className="empty-state-title">لا توجد خطط حفظ</p>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '13px' }}>أضف خطة حفظ جديدة لتتبع تقدم الطالب</p>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'progress' && (
                        <div>
                            <h3 className="card-title" style={{ marginBottom: 'var(--spacing-md)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <CheckCircle size={18} style={{ color: 'var(--primary)' }} />
                                إحصائيات التقدم والإنجازات
                            </h3>

                            {/* Stats Grid */}
                            <div className="grid grid-4" style={{ gap: '16px', marginBottom: '24px' }}>
                                <div style={{
                                    padding: '20px',
                                    borderRadius: '16px',
                                    background: darkMode ? 'rgba(16, 185, 129, 0.1)' : 'rgba(16, 185, 129, 0.08)',
                                    border: '1px solid rgba(16, 185, 129, 0.2)'
                                }}>
                                    <div style={{ fontSize: '28px', fontWeight: 900, color: '#10b981', marginBottom: '4px' }}>
                                        {memStats?.totalPages || 0}
                                    </div>
                                    <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-muted)' }}>صفحات محفوظة</div>
                                </div>
                                <div style={{
                                    padding: '20px',
                                    borderRadius: '16px',
                                    background: darkMode ? 'rgba(59, 130, 246, 0.1)' : 'rgba(59, 130, 246, 0.08)',
                                    border: '1px solid rgba(59, 130, 246, 0.2)'
                                }}>
                                    <div style={{ fontSize: '28px', fontWeight: 900, color: '#3b82f6', marginBottom: '4px' }}>
                                        {memStats?.completionRate || 0}%
                                    </div>
                                    <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-muted)' }}>نسبة الإتمام</div>
                                </div>
                                <div style={{
                                    padding: '20px',
                                    borderRadius: '16px',
                                    background: darkMode ? 'rgba(245, 158, 11, 0.1)' : 'rgba(245, 158, 11, 0.08)',
                                    border: '1px solid rgba(245, 158, 11, 0.2)'
                                }}>
                                    <div style={{ fontSize: '28px', fontWeight: 900, color: '#f59e0b', marginBottom: '4px' }}>
                                        {memStats?.streak || 0}
                                    </div>
                                    <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-muted)' }}>أيام متتالية</div>
                                </div>
                                <div style={{
                                    padding: '20px',
                                    borderRadius: '16px',
                                    background: darkMode ? 'rgba(139, 92, 246, 0.1)' : 'rgba(139, 92, 246, 0.08)',
                                    border: '1px solid rgba(139, 92, 246, 0.2)'
                                }}>
                                    <div style={{ fontSize: '28px', fontWeight: 900, color: '#8b5cf6', marginBottom: '4px' }}>
                                        {pendingReviews?.length || 0}
                                    </div>
                                    <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-muted)' }}>المراجعات المعلقة</div>
                                </div>
                            </div>

                            {/* Today's Goal */}
                            {todayGoal && (
                                <div style={{
                                    padding: '20px',
                                    borderRadius: '16px',
                                    background: darkMode ? 'var(--bg-secondary)' : 'var(--bg-primary)',
                                    border: '1px solid var(--border-light)',
                                    marginBottom: '24px'
                                }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                                        <h4 style={{ margin: 0, fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <Target size={18} style={{ color: 'var(--primary)' }} />
                                            هدف اليوم
                                        </h4>
                                        <span style={{ fontWeight: 800, color: 'var(--primary)' }}>
                                            {todayGoal.achievedAmount} / {todayGoal.targetAmount}
                                        </span>
                                    </div>
                                    <div style={{
                                        height: '12px',
                                        background: darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.06)',
                                        borderRadius: '6px',
                                        overflow: 'hidden'
                                    }}>
                                        <div style={{
                                            width: `${Math.min((todayGoal.achievedAmount / todayGoal.targetAmount) * 100, 100)}%`,
                                            height: '100%',
                                            background: todayGoal.isCompleted
                                                ? 'linear-gradient(90deg, #10b981, #34d399)'
                                                : 'linear-gradient(90deg, var(--primary), var(--primary-light))',
                                            borderRadius: '6px',
                                            transition: 'width 0.5s ease'
                                        }} />
                                    </div>
                                </div>
                            )}

                            {/* Pending Reviews */}
                            {pendingReviews.length > 0 && (
                                <div style={{
                                    padding: '20px',
                                    borderRadius: '16px',
                                    background: darkMode ? 'var(--bg-secondary)' : 'var(--bg-primary)',
                                    border: '1px solid var(--border-light)',
                                    marginBottom: '24px'
                                }}>
                                    <h4 style={{ margin: '0 0 16px 0', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <Clock size={18} style={{ color: '#f59e0b' }} />
                                        مراجعات مطلوبة ({pendingReviews.length})
                                    </h4>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                        {pendingReviews.slice(0, 5).map((review: any) => (
                                            <div
                                                key={review.id}
                                                style={{
                                                    padding: '12px 16px',
                                                    background: darkMode ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)',
                                                    borderRadius: '12px',
                                                    display: 'flex',
                                                    justifyContent: 'space-between',
                                                    alignItems: 'center'
                                                }}
                                            >
                                                <span style={{ fontWeight: 600 }}>{review.surah} {review.hizb && `(${review.hizb})`}</span>
                                                <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                                                    {new Date(review.scheduledFor).toLocaleDateString('ar-DZ')}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Achievements */}
                            <div style={{
                                padding: '20px',
                                borderRadius: '16px',
                                background: darkMode ? 'var(--bg-secondary)' : 'var(--bg-primary)',
                                border: '1px solid var(--border-light)'
                            }}>
                                <h4 style={{ margin: '0 0 16px 0', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <Award size={18} style={{ color: '#8b5cf6' }} />
                                    الإنجازات المكتسبة ({achievements.length})
                                </h4>
                                {achievements.length > 0 ? (
                                    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                                        {achievements.map((achievement: any) => (
                                            <div
                                                key={achievement.id}
                                                style={{
                                                    padding: '14px 18px',
                                                    background: darkMode
                                                        ? 'linear-gradient(135deg, rgba(139, 92, 246, 0.15), rgba(99, 102, 241, 0.08))'
                                                        : 'linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(99, 102, 241, 0.05))',
                                                    borderRadius: '14px',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: '10px',
                                                    border: '1px solid rgba(139, 92, 246, 0.25)'
                                                }}
                                            >
                                                <span style={{ fontSize: '24px' }}>{achievement.icon || '🏆'}</span>
                                                <div>
                                                    <div style={{ fontWeight: 700, fontSize: '14px' }}>{achievement.title}</div>
                                                    <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>+{achievement.points} نقطة</div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div style={{ textAlign: 'center', padding: '24px', color: 'var(--text-muted)' }}>
                                        <Award size={40} style={{ marginBottom: '12px', opacity: 0.3 }} />
                                        <p>لم يتم الحصول على إنجازات بعد</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {activeTab === 'reports' && (
                        <div>
                            <div style={{ marginBottom: 'var(--spacing-lg)' }}>
                                <h3 className="card-title">تقارير الطالب المتاحة</h3>
                                <p className="page-subtitle">يمكنك استخراج تقارير شاملة عن نشاط الطالب في المدرسة</p>
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'center' }}>
                                <div className="card" style={{
                                    maxWidth: '640px',
                                    width: '100%',
                                    background: darkMode ? 'var(--bg-secondary)' : 'linear-gradient(to bottom right, #ffffff, #f8fafc)',
                                    padding: '32px',
                                    borderRadius: '24px',
                                    border: '1px solid var(--border-medium)',
                                    boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)'
                                }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '24px' }}>
                                        <div style={{
                                            padding: '16px',
                                            background: 'linear-gradient(135deg, #dcfce7, #f0fdf4)',
                                            color: '#16a34a',
                                            borderRadius: '16px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            boxShadow: '0 4px 6px -1px rgba(22, 163, 74, 0.1)'
                                        }}>
                                            <Printer size={32} strokeWidth={1.5} />
                                        </div>
                                        <div>
                                            <h4 style={{ margin: '0 0 4px 0', fontSize: '18px', fontWeight: 700, fontFamily: 'Cairo', color: 'var(--text-primary)' }}>كشف التتبع الشامل</h4>
                                            <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-secondary)' }}>يجمع الحضور والغياب مع سجل الحفظ في كشف واحد مرتب تاريخياً</p>
                                        </div>
                                    </div>

                                    <div className="grid grid-2" style={{ gap: '20px', marginBottom: '32px' }}>
                                        <div>
                                            <label className="form-label" style={{ fontWeight: 600, marginBottom: '8px', display: 'block', fontSize: '14px', color: 'var(--text-secondary)' }}>من تاريخ</label>
                                            <input
                                                type="date"
                                                className="form-input"
                                                value={reportDates.fromDate}
                                                onChange={(e) => setReportDates({ ...reportDates, fromDate: e.target.value })}
                                                style={{
                                                    padding: '12px 16px',
                                                    borderRadius: '12px',
                                                    border: '1px solid var(--border-medium)',
                                                    background: 'transparent',
                                                    fontSize: '14px',
                                                    width: '100%',
                                                    outline: 'none',
                                                    transition: 'all 0.2s',
                                                    boxShadow: '0 1px 2px 0 rgba(0,0,0,0.05)'
                                                }}
                                                onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
                                                onBlur={(e) => e.target.style.borderColor = 'var(--border-medium)'}
                                            />
                                        </div>
                                        <div>
                                            <label className="form-label" style={{ fontWeight: 600, marginBottom: '8px', display: 'block', fontSize: '14px', color: 'var(--text-secondary)' }}>إلى تاريخ</label>
                                            <input
                                                type="date"
                                                className="form-input"
                                                value={reportDates.toDate}
                                                onChange={(e) => setReportDates({ ...reportDates, toDate: e.target.value })}
                                                style={{
                                                    padding: '12px 16px',
                                                    borderRadius: '12px',
                                                    border: '1px solid var(--border-medium)',
                                                    background: 'transparent',
                                                    fontSize: '14px',
                                                    width: '100%',
                                                    outline: 'none',
                                                    transition: 'all 0.2s',
                                                    boxShadow: '0 1px 2px 0 rgba(0,0,0,0.05)'
                                                }}
                                                onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
                                                onBlur={(e) => e.target.style.borderColor = 'var(--border-medium)'}
                                            />
                                        </div>
                                    </div>

                                    <div style={{ display: 'flex', gap: '16px' }}>
                                        <button
                                            className="hover-lift"
                                            style={{
                                                flex: 1,
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                gap: '8px',
                                                padding: '14px',
                                                borderRadius: '14px',
                                                background: darkMode ? 'var(--bg-tertiary)' : 'white',
                                                border: '1px solid var(--border-medium)',
                                                color: 'var(--text-secondary)',
                                                fontWeight: 600,
                                                cursor: 'pointer',
                                                fontSize: '15px'
                                            }}
                                            onClick={() => generateTrackingReportPDF(new Date(reportDates.fromDate), new Date(reportDates.toDate), true)}
                                            disabled={saving}
                                        >
                                            <Eye size={20} />
                                            {saving ? 'جاري التحضير...' : 'معاينة الكشف'}
                                        </button>
                                        <button
                                            className="hover-lift"
                                            style={{
                                                flex: 1,
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                gap: '8px',
                                                padding: '14px',
                                                borderRadius: '14px',
                                                background: 'linear-gradient(135deg, #16a34a, #15803d)',
                                                border: 'none',
                                                color: 'white',
                                                fontWeight: 700,
                                                boxShadow: '0 4px 6px -1px rgba(22, 163, 74, 0.4)',
                                                cursor: 'pointer',
                                                fontSize: '15px'
                                            }}
                                            onClick={() => generateTrackingReportPDF(new Date(reportDates.fromDate), new Date(reportDates.toDate))}
                                            disabled={saving}
                                        >
                                            <Download size={20} />
                                            {saving ? 'جاري التحضير...' : 'استخراج PDF'}
                                        </button>
                                    </div>
                                </div>
                            </div>

                        </div>
                    )}

                    {activeTab === 'files' && (
                        <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-md)' }}>
                                <h3 className="card-title" style={{ margin: 0 }}>ملفات الطالب</h3>
                                <label className="btn btn-primary btn-sm" style={{ cursor: 'pointer' }}>
                                    <Plus size={16} />
                                    {uploadingFile ? 'جاري الرفع...' : 'رفع ملف'}
                                    <input type="file" onChange={handleFileUpload} style={{ display: 'none' }} disabled={uploadingFile} />
                                </label>
                            </div>

                            {student.documents && student.documents.length > 0 ? (
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 'var(--spacing-md)' }}>
                                    {student.documents.map((doc) => (
                                        <div key={doc.id} className="card fade-in" style={{ padding: 'var(--spacing-sm)', position: 'relative' }}>
                                            <div style={{ height: '120px', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-sm)', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 'var(--spacing-xs)' }}>
                                                {doc.fileType === 'pdf' ? (
                                                    <FileText size={48} color="var(--primary)" />
                                                ) : (
                                                    <img src={doc.displayPath || doc.filePath} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                                )}
                                            </div>
                                            <div style={{ fontSize: '13px', fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                                {doc.title}
                                            </div>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 'var(--spacing-xs)' }}>
                                                <button className="btn btn-secondary btn-sm btn-icon" onClick={() => handlePreviewFile(doc)} title="معاينة">
                                                    <Eye size={14} />
                                                </button>
                                                <button className="btn btn-secondary btn-sm btn-icon" onClick={() => handleDownloadFile(doc)} title="تحميل">
                                                    <Download size={14} />
                                                </button>
                                                <button className="btn btn-danger btn-sm btn-icon" onClick={() => handleDeleteDocument(doc.id, doc.filePath)} title="حذف">
                                                    <Trash2 size={14} />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="empty-state">
                                    <FileText size={48} style={{ color: 'var(--text-muted)' }} />
                                    <p className="empty-state-title">لا توجد ملفات</p>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '13px' }}>يمكنك رفع صور أو ملفات PDF خاصة بالطالب</p>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div >

            {/* Issue Certificate Modal */}
            {
                showCertificateForm && (
                    <div className="modal-overlay" style={{
                        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                        backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex',
                        alignItems: 'center', justifyContent: 'center', zIndex: 10000
                    }}>
                        <div className="card fade-in" style={{ width: '500px', maxWidth: '90%', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }}>
                            <h3 className="card-title" style={{ fontFamily: 'Cairo', fontWeight: 800 }}>إصدار شهادة جديدة</h3>
                            <form onSubmit={handleAddCertificate}>
                                <div className="form-group">
                                    <label className="form-label">عنوان الشهادة *</label>
                                    <input
                                        type="text"
                                        placeholder="مثال: إتمام حفظ جزء عمّ"
                                        value={certificateForm.title}
                                        onChange={(e) => setCertificateForm({ ...certificateForm, title: e.target.value })}
                                        className="form-input"
                                        required
                                    />
                                </div>

                                <div className="grid grid-2">
                                    <div className="form-group">
                                        <label className="form-label">نوع الشهادة *</label>
                                        <select
                                            value={certificateForm.type}
                                            onChange={(e) => setCertificateForm({ ...certificateForm, type: e.target.value })}
                                            className="form-input form-select"
                                            required
                                        >
                                            <option value="hizb">إتمام حفظ حزب</option>
                                            <option value="full">إتمام حفظ القرآن كاملاً</option>
                                        </select>
                                    </div>
                                    {certificateForm.type === 'hizb' && (
                                        <div className="form-group">
                                            <label className="form-label">رقم الحزب</label>
                                            <input
                                                type="number"
                                                value={certificateForm.hizbNumber}
                                                onChange={(e) => setCertificateForm({ ...certificateForm, hizbNumber: e.target.value })}
                                                className="form-input"
                                                min="1" max="60"
                                                placeholder="1-60"
                                            />
                                        </div>
                                    )}
                                </div>

                                <div className="form-group">
                                    <label className="form-label">الوصف</label>
                                    <textarea
                                        placeholder="تفاصيل إضافية تظهر في الشهادة..."
                                        value={certificateForm.description}
                                        onChange={(e) => setCertificateForm({ ...certificateForm, description: e.target.value })}
                                        className="form-input"
                                        rows={2}
                                    />
                                </div>

                                <div className="form-group" style={{
                                    display: 'flex', flexWrap: 'wrap', gap: 'var(--spacing-sm)',
                                    padding: 'var(--spacing-sm)', background: 'var(--bg-secondary)',
                                    borderRadius: 'var(--radius-sm)', marginBottom: 'var(--spacing-sm)'
                                }}>
                                    <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '13px' }}>
                                        <input
                                            type="checkbox"
                                            checked={certificateForm.showType}
                                            onChange={(e) => setCertificateForm({ ...certificateForm, showType: e.target.checked })}
                                        />
                                        إظهار النوع
                                    </label>
                                    <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '13px' }}>
                                        <input
                                            type="checkbox"
                                            checked={certificateForm.showHizb}
                                            onChange={(e) => setCertificateForm({ ...certificateForm, showHizb: e.target.checked })}
                                        />
                                        إظهار الحزب
                                    </label>
                                    <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '13px' }}>
                                        <input
                                            type="checkbox"
                                            checked={certificateForm.showDescription}
                                            onChange={(e) => setCertificateForm({ ...certificateForm, showDescription: e.target.checked })}
                                        />
                                        إظهار الوصف
                                    </label>
                                </div>

                                <div style={{ display: 'flex', gap: 'var(--spacing-sm)', justifyContent: 'flex-end', marginTop: 'var(--spacing-md)' }}>
                                    <button type="button" className="btn btn-secondary btn-sm" onClick={() => setShowCertificateForm(false)}>
                                        إلغاء
                                    </button>
                                    <button type="submit" className="btn btn-primary btn-sm" disabled={saving}>
                                        <Award size={18} />
                                        {saving ? 'جاري الحفظ...' : 'إصدار الشهادة'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )
            }

            {/* Progress Update Modal - Premium Redesign */}
            {
                showProgressModal !== null && (
                    <div className="modal-overlay glass modal-enter" style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        backgroundColor: 'rgba(0, 0, 0, 0.4)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 10000
                    }}>
                        <div style={{
                            background: darkMode ? 'var(--bg-primary)' : '#f8fafc',
                            padding: '32px',
                            borderRadius: '24px',
                            width: '480px',
                            maxWidth: '90%',
                            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                            border: '1px solid var(--border-medium)',
                            position: 'relative',
                            overflow: 'hidden'
                        }}>

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', position: 'relative' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <div style={{
                                        width: '40px',
                                        height: '40px',
                                        borderRadius: '12px',
                                        background: darkMode ? 'var(--bg-secondary)' : 'linear-gradient(135deg, var(--primary-light), white)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: 'var(--primary)',
                                        boxShadow: '0 4px 6px -1px rgba(var(--primary-rgb), 0.1)'
                                    }}>
                                        <Target size={20} />
                                    </div>
                                    <h3 style={{ margin: 0, fontFamily: 'Cairo', fontWeight: 800, fontSize: '20px', color: 'var(--text-primary)' }}>تحديث الإنجاز</h3>
                                </div>
                                <button
                                    onClick={() => setShowProgressModal(null)}
                                    style={{
                                        background: 'transparent',
                                        border: 'none',
                                        cursor: 'pointer',
                                        color: 'var(--text-secondary)',
                                        padding: '8px',
                                        borderRadius: '50%',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        transition: 'all 0.2s'
                                    }}
                                    onMouseOver={(e) => e.currentTarget.style.background = 'var(--bg-secondary)'}
                                    onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            {/* Plan Info Card */}
                            {(() => {
                                const currentPlan = student.memorizationPlans?.find(p => p.id === showProgressModal)
                                return currentPlan ? (
                                    <div style={{
                                        marginBottom: '32px',
                                        padding: '20px',
                                        background: darkMode ? 'var(--bg-secondary)' : 'linear-gradient(145deg, #ffffff, #f8fafc)',
                                        borderRadius: '20px',
                                        border: '1px solid var(--border-medium)',
                                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '16px'
                                    }}>
                                        <div style={{
                                            width: '48px',
                                            height: '48px',
                                            borderRadius: '16px',
                                            background: 'var(--primary)',
                                            color: 'white',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            fontSize: '20px',
                                            fontWeight: 'bold',
                                            boxShadow: '0 10px 15px -3px rgba(var(--primary-rgb), 0.3)'
                                        }}>
                                            {currentPlan.progress}%
                                        </div>
                                        <div>
                                            <div style={{ fontWeight: 800, fontSize: '16px', color: 'var(--text-primary)', marginBottom: '4px' }}>{currentPlan.title}</div>
                                            <div style={{ fontSize: '13px', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                {currentPlan.targetSurah && <span style={{ background: darkMode ? 'var(--bg-tertiary)' : '#e0f2fe', color: darkMode ? 'var(--primary)' : '#0369a1', padding: '2px 8px', borderRadius: '6px' }}>{currentPlan.targetSurah}</span>}
                                                {currentPlan.targetHizb && <span style={{ background: darkMode ? 'var(--bg-tertiary)' : '#f0fdf4', color: darkMode ? 'var(--success)' : '#15803d', padding: '2px 8px', borderRadius: '6px' }}>{currentPlan.targetHizb}</span>}
                                            </div>
                                        </div>
                                    </div>
                                ) : null
                            })()}

                            {/* Slider Section */}
                            <div style={{ marginBottom: '32px', position: 'relative' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '16px' }}>
                                    <label style={{ fontWeight: 700, fontSize: '14px', color: '#475569' }}>
                                        نسبة التقدم الحالية
                                    </label>
                                    <span style={{
                                        fontSize: '28px',
                                        fontWeight: 900,
                                        color: 'var(--primary)',
                                        fontFeatureSettings: '"tnum"',
                                        lineHeight: 1
                                    }}>
                                        {progressValue}<span style={{ fontSize: '16px', opacity: 0.7 }}>%</span>
                                    </span>
                                </div>

                                <div style={{ position: 'relative', height: '24px', display: 'flex', alignItems: 'center' }}>
                                    <input
                                        type="range"
                                        min="0"
                                        max="100"
                                        step="5"
                                        value={progressValue}
                                        onChange={(e) => setProgressValue(Number(e.target.value))}
                                        style={{
                                            width: '100%',
                                            height: '8px',
                                            WebkitAppearance: 'none',
                                            background: darkMode ? 'var(--bg-secondary)' : '#e2e8f0',
                                            borderRadius: '4px',
                                            outline: 'none',
                                            cursor: 'pointer',
                                            position: 'relative',
                                            zIndex: 2
                                        }}
                                        className="custom-range"
                                    />
                                    {/* Progress Fill Track (Manual implementation since input range styling is tricky inline) */}
                                    <div style={{
                                        position: 'absolute',
                                        height: '8px',
                                        left: 0,
                                        width: `${progressValue}%`,
                                        background: 'linear-gradient(90deg, var(--primary-light), var(--primary))',
                                        borderRadius: '4px',
                                        pointerEvents: 'none',
                                        zIndex: 1,
                                        top: '8px' // Centered vertically in the 24px container (8px height)
                                    }} />
                                </div>
                                <style>{`
                                    .custom-range::-webkit-slider-thumb {
                                        -webkit-appearance: none;
                                        width: 24px;
                                        height: 24px;
                                        border-radius: 50%;
                                        background: white;
                                        border: 2px solid var(--primary);
                                        cursor: pointer;
                                        box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);
                                        transition: transform 0.1s;
                                        margin-top: -8px; /* Corrects vertical alignment */
                                    }
                                    .custom-range::-webkit-slider-thumb:hover {
                                        transform: scale(1.1);
                                    }
                                    .custom-range::-webkit-slider-runnable-track {
                                        width: 100%;
                                        height: 8px;
                                        cursor: pointer;
                                        background: transparent; /* Handled by our custom div */
                                        border-radius: 4px;
                                    }
                                `}</style>

                                {/* Quick Select Pills */}
                                <div style={{ display: 'flex', gap: '8px', marginTop: '20px', justifyContent: 'center' }}>
                                    {[0, 25, 50, 75, 100].map(val => (
                                        <button
                                            key={val}
                                            onClick={() => setProgressValue(val)}
                                            style={{
                                                padding: '6px 16px',
                                                borderRadius: '20px',
                                                border: `1px solid ${progressValue === val ? 'var(--primary)' : 'var(--border-medium)'}`,
                                                background: progressValue === val ? 'rgba(var(--primary-rgb), 0.1)' : (darkMode ? 'var(--bg-secondary)' : 'white'),
                                                color: progressValue === val ? 'var(--primary)' : 'var(--text-secondary)',
                                                fontSize: '13px',
                                                fontWeight: 700,
                                                cursor: 'pointer',
                                                transition: 'all 0.2s',
                                                boxShadow: progressValue === val ? 'none' : '0 1px 2px rgba(0,0,0,0.05)'
                                            }}
                                            className="hover-lift"
                                        >
                                            {val}%
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '12px', marginTop: '32px' }}>
                                <button
                                    className="btn"
                                    onClick={() => { setShowProgressModal(null); setProgressValue(0) }}
                                    style={{
                                        flex: 1,
                                        background: darkMode ? 'var(--bg-secondary)' : '#f1f5f9',
                                        color: 'var(--text-secondary)',
                                        border: 'none',
                                        borderRadius: '12px',
                                        fontWeight: 700,
                                        height: '48px'
                                    }}
                                >
                                    إلغاء
                                </button>
                                <button
                                    className="btn btn-primary"
                                    onClick={handleUpdateProgress}
                                    disabled={saving}
                                    style={{
                                        flex: 2,
                                        borderRadius: '12px',
                                        fontWeight: 700,
                                        height: '48px',
                                        fontSize: '15px',
                                        boxShadow: '0 10px 15px -3px rgba(var(--primary-rgb), 0.3)'
                                    }}
                                >
                                    {saving ? 'جاري الحفظ...' : 'حفظ التغييرات'}
                                </button>
                            </div>
                        </div>
                    </div>
                )
            }
            {/* File Preview Modal */}
            {
                filePreview && (
                    <div className="modal-overlay" style={{
                        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                        backgroundColor: 'rgba(0,0,0,0.8)', display: 'flex',
                        alignItems: 'center', justifyContent: 'center', zIndex: 10000
                    }}>
                        <div style={{ position: 'relative', width: '80%', height: '85%', maxWidth: '1000px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                            <button
                                className="btn btn-danger btn-sm btn-icon"
                                style={{ position: 'absolute', top: '-10px', left: '-10px' }}
                                onClick={() => setFilePreview(null)}
                            >
                                <X size={24} />
                            </button>

                            <div style={{ display: 'flex', gap: 'var(--spacing-md)', marginBottom: 'var(--spacing-md)', color: 'white' }}>
                                <h3 style={{ margin: 0 }}>{filePreview.title}</h3>
                            </div>

                            <div style={{ flex: 1, width: '100%', overflow: 'hidden', backgroundColor: 'white', borderRadius: 'var(--radius-lg)', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                {filePreview.type === 'pdf' ? (
                                    <iframe src={filePreview.url} style={{ width: '100%', height: '100%', border: 'none' }} />
                                ) : (
                                    <img
                                        src={filePreview.url}
                                        alt={filePreview.title}
                                        style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                                    />
                                )}
                            </div>
                        </div>
                    </div>
                )
            }
            {/* Certificate Preview Modal */}
            {
                previewUrl && (
                    <div className="modal-overlay" style={{
                        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                        backgroundColor: 'rgba(0,0,0,0.8)', display: 'flex',
                        alignItems: 'center', justifyContent: 'center', zIndex: 10000
                    }}>
                        <div style={{ position: 'relative', width: '80%', height: '85%', maxWidth: '1000px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                            <button
                                className="btn btn-danger btn-sm btn-icon"
                                style={{ position: 'absolute', top: '-10px', left: '-10px' }}
                                onClick={() => {
                                    setPreviewUrl(null)
                                    setPreviewCert(null)
                                }}
                            >
                                <X size={24} />
                            </button>

                            <div style={{ display: 'flex', gap: 'var(--spacing-md)', marginBottom: 'var(--spacing-md)' }}>
                                <button
                                    className="btn btn-primary btn-sm"
                                    onClick={() => {
                                        if (previewCert) {
                                            generatePDF(previewCert, false)
                                        }
                                    }}
                                    disabled={saving}
                                >
                                    <Download size={18} />
                                    {saving ? 'جاري التحضير...' : 'تحميل الشهادة (PDF)'}
                                </button>
                                <button className="btn btn-secondary btn-sm" onClick={() => {
                                    setPreviewUrl(null)
                                    setPreviewCert(null)
                                }}>
                                    إغلاق المعاينة
                                </button>
                            </div>

                            <div style={{ flex: 1, width: '100%', overflow: 'auto', backgroundColor: 'white', borderRadius: 'var(--radius-lg)', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)' }}>
                                <img
                                    src={previewUrl}
                                    alt="Certificate Preview"
                                    style={{ width: '100%', height: 'auto', display: 'block' }}
                                />
                            </div>
                        </div>
                    </div>
                )
            }
            {/* Bulletin Preview Modal */}
            {
                bulletinPreviewUrl && (
                    <div className="modal-overlay" style={{
                        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                        backgroundColor: 'rgba(0,0,0,0.8)', display: 'flex',
                        alignItems: 'center', justifyContent: 'center', zIndex: 10000
                    }}>
                        <div style={{ position: 'relative', width: '90%', height: '90%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                            <button
                                className="btn btn-danger btn-sm btn-icon"
                                style={{ position: 'absolute', top: '-10px', left: '-10px' }}
                                onClick={() => setBulletinPreviewUrl(null)}
                            >
                                <X size={24} />
                            </button>

                            <div style={{ display: 'flex', gap: 'var(--spacing-md)', marginBottom: 'var(--spacing-md)' }}>
                                <button
                                    className="btn btn-primary btn-sm"
                                    onClick={() => {
                                        if (bulletinDates) {
                                            generateTrackingReportPDF(bulletinDates.start, bulletinDates.end)
                                        }
                                    }}
                                    disabled={saving}
                                >
                                    <Download size={18} />
                                    {saving ? 'جاري التحضير...' : 'تحميل الكشف (PDF)'}
                                </button>
                                <button className="btn btn-secondary btn-sm" onClick={() => setBulletinPreviewUrl(null)}>
                                    إغلاق المعاينة
                                </button>
                            </div>

                            <div style={{ flex: 1, width: '100%', overflow: 'auto', backgroundColor: darkMode ? 'var(--bg-tertiary)' : 'white', borderRadius: 'var(--radius-lg)', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)' }}>
                                <img
                                    src={bulletinPreviewUrl}
                                    alt="Bulletin Preview"
                                    style={{ width: '100%', height: 'auto', display: 'block' }}
                                />
                            </div>
                        </div>
                    </div>
                )
            }

            {/* Evaluation Modal */}
            {
                showEvaluationModal && (
                    <div className="modal-overlay" style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        backgroundColor: 'rgba(0,0,0,0.5)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 2000,
                        backdropFilter: 'blur(4px)'
                    }}>
                        <div className="card glass fade-in" style={{
                            width: '400px',
                            padding: 'var(--spacing-lg)',
                            boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)'
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-md)' }}>
                                <h3 style={{ margin: 0, fontSize: '18px' }}>{isEditingCompleted ? 'تعديل التقييم' : 'تقييم المراجعة'}</h3>
                                <button onClick={() => setShowEvaluationModal(false)} className="btn-icon">
                                    <X size={20} />
                                </button>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-sm)', marginBottom: 'var(--spacing-md)' }}>
                                <div className="form-group">
                                    <label className="form-label">من سورة</label>
                                    <select
                                        value={evaluationData.surah}
                                        onChange={(e) => setEvaluationData({ ...evaluationData, surah: e.target.value })}
                                        className="form-input"
                                    >
                                        <option value="">اختر السورة</option>
                                        {surahs.map(s => <option key={s} value={s}>{s}</option>)}
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">إلى سورة</label>
                                    <select
                                        value={evaluationData.toSurah}
                                        onChange={(e) => setEvaluationData({ ...evaluationData, toSurah: e.target.value })}
                                        className="form-input"
                                    >
                                        <option value="">اختر السورة</option>
                                        {surahs.map(s => <option key={s} value={s}>{s}</option>)}
                                    </select>
                                </div>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-sm)', marginBottom: 'var(--spacing-md)' }}>
                                <div className="form-group">
                                    <label className="form-label">من آية</label>
                                    <input
                                        type="number"
                                        value={evaluationData.fromAyah}
                                        onChange={(e) => setEvaluationData({ ...evaluationData, fromAyah: e.target.value })}
                                        className="form-input"
                                        placeholder="0"
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">إلى آية</label>
                                    <input
                                        type="number"
                                        value={evaluationData.toAyah}
                                        onChange={(e) => setEvaluationData({ ...evaluationData, toAyah: e.target.value })}
                                        className="form-input"
                                        placeholder="0"
                                    />
                                </div>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-sm)', marginBottom: 'var(--spacing-md)' }}>
                                <div className="form-group">
                                    <label className="form-label">من الحزب</label>
                                    <input
                                        type="text"
                                        value={evaluationData.hizb}
                                        onChange={(e) => {
                                            const val = e.target.value;
                                            const newData = { ...evaluationData, hizb: val };

                                            // Auto-set surah from hizb
                                            const match = val.match(/\d+/);
                                            if (match) {
                                                const info = getHizbInfo(parseInt(match[0]));
                                                if (info) {
                                                    newData.surah = info.fromSurah;
                                                }
                                            }

                                            setEvaluationData(newData);
                                        }}
                                        className="form-input"
                                        placeholder="مثلاً: 1"
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">إلى الحزب</label>
                                    <input
                                        type="text"
                                        value={evaluationData.toHizb}
                                        onChange={(e) => {
                                            const val = e.target.value;
                                            const newData = { ...evaluationData, toHizb: val };

                                            // Auto-set surah from hizb
                                            const match = val.match(/\d+/);
                                            if (match) {
                                                const info = getHizbInfo(parseInt(match[0]));
                                                if (info) {
                                                    newData.toSurah = info.toSurah; // Use toSurah for toHizb
                                                }
                                            }

                                            setEvaluationData(newData);
                                        }}
                                        className="form-input"
                                        placeholder="مثلاً: 2"
                                    />
                                </div>
                            </div>

                            <div style={{ marginBottom: 'var(--spacing-md)' }}>
                                <label className="form-label" style={{ marginBottom: '8px', display: 'block' }}>الجودة (1-5 نجوم)</label>
                                <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                                    {[1, 2, 3, 4, 5].map(star => (
                                        <button
                                            key={star}
                                            type="button"
                                            onClick={() => setEvaluationData({ ...evaluationData, quality: star })}
                                            style={{
                                                background: 'none',
                                                border: 'none',
                                                cursor: 'pointer',
                                                color: star <= evaluationData.quality ? '#f59e0b' : 'var(--text-muted)',
                                                transition: 'transform 0.1s ease'
                                            }}
                                            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.2)'}
                                            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                                        >
                                            <Star size={32} fill={star <= evaluationData.quality ? '#f59e0b' : 'none'} />
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="form-group" style={{ marginBottom: 'var(--spacing-lg)' }}>
                                <label className="form-label">ملاحظات حول المراجعة</label>
                                <textarea
                                    value={evaluationData.notes}
                                    onChange={(e) => setEvaluationData({ ...evaluationData, notes: e.target.value })}
                                    className="form-input"
                                    placeholder="أضف ملاحظاتك هنا..."
                                    rows={4}
                                    style={{ resize: 'none' }}
                                />
                            </div>

                            <div style={{ display: 'flex', gap: 'var(--spacing-sm)' }}>
                                <button
                                    onClick={handleCompleteRevision}
                                    className="btn btn-primary"
                                    style={{ flex: 1 }}
                                    disabled={saving}
                                >
                                    {saving ? 'جاري الحفظ...' : 'إتمام وحفظ التقييم'}
                                </button>
                                <button
                                    onClick={() => setShowEvaluationModal(false)}
                                    className="btn btn-secondary"
                                    style={{ flex: 1 }}
                                >
                                    إلغاء
                                </button>
                            </div>
                        </div>
                    </div>
                )
            }

            {/* Completed Reviews Modal */}
            {
                showCompletedReviewsModal && (() => {
                    const filteredCompleted = completedReviews.filter((r: any) => {
                        const d = new Date(r.date || r.scheduledFor);
                        if (completedFilterDate) {
                            const from = new Date(completedFilterDate);
                            from.setHours(0, 0, 0, 0);
                            if (d < from) return false;
                        }
                        if (completedFilterDateTo) {
                            const to = new Date(completedFilterDateTo);
                            to.setHours(23, 59, 59, 999);
                            if (d > to) return false;
                        }
                        return true;
                    });

                    return (
                        <div style={{
                            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                            backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex',
                            alignItems: 'center', justifyContent: 'center', zIndex: 1000,
                            padding: '24px', backdropFilter: 'blur(4px)'
                        }}>
                            <div className="card glass" style={{
                                maxWidth: '850px', width: '100%', maxHeight: '90vh',
                                display: 'flex', flexDirection: 'column',
                                borderRadius: '24px', overflow: 'hidden',
                                background: darkMode ? 'var(--bg-primary)' : 'white'
                            }}>
                                {/* Header */}
                                <div style={{ padding: '24px 28px 0', flexShrink: 0 }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                            <div style={{ width: '10px', height: '28px', background: '#10b981', borderRadius: '4px' }}></div>
                                            <h3 style={{ fontSize: '20px', fontWeight: 800, color: 'var(--text-primary)' }}>
                                                سجل المراجعات المكتملة ({filteredCompleted.length})
                                            </h3>
                                        </div>
                                        <button onClick={() => setShowCompletedReviewsModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: '4px' }}>
                                            <X size={22} />
                                        </button>
                                    </div>

                                    {/* Filters */}
                                    <div style={{ display: 'flex', gap: '12px', marginBottom: '20px', flexWrap: 'wrap', alignItems: 'flex-end' }}>
                                        <div style={{ minWidth: '140px' }}>
                                            <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, marginBottom: '6px', color: 'var(--text-muted)' }}>من تاريخ</label>
                                            <input type="date" className="form-input" value={completedFilterDate}
                                                onChange={e => setCompletedFilterDate(e.target.value)}
                                                style={{ borderRadius: '12px', height: '40px' }} />
                                        </div>
                                        <div style={{ minWidth: '140px' }}>
                                            <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, marginBottom: '6px', color: 'var(--text-muted)' }}>إلى تاريخ</label>
                                            <input type="date" className="form-input" value={completedFilterDateTo}
                                                onChange={e => setCompletedFilterDateTo(e.target.value)}
                                                style={{ borderRadius: '12px', height: '40px' }} />
                                        </div>
                                        {(completedFilterDate || completedFilterDateTo) && (
                                            <button className="btn btn-secondary"
                                                onClick={() => { setCompletedFilterDate(''); setCompletedFilterDateTo('') }}
                                                style={{ height: '40px', padding: '0 16px', borderRadius: '12px', fontSize: '12px', fontWeight: 700 }}>
                                                مسح الفلاتر
                                            </button>
                                        )}
                                    </div>
                                </div>

                                {/* Table */}
                                <div style={{ flex: 1, overflowY: 'auto', padding: '0 28px 24px' }}>
                                    {filteredCompleted.length > 0 ? (
                                        <div className="table-responsive" style={{ borderRadius: '16px', overflow: 'hidden', border: '1px solid var(--border-color)' }}>
                                            <table className="table" style={{ margin: 0 }}>
                                                <thead style={{ background: 'rgba(16, 185, 129, 0.06)' }}>
                                                    <tr>
                                                        <th style={{ padding: '14px 20px' }}>#</th>
                                                        <th style={{ textAlign: 'center' }}>المقدار</th>
                                                        <th style={{ textAlign: 'center' }}>التاريخ</th>
                                                        <th style={{ textAlign: 'center' }}>التقييم</th>
                                                        <th>الملاحظات</th>
                                                        <th style={{ textAlign: 'center' }}>إجراءات</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {filteredCompleted.map((rev: any, index: number) => {
                                                        const qualityLabels: any = { 1: 'ضعيف', 2: 'مقبول', 3: 'متوسط', 4: 'جيد', 5: 'ممتاز' };
                                                        const qualityColors: any = {
                                                            1: { bg: '#fef2f2', color: '#ef4444' },
                                                            2: { bg: '#fef2f2', color: '#f97316' },
                                                            3: { bg: '#fff7ed', color: '#ea580c' },
                                                            4: { bg: '#ecfdf5', color: '#059669' },
                                                            5: { bg: '#ecfdf5', color: '#10b981' }
                                                        };
                                                        const qc = qualityColors[rev.quality] || qualityColors[5];
                                                        return (
                                                            <tr key={rev.id} className="hover-shine">
                                                                <td style={{ padding: '12px 20px', fontWeight: 800, color: 'var(--text-muted)' }}>
                                                                    {String(index + 1).padStart(2, '0')}
                                                                </td>
                                                                <td style={{ textAlign: 'center' }}>
                                                                    <span style={{ background: darkMode ? 'var(--bg-tertiary)' : '#f1f5f9', padding: '4px 12px', borderRadius: '10px', fontSize: '12px', fontWeight: 600, color: 'var(--text-primary)' }}>
                                                                        {rev.surah} {rev.fromAyah ? `الآية ${rev.fromAyah}` : ''}
                                                                        {rev.toSurah ? ` → ${rev.toSurah}` : ''}
                                                                        {rev.toAyah ? ` الآية ${rev.toAyah}` : ''}
                                                                    </span>
                                                                </td>
                                                                <td style={{ textAlign: 'center', fontWeight: 700, fontSize: '13px' }}>
                                                                    {new Date(rev.date || rev.scheduledFor).toLocaleDateString('ar-DZ')}
                                                                </td>
                                                                <td style={{ textAlign: 'center' }}>
                                                                    <span style={{ background: qc.bg, color: qc.color, padding: '5px 14px', borderRadius: '10px', fontSize: '12px', fontWeight: 800 }}>
                                                                        {'★'.repeat(rev.quality || 0)} {qualityLabels[rev.quality] || '-'}
                                                                    </span>
                                                                </td>
                                                                <td style={{ fontSize: '13px', color: 'var(--text-muted)', maxWidth: '150px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                                                    {rev.notes || '-'}
                                                                </td>
                                                                <td style={{ textAlign: 'center' }}>
                                                                    <div style={{ display: 'flex', gap: '6px', justifyContent: 'center', alignItems: 'center' }}>
                                                                        {deletingCompletedId === rev.id ? (
                                                                            <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                                                                                <span style={{ fontSize: '11px', fontWeight: 700, color: '#ef4444' }}>حذف؟</span>
                                                                                <button onClick={() => { setDeletingCompletedId(null); handleDeleteRevision(rev.id) }}
                                                                                    style={{ background: '#fef2f2', color: '#ef4444', border: 'none', padding: '4px 8px', borderRadius: '6px', cursor: 'pointer', fontSize: '11px', fontWeight: 800 }}>نعم</button>
                                                                                <button onClick={() => setDeletingCompletedId(null)}
                                                                                    style={{ background: '#f1f5f9', color: 'var(--text-secondary)', border: 'none', padding: '4px 8px', borderRadius: '6px', cursor: 'pointer', fontSize: '11px', fontWeight: 800 }}>لا</button>
                                                                            </div>
                                                                        ) : (
                                                                            <>
                                                                                <button
                                                                                    onClick={() => {
                                                                                        setEvaluationData({
                                                                                            revId: rev.id,
                                                                                            quality: rev.quality || 5,
                                                                                            notes: rev.notes || '',
                                                                                            surah: rev.surah || '',
                                                                                            toSurah: rev.toSurah || '',
                                                                                            fromAyah: rev.fromAyah ? String(rev.fromAyah) : '',
                                                                                            toAyah: rev.toAyah ? String(rev.toAyah) : '',
                                                                                            hizb: rev.hizb || '',
                                                                                            toHizb: rev.toHizb || '',
                                                                                            type: 'revision'
                                                                                        })
                                                                                        setIsEditingCompleted(true)
                                                                                        setShowEvaluationModal(true)
                                                                                    }}
                                                                                    style={{ background: '#eff6ff', color: '#3b82f6', border: 'none', padding: '6px', borderRadius: '8px', cursor: 'pointer' }}
                                                                                    title="تعديل"
                                                                                >
                                                                                    <Edit size={15} />
                                                                                </button>
                                                                                <button
                                                                                    onClick={() => setDeletingCompletedId(rev.id)}
                                                                                    style={{ background: '#fef2f2', color: '#ef4444', border: 'none', padding: '6px', borderRadius: '8px', cursor: 'pointer' }}
                                                                                    title="حذف"
                                                                                >
                                                                                    <Trash2 size={15} />
                                                                                </button>
                                                                            </>
                                                                        )}
                                                                    </div>
                                                                </td>
                                                            </tr>
                                                        );
                                                    })}
                                                </tbody>
                                            </table>
                                        </div>
                                    ) : (
                                        <div className="empty-state" style={{ padding: '60px 0' }}>
                                            <CheckCircle size={48} style={{ color: 'var(--text-muted)' }} />
                                            <p className="empty-state-title" style={{ marginTop: '16px' }}>لا توجد مراجعات مكتملة {completedFilterDate || completedFilterDateTo ? 'بهذه الفلاتر' : ''}</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    );
                })()
            }
        </>
    )
}
