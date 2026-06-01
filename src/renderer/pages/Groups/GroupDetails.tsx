import { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import {
    ArrowRight, UsersRound, Users, BookOpen, CalendarCheck,
    Edit, Plus, Trash2, CheckCircle, XCircle, Clock,
    Save, X, UserX, ArrowRightLeft, Printer, GraduationCap,
    LayoutDashboard, UserPlus, Send, FileText, Search, Check, RefreshCw, Download

} from 'lucide-react'

import { SearchableSelect } from '../../components/SearchableSelect'
import { useTheme } from '../../context/ThemeContext'
import {
    getGroupById,
    createAttendance,
    createMemorization,
    bulkCreateAttendance,
    getAllStudents,
    addStudentToGroup,
    removeStudentFromGroup,
    getAllGroups,
    getStudentGroups,
    createReviewSession,
    completeReviewSession,
    deleteReviewSession,
    updateReviewSession,
    updateMemorization,
    deleteMemorization,
    pullGroupFromSupabase
} from '../../services/database'

import { useNotification } from '../../context/NotificationContext'
import { useConfirm } from '../../context/ConfirmContext'
import { surahNames, ahzabNames, getHizbBySurah, getHizbInfo, formatHizbRange, getHizbProgress, calculateCompletedAhzab } from '../../data/quranMapping'
import { drawPDFHeader, drawPDFFooter } from '../../utils/pdfHeader'

interface GroupData {
    id: number
    name: string
    subject?: string
    schedule?: string
    teacher?: { id: number; name: string }
    students: Array<{
        id: number
        student: {
            id: number
            firstName: string
            lastName: string
            phone?: string
            attendances: Array<{ id: number; date: Date; status: string }>
            memorization: Array<{
                id: number;
                surah: string;
                toSurah?: string;
                fromAyah?: number;
                toAyah?: number;
                hizb?: string;
                toHizb?: string;
                pages?: number;
                evaluation?: string;
                isCompleted?: boolean;
                notes?: string;
                createdAt: Date
            }>
            reviewSessions?: Array<{
                id: number;
                scheduledFor: Date;
                surah: string;
                toSurah?: string;
                fromAyah?: number;
                toAyah?: number;
                hizb?: string;
                toHizb?: string;
                isCompleted: boolean;
                quality?: number;
                notes?: string;
            }>
        }
    }>
}

interface Student {
    id: number
    firstName: string
    lastName: string
    groups?: Array<{
        id: number
        name: string
    }>
}

const surahs = surahNames
const ahzab = ahzabNames

export default function GroupDetails() {
    const { darkMode } = useTheme()
    const { id } = useParams()
    const navigate = useNavigate()
    const [group, setGroup] = useState<GroupData | null>(null)
    const [loading, setLoading] = useState(true)
    const [activeTab, setActiveTab] = useState<'students' | 'attendance' | 'memorization' | 'reviews' | 'report'>('students')
    const [saving, setSaving] = useState(false)
    const [searchQuery, setSearchQuery] = useState('')
    const [dailyReportDate, setDailyReportDate] = useState(new Date().toISOString().split('T')[0])
    const [syncing, setSyncing] = useState(false)
    const { showNotification } = useNotification()
    const { showConfirm } = useConfirm()

    // Transfer student modal states
    const [showTransferModal, setShowTransferModal] = useState(false)
    const [transferStudent, setTransferStudent] = useState<{ id: number, name: string } | null>(null)
    const [availableGroups, setAvailableGroups] = useState<any[]>([])
    const [selectedTargetGroup, setSelectedTargetGroup] = useState<number | null>(null)

    // Add students modal states
    const [showAddStudents, setShowAddStudents] = useState(false)
    const [availableStudents, setAvailableStudents] = useState<Student[]>([])
    const [selectedStudentIds, setSelectedStudentIds] = useState<number[]>([])

    // Attendance states
    const [attendanceDate, setAttendanceDate] = useState(new Date().toISOString().split('T')[0])
    const [attendanceRecords, setAttendanceRecords] = useState<Record<number, string>>({})

    // Memorization form states
    const [showMemForm, setShowMemForm] = useState(false)
    const [selectedStudent, setSelectedStudent] = useState<number | null>(null)
    const [memForm, setMemForm] = useState({
        surah: '',
        toSurah: '',
        fromAyah: '',
        toAyah: '',
        hizb: '',
        toHizb: '',
        evaluation: '',
        pages: '',
        notes: '',
        date: new Date().toISOString().split('T')[0],
        isCompleted: false
    })
    const [editingMemId, setEditingMemId] = useState<number | null>(null)
    const [deletingMemId, setDeletingMemId] = useState<number | null>(null)

    // Preview state
    const [previewUrl, setPreviewUrl] = useState<string | null>(null)
    const [previewTitle, setPreviewTitle] = useState('')

    // Review tab states
    const [reviewDateFilter, setReviewDateFilter] = useState<'all' | 'overdue' | 'today' | 'upcoming'>('all')
    const [showReviewForm, setShowReviewForm] = useState(false)
    const [reviewSelectedStudent, setReviewSelectedStudent] = useState<number | null>(null)
    const [reviewForm, setReviewForm] = useState({
        surah: '', toSurah: '', fromAyah: '', toAyah: '',
        hizb: '', toHizb: '', scheduledFor: new Date().toISOString().split('T')[0], notes: ''
    })
    const [completingReview, setCompletingReview] = useState<number | null>(null)
    const [deletingReview, setDeletingReview] = useState<number | null>(null)
    const [showCompleteModal, setShowCompleteModal] = useState(false)
    const [editingCompletedReview, setEditingCompletedReview] = useState(false)
    const [showCompletedReviews, setShowCompletedReviews] = useState(false)
    const [completedFilterDate, setCompletedFilterDate] = useState('')
    const [completedFilterDateTo, setCompletedFilterDateTo] = useState('')
    const [completedFilterStudent, setCompletedFilterStudent] = useState('')
    const [completeForm, setCompleteForm] = useState({
        reviewId: 0,
        studentId: 0,
        surah: '', toSurah: '', fromAyah: '', toAyah: '',
        hizb: '', toHizb: '', quality: 5, notes: ''
    })

    // Report modal states
    const [showReportModal, setShowReportModal] = useState(false)
    const [reportSelectedStudents, setReportSelectedStudents] = useState<number[]>([])

    const filteredStudents = group ? group.students.filter(sg => {
        const query = searchQuery.toLowerCase()
        const firstLast = `${sg.student.firstName} ${sg.student.lastName}`.toLowerCase()
        const lastFirst = `${sg.student.lastName} ${sg.student.firstName}`.toLowerCase()
        return firstLast.includes(query) || lastFirst.includes(query)
    }) : []

    const getEvaluationBadge = (evaluation: string) => {
        switch (evaluation) {
            case 'excellent': return 'success'
            case 'good': return 'info'
            case 'acceptable': return 'warning'
            case 'weak': return 'error'
            default: return 'info'
        }
    }

    const getEvaluationLabel = (evaluation: string) => {
        switch (evaluation) {
            case 'excellent': return 'ممتاز'
            case 'good': return 'جيد'
            case 'acceptable': return 'مقبول'
            case 'weak': return 'ضعيف'
            default: return evaluation || '-'
        }
    }


    // Sync attendance state with selected date and group data
    useEffect(() => {
        if (!group) return

        // attendanceDate is YYYY-MM-DD (Local)
        const selectedDateStr = attendanceDate
        const newRecords: Record<number, string> = {}

        group.students.forEach(sg => {
            // Find existing attendance record for this date
            // We must compare locally because records are saved as Local Midnight
            const existingRecord = sg.student.attendances?.find(a => {
                const d = new Date(a.date)
                const recordDateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
                return recordDateStr === selectedDateStr
            })

            newRecords[sg.student.id] = existingRecord ? existingRecord.status : 'present'
        })

        setAttendanceRecords(newRecords)
    }, [attendanceDate, group])

    async function loadGroup() {
        try {
            const data = await getGroupById(Number(id))
            setGroup(data)
            // Attendance records will be handled by the useEffect based on date
        } catch (error) {
            console.error('Error loading group:', error)
        } finally {
            setLoading(false)
        }
    }

    async function handleSync(silent = false) {
        if (!id) return
        setSyncing(true)
        try {
            const result = await pullGroupFromSupabase(Number(id))
            if (!silent) {
                let msg = 'تمت المزامنة بنجاح!\n'
                msg += `\n📝 سجلات الحفظ: ${result.memorization}`
                msg += `\n📅 سجلات الحضور: ${result.attendance}`
                msg += `\n🔄 جلسات المراجعة: ${result.reviews}`

                showNotification(msg, 'success')
            }
            await loadGroup()
        } catch (error) {
            console.error('Sync error:', error)
            if (!silent) {
                showNotification('حدث خطأ أثناء المزامنة مع السحابة', 'error')
            }
        } finally {
            setSyncing(false)
        }
    }


    useEffect(() => {
        if (id) {
            loadGroup()
            // Auto-sync when group is loaded (silent)
            handleSync(true)
        }
    }, [id])


    async function handleBulkAttendance() {
        if (!group) return

        setSaving(true)
        try {
            // Normalize date to midnight to avoid duplicates
            const normalizedDate = new Date(attendanceDate)
            normalizedDate.setHours(0, 0, 0, 0)

            const records = group.students.map(studentGroup => ({
                date: normalizedDate,
                status: attendanceRecords[studentGroup.student.id] || 'present',
                studentId: studentGroup.student.id
            }))
            await bulkCreateAttendance(records)
            showNotification('تم تسجيل الحضور بنجاح!', 'success')
            await loadGroup()
        } catch (error) {
            console.error('Error saving attendance:', error)
            showNotification('حدث خطأ أثناء التسجيل', 'error')
        } finally {
            setSaving(false)
        }
    }

    async function handleAddMemorization() {
        if (!selectedStudent || !memForm.surah) return

        setSaving(true)
        try {
            // Auto-register attendance for the student
            const targetDate = memForm.date ? new Date(memForm.date) : new Date()
            targetDate.setHours(0, 0, 0, 0)

            await bulkCreateAttendance([{
                date: targetDate,
                status: 'present',
                studentId: selectedStudent
            }])

            await createMemorization({
                surah: memForm.surah,
                toSurah: memForm.toSurah || undefined,
                fromAyah: memForm.fromAyah ? Number(memForm.fromAyah) : undefined,
                toAyah: memForm.toAyah ? Number(memForm.toAyah) : undefined,
                hizb: memForm.hizb || undefined,
                toHizb: memForm.toHizb || undefined,
                evaluation: memForm.evaluation || undefined,
                pages: memForm.pages ? Number(memForm.pages) : undefined,
                notes: memForm.notes || undefined,
                date: memForm.date ? new Date(memForm.date) : undefined,
                isCompleted: memForm.isCompleted,
                studentId: selectedStudent
            })
            setShowMemForm(false)
            setSelectedStudent(null)
            setMemForm({
                surah: '',
                toSurah: '',
                fromAyah: '',
                toAyah: '',
                hizb: '',
                toHizb: '',
                evaluation: '',
                pages: '',
                notes: '',
                date: new Date().toISOString().split('T')[0],
                isCompleted: false
            })
            await loadGroup()
        } catch (error) {
            console.error('Error adding memorization:', error)
            showNotification('حدث خطأ أثناء الحفظ', 'error')
        } finally {
            setSaving(false)
        }
    }

    function openEditMemModal(record: any) {
        setEditingMemId(record.id)
        setSelectedStudent(record.studentId)
        setMemForm({
            surah: record.surah || '',
            toSurah: record.toSurah || '',
            fromAyah: record.fromAyah ? String(record.fromAyah) : '',
            toAyah: record.toAyah ? String(record.toAyah) : '',
            hizb: record.hizb || '',
            toHizb: record.toHizb || '',
            evaluation: record.evaluation || '',
            pages: record.pages ? String(record.pages) : '',
            notes: record.notes || '',
            date: record.createdAt ? new Date(record.createdAt).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
            isCompleted: record.isCompleted || false
        })
        setShowMemForm(true)
    }

    async function handleUpdateMem() {
        if (!editingMemId) return
        setSaving(true)
        try {
            await updateMemorization(editingMemId, {
                surah: memForm.surah,
                toSurah: memForm.toSurah || undefined,
                fromAyah: memForm.fromAyah ? Number(memForm.fromAyah) : undefined,
                toAyah: memForm.toAyah ? Number(memForm.toAyah) : undefined,
                hizb: memForm.hizb || undefined,
                toHizb: memForm.toHizb || undefined,
                evaluation: memForm.evaluation || undefined,
                pages: memForm.pages ? Number(memForm.pages) : undefined,
                notes: memForm.notes || undefined,
                date: memForm.date ? new Date(memForm.date) : undefined,
                isCompleted: memForm.isCompleted
            })
            setShowMemForm(false)
            setEditingMemId(null)
            setSelectedStudent(null)
            setMemForm({ surah: '', toSurah: '', fromAyah: '', toAyah: '', hizb: '', toHizb: '', evaluation: '', pages: '', notes: '', date: new Date().toISOString().split('T')[0], isCompleted: false })
            await loadGroup()
        } catch (error) {
            console.error('Error updating memorization:', error)
        } finally {
            setSaving(false)
        }
    }

    async function handleDeleteMem(id: number) {
        setDeletingMemId(null)
        try {
            await deleteMemorization(id)
            await loadGroup()
        } catch (error) {
            console.error('Error deleting memorization:', error)
        }
    }

    async function loadAvailableStudents() {
        try {
            const allStudents = await getAllStudents()
            // Filter students who are NOT already in THIS group
            const available = allStudents.filter(s =>
                !s.groups?.some((g: any) => g.id === group?.id)
            )
            setAvailableStudents(available)
        } catch (error) {
            console.error('Error loading available students:', error)
        }
    }

    function handleToggleStudent(studentId: number, checked: boolean) {
        if (checked) {
            setSelectedStudentIds([...selectedStudentIds, studentId])
        } else {
            setSelectedStudentIds(selectedStudentIds.filter(id => id !== studentId))
        }
    }

    async function handleAddStudents() {
        if (selectedStudentIds.length === 0) return

        setSaving(true)
        try {
            for (const studentId of selectedStudentIds) {
                await addStudentToGroup(studentId, Number(id))
            }
            await loadGroup()
            setShowAddStudents(false)
            setSelectedStudentIds([])
            showNotification('تم إضافة الطلاب بنجاح!', 'success')
        } catch (error) {
            console.error('Error adding students:', error)
            showNotification('حدث خطأ أثناء إضافة الطلاب', 'error')
        } finally {
            setSaving(false)
        }
    }

    async function handleRemoveStudent(studentId: number, studentName: string) {
        const isConfirmed = await showConfirm(`هل أنت متأكد من إزالة ${studentName} من هذا الفوج؟`)
        if (!isConfirmed)
            return

        setSaving(true)
        try {
            await removeStudentFromGroup(studentId, Number(id))
            await loadGroup()
            showNotification('تم إزالة الطالب من الفوج بنجاح!', 'success')
        } catch (error) {
            console.error('Error removing student:', error)
            showNotification('حدث خطأ أثناء إزالة الطالب', 'error')
        } finally {
            setSaving(false)
        }
    }

    async function handleOpenTransfer(studentId: number, studentName: string) {
        setTransferStudent({ id: studentId, name: studentName })
        try {
            const allGroups = await getAllGroups()
            const studentGroups = await getStudentGroups(studentId)
            const studentGroupIds = studentGroups.map(sg => sg.group.id)

            // Filter out current group AND groups where student is already enrolled
            const available = allGroups.filter(g =>
                g.id !== group?.id && !studentGroupIds.includes(g.id)
            )

            if (available.length === 0) {
                showNotification('لا توجد أفواج متاحة لنقل الطالب إليها', 'info')
                return
            }

            setAvailableGroups(available)
            setShowTransferModal(true)
        } catch (error) {
            console.error('Error loading groups:', error)
        }
    }

    async function handleTransferStudent() {
        if (!transferStudent || !selectedTargetGroup) return

        setSaving(true)
        try {
            // Remove from current group
            await removeStudentFromGroup(transferStudent.id, Number(id))
            // Add to target group
            await addStudentToGroup(transferStudent.id, selectedTargetGroup)
            await loadGroup()
            setShowTransferModal(false)
            setTransferStudent(null)
            setSelectedTargetGroup(null)
            showNotification(`تم نقل ${transferStudent.name} بنجاح!`, 'success')
        } catch (error) {
            console.error('Error transferring student:', error)
            showNotification('حدث خطأ أثناء نقل الطالب', 'error')
        } finally {
            setSaving(false)
        }
    }

    async function generateGroupRosterPDF(isPreview = false) {
        if (!group) return
        setSaving(true)
        try {
            const { jsPDF } = await import('jspdf')
            const canvas = document.createElement('canvas')
            const ctx = canvas.getContext('2d')
            if (!ctx) throw new Error('Could not create canvas context')

            // A4 Portrait resolution
            canvas.width = 2480
            canvas.height = 3508

            // Fill background
            ctx.fillStyle = '#ffffff'
            ctx.fillRect(0, 0, canvas.width, canvas.height)

            // Standard Header
            const { headerEndY } = await drawPDFHeader(
                ctx, canvas.width,
                'قائمة طلاب الفوج',
                `الفوج: ${group.name} | المادة: ${group.subject || '-'} | الشيخ: ${group.teacher?.name || 'بدون'} | عدد الطلاب: ${filteredStudents.length}`
            )

            // Table Drawing
            const startY = headerEndY + 30
            const rowHeight = 100
            const margin = 200
            const tableWidth = canvas.width - (margin * 2)

            // Columns widths (percentage) - RTL Visual Order: Phone -> Name -> #
            const colWidths = [0.3, 0.6, 0.1]
            const colStarts = [
                margin,
                margin + tableWidth * 0.3,
                margin + tableWidth * 0.9
            ]

            // Table Headers
            ctx.fillStyle = '#f8f9fa'
            ctx.fillRect(margin, startY, tableWidth, rowHeight)
            ctx.strokeStyle = '#dee2e6'
            ctx.lineWidth = 2
            ctx.strokeRect(margin, startY, tableWidth, rowHeight)

            ctx.fillStyle = '#000000'
            ctx.font = 'bold 45px "Cairo", "Segoe UI", Tahoma, serif'
            ctx.textAlign = 'center'

            // Headers ordered Left -> Right (Visual)
            ctx.fillText('رقم الهاتف', colStarts[0] + (tableWidth * 0.3) / 2, startY + rowHeight - 30)
            ctx.fillText('الاسم الكامل', colStarts[1] + (tableWidth * 0.6) / 2, startY + rowHeight - 30)
            ctx.fillText('#', colStarts[2] + (tableWidth * 0.1) / 2, startY + rowHeight - 30)

            // Table Rows
            ctx.font = '42px "Cairo", "Segoe UI", Tahoma, serif'
            filteredStudents.forEach((sg, i) => {
                const y = startY + (i + 1) * rowHeight

                // Zebra stripes
                if (i % 2 === 1) {
                    ctx.fillStyle = '#fafafa'
                    ctx.fillRect(margin, y, tableWidth, rowHeight)
                }

                ctx.strokeStyle = '#dee2e6'
                ctx.strokeRect(margin, y, tableWidth, rowHeight)

                ctx.fillStyle = '#000000'

                // 1. Phone
                ctx.fillText(sg.student.phone || '-', colStarts[0] + (tableWidth * 0.3) / 2, y + rowHeight - 35)

                // 2. Name
                ctx.fillText(`${sg.student.firstName} ${sg.student.lastName}`, colStarts[1] + (tableWidth * 0.6) / 2, y + rowHeight - 35)

                // 3. # (Numbering)
                ctx.fillText(String(i + 1), colStarts[2] + (tableWidth * 0.1) / 2, y + rowHeight - 35)

                // Vertical lines for columns
                ctx.beginPath()
                ctx.moveTo(colStarts[1], y)
                ctx.lineTo(colStarts[1], y + rowHeight)
                ctx.moveTo(colStarts[2], y)
                ctx.lineTo(colStarts[2], y + rowHeight)
                ctx.stroke()
            })

            // Vertical lines for headers too
            ctx.beginPath()
            ctx.moveTo(colStarts[1], startY)
            ctx.lineTo(colStarts[1], startY + rowHeight)
            ctx.moveTo(colStarts[2], startY)
            ctx.lineTo(colStarts[2], startY + rowHeight)
            ctx.stroke()

            const pdf = new jsPDF({
                orientation: 'portrait',
                unit: 'mm',
                format: 'a4'
            })

            const imgQuality = isPreview ? 0.7 : 0.95
            const imgData = canvas.toDataURL('image/jpeg', imgQuality)

            if (isPreview) {
                setPreviewUrl(imgData)
                setPreviewTitle('معاينة قائمة الطلاب')
            } else {
                pdf.addImage(imgData, 'JPEG', 0, 0, 210, 297)
                pdf.autoPrint()
                const blob = pdf.output('bloburl')
                window.open(blob, '_blank')
            }

        } catch (error) {
            console.error('Error printing group list:', error)
            showNotification('حدث خطأ أثناء الطباعة', 'error')
        } finally {
            setSaving(false)
        }
    }

    async function generateAttendancePDF(isPreview = false) {
        if (!group) return
        setSaving(true)
        try {
            const { jsPDF } = await import('jspdf')
            const canvas = document.createElement('canvas')
            const ctx = canvas.getContext('2d')
            if (!ctx) throw new Error('Could not create canvas context')

            canvas.width = 2480
            canvas.height = 3508

            ctx.fillStyle = '#ffffff'
            ctx.fillRect(0, 0, canvas.width, canvas.height)

            ctx.direction = 'rtl'
            ctx.textAlign = 'center'

            // Standard Header
            const { headerEndY } = await drawPDFHeader(
                ctx, canvas.width,
                'قائمة الحضور اليومي',
                `الفوج: ${group.name} | التاريخ: ${new Date(attendanceDate).toLocaleDateString('ar-DZ')} | عدد الطلاب: ${filteredStudents.length}`
            )

            // Table
            const startY = headerEndY + 30
            const rowHeight = 100
            const margin = 200
            const tableWidth = canvas.width - (margin * 2)

            const colStarts = [
                margin,
                margin + tableWidth * 0.3, // Status start
                margin + tableWidth * 0.9, // # start
            ]

            ctx.fillStyle = '#f8f9fa'
            ctx.fillRect(margin, startY, tableWidth, rowHeight)
            ctx.strokeStyle = '#dee2e6'
            ctx.lineWidth = 2
            ctx.strokeRect(margin, startY, tableWidth, rowHeight)

            ctx.fillStyle = '#000000'
            ctx.font = 'bold 45px "Cairo", "Segoe UI", Tahoma, serif'
            ctx.textAlign = 'center'

            // Visual Left -> Right: Status, Name, #
            ctx.fillText('الحالة', colStarts[0] + (tableWidth * 0.3) / 2, startY + rowHeight - 30)
            ctx.fillText('الاسم الكامل', colStarts[1] + (tableWidth * 0.6) / 2, startY + rowHeight - 30)
            ctx.fillText('#', colStarts[2] + (tableWidth * 0.1) / 2, startY + rowHeight - 30)

            ctx.font = '42px "Cairo", "Segoe UI", Tahoma, serif'

            filteredStudents.forEach((sg, i) => {
                const y = startY + (i + 1) * rowHeight
                if (i % 2 === 1) {
                    ctx.fillStyle = '#fafafa'
                    ctx.fillRect(margin, y, tableWidth, rowHeight)
                }
                ctx.strokeStyle = '#dee2e6'
                ctx.strokeRect(margin, y, tableWidth, rowHeight)

                const status = attendanceRecords[sg.student.id] || 'present'
                let statusText = 'حاضر'
                let statusColor = '#2e7d32' // Green

                if (status === 'absent') {
                    statusText = 'غائب'
                    statusColor = '#c62828' // Red
                } else if (status === 'late') {
                    statusText = 'متأخر'
                    statusColor = '#ef6c00' // Orange
                }

                // 1. Status (Visual Left)
                ctx.fillStyle = statusColor
                ctx.font = 'bold 42px "Cairo", "Segoe UI", Tahoma, serif'
                ctx.fillText(statusText, colStarts[0] + (tableWidth * 0.3) / 2, y + rowHeight - 35)
                ctx.font = '42px "Cairo", "Segoe UI", Tahoma, serif'

                // 2. Name
                ctx.fillStyle = '#000000'
                ctx.fillText(`${sg.student.firstName} ${sg.student.lastName}`, colStarts[1] + (tableWidth * 0.6) / 2, y + rowHeight - 35)

                // 3. # (Visual Right)
                ctx.fillText(String(i + 1), colStarts[2] + (tableWidth * 0.1) / 2, y + rowHeight - 35)

                // Vertical lines
                ctx.strokeStyle = '#dee2e6'
                ctx.beginPath()
                ctx.moveTo(colStarts[1], y)
                ctx.lineTo(colStarts[1], y + rowHeight)
                ctx.moveTo(colStarts[2], y)
                ctx.lineTo(colStarts[2], y + rowHeight)
                ctx.stroke()
            })

            // Vertical lines for header
            ctx.beginPath()
            ctx.moveTo(colStarts[1], startY)
            ctx.lineTo(colStarts[1], startY + rowHeight)
            ctx.moveTo(colStarts[2], startY)
            ctx.lineTo(colStarts[2], startY + rowHeight)
            ctx.stroke()

            const imgQuality = isPreview ? 0.7 : 0.95
            const finalImgData = canvas.toDataURL('image/jpeg', imgQuality)

            const pdf = new jsPDF({
                orientation: 'portrait',
                unit: 'mm',
                format: 'a4'
            })

            if (isPreview) {
                setPreviewUrl(finalImgData)
                setPreviewTitle('معاينة قائمة الحضور')
            } else {
                pdf.addImage(finalImgData, 'JPEG', 0, 0, 210, 297)
                pdf.autoPrint()
                const blob = pdf.output('bloburl')
                window.open(blob, '_blank')
            }

        } catch (error) {
            console.error('Error printing attendance:', error)
            showNotification('حدث خطأ أثناء الطباعة', 'error')
        } finally {
            setSaving(false)
        }
    }

    async function generateMemorizationPDF(isPreview = false) {
        if (!group) return
        setSaving(true)
        try {
            const { jsPDF } = await import('jspdf')
            const canvas = document.createElement('canvas')
            const ctx = canvas.getContext('2d')
            if (!ctx) throw new Error('Could not create canvas context')

            canvas.width = 3508
            canvas.height = 2480

            ctx.fillStyle = '#ffffff'
            ctx.fillRect(0, 0, canvas.width, canvas.height)

            ctx.direction = 'rtl'
            ctx.textAlign = 'center'

            // Standard Header
            const { headerEndY } = await drawPDFHeader(
                ctx, canvas.width,
                'سجل الحفظ الجماعي',
                `الفوج: ${group.name} | تاريخ الطباعة: ${new Date().toLocaleDateString('ar-DZ')}`
            )

            // Table
            const startY = headerEndY + 30
            const rowHeight = 90
            const margin = 100
            const tableWidth = canvas.width - (margin * 2)

            // 9 columns: Date, Notes, Rating, Status, Pages, Amount, TotalAhzab, Student, #
            // Visual Order (Left -> Right) for RTL: Date -> Notes -> Rating -> Status -> Pages -> Amount -> TotalAhzab -> Student -> #
            const colWidths = [0.1, 0.12, 0.08, 0.1, 0.05, 0.2, 0.15, 0.16, 0.04]
            const colStarts: number[] = []
            let tempX = margin + tableWidth
            for (let i = 0; i < colWidths.length; i++) {
                tempX -= tableWidth * colWidths[i]
                colStarts.push(tempX)
            }

            ctx.fillStyle = '#f8f9fa'
            ctx.fillRect(margin, startY, tableWidth, rowHeight)
            ctx.strokeStyle = '#dee2e6'
            ctx.lineWidth = 2
            ctx.strokeRect(margin, startY, tableWidth, rowHeight)

            ctx.fillStyle = '#000000'
            ctx.font = 'bold 42px "Cairo", "Segoe UI", Tahoma, serif'
            ctx.textAlign = 'center'

            // Headers in Visual Order (Left -> Right)
            const headers = ['التاريخ', 'الملاحظات', 'التقييم', 'الحالة', 'الصفحات', 'المقدار المحفوظ', 'الحفظ الإجمالي', 'الطالب', '#']
            headers.forEach((h, i) => {
                ctx.fillText(h, colStarts[i] + (tableWidth * colWidths[i]) / 2, startY + rowHeight - 35)
            })

            ctx.font = '38px "Cairo", "Segoe UI", Tahoma, serif'

            const records = filteredStudents
                .flatMap(sg => sg.student.memorization.map(m => ({ ...m, studentName: `${sg.student.firstName} ${sg.student.lastName}`, studentData: sg.student })))
                .filter(m => {
                    if (!dailyReportDate) return true
                    const recordDate = new Date(m.createdAt).toISOString().split('T')[0]
                    return recordDate === dailyReportDate
                })
                .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
                .slice(0, 30) // Limit to fit on one page for now

            records.forEach((rec, i) => {
                const y = startY + (i + 1) * rowHeight
                if (i % 2 === 1) {
                    ctx.fillStyle = '#fafafa'
                    ctx.fillRect(margin, y, tableWidth, rowHeight)
                }
                ctx.strokeStyle = '#dee2e6'
                ctx.strokeRect(margin, y, tableWidth, rowHeight)

                ctx.fillStyle = '#000000'

                const mems = rec.studentData.memorization || [];
                const baseAhzab = calculateCompletedAhzab(mems, []);
                const ahzabSet = new Set(baseAhzab);
                for (let j = 1; j <= 60; j++) {
                    if (!ahzabSet.has(j)) {
                        const prog = getHizbProgress(j, mems);
                        if (prog.percentage === 100) ahzabSet.add(j);
                    }
                }
                const totalAhzab = ahzabSet.size;
                const percentage = Math.round((totalAhzab / 60) * 100);

                // 1. Date
                ctx.fillText(new Date(rec.createdAt).toLocaleDateString('ar-DZ'), colStarts[0] + (tableWidth * colWidths[0]) / 2, y + rowHeight - 35)

                // 2. Notes
                ctx.font = '30px "Cairo", "Segoe UI", Tahoma, serif'
                ctx.fillText(rec.notes || '-', colStarts[1] + (tableWidth * colWidths[1]) / 2, y + rowHeight - 35)
                ctx.font = '38px "Cairo", "Segoe UI", Tahoma, serif'

                // 3. Rating
                const ratingMap: any = { 'excellent': 'ممتاز', 'good': 'جيد', 'acceptable': 'مقبول', 'weak': 'ضعيف' }
                ctx.fillText(ratingMap[rec.evaluation || ''] || '-', colStarts[2] + (tableWidth * colWidths[2]) / 2, y + rowHeight - 35)

                // 4. Status
                let statusText = rec.isCompleted ? 'مكتمل' : 'جاري';
                if (!rec.isCompleted && rec.hizb) {
                    const match = rec.hizb.match(/\d+/);
                    if (match) {
                        const hizbNum = parseInt(match[0]);
                        const progress = getHizbProgress(hizbNum, mems);
                        if (progress.percentage === 100 || progress.isFullyCompleted) {
                            statusText = 'مكتمل';
                        } else if (progress.percentage > 0) {
                            statusText = `(${progress.percentage}%) جاري`;
                        }
                    }
                }
                ctx.font = '32px "Cairo", "Segoe UI", Tahoma, serif'
                ctx.fillText(statusText, colStarts[3] + (tableWidth * colWidths[3]) / 2, y + rowHeight - 35)
                ctx.font = '38px "Cairo", "Segoe UI", Tahoma, serif'

                // 5. Pages
                ctx.fillText(rec.pages ? String(rec.pages) : '-', colStarts[4] + (tableWidth * colWidths[4]) / 2, y + rowHeight - 35)

                // 6. Amount (Mekdar Mahfoud)
                let startPill = `${rec.surah} ${rec.fromAyah ? `الآية ${rec.fromAyah}` : ''}`
                let endPill = (rec.toSurah || rec.toAyah) ? `${rec.toSurah || rec.surah} ${rec.toAyah ? `الآية ${rec.toAyah}` : ''}` : ''
                ctx.font = '32px "Cairo", "Segoe UI", Tahoma, serif'
                if (endPill) {
                    ctx.fillText(startPill, colStarts[5] + (tableWidth * colWidths[5]) / 2, y + 40)
                    ctx.fillText(endPill, colStarts[5] + (tableWidth * colWidths[5]) / 2, y + 75)
                } else {
                    ctx.fillText(startPill, colStarts[5] + (tableWidth * colWidths[5]) / 2, y + rowHeight - 35)
                }
                ctx.font = '38px "Cairo", "Segoe UI", Tahoma, serif'

                // 7. Total Ahzab
                ctx.font = '34px "Cairo", "Segoe UI", Tahoma, serif'
                ctx.fillText(`${totalAhzab} أحزاب (${percentage}%)`, colStarts[6] + (tableWidth * colWidths[6]) / 2, y + rowHeight - 35)
                ctx.font = '38px "Cairo", "Segoe UI", Tahoma, serif'

                // 8. Student Name
                ctx.fillText(rec.studentName, colStarts[7] + (tableWidth * colWidths[7]) / 2, y + rowHeight - 35)

                // 9. #
                ctx.fillText(String(i + 1), colStarts[8] + (tableWidth * colWidths[8]) / 2, y + rowHeight - 35)

                // Vertical lines
                colStarts.slice(1).forEach(x => {
                    ctx.beginPath()
                    ctx.moveTo(x, y)
                    ctx.lineTo(x, y + rowHeight)
                    ctx.stroke()
                })
            })

            // vertical lines header
            colStarts.slice(1).forEach(x => {
                ctx.beginPath()
                ctx.moveTo(x, startY)
                ctx.lineTo(x, startY + rowHeight)
                ctx.stroke()
            })

            const imgQuality = isPreview ? 0.7 : 0.95
            const finalImgData = canvas.toDataURL('image/jpeg', imgQuality)

            const pdf = new jsPDF({
                orientation: 'landscape',
                unit: 'mm',
                format: 'a4'
            })

            if (isPreview) {
                setPreviewUrl(finalImgData)
                setPreviewTitle('معاينة سجل الحفظ')
            } else {
                pdf.addImage(finalImgData, 'JPEG', 0, 0, 297, 210)
                pdf.autoPrint()
                const blob = pdf.output('bloburl')
                window.open(blob, '_blank')
            }

        } catch (error) {
            console.error('Error printing memorization:', error)
            showNotification('حدث خطأ أثناء الطباعة', 'error')
        } finally {
            setSaving(false)
        }
    }

    async function generateComprehensiveReport() {
        if (!group) return
        const selectedSgs = filteredStudents.filter(sg => reportSelectedStudents.includes(sg.student.id))
        if (selectedSgs.length === 0) return
        setSaving(true)
        setShowReportModal(false)
        try {
            const { jsPDF } = await import('jspdf')
            const pdf = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' })
            const W = 297, H = 210
            let isFirstPage = true

            // Helper: draw a section title bar
            function drawSectionBar(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, bg: string, text: string) {
                // Left accent bar
                ctx.fillStyle = bg
                ctx.fillRect(x + w - 12, y, 12, h)
                // Light background
                ctx.fillStyle = bg + '18'
                ctx.fillRect(x, y, w, h)
                ctx.strokeStyle = bg + '40'
                ctx.lineWidth = 2
                ctx.strokeRect(x, y, w, h)
                // Text
                ctx.fillStyle = bg
                ctx.font = 'bold 44px "Cairo", "Segoe UI", Tahoma, serif'
                ctx.textAlign = 'right'
                ctx.fillText(text, x + w - 30, y + h - 22)
                ctx.textAlign = 'center'
            }

            // Helper: draw table header row (RTL)
            function drawTableHeader(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, headers: string[], colWidths: number[]) {
                ctx.fillStyle = '#f8f9fa'
                ctx.fillRect(x, y, w, h)
                ctx.strokeStyle = '#dee2e6'
                ctx.lineWidth = 2
                ctx.strokeRect(x, y, w, h)
                ctx.fillStyle = '#374151'
                ctx.font = 'bold 34px "Cairo", "Segoe UI", Tahoma, serif'

                let currentX = x + w
                headers.forEach((header, i) => {
                    const cw = w * colWidths[i]
                    currentX -= cw
                    ctx.fillText(header, currentX + cw / 2, y + h - 25)
                    // vertical line (to the left of the column except for the last one)
                    if (i < headers.length - 1) {
                        ctx.beginPath()
                        ctx.moveTo(currentX, y)
                        ctx.lineTo(currentX, y + h)
                        ctx.stroke()
                    }
                })
            }

            // Helper: draw table data row (RTL)
            function drawTableRow(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, values: string[], colWidths: number[], isAlt: boolean) {
                if (isAlt) {
                    ctx.fillStyle = '#fafbfc'
                    ctx.fillRect(x, y, w, h)
                }
                ctx.strokeStyle = '#e5e7eb'
                ctx.lineWidth = 1
                ctx.strokeRect(x, y, w, h)
                ctx.fillStyle = '#1f2937'
                ctx.font = '32px "Cairo", "Segoe UI", Tahoma, serif'

                let currentX = x + w
                values.forEach((val, i) => {
                    const cw = w * colWidths[i]
                    currentX -= cw
                    ctx.fillText(val, currentX + cw / 2, y + h - 25)
                    // vertical line
                    if (i < values.length - 1) {
                        ctx.beginPath()
                        ctx.moveTo(currentX, y)
                        ctx.lineTo(currentX, y + h)
                        ctx.stroke()
                    }
                })
            }

            for (const sg of selectedSgs) {
                const st = sg.student
                const fullName = `${st.firstName} ${st.lastName}`
                const mems = st.memorization || []
                const atts = st.attendances || []
                const pendingRevs = ((st.reviewSessions || []) as any[]).filter((r: any) => !r.isCompleted)
                const completedRevs = ((st.reviewSessions || []) as any[]).filter((r: any) => r.isCompleted)

                if (!isFirstPage) pdf.addPage()
                isFirstPage = false

                const canvas = document.createElement('canvas')
                canvas.width = 3508
                canvas.height = 2480
                const ctx = canvas.getContext('2d')!
                ctx.fillStyle = '#ffffff'
                ctx.fillRect(0, 0, canvas.width, canvas.height)

                const { headerEndY } = await drawPDFHeader(
                    ctx, canvas.width,
                    `\u062a\u0642\u0631\u064a\u0631 \u0634\u0627\u0645\u0644: ${fullName}`,
                    `\u0627\u0644\u0641\u0648\u062c: ${group.name} | \u0627\u0644\u0634\u064a\u062e: ${group.teacher?.name || '-'} | \u0627\u0644\u0647\u0627\u062a\u0641: ${st.phone || '-'} | \u0627\u0644\u062a\u0627\u0631\u064a\u062e: ${new Date().toLocaleDateString('ar-DZ')}`
                )

                let curY = headerEndY + 30
                const margin = 120
                const tableW = canvas.width - margin * 2
                const rH = 75

                // ======== SECTION 1: Attendance Summary ========
                drawSectionBar(ctx, margin, curY, tableW, rH, '#059669', '\u0645\u0644\u062e\u0635 \u0627\u0644\u062d\u0636\u0648\u0631')
                curY += rH

                const presentCount = atts.filter((a: any) => a.status === 'present').length
                const absentCount = atts.filter((a: any) => a.status === 'absent').length
                const lateCount = atts.filter((a: any) => a.status === 'late').length
                const totalAtt = atts.length
                const attRate = totalAtt > 0 ? Math.round((presentCount / totalAtt) * 100) : 0

                const attHeaders = ['\u0646\u0633\u0628\u0629 \u0627\u0644\u062d\u0636\u0648\u0631', '\u0645\u062a\u0623\u062e\u0631', '\u063a\u0627\u0626\u0628', '\u062d\u0627\u0636\u0631', '\u0625\u062c\u0645\u0627\u0644\u064a \u0627\u0644\u062d\u0635\u0635']
                const attColW = [0.2, 0.2, 0.2, 0.2, 0.2]
                drawTableHeader(ctx, margin, curY, tableW, rH, attHeaders, attColW)
                curY += rH
                drawTableRow(ctx, margin, curY, tableW, rH, [`${attRate}%`, String(lateCount), String(absentCount), String(presentCount), String(totalAtt)], attColW, false)
                curY += rH + 30

                // ======== SECTION 2: Recent Memorization ========
                const memCount = Math.min(mems.length, 6)
                drawSectionBar(ctx, margin, curY, tableW, rH, '#2563eb', `\u0633\u062c\u0644 \u0627\u0644\u062d\u0641\u0638 (\u0622\u062e\u0631 ${memCount} \u062a\u0633\u062c\u064a\u0644\u0627\u062a)`)
                curY += rH

                const memHeaders = ['\u0627\u0644\u0645\u0644\u0627\u062d\u0638\u0627\u062a', '\u0627\u0644\u062a\u0642\u064a\u064a\u0645', '\u0627\u0644\u0645\u0642\u062f\u0627\u0631', '\u0627\u0644\u062a\u0627\u0631\u064a\u062e', '#']
                const memColW = [0.28, 0.12, 0.30, 0.20, 0.10]
                drawTableHeader(ctx, margin, curY, tableW, rH, memHeaders, memColW)
                curY += rH

                const ratingMap: any = { 'excellent': '\u0645\u0645\u062a\u0627\u0632', 'good': '\u062c\u064a\u062f', 'acceptable': '\u0645\u0642\u0628\u0648\u0644', 'weak': '\u0636\u0639\u064a\u0641' }
                if (mems.length === 0) {
                    ctx.fillStyle = '#f9fafb'
                    ctx.fillRect(margin, curY, tableW, rH)
                    ctx.strokeRect(margin, curY, tableW, rH)
                    ctx.fillStyle = '#9ca3af'
                    ctx.font = '32px "Cairo", "Segoe UI", Tahoma, serif'
                    ctx.fillText('\u0644\u0627 \u062a\u0648\u062c\u062f \u062a\u0633\u062c\u064a\u0644\u0627\u062a \u062d\u0641\u0638', margin + tableW / 2, curY + rH - 25)
                    curY += rH
                } else {
                    mems.slice(0, 6).forEach((m: any, idx: number) => {
                        const surahPart = `${m.surah || ''} ${m.fromAyah ? m.fromAyah : ''} ${m.toSurah ? '- ' + m.toSurah : ''} ${m.toAyah ? m.toAyah : ''}`
                        drawTableRow(ctx, margin, curY, tableW, rH, [
                            (m.notes || '-').substring(0, 25),
                            ratingMap[m.evaluation || ''] || '-',
                            surahPart.trim(),
                            new Date(m.createdAt).toLocaleDateString('ar-DZ'),
                            String(idx + 1)
                        ], memColW, idx % 2 === 1)
                        curY += rH
                    })
                }
                curY += 30

                // ======== SECTION 3: Pending Reviews ========
                drawSectionBar(ctx, margin, curY, tableW, rH, '#d97706', `\u0627\u0644\u0645\u0631\u0627\u062c\u0639\u0627\u062a \u0627\u0644\u0645\u0628\u0631\u0645\u062c\u0629 (${pendingRevs.length})`)
                curY += rH

                const revHeaders = ['\u0627\u0644\u062d\u0627\u0644\u0629', '\u0627\u0644\u0645\u062d\u062a\u0648\u0649', '\u0627\u0644\u0645\u0648\u0639\u062f', '#']
                const revColW = [0.20, 0.40, 0.25, 0.15]
                drawTableHeader(ctx, margin, curY, tableW, rH, revHeaders, revColW)
                curY += rH

                const todayDate = new Date()
                todayDate.setHours(0, 0, 0, 0)

                if (pendingRevs.length === 0) {
                    ctx.fillStyle = '#f9fafb'
                    ctx.fillRect(margin, curY, tableW, rH)
                    ctx.strokeRect(margin, curY, tableW, rH)
                    ctx.fillStyle = '#9ca3af'
                    ctx.font = '32px "Cairo", "Segoe UI", Tahoma, serif'
                    ctx.fillText('\u0644\u0627 \u062a\u0648\u062c\u062f \u0645\u0631\u0627\u062c\u0639\u0627\u062a \u0645\u0628\u0631\u0645\u062c\u0629', margin + tableW / 2, curY + rH - 25)
                    curY += rH
                } else {
                    pendingRevs.slice(0, 5).forEach((r: any, idx: number) => {
                        const rd = new Date(r.scheduledFor)
                        const isOverdue = rd < todayDate
                        const isToday = rd.toDateString() === todayDate.toDateString()
                        const statusLabel = isOverdue ? '\u0645\u062a\u0623\u062e\u0631\u0629' : isToday ? '\u0627\u0644\u064a\u0648\u0645' : '\u0642\u0627\u062f\u0645\u0629'
                        const content = `${r.surah || ''} ${r.fromAyah ? '\u0622\u064a\u0629 ' + r.fromAyah : ''} ${r.toSurah ? '\u2192 ' + r.toSurah : ''}`
                        drawTableRow(ctx, margin, curY, tableW, rH, [
                            statusLabel,
                            content.trim() || '-',
                            rd.toLocaleDateString('ar-DZ'),
                            String(idx + 1)
                        ], revColW, idx % 2 === 1)
                        curY += rH
                    })
                }
                curY += 30

                // ======== SECTION 4: Completed Reviews ========
                if (completedRevs.length > 0) {
                    drawSectionBar(ctx, margin, curY, tableW, rH, '#059669', `\u0627\u0644\u0645\u0631\u0627\u062c\u0639\u0627\u062a \u0627\u0644\u0645\u0643\u062a\u0645\u0644\u0629 (${completedRevs.length})`)
                    curY += rH

                    const compHeaders = ['\u0627\u0644\u062a\u0642\u064a\u064a\u0645', '\u0627\u0644\u0645\u062d\u062a\u0648\u0649', '\u0627\u0644\u062a\u0627\u0631\u064a\u062e', '#']
                    const compColW = [0.20, 0.40, 0.25, 0.15]
                    drawTableHeader(ctx, margin, curY, tableW, rH, compHeaders, compColW)
                    curY += rH

                    const qMap: any = { 1: '\u0636\u0639\u064a\u0641', 2: '\u0645\u0642\u0628\u0648\u0644', 3: '\u0645\u062a\u0648\u0633\u0637', 4: '\u062c\u064a\u062f', 5: '\u0645\u0645\u062a\u0627\u0632' }
                    completedRevs.slice(0, 4).forEach((r: any, idx: number) => {
                        const content = `${r.surah || ''} ${r.fromAyah ? '\u0622\u064a\u0629 ' + r.fromAyah : ''} ${r.toSurah ? '\u2192 ' + r.toSurah : ''}`
                        const stars = '\u2605'.repeat(r.quality || 0) + '\u2606'.repeat(5 - (r.quality || 0))
                        drawTableRow(ctx, margin, curY, tableW, rH, [
                            `${stars} ${qMap[r.quality] || '-'}`,
                            content.trim() || '-',
                            new Date(r.date || r.scheduledFor).toLocaleDateString('ar-DZ'),
                            String(idx + 1)
                        ], compColW, idx % 2 === 1)
                        curY += rH
                    })
                }

                // Render canvas to PDF page
                const imgData = canvas.toDataURL('image/jpeg', 0.92)
                pdf.addImage(imgData, 'JPEG', 0, 0, W, H)
            }

            pdf.autoPrint()
            const blob = pdf.output('bloburl')
            window.open(blob, '_blank')

        } catch (error) {
            console.error('Error generating comprehensive report:', error)
            showNotification('حدث خطأ أثناء إنشاء التقرير', 'error')
        } finally {
            setSaving(false)
        }
    }

    async function handleCompleteGroupReview() {
        if (!completeForm.reviewId) return
        setCompletingReview(completeForm.reviewId)
        setShowCompleteModal(false)
        try {
            // Auto-register attendance for the student
            const today = new Date()
            today.setHours(0, 0, 0, 0)
            await bulkCreateAttendance([{
                date: today,
                status: 'present',
                studentId: completeForm.studentId
            }])

            await completeReviewSession(
                completeForm.reviewId,
                completeForm.quality,
                completeForm.notes || undefined,
                {
                    surah: completeForm.surah || undefined,
                    toSurah: completeForm.toSurah || undefined,
                    fromAyah: completeForm.fromAyah ? Number(completeForm.fromAyah) : undefined,
                    toAyah: completeForm.toAyah ? Number(completeForm.toAyah) : undefined,
                    hizb: completeForm.hizb || undefined,
                    toHizb: completeForm.toHizb || undefined
                }
            )
            loadGroup()
        } catch (error) {
            console.error('Error completing review:', error)
        } finally {
            setCompletingReview(null)
        }
    }

    function openCompleteModal(review: any) {
        setCompleteForm({
            reviewId: review.id,
            studentId: review.studentId,
            surah: review.surah || '',
            toSurah: review.toSurah || '',
            fromAyah: review.fromAyah ? String(review.fromAyah) : '',
            toAyah: review.toAyah ? String(review.toAyah) : '',
            hizb: review.hizb || '',
            toHizb: review.toHizb || '',
            quality: 5,
            notes: ''
        })
        setShowCompleteModal(true)
    }

    function openEditCompletedModal(review: any) {
        setCompleteForm({
            reviewId: review.id,
            studentId: review.studentId,
            surah: review.surah || '',
            toSurah: review.toSurah || '',
            fromAyah: review.fromAyah ? String(review.fromAyah) : '',
            toAyah: review.toAyah ? String(review.toAyah) : '',
            hizb: review.hizb || '',
            toHizb: review.toHizb || '',
            quality: review.quality || 5,
            notes: review.notes || ''
        })
        setEditingCompletedReview(true)
        setShowCompleteModal(true)
    }

    async function handleSaveEditReview() {
        if (!completeForm.reviewId) return
        setSaving(true)
        setShowCompleteModal(false)
        setEditingCompletedReview(false)
        try {
            await updateReviewSession(completeForm.reviewId, {
                surah: completeForm.surah || undefined,
                toSurah: completeForm.toSurah || undefined,
                fromAyah: completeForm.fromAyah ? Number(completeForm.fromAyah) : undefined,
                toAyah: completeForm.toAyah ? Number(completeForm.toAyah) : undefined,
                hizb: completeForm.hizb || undefined,
                toHizb: completeForm.toHizb || undefined,
                quality: completeForm.quality,
                notes: completeForm.notes || undefined
            })
            loadGroup()
        } catch (error) {
            console.error('Error updating review:', error)
        } finally {
            setSaving(false)
        }
    }

    async function generateDailyReport() {
        if (!group) return
        setSaving(true)
        try {
            const { jsPDF } = await import('jspdf')
            const pdf = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' })
            const W = 297, H = 210

            const canvas = document.createElement('canvas')
            canvas.width = 3508
            canvas.height = 2480
            const ctx = canvas.getContext('2d')!
            ctx.fillStyle = '#ffffff'
            ctx.fillRect(0, 0, canvas.width, canvas.height)

            const reportDate = new Date(dailyReportDate)
            const todayStr = reportDate.toLocaleDateString('ar-DZ', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
            const { headerEndY } = await drawPDFHeader(
                ctx, canvas.width,
                `تقرير الحصة - ${group.name}`,
                `الشيخ: ${group.teacher?.name || '-'} | ${todayStr}`
            )

            const targetDayStart = new Date(dailyReportDate)
            targetDayStart.setHours(0, 0, 0, 0)
            const targetDayEnd = new Date(dailyReportDate)
            targetDayEnd.setHours(23, 59, 59, 999)

            const margin = 80
            const tableW = canvas.width - margin * 2
            const rH = 72
            let curY = headerEndY + 25

            // Column widths (proportions)
            const colW = [0.03, 0.11, 0.05, 0.12, 0.06, 0.04, 0.10, 0.12, 0.06, 0.10, 0.11]
            const headers = ['#', 'الطالب', 'الحضور', 'المقدار المحفوظ', 'التقييم', 'ص', 'ملاحظات الحفظ', 'مقدار المراجعة', 'تقييم', 'ملاحظة المراجعة', 'الحفظ الإجمالي']

            // Section title bar
            ctx.fillStyle = '#059669'
            ctx.fillRect(margin + tableW - 12, curY, 12, rH)
            ctx.fillStyle = '#05966918'
            ctx.fillRect(margin, curY, tableW, rH)
            ctx.strokeStyle = '#05966940'
            ctx.lineWidth = 2
            ctx.strokeRect(margin, curY, tableW, rH)
            ctx.fillStyle = '#059669'
            ctx.font = 'bold 42px "Cairo", "Segoe UI", Tahoma, serif'
            ctx.textAlign = 'right'
            ctx.fillText(`تقرير الحصة اليومية - ${filteredStudents.length} طالب`, margin + tableW - 30, curY + rH - 22)
            ctx.textAlign = 'center'
            curY += rH

            // Table header (RTL)
            ctx.fillStyle = '#f1f5f9'
            ctx.fillRect(margin, curY, tableW, rH)
            ctx.strokeStyle = '#cbd5e1'
            ctx.lineWidth = 2
            ctx.strokeRect(margin, curY, tableW, rH)
            ctx.fillStyle = '#374151'
            ctx.font = 'bold 28px "Cairo", "Segoe UI", Tahoma, serif'

            let headX = margin + tableW
            headers.forEach((h, i) => {
                const cw = tableW * colW[i]
                headX -= cw
                ctx.fillText(h, headX + cw / 2, curY + rH - 22)
                if (i < headers.length - 1) {
                    ctx.beginPath()
                    ctx.moveTo(headX, curY)
                    ctx.lineTo(headX, curY + rH)
                    ctx.stroke()
                }
            })
            curY += rH

            const evalMap: any = { 'excellent': 'ممتاز', 'good': 'جيد', 'acceptable': 'مقبول', 'weak': 'ضعيف' }
            const qMap: any = { 1: 'ضعيف', 2: 'مقبول', 3: 'متوسط', 4: 'جيد', 5: 'ممتاز' }
            const attLabelMap: any = { 'present': 'حاضر', 'absent': 'غائب', 'late': 'متأخر', 'excused': 'معذور' }

            // Resolve attendance and sort students: Present -> Late -> Absent
            const studentsWithStatus = filteredStudents.map(sg => {
                const atts = (sg.student.attendances || []) as any[]
                const targetAtt = atts.find((a: any) => {
                    const d = new Date(a.date)
                    return d >= targetDayStart && d <= targetDayEnd
                })
                const status = targetAtt ? targetAtt.status : 'absent'
                return { sg, status }
            }).sort((a, b) => {
                const order: any = { 'present': 0, 'late': 1, 'absent': 2, 'excused': 3 }
                return (order[a.status] ?? 99) - (order[b.status] ?? 99)
            })

            // Student rows
            studentsWithStatus.forEach(({ sg, status }, idx) => {
                const st = sg.student
                const fullName = `${st.firstName} ${st.lastName}`
                const mems = (st.memorization || []) as any[]
                const atts = (st.attendances || []) as any[]
                const reviews = ((st.reviewSessions || []) as any[])

                const attStatus = attLabelMap[status] || '-'

                // Memorization for the selected date (Multiple sessions) - Use logical 'date' field
                const targetMems = mems.filter((m: any) => {
                    if (!m.date) return false
                    const d = new Date(m.date)
                    return d >= targetDayStart && d <= targetDayEnd
                })
                const memPortion = targetMems.length > 0
                    ? targetMems.map(m => `${m.surah || ''} ${m.fromAyah || ''} ${m.toSurah ? '- ' + m.toSurah : ''} ${m.toAyah || ''}`.trim()).join('\n')
                    : '-'
                const memRatingSet = new Set(targetMems.filter(m => m.evaluation).map(m => evalMap[m.evaluation] || m.evaluation))
                const memRating = memRatingSet.size > 0 ? Array.from(memRatingSet).join('\n') : '-'
                const memPagesSum = targetMems.reduce((sum, m) => sum + (Number(m.pages) || 0), 0)
                const memPages = memPagesSum > 0 ? String(memPagesSum) : '-'
                const memNotes = targetMems.length > 0 ? targetMems.map(m => m.notes).filter(Boolean).join('\n').substring(0, 50) : '-'

                // Completed reviews for the selected date (Multiple sessions)
                const targetRevs = reviews.filter((r: any) => {
                    const d = new Date(r.date || r.scheduledFor)
                    return d >= targetDayStart && d <= targetDayEnd && r.isCompleted
                })
                const revPortion = targetRevs.length > 0
                    ? targetRevs.map(r => `${r.surah || ''} ${r.fromAyah || ''} ${r.toSurah ? '- ' + r.toSurah : ''}`.trim()).join('\n')
                    : '-'
                const revQualitySet = new Set(targetRevs.filter(r => r.quality).map(r => qMap[r.quality] || r.quality))
                const revQuality = revQualitySet.size > 0 ? Array.from(revQualitySet).join('\n') : '-'
                const revNotes = targetRevs.length > 0 ? targetRevs.map(r => r.notes).filter(Boolean).join('\n').substring(0, 50) : '-'

                // Progress Info
                const completedAhzabList = calculateCompletedAhzab(mems, []);
                const totalAhzab = completedAhzabList.size;
                let nextHizbProg = "0% لاكتمال حزب جديد";
                for (let h = 1; h <= 60; h++) {
                    if (!completedAhzabList.has(h)) {
                        const p = getHizbProgress(h, mems);
                        if (p.percentage > 0) {
                            nextHizbProg = `${p.percentage}% لاكتمال حزب جديد`;
                            break;
                        }
                    }
                }
                const progressText = `${totalAhzab} أحزاب\n${nextHizbProg}`;

                const values = [String(idx + 1), fullName, attStatus, memPortion, memRating, memPages, memNotes, revPortion, revQuality, revNotes, progressText]

                // Alternating row color
                if (idx % 2 === 1) {
                    ctx.fillStyle = '#f8fafc'
                    ctx.fillRect(margin, curY, tableW, rH)
                }
                ctx.strokeStyle = '#e5e7eb'
                ctx.lineWidth = 1
                ctx.strokeRect(margin, curY, tableW, rH)
                ctx.fillStyle = '#1f2937'
                ctx.font = '22px "Cairo", "Segoe UI", Tahoma, serif'
                let rx = margin + tableW
                values.forEach((val, i) => {
                    const cw = tableW * colW[i]
                    rx -= cw

                    const lines = val.split('\n');
                    const textY = curY + (rH / 2);

                    ctx.textAlign = 'center';
                    if (lines.length > 1) {
                        const fontSize = lines.length > 3 ? 12 : lines.length > 2 ? 16 : 18;
                        ctx.font = `bold ${fontSize}px "Cairo", "Segoe UI", Tahoma, serif`;
                        const lineH = fontSize + 4;
                        const totalH = lines.length * lineH;
                        let startY = curY + (rH - totalH) / 2 + fontSize - 2;
                        lines.forEach((line: string, lx: number) => {
                            const maxChars = Math.max(Math.floor(cw / (fontSize * 0.6)), 4)
                            const truncated = line.length > maxChars ? line.substring(0, maxChars) + '..' : line
                            ctx.fillText(truncated, rx + cw / 2, startY + (lx * lineH));
                        });
                    } else {
                        ctx.font = i === 1 ? 'bold 22px "Cairo", "Segoe UI", Tahoma, serif' : '22px "Cairo", "Segoe UI", Tahoma, serif';
                        const maxChars = Math.max(Math.floor(cw / 12), 4)
                        const truncated = val.length > maxChars ? val.substring(0, maxChars) + '..' : val
                        ctx.fillText(truncated, rx + cw / 2, textY + 8)
                    }
                    if (i < values.length - 1) {
                        ctx.beginPath()
                        ctx.moveTo(rx, curY)
                        ctx.lineTo(rx, curY + rH)
                        ctx.stroke()
                    }
                })
                curY += rH
            })

            const imgData = canvas.toDataURL('image/jpeg', 0.92)
            pdf.addImage(imgData, 'JPEG', 0, 0, W, H)
            pdf.autoPrint()
            const blob = pdf.output('bloburl')
            window.open(blob, '_blank')
        } catch (error) {
            console.error('Error generating daily report:', error)
        } finally {
            setSaving(false)
        }
    }

    function getStatusIcon(status: string) {
        switch (status) {
            case 'present': return <CheckCircle size={18} color="var(--success)" />
            case 'absent': return <XCircle size={18} color="var(--error)" />
            case 'late': return <Clock size={18} color="var(--warning)" />
            default: return null
        }
    }

    if (loading) {
        return <div className="fade-in"><p>جاري التحميل...</p></div>
    }

    if (!group) {
        return <div className="fade-in"><p>الفوج غير موجود</p></div>
    }

    return (
        <div className="fade-in">
            {/* Redesigned Header */}
            <div className="page-header" style={{ marginBottom: '40px', alignItems: 'flex-start' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                    <button type="button" onClick={() => navigate(-1)} className="btn-link" style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontFamily: 'inherit', padding: 0 }}>
                        <ArrowRight size={20} />
                        العودة للأفواج
                    </button>
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '4px' }}>
                            <h1 className="page-title" style={{ fontSize: '32px', letterSpacing: '-1px', margin: 0 }}>
                                {group.name}
                            </h1>
                            <span className="badge badge-success" style={{ padding: '4px 12px', borderRadius: '10px', fontSize: '13px' }}>نشط</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', color: 'var(--text-muted)', fontSize: '15px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 600 }}>
                                <GraduationCap size={16} />
                                {group.teacher?.name || 'لم يتم تعيين شيخ'}
                            </div>
                            <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'currentColor' }}></div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 600 }}>
                                <Users size={16} />
                                {group.students.length} طالب
                            </div>
                            {group.schedule && (
                                <>
                                    <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'currentColor' }}></div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 600 }}>
                                        <Clock size={16} />
                                        {group.schedule}
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                    <button
                        className="btn btn-secondary"
                        onClick={() => navigate(`/groups/${id}/edit`)}
                        style={{ padding: '0 20px', borderRadius: '14px' }}
                    >
                        <Edit size={18} />
                        تعديل الفوج
                    </button>

                    {/* Daily Report Controls moved to dedicated tab */}
                    <button
                        className="btn btn-secondary hover-shine"
                        onClick={() => handleSync(false)}
                        disabled={syncing || saving}

                        style={{ padding: '0 20px', borderRadius: '14px', position: 'relative', overflow: 'hidden' }}
                    >
                        {syncing ? (
                            <RefreshCw size={18} className="animate-spin" />
                        ) : (
                            <Download size={18} color="var(--primary)" />
                        )}

                        {syncing ? 'جاري المزامنة...' : 'مزامنة من السحابة'}
                    </button>

                    <button
                        className="btn btn-primary"
                        style={{ padding: '0 24px', borderRadius: '14px' }}
                        onClick={() => {
                            loadAvailableStudents()
                            setShowAddStudents(true)
                        }}
                    >
                        <UserPlus size={18} />
                        إضافة طلاب
                    </button>

                </div>
            </div>

            {/* Search Bar */}
            <div style={{ marginBottom: '24px', position: 'relative' }}>
                <Search size={20} style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input
                    type="text"
                    placeholder="بحث عن طالب بالاسم أو اللقب..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="form-input"
                    style={{
                        paddingRight: '48px',
                        height: '50px',
                        borderRadius: '16px',
                        fontSize: '15px',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.03)',
                        border: '1px solid var(--border-light)'
                    }}
                />
            </div>

            {/* Premium Tabs */}
            <div className="segmented-tabs">
                <button
                    className={`segmented-tab ${activeTab === 'students' ? 'active' : ''}`}
                    onClick={() => setActiveTab('students')}
                >
                    <Users size={18} />
                    الطلاب
                </button>
                <button
                    className={`segmented-tab ${activeTab === 'attendance' ? 'active' : ''}`}
                    onClick={() => setActiveTab('attendance')}
                >
                    <CalendarCheck size={18} />
                    الحضور الجماعي
                </button>
                <button
                    className={`segmented-tab ${activeTab === 'memorization' ? 'active' : ''}`}
                    onClick={() => setActiveTab('memorization')}
                >
                    <BookOpen size={18} />
                    سجل الحفظ
                </button>
                <button
                    className={`segmented-tab ${activeTab === 'reviews' ? 'active' : ''}`}
                    onClick={() => setActiveTab('reviews')}
                >
                    <RefreshCw size={18} />
                    المراجعة
                </button>
                <button
                    className={`segmented-tab ${activeTab === 'report' ? 'active' : ''}`}
                    onClick={() => setActiveTab('report')}
                >
                    <FileText size={18} />
                    تقرير اليوم
                </button>
            </div>

            {/* Students Tab */}
            {activeTab === 'students' && (
                <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <div style={{ width: '10px', height: '28px', background: 'var(--primary)', borderRadius: '4px' }}></div>
                            <h3 style={{ fontSize: '20px', fontWeight: 800, color: 'var(--text-primary)' }}>قائمة الطلاب</h3>
                        </div>
                        <button
                            className="btn btn-secondary hover-shine"
                            onClick={() => generateGroupRosterPDF(true)}
                            disabled={saving || group.students.length === 0}
                            style={{ borderRadius: '12px', padding: '10px 20px', display: 'flex', gap: '8px', alignItems: 'center' }}
                        >
                            <Printer size={18} />
                            <span>طباعة القائمة</span>
                        </button>
                    </div>

                    {filteredStudents.length > 0 ? (
                        <div className="segmented-list">
                            <div className="segmented-row-header" style={{ gridTemplateColumns: '80px 1.5fr 1fr 1fr 1fr 1.2fr' }}>
                                <div>#</div>
                                <div>الاسم الكامل</div>
                                <div>رقم الهاتف</div>
                                <div style={{ textAlign: 'center' }}>الحضور</div>
                                <div style={{ textAlign: 'center' }}>الحفظ</div>
                                <div style={{ textAlign: 'left' }}>الإجراءات</div>
                            </div>
                            {filteredStudents.map((studentGroup, index) => (
                                <div
                                    key={studentGroup.id}
                                    className="segmented-row hover-shine"
                                    style={{ gridTemplateColumns: '80px 1.5fr 1fr 1fr 1fr 1.2fr', padding: '16px 24px' }}
                                >
                                    <div style={{ fontWeight: 700, color: 'var(--text-muted)' }}>{String(index + 1).padStart(2, '0')}</div>
                                    <div style={{ fontWeight: 800, color: 'var(--text-primary)', fontSize: '16px' }}>
                                        <Link to={`/students/${studentGroup.student.id}`} style={{ color: 'inherit', textDecoration: 'none' }}>
                                            {studentGroup.student.firstName} {studentGroup.student.lastName}
                                        </Link>
                                    </div>
                                    <div style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>{studentGroup.student.phone || '-'}</div>
                                    <div style={{ textAlign: 'center' }}>
                                        <span style={{
                                            background: 'rgba(25, 118, 212, 0.08)',
                                            color: '#1976d2',
                                            padding: '4px 12px',
                                            borderRadius: '8px',
                                            fontSize: '13px',
                                            fontWeight: 800
                                        }}>
                                            {studentGroup.student.attendances?.length || 0} حصص
                                        </span>
                                    </div>
                                    <div style={{ textAlign: 'center' }}>
                                        <span style={{
                                            background: 'rgba(46, 125, 50, 0.08)',
                                            color: 'var(--primary)',
                                            padding: '4px 12px',
                                            borderRadius: '8px',
                                            fontSize: '13px',
                                            fontWeight: 800
                                        }}>
                                            {studentGroup.student.memorization?.length || 0} تسجيلات
                                        </span>
                                    </div>
                                    <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                                        <button
                                            className="btn btn-secondary action-btn-premium"
                                            style={{ width: '38px', height: '38px', padding: 0, borderRadius: '10px' }}
                                            onClick={() => navigate(`/students/${studentGroup.student.id}`)}
                                            title="عرض الملف"
                                        >
                                            <Users size={18} />
                                        </button>
                                        <button
                                            className="btn btn-secondary action-btn-premium"
                                            style={{ width: '38px', height: '38px', padding: 0, borderRadius: '10px' }}
                                            onClick={() => handleOpenTransfer(studentGroup.student.id, `${studentGroup.student.firstName} ${studentGroup.student.lastName}`)}
                                            title="نقل لفوج آخر"
                                        >
                                            <ArrowRightLeft size={18} />
                                        </button>
                                        <button
                                            className="btn btn-danger"
                                            style={{ width: '38px', height: '38px', padding: 0, borderRadius: '10px', background: 'rgba(211, 47, 47, 0.05)', color: 'var(--error)', border: 'none' }}
                                            onClick={() => handleRemoveStudent(studentGroup.student.id, `${studentGroup.student.firstName} ${studentGroup.student.lastName}`)}
                                            title="إزالة من الفوج"
                                        >
                                            <UserX size={18} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="empty-state" style={{ padding: '60px 0' }}>
                            <Users size={48} style={{ color: 'var(--text-muted)' }} />
                            <p className="empty-state-title" style={{ marginTop: '16px' }}>لا يوجد طلاب في هذا الفوج</p>
                            <p className="empty-state-text">أضف طلاب للفوج بالضغط على زر "إضافة طلاب" أعلاه</p>
                        </div>
                    )}
                </div>
            )}

            {/* Daily Report Tab */}
            {activeTab === 'report' && (
                <div className="fade-in">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <div style={{ width: '10px', height: '28px', background: 'var(--primary)', borderRadius: '4px' }}></div>
                            <h3 style={{ fontSize: '20px', fontWeight: 800, color: 'var(--text-primary)' }}>تقرير الحصة اليومية</h3>
                        </div>
                    </div>

                    <div className="card glass-card" style={{ padding: '32px', textAlign: 'center', maxWidth: '600px', margin: '0 auto 40px auto' }}>
                        <div style={{ 
                            width: '64px', 
                            height: '64px', 
                            borderRadius: '20px', 
                            background: 'rgba(var(--primary-rgb), 0.1)', 
                            display: 'flex', 
                            alignItems: 'center', 
                            justifyContent: 'center', 
                            color: 'var(--primary)',
                            margin: '0 auto 24px auto'
                        }}>
                            <FileText size={32} />
                        </div>
                        
                        <h4 style={{ fontSize: '22px', fontWeight: 900, marginBottom: '12px', color: 'var(--text-primary)' }}>إنشاء تقرير الحصة</h4>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '32px', fontSize: '15px', fontWeight: 500 }}>
                            اختر التاريخ المناسب لإنشاء تقرير شامل يتضمن الحضور، الحفظ، والمراجعة لجميع طلاب الفوج.
                        </p>

                        <div style={{ 
                            display: 'flex', 
                            flexDirection: 'column', 
                            gap: '16px', 
                            background: 'var(--bg-secondary)', 
                            padding: '24px', 
                            borderRadius: '20px',
                            border: '1px solid var(--border-light)'
                        }}>
                            <div className="form-group" style={{ textAlign: 'right', margin: 0 }}>
                                <label className="form-label" style={{ fontWeight: 800, color: 'var(--text-primary)', marginBottom: '8px', display: 'block' }}>تاريخ التقرير</label>
                                <input
                                    type="date"
                                    value={dailyReportDate}
                                    onChange={(e) => setDailyReportDate(e.target.value)}
                                    className="form-input"
                                    style={{ height: '50px', borderRadius: '14px', fontSize: '16px', fontWeight: 700 }}
                                />
                            </div>

                            <button
                                className="btn btn-primary premium-submit"
                                onClick={generateDailyReport}
                                disabled={saving || group.students.length === 0}
                                style={{ height: '54px', borderRadius: '14px', fontSize: '17px', marginTop: '8px' }}
                            >
                                <Printer size={20} />
                                {saving ? 'جاري إنشاء التقرير...' : 'معاينة وطباعة التقرير'}
                            </button>
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
                        <div className="card glass" style={{ padding: '20px', borderRadius: '20px', textAlign: 'center' }}>
                            <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '4px' }}>إجمالي الطلاب</div>
                            <div style={{ fontSize: '24px', fontWeight: 900, color: 'var(--primary)' }}>{group.students.length}</div>
                        </div>
                        <div className="card glass" style={{ padding: '20px', borderRadius: '20px', textAlign: 'center' }}>
                            <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '4px' }}>تاريخ الحصة</div>
                            <div style={{ fontSize: '20px', fontWeight: 900, color: 'var(--text-primary)' }}>
                                {new Date(dailyReportDate).toLocaleDateString('ar-DZ', { day: 'numeric', month: 'long' })}
                            </div>
                        </div>
                        <div className="card glass" style={{ padding: '20px', borderRadius: '20px', textAlign: 'center' }}>
                            <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '4px' }}>سوف يتم تضمين</div>
                            <div style={{ fontSize: '14px', fontWeight: 800, color: 'var(--info)' }}>الحضور + الحفظ + المراجعة</div>
                        </div>
                    </div>
                </div>
            )}

            {/* Attendance Tab */}
            {activeTab === 'attendance' && (
                <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px', flexWrap: 'wrap', gap: '16px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <div style={{ width: '10px', height: '28px', background: 'var(--info)', borderRadius: '4px' }}></div>
                            <h3 style={{ fontSize: '20px', fontWeight: 800, color: 'var(--text-primary)' }}>تحضير يوم: {new Date(attendanceDate).toLocaleDateString('ar-DZ')}</h3>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <input
                                type="date"
                                value={attendanceDate}
                                onChange={(e) => setAttendanceDate(e.target.value)}
                                className="form-input"
                                style={{ width: 'auto', padding: '10px 16px', borderRadius: '12px' }}
                            />
                            <div style={{ display: 'flex', gap: '8px' }}>
                                <button
                                    className="btn btn-secondary hover-shine"
                                    onClick={() => generateAttendancePDF(true)}
                                    disabled={saving || group.students.length === 0}
                                    style={{ borderRadius: '12px', padding: '0 20px', display: 'flex', gap: '8px', alignItems: 'center' }}
                                >
                                    <Printer size={18} />
                                    <span>طباعة القائمة</span>
                                </button>
                                <button
                                    className="btn btn-primary premium-submit"
                                    onClick={handleBulkAttendance}
                                    disabled={saving || group.students.length === 0}
                                    style={{ borderRadius: '12px', padding: '0 24px' }}
                                >
                                    <Send size={18} />
                                    {saving ? 'جاري الحفظ...' : 'تثبيت الحضور'}
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Quick actions */}
                    <div style={{ display: 'flex', gap: '12px', marginBottom: '24px', background: 'var(--bg-secondary)', padding: '12px', borderRadius: '16px' }}>
                        <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', marginLeft: '12px' }}>أدوات سريعة:</span>
                        <button
                            className="btn btn-secondary"
                            style={{ padding: '6px 16px', borderRadius: '10px', fontSize: '13px' }}
                            onClick={() => {
                                const records: Record<number, string> = {}
                                group.students.forEach(sg => records[sg.student.id] = 'present')
                                setAttendanceRecords(records)
                            }}
                        >
                            <CheckCircle size={14} color="var(--success)" />
                            تحديد الكل حاضر
                        </button>
                        <button
                            className="btn btn-secondary"
                            style={{ padding: '6px 16px', borderRadius: '10px', fontSize: '13px' }}
                            onClick={() => {
                                const records: Record<number, string> = {}
                                group.students.forEach(sg => records[sg.student.id] = 'absent')
                                setAttendanceRecords(records)
                            }}
                        >
                            <XCircle size={14} color="var(--error)" />
                            تحديد الكل غائب
                        </button>
                    </div>

                    {filteredStudents.length > 0 ? (
                        <div className="segmented-list">
                            {filteredStudents.map((studentGroup, index) => (
                                <div
                                    key={studentGroup.id}
                                    className="segmented-row"
                                    style={{ gridTemplateColumns: '80px 1.5fr 1fr', padding: '12px 24px' }}
                                >
                                    <div style={{ fontWeight: 700, color: 'var(--text-muted)' }}>{String(index + 1).padStart(2, '0')}</div>
                                    <div style={{ fontWeight: 800, color: 'var(--text-primary)', fontSize: '16px' }}>{studentGroup.student.firstName} {studentGroup.student.lastName}</div>
                                    <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                                        {['present', 'absent', 'late'].map(status => (
                                            <button
                                                key={status}
                                                className={`btn ${attendanceRecords[studentGroup.student.id] === status ?
                                                    (status === 'present' ? 'btn-primary' : status === 'absent' ? 'btn-danger' : 'btn-warning')
                                                    : 'btn-secondary'}`}
                                                style={{ padding: '8px 16px', fontSize: '12px', borderRadius: '10px', minWidth: '90px' }}
                                                onClick={() => setAttendanceRecords({ ...attendanceRecords, [studentGroup.student.id]: status })}
                                            >
                                                {status === 'present' ? 'حاضر' : status === 'absent' ? 'غائب' : 'متأخر'}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="empty-state" style={{ padding: '60px 0' }}>
                            <CalendarCheck size={48} style={{ color: 'var(--text-muted)' }} />
                            <p className="empty-state-title" style={{ marginTop: '16px' }}>لا يوجد طلاب لتسجيل الحضور</p>
                        </div>
                    )}
                </div>
            )}

            {/* Memorization Tab */}
            {activeTab === 'memorization' && (
                <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <div style={{ width: '10px', height: '28px', background: 'var(--warning)', borderRadius: '4px' }}></div>
                            <h3 style={{ fontSize: '20px', fontWeight: 800, color: 'var(--text-primary)' }}>سجل الحفظ الجماعي</h3>
                        </div>
                        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                background: darkMode ? 'var(--bg-secondary)' : 'white',
                                padding: '4px 8px',
                                borderRadius: '12px',
                                border: '1px solid var(--border-light)',
                                boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
                            }}>
                                <input
                                    type="date"
                                    value={dailyReportDate}
                                    onChange={(e) => setDailyReportDate(e.target.value)}
                                    className="form-input"
                                    style={{
                                        border: 'none',
                                        background: 'transparent',
                                        fontSize: '14px',
                                        fontWeight: 600,
                                        color: 'var(--text-primary)',
                                        width: 'auto',
                                        padding: '4px'
                                    }}
                                />
                            </div>
                            <button
                                className="btn btn-secondary hover-shine"
                                onClick={generateDailyReport}
                                disabled={group.students.length === 0}
                                style={{ borderRadius: '12px', padding: '0 20px', display: 'flex', gap: '8px', alignItems: 'center' }}
                            >
                                <Printer size={18} />
                                <span>طباعة السجل</span>
                            </button>
                            <button
                                className="btn btn-primary"
                                onClick={() => setShowMemForm(!showMemForm)}
                                disabled={group.students.length === 0}
                                style={{ padding: '0 24px', borderRadius: '12px' }}
                            >
                                <Plus size={18} />
                                سجل حفظ جديد
                            </button>
                        </div>
                    </div>

                    {/* Add Memorization Form */}
                    {showMemForm && (
                        <div className="card glass-card fade-in" style={{
                            marginBottom: '32px',
                            padding: '0',
                            borderRadius: '8px',
                            overflow: 'hidden',
                            border: '1px solid var(--border-medium)',
                            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                            background: 'var(--bg-primary)'
                        }}>
                            <div style={{
                                background: 'linear-gradient(135deg, #065f46, #10b981)',
                                borderBottom: '4px solid #f59e0b',
                                padding: '12px 20px',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                color: '#fff',
                                fontWeight: 'bold',
                            }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <BookOpen size={18} />
                                    <span>{editingMemId ? 'تعديل تسجيل الحفظ' : 'إضافة تسجيل حفظ'}</span>
                                </div>
                                <span style={{ fontSize: '12px', background: 'rgba(255,255,255,0.2)', padding: '4px 8px', borderRadius: '4px' }}>
                                    {editingMemId ? 'تعديل' : 'إضافة'}
                                </span>
                            </div>

                            <div style={{ padding: '20px' }}>
                                {/* Row 0: Student */}
                                <div className="form-group" style={{ marginBottom: '16px' }}>
                                    <label className="form-label" style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>الطالب :</label>
                                    <SearchableSelect
                                        value={selectedStudent || ''}
                                        onChange={(val: string | number) => setSelectedStudent(Number(val))}
                                        options={group.students.map(sg => ({ value: sg.student.id, label: `${sg.student.firstName} ${sg.student.lastName}` }))}
                                        placeholder="-- اختر الطالب --"
                                        style={{ width: '100%', borderRadius: '6px' }}
                                    />
                                </div>

                                {selectedStudent && (
                                    <div style={{ marginBottom: '24px' }}>
                                        <h4 style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '12px', paddingBottom: '8px', borderBottom: '1px solid var(--border-light)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <BookOpen size={16} />
                                            خريطة الأحزاب للطالب
                                        </h4>
                                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: '8px' }}>
                                            {Array.from({ length: 60 }).map((_, i) => {
                                                const hizbNum = i + 1;
                                                const studentData = group.students.find(s => s.student.id === selectedStudent)?.student;
                                                const progress = studentData ? getHizbProgress(hizbNum, studentData.memorization) : { percentage: 0, isFullyCompleted: false, totalAyahs: 0, memorizedAyahs: 0 };
                                                const isCompleted = progress.isFullyCompleted || progress.percentage === 100;
                                                const hizbRange = formatHizbRange(hizbNum);

                                                return (
                                                    <div
                                                        key={hizbNum}
                                                        title={`الحزب ${hizbNum}\n${hizbRange}\nنسبة الحفظ: ${progress.percentage}%`}
                                                        onClick={() => {
                                                            const info = getHizbInfo(hizbNum);
                                                            if (info) {
                                                                setMemForm({
                                                                    ...memForm,
                                                                    surah: info.fromSurah,
                                                                    fromAyah: String(info.fromAyah),
                                                                    toSurah: info.toSurah,
                                                                    toAyah: String(info.toAyah),
                                                                    hizb: `الحزب ${hizbNum}`,
                                                                    toHizb: `الحزب ${hizbNum}`,
                                                                    isCompleted: false
                                                                });
                                                            }
                                                        }}
                                                        className="hover-shine"
                                                        style={{
                                                            padding: '8px 10px',
                                                            borderRadius: '8px',
                                                            background: isCompleted
                                                                ? 'var(--bg-tertiary)'
                                                                : 'var(--bg-primary)',
                                                            border: isCompleted
                                                                ? (darkMode ? '1px solid rgba(74, 222, 128, 0.4)' : '1px solid var(--border-light)')
                                                                : '1px solid var(--border-light)',
                                                            boxShadow: isCompleted
                                                                ? (darkMode ? 'inset 3px 0 0 #4ade80, 0 1px 2px rgba(0,0,0,0.02)' : 'inset 3px 0 0 #22c55e, 0 1px 2px rgba(0,0,0,0.02)')
                                                                : '0 1px 2px rgba(0,0,0,0.05)',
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
                                                            e.currentTarget.style.transform = 'translateY(-2px)';
                                                            e.currentTarget.style.boxShadow = isCompleted
                                                                ? (darkMode ? 'inset 3px 0 0 #4ade80, 0 4px 12px rgba(74, 222, 128, 0.15)' : 'inset 3px 0 0 #22c55e, 0 4px 12px rgba(34, 197, 94, 0.1)')
                                                                : '0 4px 8px rgba(0,0,0,0.05)'
                                                        }}
                                                        onMouseLeave={(e) => {
                                                            e.currentTarget.style.transform = 'translateY(0)';
                                                            e.currentTarget.style.boxShadow = isCompleted
                                                                ? (darkMode ? 'inset 3px 0 0 #4ade80, 0 1px 2px rgba(0,0,0,0.02)' : 'inset 3px 0 0 #22c55e, 0 1px 2px rgba(0,0,0,0.02)')
                                                                : '0 1px 2px rgba(0,0,0,0.02)'
                                                        }}
                                                    >
                                                        {progress.percentage > 0 && !isCompleted && (
                                                            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '4px', background: 'rgba(16, 185, 129, 0.1)', zIndex: 0, overflow: 'hidden', borderBottomLeftRadius: '8px', borderBottomRightRadius: '8px' }}>
                                                                <div style={{ height: '100%', width: `${progress.percentage}%`, background: '#10b981', transition: 'width 0.3s ease' }} />
                                                            </div>
                                                        )}
                                                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', marginBottom: '4px' }}>
                                                            <span style={{
                                                                fontWeight: 800,
                                                                fontSize: '12px',
                                                                color: isCompleted ? (darkMode ? '#4ade80' : '#15803d') : 'var(--text-primary)',
                                                                fontFamily: 'Cairo'
                                                            }}>
                                                                الحزب {hizbNum}
                                                            </span>
                                                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                                {progress.percentage > 0 && (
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
                                                            fontSize: '9px',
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
                                                );
                                            })}
                                        </div>
                                    </div>
                                )}

                                <div className="grid grid-2" style={{ gap: '20px', marginBottom: '16px' }}>
                                    <div className="form-group" style={{ margin: 0 }}>
                                        <label className="form-label" style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>التاريخ :</label>
                                        <input
                                            type="date"
                                            value={memForm.date}
                                            onChange={(e) => setMemForm({ ...memForm, date: e.target.value })}
                                            className="form-input"
                                            style={{
                                                width: '100%', padding: '10px 14px', borderRadius: '6px'
                                            }}
                                            required
                                        />
                                    </div>
                                    <div className="form-group" style={{ margin: 0 }}>
                                        <label className="form-label" style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>العلامة :</label>
                                        <select
                                            value={memForm.evaluation}
                                            onChange={(e) => setMemForm({ ...memForm, evaluation: e.target.value })}
                                            className="form-input"
                                            style={{
                                                width: '100%', padding: '10px 14px', borderRadius: '6px'
                                            }}
                                        >
                                            <option value="">-- اختر العلامة --</option>
                                            <option value="excellent">ممتاز</option>
                                            <option value="good">جيد جداً</option>
                                            <option value="acceptable">مقبول</option>
                                            <option value="weak">ضعيف</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="grid grid-4" style={{ gap: '16px', marginBottom: '16px', alignItems: 'end' }}>
                                    <div className="form-group" style={{ margin: 0 }}>
                                        <label className="form-label" style={{ fontSize: '13px', color: 'var(--text-secondary)', textAlign: 'center' }}>من سورة :</label>
                                        <select
                                            value={memForm.surah}
                                            onChange={(e) => {
                                                const surah = e.target.value
                                                const autoHizb = getHizbBySurah(surah)
                                                setMemForm({
                                                    ...memForm,
                                                    surah,
                                                    hizb: autoHizb ? `الحزب ${autoHizb}` : memForm.hizb
                                                })
                                            }}
                                            className="form-input"
                                            style={{
                                                width: '100%', padding: '10px 14px', borderRadius: '6px'
                                            }}
                                            required
                                        >
                                            <option value="">-- اختر --</option>
                                            {surahs.map((s, i) => <option key={i} value={s}>{s}</option>)}
                                        </select>
                                    </div>
                                    <div className="form-group" style={{ margin: 0 }}>
                                        <label className="form-label" style={{ fontSize: '13px', color: 'var(--text-secondary)', textAlign: 'center' }}>من آية :</label>
                                        <input
                                            type="number"
                                            value={memForm.fromAyah}
                                            onChange={(e) => setMemForm({ ...memForm, fromAyah: e.target.value })}
                                            className="form-input"
                                            style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', textAlign: 'center' }}
                                            placeholder="رقم"
                                        />
                                    </div>
                                    <div className="form-group" style={{ margin: 0 }}>
                                        <label className="form-label" style={{ fontSize: '13px', color: 'var(--text-secondary)', textAlign: 'center' }}>إلى سورة :</label>
                                        <select
                                            value={memForm.toSurah}
                                            onChange={(e) => {
                                                const toSurah = e.target.value
                                                const toHizb = getHizbBySurah(toSurah)
                                                setMemForm({
                                                    ...memForm,
                                                    toSurah,
                                                    toHizb: toHizb ? `الحزب ${toHizb}` : memForm.toHizb
                                                })
                                            }}
                                            className="form-input"
                                            style={{
                                                width: '100%', padding: '10px 14px', borderRadius: '6px'
                                            }}
                                        >
                                            <option value="">-- اختر --</option>
                                            {surahs.map((s, i) => <option key={i} value={s}>{s}</option>)}
                                        </select>
                                    </div>
                                    <div className="form-group" style={{ margin: 0 }}>
                                        <label className="form-label" style={{ fontSize: '13px', color: 'var(--text-secondary)', textAlign: 'center' }}>إلى آية :</label>
                                        <input
                                            type="number"
                                            value={memForm.toAyah}
                                            onChange={(e) => setMemForm({ ...memForm, toAyah: e.target.value })}
                                            className="form-input"
                                            style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', textAlign: 'center' }}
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
                                            value={memForm.pages}
                                            onChange={(e) => setMemForm({ ...memForm, pages: e.target.value })}
                                            className="form-input"
                                            style={{ width: '100%', padding: '10px 14px', borderRadius: '6px' }}
                                            placeholder="مثال: 0.5, 1, 2"
                                        />
                                    </div>
                                    <div className="form-group" style={{ margin: 0 }}>
                                        <label className="form-label" style={{ fontSize: '13px', color: 'var(--text-secondary)', textAlign: 'right' }}>ملاحظات :</label>
                                        <input
                                            type="text"
                                            value={memForm.notes}
                                            onChange={(e) => setMemForm({ ...memForm, notes: e.target.value })}
                                            className="form-input"
                                            style={{ width: '100%', padding: '10px 14px', borderRadius: '6px' }}
                                            placeholder="أي ملاحظات حول التسميع..."
                                        />
                                    </div>
                                </div>

                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '20px' }}>
                                    <input
                                        type="checkbox"
                                        id="isCompletedGroupMsg"
                                        checked={memForm.isCompleted}
                                        onChange={(e) => setMemForm({ ...memForm, isCompleted: e.target.checked })}
                                        style={{ width: '18px', height: '18px', accentColor: '#16a34a' }}
                                    />
                                    <label htmlFor="isCompletedGroupMsg" style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', cursor: 'pointer' }}>
                                        إتمام السورة
                                    </label>
                                </div>
                            </div>

                            <div style={{
                                background: 'var(--bg-secondary)', padding: '12px 20px', border: '1px solid var(--border-light)', borderTop: 'none',
                                borderRadius: '0 0 8px 8px', display: 'flex', justifyContent: 'center', gap: '12px'
                            }}>
                                <button type="button" onClick={editingMemId ? handleUpdateMem : handleAddMemorization} style={{
                                    background: 'var(--primary)', color: '#fff', border: 'none', padding: '10px 24px', borderRadius: '6px',
                                    fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px',
                                    boxShadow: '0 2px 6px rgba(16, 185, 129, 0.4)'
                                }} disabled={saving}>
                                    <Save size={16} />
                                    {saving ? 'جاري الحفظ...' : editingMemId ? 'حفظ التعديلات' : 'حفظ التغييرات'}
                                </button>
                                <button type="button" onClick={() => { setShowMemForm(false); setEditingMemId(null) }} className="btn btn-secondary" style={{
                                    padding: '10px 24px', borderRadius: '6px',
                                    fontWeight: 'bold', cursor: 'pointer', fontSize: '14px'
                                }}>
                                    إلغاء
                                </button>
                            </div>
                        </div>
                    )}

                    {filteredStudents.length > 0 ? (
                        <div className="card glass" style={{ padding: '0', borderRadius: '24px', overflow: 'hidden', marginTop: '16px', background: 'var(--bg-primary)' }}>
                            <table className="table" style={{ margin: 0 }}>
                                <thead style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-light)' }}>
                                    <tr>
                                        <th style={{ padding: '20px 24px' }}>#</th>
                                        <th>الطالب</th>
                                        <th>الحفظ الإجمالي</th>
                                        <th style={{ textAlign: 'center' }}>المقدار المحفوظ</th>
                                        <th style={{ textAlign: 'center' }}>الصفحات</th>
                                        <th style={{ textAlign: 'center' }}>الحالة</th>
                                        <th style={{ textAlign: 'center' }}>التقييم</th>
                                        <th>الملاحظات</th>
                                        <th>التاريخ</th>
                                        <th style={{ textAlign: 'center' }}>إجراءات</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredStudents
                                        .flatMap(sg => sg.student.memorization.map(m => ({ ...m, studentName: `${sg.student.firstName} ${sg.student.lastName}`, studentData: sg.student })))
                                        .filter(m => {
                                            const recordDate = new Date(m.createdAt).toISOString().split('T')[0]
                                            return recordDate === dailyReportDate
                                        })
                                        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
                                        .slice(0, 50)
                                        .map((record, index) => (
                                            <tr key={record.id} className="hover-shine">
                                                <td style={{ padding: '16px 24px', fontWeight: 800, color: 'var(--text-muted)' }}>
                                                    {String(index + 1).padStart(2, '0')}
                                                </td>
                                                <td style={{ fontWeight: 800, color: 'var(--text-primary)' }}>
                                                    {record.studentName}
                                                </td>
                                                <td>
                                                    {(() => {
                                                        const mems = record.studentData.memorization || [];
                                                        const baseAhzab = calculateCompletedAhzab(mems, []);
                                                        const ahzabSet = new Set(baseAhzab);
                                                        for (let i = 1; i <= 60; i++) {
                                                            if (!ahzabSet.has(i)) {
                                                                const prog = getHizbProgress(i, mems);
                                                                if (prog.percentage === 100) ahzabSet.add(i);
                                                            }
                                                        }
                                                        const totalAhzab = ahzabSet.size;
                                                        const percentage = Math.round((totalAhzab / 60) * 100);

                                                        const sortedMems = [...mems].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
                                                        const last = sortedMems[0];
                                                        const lastSurahBlock = last ? (
                                                            last.toSurah ? `${last.surah} ← ${last.toSurah}` : last.surah
                                                        ) : '-';
                                                        const lastAyahBlock = last ? (
                                                            last.toAyah ? `آية ${last.toAyah}` : (last.fromAyah ? `آية ${last.fromAyah}` : '')
                                                        ) : '';

                                                        return (
                                                            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                                                <span style={{ fontWeight: 800, color: 'var(--primary)', fontSize: '13px' }}>
                                                                    {totalAhzab} أحزاب ({percentage}%)
                                                                </span>
                                                                <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                                                                    آخر سورة: <span style={{ fontWeight: 600 }}>{lastSurahBlock} {lastAyahBlock ? `(${lastAyahBlock})` : ''}</span>
                                                                </span>
                                                            </div>
                                                        );
                                                    })()}
                                                </td>
                                                <td style={{ textAlign: 'center' }}>
                                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'center' }}>
                                                        <div style={{ background: 'var(--bg-secondary)', padding: '6px 16px', borderRadius: '12px', fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)', border: '1px solid var(--border-light)' }}>
                                                            {record.surah} {record.fromAyah ? `الآية ${record.fromAyah}` : ''}
                                                        </div>
                                                        {(record.toSurah || record.toAyah) && (
                                                            <div style={{ background: 'var(--bg-secondary)', padding: '6px 16px', borderRadius: '12px', fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)', border: '1px solid var(--border-light)' }}>
                                                                {record.toSurah || record.surah} {record.toAyah ? `الآية ${record.toAyah}` : ''}
                                                            </div>
                                                        )}
                                                    </div>
                                                </td>
                                                <td style={{ textAlign: 'center', fontWeight: 700 }}>
                                                    {record.pages ? (
                                                        <span style={{ background: 'var(--bg-secondary)', padding: '4px 10px', borderRadius: '8px', border: '1px solid var(--border-light)' }}>{record.pages}</span>
                                                    ) : '-'}
                                                </td>
                                                <td style={{ textAlign: 'center' }}>
                                                    {(() => {
                                                        let isCompleted = record.isCompleted;
                                                        let statusText = isCompleted ? 'مكتمل' : 'جاري';

                                                        if (!isCompleted && record.hizb && record.studentData) {
                                                            const match = record.hizb.match(/\d+/);
                                                            if (match) {
                                                                const hizbNum = parseInt(match[0]);
                                                                const progress = getHizbProgress(hizbNum, record.studentData.memorization || []);

                                                                if (progress.percentage === 100 || progress.isFullyCompleted) {
                                                                    isCompleted = true;
                                                                    statusText = 'مكتمل';
                                                                } else if (progress.percentage > 0) {
                                                                    statusText = `جاري (${progress.percentage}%)`;
                                                                }
                                                            }
                                                        }

                                                        return isCompleted ? (
                                                            <span className="badge badge-success" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', padding: '6px 12px' }}>
                                                                <CheckCircle size={12} /> {statusText}
                                                            </span>
                                                        ) : (
                                                            <span className="badge badge-warning" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', padding: '6px 12px' }}>
                                                                <Clock size={12} /> {statusText}
                                                            </span>
                                                        );
                                                    })()}
                                                </td>
                                                <td style={{ textAlign: 'center' }}>
                                                    {record.evaluation && (
                                                        <span className={`badge badge-${getEvaluationBadge(record.evaluation)}`} style={{ padding: '6px 12px' }}>
                                                            {getEvaluationLabel(record.evaluation)}
                                                        </span>
                                                    )}
                                                </td>
                                                <td style={{ fontSize: '13px', color: 'var(--text-muted)', maxWidth: '150px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                                    {record.notes || '-'}
                                                </td>
                                                <td style={{ whiteSpace: 'nowrap', fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>
                                                    {(record as any).date ? new Date((record as any).date).toLocaleDateString('ar-DZ') : new Date(record.createdAt).toLocaleDateString('ar-DZ')}
                                                </td>
                                                <td style={{ textAlign: 'center' }}>
                                                    <div style={{ display: 'flex', gap: '6px', justifyContent: 'center', alignItems: 'center' }}>
                                                        {deletingMemId === record.id ? (
                                                            <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                                                                <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--status-overdue-text)' }}>حذف؟</span>
                                                                <button onClick={() => handleDeleteMem(record.id)}
                                                                    style={{ background: 'var(--status-overdue-bg)', color: 'var(--status-overdue-text)', border: 'none', padding: '4px 8px', borderRadius: '6px', cursor: 'pointer', fontSize: '11px', fontWeight: 800 }}>نعم</button>
                                                                <button onClick={() => setDeletingMemId(null)}
                                                                    style={{ background: 'var(--bg-secondary)', color: 'var(--text-secondary)', border: '1px solid var(--border-medium)', padding: '4px 8px', borderRadius: '6px', cursor: 'pointer', fontSize: '11px', fontWeight: 800 }}>لا</button>
                                                            </div>
                                                        ) : (
                                                            <>
                                                                <button
                                                                    onClick={() => openEditMemModal(record)}
                                                                    style={{ background: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6', border: '1px solid rgba(59, 130, 246, 0.2)', padding: '6px', borderRadius: '8px', cursor: 'pointer' }}
                                                                    title="تعديل"
                                                                >
                                                                    <Edit size={15} />
                                                                </button>
                                                                <button
                                                                    onClick={() => setDeletingMemId(record.id)}
                                                                    style={{ background: 'var(--status-overdue-bg)', color: 'var(--status-overdue-text)', border: '1px solid var(--status-overdue-text)', padding: '6px', borderRadius: '8px', cursor: 'pointer' }}
                                                                    title="حذف"
                                                                >
                                                                    <Trash2 size={15} />
                                                                </button>
                                                            </>
                                                        )}
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <div className="empty-state" style={{ padding: '60px 0' }}>
                            <BookOpen size={48} style={{ color: 'var(--text-muted)' }} />
                            <p className="empty-state-title" style={{ marginTop: '16px' }}>لا يوجد طلاب لعرض سجلات الحفظ</p>
                        </div>
                    )}
                </div>
            )}

            {/* Reviews Tab */}
            {
                activeTab === 'reviews' && (() => {
                    const today = new Date();
                    today.setHours(0, 0, 0, 0);
                    const todayEnd = new Date(today);
                    todayEnd.setHours(23, 59, 59, 999);

                    // Flatten all reviews from all students
                    const allSessionsFlat = filteredStudents.flatMap(sg =>
                        (sg.student.reviewSessions || []).map((r: any) => ({
                            ...r,
                            studentId: sg.student.id,
                            studentName: `${sg.student.firstName} ${sg.student.lastName}`
                        }))
                    );

                    const allReviews = allSessionsFlat.filter((r: any) => !r.isCompleted);
                    const completedReviews = allSessionsFlat.filter((r: any) => r.isCompleted)
                        .sort((a: any, b: any) => new Date(b.scheduledFor).getTime() - new Date(a.scheduledFor).getTime());

                    const getStatus = (r: any) => {
                        const d = new Date(r.scheduledFor);
                        if (d < today) return 'overdue';
                        if (d >= today && d <= todayEnd) return 'today';
                        return 'upcoming';
                    };

                    const filtered = reviewDateFilter === 'all' ? allReviews :
                        allReviews.filter((r: any) => getStatus(r) === reviewDateFilter);

                    const sorted = [...filtered].sort((a: any, b: any) =>
                        new Date(a.scheduledFor).getTime() - new Date(b.scheduledFor).getTime()
                    );

                    const overdueCount = allReviews.filter((r: any) => getStatus(r) === 'overdue').length;
                    const todayCount = allReviews.filter((r: any) => getStatus(r) === 'today').length;
                    const upcomingCount = allReviews.filter((r: any) => getStatus(r) === 'upcoming').length;

                    async function handleAddGroupReview() {
                        if (!reviewSelectedStudent || !reviewForm.surah || !reviewForm.scheduledFor) return;
                        setSaving(true);
                        try {
                            await createReviewSession({
                                studentId: reviewSelectedStudent,
                                surah: reviewForm.surah,
                                toSurah: reviewForm.toSurah || undefined,
                                fromAyah: reviewForm.fromAyah ? Number(reviewForm.fromAyah) : undefined,
                                toAyah: reviewForm.toAyah ? Number(reviewForm.toAyah) : undefined,
                                hizb: reviewForm.hizb || undefined,
                                toHizb: reviewForm.toHizb || undefined,
                                scheduledFor: new Date(reviewForm.scheduledFor),
                                notes: reviewForm.notes || undefined
                            });
                            setShowReviewForm(false);
                            setReviewForm({ surah: '', toSurah: '', fromAyah: '', toAyah: '', hizb: '', toHizb: '', scheduledFor: new Date().toISOString().split('T')[0], notes: '' });
                            loadGroup();
                        } catch (error) {
                            console.error('Error creating review:', error);
                        } finally {
                            setSaving(false);
                        }
                    }


                    async function handleDeleteGroupReview(reviewId: number) {
                        setDeletingReview(null);
                        try {
                            await deleteReviewSession(reviewId);
                            loadGroup();
                        } catch (error) {
                            console.error('Error deleting review:', error);
                        }
                    }

                    return (
                        <div>
                            {/* Header + Filter + Add */}
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px', flexWrap: 'wrap', gap: '16px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <div style={{ width: '10px', height: '28px', background: 'var(--gold)', borderRadius: '4px' }}></div>
                                    <h3 style={{ fontSize: '20px', fontWeight: 800, color: 'var(--text-primary)' }}>المراجعة الجماعية المبرمجة</h3>
                                </div>
                                <button
                                    className="btn btn-primary"
                                    style={{ padding: '10px 20px', borderRadius: '14px' }}
                                    onClick={() => setShowReviewForm(!showReviewForm)}
                                >
                                    <Plus size={18} />
                                    إضافة مراجعة
                                </button>
                            </div>

                            {/* Filter Chips */}
                            <div style={{ display: 'flex', gap: '10px', marginBottom: '24px', flexWrap: 'wrap' }}>
                                <button
                                    className={`btn ${reviewDateFilter === 'all' ? 'btn-primary' : 'btn-secondary'}`}
                                    style={{ padding: '8px 18px', borderRadius: '12px', fontSize: '13px' }}
                                    onClick={() => setReviewDateFilter('all')}
                                >
                                    الكل ({allReviews.length})
                                </button>
                                <button
                                    className={`btn ${reviewDateFilter === 'overdue' ? 'btn-primary' : 'btn-secondary'}`}
                                    style={{ padding: '8px 18px', borderRadius: '12px', fontSize: '13px', color: reviewDateFilter !== 'overdue' ? 'var(--status-overdue-text)' : undefined }}
                                    onClick={() => setReviewDateFilter('overdue')}
                                >
                                    متأخرة ({overdueCount})
                                </button>
                                <button
                                    className={`btn ${reviewDateFilter === 'today' ? 'btn-primary' : 'btn-secondary'}`}
                                    style={{ padding: '8px 18px', borderRadius: '12px', fontSize: '13px', color: reviewDateFilter !== 'today' ? 'var(--status-today-text)' : undefined }}
                                    onClick={() => setReviewDateFilter('today')}
                                >
                                    اليوم ({todayCount})
                                </button>
                                <button
                                    className={`btn ${reviewDateFilter === 'upcoming' ? 'btn-primary' : 'btn-secondary'}`}
                                    style={{ padding: '8px 18px', borderRadius: '12px', fontSize: '13px', color: reviewDateFilter !== 'upcoming' ? 'var(--status-upcoming-text)' : undefined }}
                                    onClick={() => setReviewDateFilter('upcoming')}
                                >
                                    قادمة ({upcomingCount})
                                </button>
                                <button
                                    className={`btn ${showCompletedReviews ? 'btn-primary' : 'btn-secondary'}`}
                                    style={{ padding: '8px 18px', borderRadius: '12px', fontSize: '13px', color: !showCompletedReviews ? '#10b981' : undefined }}
                                    onClick={() => setShowCompletedReviews(!showCompletedReviews)}
                                >
                                    المكتملة ({completedReviews.length})
                                </button>
                            </div>

                            {/* Add Review Form */}
                            {showReviewForm && (
                                <div className="card glass fade-in" style={{ padding: '28px', borderRadius: '20px', marginBottom: '24px', border: '1.5px dashed var(--primary-light)' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                                        <h4 style={{ fontSize: '18px', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <Plus size={18} style={{ color: 'var(--primary)' }} />
                                            إضافة مراجعة جديدة
                                        </h4>
                                        <button onClick={() => setShowReviewForm(false)} style={{ color: 'var(--text-muted)', border: 'none', background: 'none', cursor: 'pointer', fontSize: '20px' }}>✕</button>
                                    </div>
                                    <div className="grid grid-2" style={{ marginBottom: '16px', gap: '16px' }}>
                                        <div className="form-group" style={{ margin: 0 }}>
                                            <label className="form-label" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>الطالب *</label>
                                            <select value={reviewSelectedStudent || ''} onChange={(e) => setReviewSelectedStudent(Number(e.target.value))} className="form-input" style={{ borderRadius: '12px' }} required>
                                                <option value="">-- اختر الطالب --</option>
                                                {filteredStudents.map(sg => (
                                                    <option key={sg.student.id} value={sg.student.id}>{sg.student.firstName} {sg.student.lastName}</option>
                                                ))}
                                            </select>
                                        </div>
                                        <div className="form-group" style={{ margin: 0 }}>
                                            <label className="form-label" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>تاريخ المراجعة *</label>
                                            <input type="date" value={reviewForm.scheduledFor} onChange={(e) => setReviewForm(p => ({ ...p, scheduledFor: e.target.value }))} className="form-input" style={{ borderRadius: '12px' }} required />
                                        </div>
                                    </div>
                                    <div className="grid grid-2" style={{ marginBottom: '16px', gap: '16px' }}>
                                        <div className="form-group" style={{ margin: 0 }}>
                                            <label className="form-label" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>من سورة *</label>
                                            <select value={reviewForm.surah} onChange={(e) => {
                                                const val = e.target.value;
                                                const autoHizb = val ? getHizbBySurah(val) : null;
                                                setReviewForm(p => ({ ...p, surah: val, hizb: autoHizb ? `الحزب ${autoHizb}` : p.hizb }));
                                            }} className="form-input" style={{ borderRadius: '12px' }} required>
                                                <option value="">-- اختر السورة --</option>
                                                {surahNames.map(s => <option key={s} value={s}>{s}</option>)}
                                            </select>
                                        </div>
                                        <div className="form-group" style={{ margin: 0 }}>
                                            <label className="form-label" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>إلى سورة</label>
                                            <select value={reviewForm.toSurah} onChange={(e) => setReviewForm(p => ({ ...p, toSurah: e.target.value }))} className="form-input" style={{ borderRadius: '12px' }}>
                                                <option value="">-- اختياري --</option>
                                                {surahNames.map(s => <option key={s} value={s}>{s}</option>)}
                                            </select>
                                        </div>
                                    </div>
                                    <div className="grid grid-2" style={{ marginBottom: '16px', gap: '16px' }}>
                                        <div className="form-group" style={{ margin: 0 }}>
                                            <label className="form-label" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>من آية</label>
                                            <input type="number" value={reviewForm.fromAyah} onChange={(e) => setReviewForm(p => ({ ...p, fromAyah: e.target.value }))} className="form-input" style={{ borderRadius: '12px' }} min="1" />
                                        </div>
                                        <div className="form-group" style={{ margin: 0 }}>
                                            <label className="form-label" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>إلى آية</label>
                                            <input type="number" value={reviewForm.toAyah} onChange={(e) => setReviewForm(p => ({ ...p, toAyah: e.target.value }))} className="form-input" style={{ borderRadius: '12px' }} min="1" />
                                        </div>
                                    </div>
                                    <div className="form-group" style={{ margin: '0 0 16px 0' }}>
                                        <label className="form-label" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>ملاحظات</label>
                                        <input type="text" value={reviewForm.notes} onChange={(e) => setReviewForm(p => ({ ...p, notes: e.target.value }))} className="form-input" style={{ borderRadius: '12px' }} placeholder="ملاحظات إضافية..." />
                                    </div>
                                    <div style={{ display: 'flex', gap: '12px' }}>
                                        <button className="btn btn-primary" style={{ padding: '12px 32px', borderRadius: '14px' }} onClick={handleAddGroupReview} disabled={saving || !reviewForm.surah || !reviewSelectedStudent}>
                                            {saving ? 'جاري الحفظ...' : 'إضافة المراجعة'}
                                        </button>
                                        <button className="btn btn-secondary" style={{ padding: '12px 24px', borderRadius: '14px' }} onClick={() => setShowReviewForm(false)}>إلغاء</button>
                                    </div>
                                </div>
                            )}

                            {/* Reviews Table */}
                            {sorted.length > 0 ? (
                                <div className="card glass" style={{ borderRadius: '20px', overflow: 'hidden' }}>
                                    <div className="table-responsive">
                                        <table className="table" style={{ margin: 0 }}>
                                            <thead style={{ background: 'var(--bg-secondary)' }}>
                                                <tr>
                                                    <th style={{ padding: '20px 24px' }}>#</th>
                                                    <th>الطالب</th>
                                                    <th style={{ textAlign: 'center' }}>المقدار</th>
                                                    <th style={{ textAlign: 'center' }}>الموعد</th>
                                                    <th style={{ textAlign: 'center' }}>الحالة</th>
                                                    <th style={{ textAlign: 'center' }}>إجراءات</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {sorted.map((review: any, index: number) => {
                                                    const status = getStatus(review);
                                                    const statusColors: any = {
                                                        overdue: { className: 'status-overdue', label: 'متأخرة' },
                                                        today: { className: 'status-today', label: 'اليوم' },
                                                        upcoming: { className: 'status-upcoming', label: 'قادمة' }
                                                    };
                                                    const s = statusColors[status];

                                                    return (
                                                        <tr key={review.id} className="hover-shine">
                                                            <td style={{ padding: '16px 24px', fontWeight: 800, color: 'var(--text-muted)' }}>
                                                                {String(index + 1).padStart(2, '0')}
                                                            </td>
                                                            <td style={{ fontWeight: 800, color: 'var(--text-primary)' }}>
                                                                {review.studentName}
                                                            </td>
                                                            <td style={{ textAlign: 'center' }}>
                                                                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', alignItems: 'center' }}>
                                                                    <div style={{ background: 'var(--bg-tertiary)', padding: '5px 14px', borderRadius: '10px', fontSize: '12px', fontWeight: 600, color: 'var(--text-primary)' }}>
                                                                        {review.surah} {review.fromAyah ? `الآية ${review.fromAyah}` : ''}
                                                                    </div>
                                                                    {(review.toSurah || review.toAyah) && (
                                                                        <div style={{ background: 'var(--bg-secondary)', padding: '5px 14px', borderRadius: '10px', fontSize: '12px', fontWeight: 600, color: 'var(--text-primary)' }}>
                                                                            {review.toSurah || review.surah} {review.toAyah ? `الآية ${review.toAyah}` : ''}
                                                                        </div>
                                                                    )}
                                                                </div>
                                                            </td>
                                                            <td style={{ textAlign: 'center', fontWeight: 700, fontSize: '13px' }}>
                                                                {new Date(review.scheduledFor).toLocaleDateString('ar-DZ')}
                                                            </td>
                                                            <td style={{ textAlign: 'center' }}>
                                                                <span className={`status-badge ${s.className}`}>
                                                                    {s.label}
                                                                </span>
                                                            </td>
                                                            <td style={{ textAlign: 'center' }}>
                                                                <div style={{ display: 'flex', gap: '6px', justifyContent: 'center', alignItems: 'center' }}>
                                                                    {completingReview === review.id ? (
                                                                        <div className="loader" style={{ width: '20px', height: '20px' }} />
                                                                    ) : deletingReview === review.id ? (
                                                                        <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                                                                            <span style={{ fontSize: '11px', fontWeight: 700, color: '#ef4444' }}>حذف؟</span>
                                                                            <button onClick={() => handleDeleteGroupReview(review.id)}
                                                                                style={{ background: 'var(--status-overdue-bg)', color: 'var(--status-overdue-text)', border: 'none', padding: '4px 8px', borderRadius: '6px', cursor: 'pointer', fontSize: '11px', fontWeight: 800 }}>نعم</button>
                                                                            <button onClick={() => setDeletingReview(null)}
                                                                                style={{ background: 'var(--bg-secondary)', color: 'var(--text-secondary)', border: 'none', padding: '4px 8px', borderRadius: '6px', cursor: 'pointer', fontSize: '11px', fontWeight: 800 }}>لا</button>
                                                                        </div>
                                                                    ) : (
                                                                        <>
                                                                            <button
                                                                                onClick={() => openCompleteModal(review)}
                                                                                style={{ background: 'var(--status-success-bg)', color: 'var(--status-success-text)', border: 'none', padding: '6px', borderRadius: '8px', cursor: 'pointer' }}
                                                                                title="إتمام المراجعة"
                                                                            >
                                                                                <CheckCircle size={16} />
                                                                            </button>
                                                                            <button
                                                                                onClick={() => setDeletingReview(review.id)}
                                                                                style={{ background: 'var(--status-overdue-bg)', color: 'var(--status-overdue-text)', border: 'none', padding: '6px', borderRadius: '8px', cursor: 'pointer' }}
                                                                                title="حذف"
                                                                            >
                                                                                <Trash2 size={16} />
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
                                </div>
                            ) : (
                                <div className="empty-state" style={{ padding: '60px 0' }}>
                                    <RefreshCw size={48} style={{ color: 'var(--text-muted)' }} />
                                    <p className="empty-state-title" style={{ marginTop: '16px' }}>لا توجد مراجعات {reviewDateFilter !== 'all' ? 'بهذا الفلتر' : 'مبرمجة'}</p>
                                    <p className="empty-state-text">اضغط على "إضافة مراجعة" لبرمجة جلسة مراجعة لأحد الطلاب</p>
                                </div>
                            )}

                        </div>
                    );
                })()
            }

            {/* Complete Review Evaluation Modal */}
            {
                showCompleteModal && (
                    <div style={{
                        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                        backgroundColor: 'rgba(0,0,0,0.8)', display: 'flex',
                        alignItems: 'center', justifyContent: 'center', zIndex: 1000,
                        padding: 'var(--spacing-lg)', backdropFilter: 'blur(4px)'
                    }}>
                        <div className="card glass" style={{
                            maxWidth: '500px', width: '100%', maxHeight: '90vh', overflowY: 'auto',
                            padding: '32px', borderRadius: '24px',
                            background: 'var(--bg-primary)'
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                                <h3 style={{ fontSize: '22px', fontWeight: 800, color: 'var(--text-primary)', textAlign: 'center', flex: 1 }}>
                                    {editingCompletedReview ? 'تعديل المراجعة' : 'تقييم المراجعة'}
                                </h3>
                                <button onClick={() => { setShowCompleteModal(false); setEditingCompletedReview(false) }} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: '4px' }}>
                                    <X size={22} />
                                </button>
                            </div>

                            {/* Surah Fields */}
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                                <div>
                                    <label style={{ display: 'block', fontSize: '14px', fontWeight: 700, marginBottom: '8px', color: 'var(--text-primary)', textAlign: 'center' }}>من سورة</label>
                                    <select className="form-input" value={completeForm.surah}
                                        onChange={e => setCompleteForm(f => ({ ...f, surah: e.target.value }))}
                                        style={{ textAlign: 'center' }}>
                                        <option value="">اختر السورة</option>
                                        {surahNames.map((s, i) => <option key={i} value={s}>{s}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '14px', fontWeight: 700, marginBottom: '8px', color: 'var(--text-primary)', textAlign: 'center' }}>إلى سورة</label>
                                    <select className="form-input" value={completeForm.toSurah}
                                        onChange={e => setCompleteForm(f => ({ ...f, toSurah: e.target.value }))}
                                        style={{ textAlign: 'center' }}>
                                        <option value="">اختر السورة</option>
                                        {surahNames.map((s, i) => <option key={i} value={s}>{s}</option>)}
                                    </select>
                                </div>
                            </div>

                            {/* Ayah Fields */}
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                                <div>
                                    <label style={{ display: 'block', fontSize: '14px', fontWeight: 700, marginBottom: '8px', color: 'var(--text-primary)', textAlign: 'center' }}>من آية</label>
                                    <input type="number" className="form-input" placeholder="1"
                                        value={completeForm.fromAyah}
                                        onChange={e => setCompleteForm(f => ({ ...f, fromAyah: e.target.value }))}
                                        style={{ textAlign: 'center' }} min="1" />
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '14px', fontWeight: 700, marginBottom: '8px', color: 'var(--text-primary)', textAlign: 'center' }}>إلى آية</label>
                                    <input type="number" className="form-input" placeholder="6"
                                        value={completeForm.toAyah}
                                        onChange={e => setCompleteForm(f => ({ ...f, toAyah: e.target.value }))}
                                        style={{ textAlign: 'center' }} min="1" />
                                </div>
                            </div>

                            {/* Hizb Fields */}
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
                                <div>
                                    <label style={{ display: 'block', fontSize: '14px', fontWeight: 700, marginBottom: '8px', color: 'var(--text-primary)', textAlign: 'center' }}>من الحزب</label>
                                    <input type="text" className="form-input" placeholder="الحزب 60"
                                        value={completeForm.hizb}
                                        onChange={e => setCompleteForm(f => ({ ...f, hizb: e.target.value }))}
                                        style={{ textAlign: 'center' }} />
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '14px', fontWeight: 700, marginBottom: '8px', color: 'var(--text-primary)', textAlign: 'center' }}>إلى الحزب</label>
                                    <input type="text" className="form-input" placeholder="مثلا: 2"
                                        value={completeForm.toHizb}
                                        onChange={e => setCompleteForm(f => ({ ...f, toHizb: e.target.value }))}
                                        style={{ textAlign: 'center' }} />
                                </div>
                            </div>

                            {/* Star Rating */}
                            <div style={{ marginBottom: '24px', textAlign: 'center' }}>
                                <label style={{ display: 'block', fontSize: '14px', fontWeight: 700, marginBottom: '12px', color: 'var(--text-primary)' }}>الجودة (1-5 نجوم)</label>
                                <div style={{ display: 'flex', justifyContent: 'center', gap: '8px' }}>
                                    {[1, 2, 3, 4, 5].map(star => (
                                        <button key={star}
                                            onClick={() => setCompleteForm(f => ({ ...f, quality: star }))}
                                            style={{
                                                background: 'none', border: 'none', cursor: 'pointer',
                                                fontSize: '40px', lineHeight: 1, padding: '4px',
                                                color: star <= completeForm.quality ? '#f59e0b' : '#d1d5db',
                                                transition: 'transform 0.15s ease, color 0.15s ease',
                                                transform: star <= completeForm.quality ? 'scale(1.1)' : 'scale(1)'
                                            }}
                                        >★</button>
                                    ))}
                                </div>
                            </div>

                            {/* Notes */}
                            <div style={{ marginBottom: '24px' }}>
                                <label style={{ display: 'block', fontSize: '14px', fontWeight: 700, marginBottom: '8px', color: 'var(--text-primary)', textAlign: 'center' }}>ملاحظات حول المراجعة</label>
                                <textarea className="form-input" rows={3}
                                    placeholder="أضف ملاحظاتك هنا..."
                                    value={completeForm.notes}
                                    onChange={e => setCompleteForm(f => ({ ...f, notes: e.target.value }))}
                                    style={{ resize: 'vertical' }} />
                            </div>

                            {/* Actions */}
                            <div style={{ display: 'flex', gap: '12px' }}>
                                <button
                                    className="btn btn-primary premium-submit"
                                    onClick={editingCompletedReview ? handleSaveEditReview : handleCompleteGroupReview}
                                    disabled={saving}
                                    style={{ flex: 1, height: '48px', borderRadius: '12px' }}
                                >
                                    <CheckCircle size={18} />
                                    {saving ? 'جاري الحفظ...' : editingCompletedReview ? 'حفظ التعديلات' : 'إتمام وحفظ التقييم'}
                                </button>
                                <button
                                    className="btn btn-secondary"
                                    onClick={() => { setShowCompleteModal(false); setEditingCompletedReview(false) }}
                                    disabled={saving}
                                    style={{ height: '48px', padding: '0 24px', borderRadius: '12px' }}
                                >
                                    إلغاء
                                </button>
                            </div>
                        </div>
                    </div>
                )
            }

            {/* Completed Reviews Log Modal */}
            {
                showCompletedReviews && (() => {
                    const allSessionsFlat = filteredStudents.flatMap(sg =>
                        (sg.student.reviewSessions || []).map((r: any) => ({
                            ...r,
                            studentId: sg.student.id,
                            studentName: `${sg.student.firstName} ${sg.student.lastName}`
                        }))
                    );
                    const completedReviews = allSessionsFlat.filter((r: any) => r.isCompleted)
                        .sort((a: any, b: any) => new Date(b.scheduledFor).getTime() - new Date(a.scheduledFor).getTime());

                    // Apply filters
                    const filteredCompleted = completedReviews.filter((r: any) => {
                        const d = new Date(r.scheduledFor);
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
                        if (completedFilterStudent) {
                            if (!r.studentName.toLowerCase().includes(completedFilterStudent.toLowerCase())) return false;
                        }
                        return true;
                    });

                    const qualityLabels: any = { 1: 'ضعيف', 2: 'مقبول', 3: 'متوسط', 4: 'جيد', 5: 'ممتاز' };
                    const qualityColors: any = {
                        1: { bg: '#fef2f2', color: '#ef4444' },
                        2: { bg: '#fef2f2', color: '#f97316' },
                        3: { bg: '#fff7ed', color: '#ea580c' },
                        4: { bg: '#ecfdf5', color: '#059669' },
                        5: { bg: '#ecfdf5', color: '#10b981' }
                    };

                    return (
                        <div style={{
                            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                            backgroundColor: 'rgba(0,0,0,0.8)', display: 'flex',
                            alignItems: 'center', justifyContent: 'center', zIndex: 1000,
                            padding: '24px', backdropFilter: 'blur(4px)'
                        }}>
                            <div className="card glass" style={{
                                maxWidth: '900px', width: '100%', maxHeight: '90vh',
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
                                        <button onClick={() => setShowCompletedReviews(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: '4px' }}>
                                            <X size={22} />
                                        </button>
                                    </div>

                                    {/* Filters */}
                                    <div style={{ display: 'flex', gap: '12px', marginBottom: '20px', flexWrap: 'wrap', alignItems: 'flex-end' }}>
                                        <div style={{ flex: '1', minWidth: '180px' }}>
                                            <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, marginBottom: '6px', color: 'var(--text-muted)' }}>بحث عن طالب</label>
                                            <div style={{ position: 'relative' }}>
                                                <Search size={16} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                                                <input
                                                    type="text"
                                                    className="form-input"
                                                    placeholder="اسم الطالب..."
                                                    value={completedFilterStudent}
                                                    onChange={e => setCompletedFilterStudent(e.target.value)}
                                                    style={{ paddingRight: '36px', borderRadius: '12px', height: '40px' }}
                                                />
                                            </div>
                                        </div>
                                        <div style={{ minWidth: '140px' }}>
                                            <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, marginBottom: '6px', color: 'var(--text-muted)' }}>من تاريخ</label>
                                            <input
                                                type="date"
                                                className="form-input"
                                                value={completedFilterDate}
                                                onChange={e => setCompletedFilterDate(e.target.value)}
                                                style={{ borderRadius: '12px', height: '40px' }}
                                            />
                                        </div>
                                        <div style={{ minWidth: '140px' }}>
                                            <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, marginBottom: '6px', color: 'var(--text-muted)' }}>إلى تاريخ</label>
                                            <input
                                                type="date"
                                                className="form-input"
                                                value={completedFilterDateTo}
                                                onChange={e => setCompletedFilterDateTo(e.target.value)}
                                                style={{ borderRadius: '12px', height: '40px' }}
                                            />
                                        </div>
                                        {(completedFilterDate || completedFilterDateTo || completedFilterStudent) && (
                                            <button
                                                className="btn btn-secondary"
                                                onClick={() => { setCompletedFilterDate(''); setCompletedFilterDateTo(''); setCompletedFilterStudent('') }}
                                                style={{ height: '40px', padding: '0 16px', borderRadius: '12px', fontSize: '12px', fontWeight: 700 }}
                                            >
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
                                                <thead style={{ background: 'var(--bg-secondary)' }}>
                                                    <tr>
                                                        <th style={{ padding: '14px 20px' }}>#</th>
                                                        <th>الطالب</th>
                                                        <th style={{ textAlign: 'center' }}>المقدار</th>
                                                        <th style={{ textAlign: 'center' }}>التاريخ</th>
                                                        <th style={{ textAlign: 'center' }}>التقييم</th>
                                                        <th style={{ textAlign: 'center' }}>إجراءات</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {filteredCompleted.map((review: any, index: number) => {
                                                        const qc = qualityColors[review.quality] || qualityColors[5];
                                                        return (
                                                            <tr key={review.id} className="hover-shine">
                                                                <td style={{ padding: '12px 20px', fontWeight: 800, color: 'var(--text-muted)' }}>
                                                                    {String(index + 1).padStart(2, '0')}
                                                                </td>
                                                                <td style={{ fontWeight: 800, color: 'var(--text-primary)' }}>
                                                                    {review.studentName}
                                                                </td>
                                                                <td style={{ textAlign: 'center' }}>
                                                                    <span style={{ background: 'var(--bg-secondary)', padding: '4px 12px', borderRadius: '10px', fontSize: '12px', fontWeight: 600, color: 'var(--text-primary)' }}>
                                                                        {review.surah} {review.fromAyah ? `الآية ${review.fromAyah}` : ''}
                                                                        {review.toSurah ? ` → ${review.toSurah}` : ''}
                                                                        {review.toAyah ? ` الآية ${review.toAyah}` : ''}
                                                                    </span>
                                                                </td>
                                                                <td style={{ textAlign: 'center', fontWeight: 700, fontSize: '13px' }}>
                                                                    {new Date(review.scheduledFor).toLocaleDateString('ar-DZ')}
                                                                </td>
                                                                <td style={{ textAlign: 'center' }}>
                                                                    <span style={{ background: qc.bg, color: qc.color, padding: '5px 14px', borderRadius: '10px', fontSize: '12px', fontWeight: 800 }}>
                                                                        {'★'.repeat(review.quality || 0)} {qualityLabels[review.quality] || '-'}
                                                                    </span>
                                                                </td>
                                                                <td style={{ textAlign: 'center' }}>
                                                                    <div style={{ display: 'flex', gap: '6px', justifyContent: 'center', alignItems: 'center' }}>
                                                                        {deletingReview === review.id ? (
                                                                            <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                                                                                <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--status-overdue-text)' }}>حذف؟</span>
                                                                                <button onClick={() => { setDeletingReview(null); deleteReviewSession(review.id).then(() => loadGroup()) }}
                                                                                    style={{ background: 'var(--status-overdue-bg)', color: 'var(--status-overdue-text)', border: 'none', padding: '4px 8px', borderRadius: '6px', cursor: 'pointer', fontSize: '11px', fontWeight: 800 }}>نعم</button>
                                                                                <button onClick={() => setDeletingReview(null)}
                                                                                    style={{ background: 'var(--bg-secondary)', color: 'var(--text-secondary)', border: 'none', padding: '4px 8px', borderRadius: '6px', cursor: 'pointer', fontSize: '11px', fontWeight: 800 }}>لا</button>
                                                                            </div>
                                                                        ) : (
                                                                            <>
                                                                                <button
                                                                                    onClick={() => openEditCompletedModal(review)}
                                                                                    style={{ background: 'var(--status-upcoming-bg)', color: 'var(--status-upcoming-text)', border: 'none', padding: '6px', borderRadius: '8px', cursor: 'pointer' }}
                                                                                    title="تعديل"
                                                                                >
                                                                                    <Edit size={15} />
                                                                                </button>
                                                                                <button
                                                                                    onClick={() => setDeletingReview(review.id)}
                                                                                    style={{ background: 'var(--status-overdue-bg)', color: 'var(--status-overdue-text)', border: 'none', padding: '6px', borderRadius: '8px', cursor: 'pointer' }}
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
                                            <p className="empty-state-title" style={{ marginTop: '16px' }}>لا توجد مراجعات مكتملة {completedFilterStudent || completedFilterDate || completedFilterDateTo ? 'بهذه الفلاتر' : ''}</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    );
                })()
            }

            {/* Report Student Selection Modal */}
            {
                showReportModal && (
                    <div style={{
                        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                        backgroundColor: 'rgba(0,0,0,0.8)', display: 'flex',
                        alignItems: 'center', justifyContent: 'center', zIndex: 1000,
                        padding: 'var(--spacing-lg)', backdropFilter: 'blur(4px)'
                    }}>
                        <div className="card glass" style={{
                            maxWidth: '550px', width: '100%', maxHeight: '80vh', overflowY: 'auto',
                            padding: '32px', borderRadius: '24px',
                            background: darkMode ? 'var(--bg-primary)' : 'white'
                        }}>
                            <div style={{ marginBottom: '24px' }}>
                                <h3 className="card-title" style={{ fontSize: '22px', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <Printer size={22} style={{ color: 'var(--primary)' }} />
                                    تقرير شامل — اختيار الطلاب
                                </h3>
                                <p className="card-subtitle">حدد الطلاب الذين تريد إنشاء التقرير لهم</p>
                            </div>

                            <div style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
                                <button
                                    className="btn btn-secondary"
                                    onClick={() => setReportSelectedStudents(filteredStudents.map(sg => sg.student.id))}
                                    style={{ fontSize: '13px', padding: '8px 16px', borderRadius: '10px' }}
                                >
                                    <CheckCircle size={14} color="var(--primary)" />
                                    تحديد الكل
                                </button>
                                <button
                                    className="btn btn-secondary"
                                    onClick={() => setReportSelectedStudents([])}
                                    style={{ fontSize: '13px', padding: '8px 16px', borderRadius: '10px' }}
                                >
                                    <X size={14} />
                                    إلغاء التحديد
                                </button>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '24px', maxHeight: '40vh', overflowY: 'auto' }}>
                                {filteredStudents.map(sg => (
                                    <label
                                        key={sg.student.id}
                                        style={{
                                            display: 'flex', alignItems: 'center', gap: '12px',
                                            padding: '12px 16px', borderRadius: '12px', cursor: 'pointer',
                                            transition: 'all 0.2s ease',
                                            backgroundColor: reportSelectedStudents.includes(sg.student.id) ? 'rgba(var(--primary-rgb), 0.1)' : 'transparent'
                                        }}
                                    >
                                        <input
                                            type="checkbox"
                                            checked={reportSelectedStudents.includes(sg.student.id)}
                                            onChange={(e) => {
                                                if (e.target.checked) {
                                                    setReportSelectedStudents(p => [...p, sg.student.id])
                                                } else {
                                                    setReportSelectedStudents(p => p.filter(id => id !== sg.student.id))
                                                }
                                            }}
                                            style={{ width: '20px', height: '20px', cursor: 'pointer' }}
                                        />
                                        <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
                                            {sg.student.firstName} {sg.student.lastName}
                                        </span>
                                    </label>
                                ))}
                            </div>

                            <div style={{ display: 'flex', gap: '12px' }}>
                                <button
                                    className="btn btn-primary premium-submit"
                                    onClick={generateComprehensiveReport}
                                    disabled={saving || reportSelectedStudents.length === 0}
                                    style={{ flex: 1, height: '48px', borderRadius: '12px' }}
                                >
                                    <Printer size={18} />
                                    {saving ? 'جاري الإنشاء...' : `طباعة تقرير ${reportSelectedStudents.length} طالب`}
                                </button>
                                <button
                                    className="btn btn-secondary"
                                    onClick={() => setShowReportModal(false)}
                                    disabled={saving}
                                    style={{ height: '48px', padding: '0 24px', borderRadius: '12px' }}
                                >
                                    <X size={18} />
                                    إغلاق
                                </button>
                            </div>
                        </div>
                    </div>
                )
            }

            {/* Modals */}
            {
                showAddStudents && (
                    <div style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        backgroundColor: 'rgba(0,0,0,0.5)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 1000,
                        padding: 'var(--spacing-lg)',
                        backdropFilter: 'blur(4px)'
                    }}>
                        <div className="card glass" style={{
                            maxWidth: '600px',
                            width: '100%',
                            maxHeight: '80vh',
                            overflowY: 'auto',
                            padding: '32px',
                            borderRadius: '24px',
                            background: darkMode ? 'var(--bg-primary)' : 'white'
                        }}>
                            <div style={{ marginBottom: '24px' }}>
                                <h3 className="card-title" style={{ fontSize: '22px', fontWeight: 800 }}>إضافة طلاب للفوج</h3>
                                <p className="card-subtitle">اختر الطلاب الذين تريد إضافتهم للفوج الحالي</p>
                            </div>

                            <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
                                <button
                                    className="btn btn-secondary"
                                    onClick={() => setSelectedStudentIds(availableStudents.map(s => s.id))}
                                    style={{ fontSize: '13px', padding: '8px 16px', borderRadius: '10px' }}
                                >
                                    <CheckCircle size={14} color="var(--primary)" />
                                    تحديد الكل
                                </button>
                                <button
                                    className="btn btn-secondary"
                                    onClick={() => setSelectedStudentIds([])}
                                    style={{ fontSize: '13px', padding: '8px 16px', borderRadius: '10px' }}
                                >
                                    <XCircle size={14} color="var(--error)" />
                                    إلغاء التحديد
                                </button>
                            </div>

                            <div style={{
                                border: '1px solid var(--border-light)',
                                borderRadius: '16px',
                                padding: '12px',
                                marginBottom: '24px',
                                maxHeight: '400px',
                                overflowY: 'auto',
                                background: darkMode ? 'var(--bg-secondary)' : 'rgba(255,255,255,0.5)'
                            }}>
                                {availableStudents.length > 0 ? (
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                        {availableStudents.map((student) => (
                                            <label
                                                key={student.id}
                                                style={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: '12px',
                                                    padding: '12px 16px',
                                                    borderRadius: '12px',
                                                    cursor: 'pointer',
                                                    transition: 'all 0.2s ease',
                                                    backgroundColor: selectedStudentIds.includes(student.id) ? 'rgba(var(--primary-rgb), 0.1)' : 'transparent'
                                                }}
                                            >
                                                <input
                                                    type="checkbox"
                                                    checked={selectedStudentIds.includes(student.id)}
                                                    onChange={(e) => handleToggleStudent(student.id, e.target.checked)}
                                                    style={{ width: '20px', height: '20px', cursor: 'pointer' }}
                                                />
                                                <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
                                                    {student.firstName} {student.lastName}
                                                </span>
                                                {student.groups && student.groups.length > 0 && (
                                                    <span className="badge badge-info" style={{ marginRight: 'auto', fontSize: '11px', borderRadius: '6px' }}>
                                                        مسجل في {student.groups.length} أفواج
                                                    </span>
                                                )}
                                            </label>
                                        ))}
                                    </div>
                                ) : (
                                    <div style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--text-muted)' }}>
                                        <Users size={32} style={{ marginBottom: '12px', opacity: 0.5 }} />
                                        <p style={{ fontWeight: 600 }}>جميع الطلاب مضافين لهذا الفوج</p>
                                    </div>
                                )}
                            </div>

                            <div style={{ display: 'flex', gap: '12px' }}>
                                <button
                                    className="btn btn-primary premium-submit"
                                    onClick={handleAddStudents}
                                    disabled={saving || selectedStudentIds.length === 0}
                                    style={{ flex: 1, height: '48px', borderRadius: '12px' }}
                                >
                                    <Save size={18} />
                                    {saving ? 'جاري الحفظ...' : `تأكيد إضافة ${selectedStudentIds.length} طالب`}
                                </button>
                                <button
                                    className="btn btn-secondary"
                                    onClick={() => {
                                        setShowAddStudents(false)
                                        setSelectedStudentIds([])
                                    }}
                                    disabled={saving}
                                    style={{ height: '48px', padding: '0 24px', borderRadius: '12px' }}
                                >
                                    <X size={18} />
                                    إغلاق
                                </button>
                            </div>
                        </div>
                    </div>
                )
            }

            {
                showTransferModal && transferStudent && (
                    <div style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        backgroundColor: 'rgba(0,0,0,0.5)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 1000,
                        padding: 'var(--spacing-lg)',
                        backdropFilter: 'blur(4px)'
                    }}>
                        <div className="card glass" style={{
                            maxWidth: '500px',
                            width: '100%',
                            padding: '32px',
                            borderRadius: '24px',
                            background: darkMode ? 'var(--bg-primary)' : 'white'
                        }}>
                            <div style={{ marginBottom: '24px' }}>
                                <h3 className="card-title" style={{ fontSize: '22px', fontWeight: 800 }}>نقل طالب لفوج آخر</h3>
                                <p className="card-subtitle">نقل الطالب <strong>{transferStudent.name}</strong> إلى اختيارك الجديد</p>
                            </div>

                            <div className="form-group" style={{ marginBottom: '28px' }}>
                                <label className="form-label">اختر الفوج المستهدف *</label>
                                <select
                                    className="form-input"
                                    value={selectedTargetGroup || ''}
                                    onChange={(e) => setSelectedTargetGroup(Number(e.target.value))}
                                    style={{ background: darkMode ? 'var(--bg-secondary)' : 'white', borderRadius: '12px' }}
                                    required
                                >
                                    <option value="">-- اختر الفوج من القائمة --</option>
                                    {availableGroups.map(g => (
                                        <option key={g.id} value={g.id}>{g.name}</option>
                                    ))}
                                </select>
                            </div>

                            <div style={{ display: 'flex', gap: '12px' }}>
                                <button
                                    className="btn btn-primary premium-submit"
                                    onClick={handleTransferStudent}
                                    disabled={saving || !selectedTargetGroup}
                                    style={{ flex: 1, height: '48px', borderRadius: '12px' }}
                                >
                                    <ArrowRightLeft size={18} />
                                    {saving ? 'جاري النقل...' : 'إتمام عملية النقل'}
                                </button>
                                <button
                                    className="btn btn-secondary"
                                    onClick={() => {
                                        setShowTransferModal(false)
                                        setTransferStudent(null)
                                        setSelectedTargetGroup(null)
                                    }}
                                    disabled={saving}
                                    style={{ height: '48px', padding: '0 24px', borderRadius: '12px' }}
                                >
                                    <X size={18} />
                                    إلغاء
                                </button>
                            </div>
                        </div>
                    </div>
                )
            }

            {/* Preview Modal */}
            {
                previewUrl && (
                    <div className="modal-overlay" style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        backgroundColor: 'rgba(0,0,0,0.8)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 2000,
                        padding: '24px',
                        backdropFilter: 'blur(6px)'
                    }}>
                        <div className="card glass-card" style={{
                            maxWidth: '1000px',
                            width: '100%',
                            maxHeight: '95vh',
                            overflowY: 'auto',
                            padding: '32px',
                            borderRadius: '32px',
                            position: 'relative'
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                                <h3 className="card-title" style={{ fontSize: '20px', fontWeight: 800 }}>{previewTitle}</h3>
                                <button
                                    className="btn btn-secondary"
                                    style={{ padding: '8px 20px', borderRadius: '12px', fontSize: '14px' }}
                                    onClick={() => setPreviewUrl(null)}
                                >
                                    إغلاق
                                </button>
                            </div>

                            <div style={{
                                border: '1px solid var(--border-light)',
                                borderRadius: '20px',
                                overflow: 'hidden',
                                marginBottom: '32px',
                                boxShadow: '0 20px 40px rgba(0,0,0,0.15)'
                            }}>
                                <img src={previewUrl} alt="Preview" style={{ width: '100%', display: 'block' }} />
                            </div>

                            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
                                <button
                                    className="btn btn-success"
                                    style={{
                                        padding: '0 32px',
                                        height: '52px',
                                        borderRadius: '16px',
                                        background: '#388e3c',
                                        color: 'white',
                                        fontWeight: 700,
                                        fontSize: '15px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '10px'
                                    }}
                                    onClick={() => {
                                        if (previewTitle.includes('الحفظ')) generateMemorizationPDF(false)
                                        else if (previewTitle.includes('طلاب')) generateGroupRosterPDF(false)
                                        else generateAttendancePDF(false)

                                        setPreviewUrl(null)
                                    }}
                                >
                                    <Printer size={20} />
                                    طباعة
                                </button>
                            </div>
                        </div>
                    </div>
                )
            }

            <style>{`
                .segmented-row {
                    transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                }
                .segmented-row:hover {
                    border-color: var(--primary-light);
                    transform: translateX(-4px) scale(1.002);
                }
                .premium-submit {
                    box-shadow: 0 8px 24px -6px rgba(var(--primary-rgb), 0.4);
                }
                .premium-submit:hover:not(:disabled) {
                    box-shadow: 0 12px 28px -6px rgba(var(--primary-rgb), 0.5);
                    transform: translateY(-2px);
                }
            `}</style>
        </div>
    )
}
