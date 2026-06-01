import { useEffect, useState } from 'react'
import { BookOpen, Plus, Save, Trash2, Edit2, X, Search, Filter, Calendar, CheckCircle, Clock, AlertCircle } from 'lucide-react'
import { SearchableSelect } from '../../components/SearchableSelect'
import { useTheme } from '../../context/ThemeContext'
import { useConfirm } from '../../context/ConfirmContext'
import {
    getAllStudents,
    getAllMemorization,
    createMemorization,
    updateMemorization,
    deleteMemorization,
    bulkCreateAttendance,
    getTodayGoal,
    updateGoalProgress,
    createReviewSession,
    createAchievement,
    getAchievementsByStudent
} from '../../services/database'
import { surahNames, ahzabNames, getHizbBySurah, getHizbProgress, calculateCompletedAhzab, formatHizbRange, getHizbInfo } from '../../data/quranMapping'

interface Student {
    id: number
    firstName: string
    lastName: string
}

interface MemorizationRecord {
    id: number
    surah: string
    toSurah?: string
    fromAyah?: number
    toAyah?: number
    hizb?: string
    toHizb?: string
    pages?: number
    evaluation?: string
    notes?: string
    isCompleted?: boolean
    studentId: number
    student: { firstName: string; lastName: string }
    createdAt: Date
}

export default function MemorizationEntry() {
    const { darkMode } = useTheme()
    const { showConfirm } = useConfirm()
    const [students, setStudents] = useState<Student[]>([])
    const [records, setRecords] = useState<MemorizationRecord[]>([])
    const [loading, setLoading] = useState(true)
    const [showForm, setShowForm] = useState(false)
    const [saving, setSaving] = useState(false)
    const [editingRecord, setEditingRecord] = useState<MemorizationRecord | null>(null)
    const [searchStudent, setSearchStudent] = useState('')
    const [searchDate, setSearchDate] = useState('')

    const [formData, setFormData] = useState({
        studentId: '',
        surah: '',
        toSurah: '',
        fromAyah: '',
        toAyah: '',
        hizb: '',
        toHizb: '',
        pages: '',
        evaluation: '',
        notes: '',
        date: new Date().toISOString().split('T')[0],
        isCompleted: false
    })

    useEffect(() => {
        loadData()
    }, [])

    async function loadData() {
        try {
            const [studentsData, memorizationData] = await Promise.all([
                getAllStudents(),
                getAllMemorization()
            ])
            setStudents(studentsData)
            setRecords(memorizationData)
        } catch (error) {
            console.error('Error loading data:', error)
        } finally {
            setLoading(false)
        }
    }

    function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
        const { name, value, type } = e.target
        const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value

        if (name === 'surah' && value) {
            const autoHizb = getHizbBySurah(value)
            setFormData(prev => ({
                ...prev,
                surah: value,
                hizb: autoHizb ? `الحزب ${autoHizb}` : prev.hizb
            }))
        } else {
            setFormData(prev => ({ ...prev, [name]: val }))
        }
    }

    function resetForm() {
        setFormData({
            studentId: '',
            surah: '',
            toSurah: '',
            fromAyah: '',
            toAyah: '',
            hizb: '',
            toHizb: '',
            pages: '',
            evaluation: '',
            notes: '',
            date: new Date().toISOString().split('T')[0],
            isCompleted: false
        })
        setEditingRecord(null)
        setShowForm(false)
    }

    function handleEdit(record: MemorizationRecord) {
        setEditingRecord(record)
        setFormData({
            studentId: String(record.studentId),
            surah: record.surah,
            toSurah: record.toSurah || '',
            fromAyah: record.fromAyah ? String(record.fromAyah) : '',
            toAyah: record.toAyah ? String(record.toAyah) : '',
            hizb: record.hizb || '',
            toHizb: record.toHizb || '',
            pages: record.pages ? String(record.pages) : '',
            evaluation: record.evaluation || '',
            notes: record.notes || '',
            date: record.createdAt ? new Date(record.createdAt).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
            isCompleted: record.isCompleted || false
        })
        setShowForm(true)
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        if (!formData.studentId || !formData.surah) return
        setSaving(true)
        try {
            // Auto-register attendance for the student
            const targetDate = formData.date ? new Date(formData.date) : new Date()
            targetDate.setHours(0, 0, 0, 0)

            await bulkCreateAttendance([{
                date: targetDate,
                status: 'present',
                studentId: Number(formData.studentId)
            }])

            const data = {
                surah: formData.surah,
                toSurah: formData.toSurah || undefined,
                fromAyah: formData.fromAyah ? Number(formData.fromAyah) : undefined,
                toAyah: formData.toAyah ? Number(formData.toAyah) : undefined,
                hizb: formData.hizb || undefined,
                toHizb: formData.toHizb || undefined,
                pages: formData.pages ? Number(formData.pages) : undefined,
                evaluation: formData.evaluation || undefined,
                notes: formData.notes || undefined,
                date: formData.date ? new Date(formData.date) : undefined,
                isCompleted: formData.isCompleted,
                studentId: Number(formData.studentId),
            }
            if (editingRecord) {
                await updateMemorization(editingRecord.id, data)
            } else {
                const newRecord = await createMemorization(data)

                // === SYNCHRONIZATION ===
                const studentId = Number(formData.studentId)
                const pagesAdded = formData.pages ? Number(formData.pages) : 0

                // 1. Update Daily Goal Progress
                try {
                    const todayGoal = await getTodayGoal(studentId)
                    if (todayGoal && !todayGoal.isCompleted) {
                        let increment = 0
                        if (todayGoal.targetType === 'pages' && pagesAdded > 0) {
                            increment = pagesAdded
                        } else if (todayGoal.targetType === 'verses' && formData.toAyah && formData.fromAyah) {
                            increment = Number(formData.toAyah) - Number(formData.fromAyah) + 1
                        }
                        if (increment > 0) {
                            await updateGoalProgress(todayGoal.id, todayGoal.achievedAmount + increment)
                        }
                    }
                } catch (err) {
                    console.error('Error updating goal:', err)
                }

                // 2. Schedule Review Sessions (Spaced Repetition)
                if (formData.isCompleted && newRecord) {
                    try {
                        const reviewDates = [1, 3, 7, 14, 30] // Days after memorization
                        for (const days of reviewDates) {
                            const reviewDate = new Date()
                            reviewDate.setDate(reviewDate.getDate() + days)
                            await createReviewSession({
                                studentId,
                                surah: formData.surah,
                                hizb: formData.hizb || undefined,
                                fromAyah: formData.fromAyah ? Number(formData.fromAyah) : undefined,
                                toAyah: formData.toAyah ? Number(formData.toAyah) : undefined,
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
                    const existingAchievements = await getAchievementsByStudent(studentId)
                    const achievementTypes = existingAchievements.map((a: any) => a.type)

                    // First memorization achievement
                    if (!achievementTypes.includes('first_memorization')) {
                        await createAchievement({
                            studentId,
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
            }
            resetForm()
            await loadData()
        } catch (error) {
            console.error('Error saving:', error)
        } finally {
            setSaving(false)
        }
    }

    async function handleDelete(id: number) {
        const isConfirmed = await showConfirm('هل أنت متأكد من حذف هذا التسجيل؟')
        if (!isConfirmed) return
        try {
            await deleteMemorization(id)
            await loadData()
        } catch (error) {
            console.error('Error deleting:', error)
        }
    }

    if (loading) return <div style={{ display: 'flex', justifyContent: 'center', padding: '40px' }}><div className="loader"></div></div>

    const filteredRecords = records.filter(record => {
        const matchesStudent = `${record.student.firstName} ${record.student.lastName}`.toLowerCase().includes(searchStudent.toLowerCase())
        const matchesDate = searchDate ? new Date(record.createdAt).toISOString().split('T')[0] === searchDate : true
        return matchesStudent && matchesDate
    })

    const selectedStudentRecords = formData.studentId ? records
        .filter(r => String(r.studentId) === formData.studentId)
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()) : []

    const lastRecord = selectedStudentRecords.length > 0 ? selectedStudentRecords[0] : null
    const completedAhzabRaw = calculateCompletedAhzab(selectedStudentRecords as any)
    const hizbProgressMap = new Map<number, ReturnType<typeof getHizbProgress>>()
    let completedCount = 0

    if (formData.studentId) {
        for (let i = 1; i <= 60; i++) {
            const progress = getHizbProgress(i, selectedStudentRecords as any)
            hizbProgressMap.set(i, progress)
            if (completedAhzabRaw.has(i) || progress.percentage === 100 || progress.isFullyCompleted) {
                completedCount++
            }
        }
    }

    return (
        <div className="fade-in">
            <div className="page-header" style={{ marginBottom: '32px' }}>
                <div>
                    <h1 className="page-title" style={{ fontSize: '32px', letterSpacing: '-1px' }}>سجل الحفظ</h1>
                    <p className="page-subtitle" style={{ fontSize: '15px' }}>متابعة دقيقة لمسار حفظ الطلاب للقرآن</p>
                </div>
                <button
                    className="btn btn-primary"
                    onClick={() => { resetForm(); setShowForm(true) }}
                    style={{ height: '48px', padding: '0 24px', borderRadius: '14px' }}
                >
                    <Plus size={18} />
                    <span>تسجيل حفظ جديد</span>
                </button>
            </div>

            {showForm && (
                <div className="card glass-card fade-in" style={{ padding: '0', borderRadius: '8px', marginBottom: '32px', overflow: 'hidden', border: '1px solid var(--border-light)' }}>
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
                            <span>بيانات الحفظ الجديد</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ fontSize: '12px', background: 'rgba(255,255,255,0.2)', padding: '4px 8px', borderRadius: '4px' }}>
                                {editingRecord ? 'تعديل' : 'إضافة'}
                            </span>
                            <button type="button" onClick={resetForm} style={{ color: '#fff', border: 'none', background: 'none', cursor: 'pointer', display: 'flex' }}><X size={20} /></button>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div style={{ padding: '20px' }}>
                            {/* Row 0: Student */}
                            <div className="form-group" style={{ marginBottom: formData.studentId ? '0' : '16px' }}>
                                <label className="form-label" style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>الطالب :</label>
                                <SearchableSelect
                                    value={formData.studentId}
                                    onChange={(val: string | number) => setFormData(prev => ({ ...prev, studentId: String(val) }))}
                                    options={students.map(s => ({ value: s.id, label: `${s.firstName} ${s.lastName}` }))}
                                    placeholder="-- اختر الطالب --"
                                    disabled={!!editingRecord}
                                    style={{ width: '100%', borderRadius: '6px' }}
                                />
                            </div>

                            {/* Added Student Stats */}
                            {formData.studentId && (
                                <div style={{ marginBottom: '24px', marginTop: '16px', animation: 'fadeIn 0.3s ease' }}>
                                    {/* Last Record Alert */}
                                    {lastRecord ? (
                                        <div style={{
                                            padding: '12px 16px',
                                            background: darkMode ? 'rgba(59, 130, 246, 0.1)' : '#eff6ff',
                                            border: darkMode ? '1px solid rgba(59, 130, 246, 0.2)' : '1px solid #bfdbfe',
                                            borderRadius: '8px',
                                            marginBottom: '16px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '12px',
                                            color: darkMode ? '#60a5fa' : '#1e3a8a'
                                        }}>
                                            <BookOpen size={20} />
                                            <div>
                                                <div style={{ fontWeight: 'bold', fontSize: '14px', marginBottom: '4px' }}>آخر محفوظ مسجل للطالب:</div>
                                                <div style={{ fontSize: '13px' }}>
                                                    سورة {lastRecord.surah}
                                                    {lastRecord.fromAyah ? ` من آية ${lastRecord.fromAyah}` : ''}
                                                    {lastRecord.toSurah ? ` إلى سورة ${lastRecord.toSurah}` : ''}
                                                    {lastRecord.toAyah ? ` إلى آية ${lastRecord.toAyah}` : ''}
                                                    {lastRecord.hizb ? ` (${lastRecord.hizb})` : ''}
                                                    <span style={{ margin: '0 8px', color: 'var(--text-muted)' }}>—</span>
                                                    <span style={{ color: 'var(--text-muted)' }}>{new Date(lastRecord.createdAt).toLocaleDateString('ar-DZ')}</span>
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        <div style={{
                                            padding: '12px 16px',
                                            background: darkMode ? 'rgba(245, 158, 11, 0.1)' : '#fffbeb',
                                            border: darkMode ? '1px solid rgba(245, 158, 11, 0.2)' : '1px solid #fde68a',
                                            borderRadius: '8px',
                                            marginBottom: '16px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '12px',
                                            color: darkMode ? '#fbbf24' : '#92400e'
                                        }}>
                                            <AlertCircle size={20} />
                                            <div style={{ fontWeight: 'bold', fontSize: '14px' }}>ليس لدى هذا الطالب أي سجل حفظ سابق.</div>
                                        </div>
                                    )}

                                    {/* Mini Hizb Map */}
                                    <div style={{
                                        background: darkMode ? 'var(--bg-secondary)' : '#f8fafc',
                                        padding: '16px',
                                        borderRadius: '8px',
                                        border: '1px solid var(--border-light)'
                                    }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                                            <h4 style={{ margin: 0, fontSize: '14px', fontWeight: 'bold', color: 'var(--text-primary)' }}>خارطة الحفظ</h4>
                                            <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                                                مكتمل: <span style={{ color: '#22c55e', fontWeight: 'bold' }}>{completedCount}</span> / 60
                                            </div>
                                        </div>
                                        <div style={{
                                            display: 'grid',
                                            gridTemplateColumns: 'repeat(10, 1fr)',
                                            gap: '8px'
                                        }}>
                                            {Array.from({ length: 60 }, (_, i) => {
                                                const hizbNum = i + 1
                                                const progress = hizbProgressMap.get(hizbNum) || { percentage: 0, isFullyCompleted: false, totalAyahs: 0, memorizedAyahs: 0 }
                                                const isCompleted = completedAhzabRaw.has(hizbNum) || progress.percentage === 100 || progress.isFullyCompleted
                                                const hizbRange = formatHizbRange(hizbNum)

                                                return (
                                                    <div
                                                        key={hizbNum}
                                                        title={`الحزب ${hizbNum}\n${hizbRange}\nنسبة الحفظ: ${progress.percentage}%`}
                                                        onClick={() => {
                                                            const info = getHizbInfo(hizbNum)
                                                            if (info) {
                                                                setFormData(prev => ({
                                                                    ...prev,
                                                                    surah: info.fromSurah,
                                                                    toSurah: info.toSurah,
                                                                    fromAyah: String(info.fromAyah),
                                                                    toAyah: String(info.toAyah),
                                                                    hizb: `الحزب ${hizbNum}`,
                                                                    toHizb: `الحزب ${hizbNum}`
                                                                }))
                                                            }
                                                        }}
                                                        className="hover-shine"
                                                        style={{
                                                            padding: '8px 10px',
                                                            borderRadius: '8px',
                                                            background: isCompleted
                                                                ? (darkMode ? 'var(--bg-tertiary)' : '#f8fafc')
                                                                : (darkMode ? 'var(--bg-tertiary)' : 'var(--bg-primary)'),
                                                            border: isCompleted
                                                                ? (darkMode ? '1px solid rgba(74, 222, 128, 0.4)' : '1px solid #dcfce7')
                                                                : (darkMode ? '1px solid var(--border-color)' : '1px solid #f1f5f9'),
                                                            boxShadow: isCompleted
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
                                                            e.currentTarget.style.boxShadow = isCompleted
                                                                ? (darkMode ? 'inset 3px 0 0 #4ade80, 0 4px 12px rgba(74, 222, 128, 0.15)' : 'inset 3px 0 0 #22c55e, 0 4px 12px rgba(34, 197, 94, 0.1)')
                                                                : '0 4px 8px rgba(0,0,0,0.05)'
                                                        }}
                                                        onMouseLeave={(e) => {
                                                            e.currentTarget.style.transform = 'translateY(0)'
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
                                </div>
                            )}

                            <div className="grid grid-2" style={{ gap: '20px', marginBottom: '16px' }}>
                                <div className="form-group" style={{ margin: 0 }}>
                                    <label className="form-label" style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>التاريخ :</label>
                                    <input
                                        type="date"
                                        name="date"
                                        value={formData.date}
                                        onChange={handleChange}
                                        className="form-input"
                                        style={{ borderRadius: '12px' }}
                                        required
                                    />
                                </div>
                                <div className="form-group" style={{ margin: 0 }}>
                                    <label className="form-label" style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>العلامة :</label>
                                    <select
                                        name="evaluation"
                                        value={formData.evaluation}
                                        onChange={handleChange}
                                        className="form-input"
                                        style={{ borderRadius: '12px' }}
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
                                        name="surah"
                                        value={formData.surah}
                                        onChange={(e) => {
                                            const val = e.target.value;
                                            const autoHizb = val ? getHizbBySurah(val) : null;
                                            setFormData(p => ({ ...p, surah: val, hizb: autoHizb ? `الحزب ${autoHizb}` : p.hizb }));
                                        }}
                                        className="form-input"
                                        style={{ borderRadius: '12px' }}
                                        required
                                    >
                                        <option value="">-- اختر --</option>
                                        {surahNames.map(s => <option key={s} value={s}>{s}</option>)}
                                    </select>
                                </div>
                                <div className="form-group" style={{ margin: 0 }}>
                                    <label className="form-label" style={{ fontSize: '13px', color: 'var(--text-secondary)', textAlign: 'center' }}>من آية :</label>
                                    <input
                                        type="number"
                                        name="fromAyah"
                                        value={formData.fromAyah}
                                        onChange={handleChange}
                                        className="form-input"
                                        style={{ borderRadius: '12px', textAlign: 'center' }}
                                        placeholder="رقم"
                                    />
                                </div>
                                <div className="form-group" style={{ margin: 0 }}>
                                    <label className="form-label" style={{ fontSize: '13px', color: 'var(--text-secondary)', textAlign: 'center' }}>إلى سورة :</label>
                                    <select
                                        name="toSurah"
                                        value={formData.toSurah}
                                        onChange={handleChange}
                                        className="form-input"
                                        style={{ borderRadius: '12px' }}
                                    >
                                        <option value="">-- اختر --</option>
                                        {surahNames.map(s => <option key={s} value={s}>{s}</option>)}
                                    </select>
                                </div>
                                <div className="form-group" style={{ margin: 0 }}>
                                    <label className="form-label" style={{ fontSize: '13px', color: 'var(--text-secondary)', textAlign: 'center' }}>إلى آية :</label>
                                    <input
                                        type="number"
                                        name="toAyah"
                                        value={formData.toAyah}
                                        onChange={handleChange}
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
                                        name="pages"
                                        value={formData.pages}
                                        onChange={handleChange}
                                        className="form-input"
                                        style={{ borderRadius: '12px' }}
                                        placeholder="مثال: 0.5, 1, 2"
                                    />
                                </div>
                                <div className="form-group" style={{ margin: 0 }}>
                                    <label className="form-label" style={{ fontSize: '13px', color: 'var(--text-secondary)', textAlign: 'right' }}>ملاحظات :</label>
                                    <input type="text" value={formData.notes || ''} onChange={(e) => setFormData(p => ({ ...p, notes: e.target.value }))} className="form-input" style={{ borderRadius: '12px' }} placeholder="أدخل أي ملاحظات حول التسميع..." />
                                </div>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '20px', justifyContent: 'flex-end' }}>
                                <input
                                    type="checkbox"
                                    id="isCompletedHub"
                                    name="isCompleted"
                                    checked={formData.isCompleted}
                                    onChange={handleChange}
                                    style={{ width: '18px', height: '18px', accentColor: '#16a34a' }}
                                />
                                <label htmlFor="isCompletedHub" style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', cursor: 'pointer' }}>
                                    تم إنجاز الحفظ
                                </label>
                            </div>
                        </div>

                        {/* Action Buttons wrapped in a bottom bar */}
                        <div style={{
                            background: 'var(--bg-primary)', padding: '16px 20px', borderTop: '1px solid var(--border-light)',
                            display: 'flex', justifyContent: 'center', gap: '12px', borderRadius: '0 0 20px 20px'
                        }}>
                            <button type="submit" style={{
                                background: 'var(--primary)', color: '#fff', border: 'none', padding: '10px 24px', borderRadius: '6px',
                                fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px',
                                boxShadow: '0 2px 6px rgba(16, 185, 129, 0.4)'
                            }} disabled={saving}>
                                <Save size={16} />
                                {saving ? 'جاري الحفظ...' : 'حفظ التغييرات'}
                            </button>
                            <button type="button" className="btn btn-secondary" style={{ height: '44px', borderRadius: '12px', padding: '0 24px' }} onClick={resetForm}>
                                إلغاء
                            </button>
                        </div>
                    </form>
                </div>
            )}

            <div className="card glass fade-in" style={{ padding: '28px', borderRadius: '20px', marginBottom: '24px', border: '1.5px dashed var(--primary-light)', background: 'var(--bg-primary)' }}>
                <div style={{ display: 'flex', gap: '20px' }}>
                    <div style={{ flex: 1, position: 'relative' }}>
                        <Search size={18} style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                        <input type="text" placeholder="بحث عن طالب..." value={searchStudent} onChange={e => setSearchStudent(e.target.value)} className="form-input" style={{ paddingRight: '48px' }} />
                    </div>
                    <div style={{ width: '200px', position: 'relative' }}>
                        <Calendar size={18} style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--primary)' }} />
                        <input type="date" value={searchDate} onChange={e => setSearchDate(e.target.value)} className="form-input" style={{ paddingRight: '48px' }} />
                    </div>
                </div>
            </div>

            {filteredRecords.length > 0 ? (
                <div className="card glass" style={{ padding: '0', borderRadius: '24px', overflow: 'hidden', marginTop: '16px' }}>
                    <table className="table" style={{ margin: 0 }}>
                        <thead style={{ background: 'rgba(var(--primary-rgb), 0.03)' }}>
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
                            {filteredRecords
                                .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
                                .slice(0, 50)
                                .map((record, index) => {
                                    // Get all memorization for this student to calculate total progress
                                    const studentMems = records.filter(r => r.studentId === record.studentId);
                                    return (
                                        <tr key={record.id} className="hover-shine">
                                            <td style={{ padding: '16px 24px', fontWeight: 800, color: 'var(--text-muted)' }}>
                                                {String(index + 1).padStart(2, '0')}
                                            </td>
                                            <td style={{ fontWeight: 800, color: 'var(--text-primary)' }}>
                                                {record.student.firstName} {record.student.lastName}
                                            </td>
                                            <td>
                                                {(() => {
                                                    const baseAhzab = calculateCompletedAhzab(studentMems, []);
                                                    const ahzabSet = new Set(baseAhzab);
                                                    for (let i = 1; i <= 60; i++) {
                                                        if (!ahzabSet.has(i)) {
                                                            const prog = getHizbProgress(i, studentMems);
                                                            if (prog.percentage === 100) ahzabSet.add(i);
                                                        }
                                                    }
                                                    const totalAhzab = ahzabSet.size;
                                                    const percentage = Math.round((totalAhzab / 60) * 100);

                                                    const sortedMems = [...studentMems].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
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
                                                    <div style={{ background: darkMode ? 'var(--bg-tertiary)' : '#f1f5f9', padding: '6px 16px', borderRadius: '12px', fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>
                                                        {record.surah} {record.fromAyah ? `الآية ${record.fromAyah}` : ''}
                                                    </div>
                                                    {(record.toSurah || record.toAyah) && (
                                                        <div style={{ background: darkMode ? 'var(--bg-tertiary)' : '#f1f5f9', padding: '6px 16px', borderRadius: '12px', fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>
                                                            {record.toSurah || record.surah} {record.toAyah ? `الآية ${record.toAyah}` : ''}
                                                        </div>
                                                    )}
                                                </div>
                                            </td>
                                            <td style={{ textAlign: 'center', fontWeight: 700 }}>
                                                {record.pages ? (
                                                    <span style={{ background: darkMode ? 'var(--bg-tertiary)' : 'rgba(0,0,0,0.04)', padding: '4px 10px', borderRadius: '8px' }}>{record.pages}</span>
                                                ) : '-'}
                                            </td>
                                            <td style={{ textAlign: 'center' }}>
                                                {(() => {
                                                    let isCompleted = record.isCompleted;
                                                    let statusText = isCompleted ? 'مكتمل' : 'غير مكتمل';

                                                    if (!isCompleted && record.hizb) {
                                                        const match = record.hizb.match(/\d+/);
                                                        if (match) {
                                                            const hizbNum = parseInt(match[0]);
                                                            const progress = getHizbProgress(hizbNum, studentMems);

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
                                            <td style={{ whiteSpace: 'nowrap', fontSize: '13px', fontWeight: 600 }}>
                                                {new Date(record.createdAt).toLocaleDateString('ar-DZ')}
                                            </td>
                                            <td style={{ textAlign: 'center' }}>
                                                <div style={{ display: 'flex', gap: '6px', justifyContent: 'center', alignItems: 'center' }}>
                                                    <button
                                                        onClick={() => handleEdit(record)}
                                                        style={{ background: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6', border: 'none', padding: '6px', borderRadius: '8px', cursor: 'pointer' }}
                                                        title="تعديل"
                                                    >
                                                        <Edit2 size={15} />
                                                    </button>
                                                    <button
                                                        onClick={() => handleDelete(record.id)}
                                                        style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', border: 'none', padding: '6px', borderRadius: '8px', cursor: 'pointer' }}
                                                        title="حذف"
                                                    >
                                                        <Trash2 size={15} />
                                                    </button>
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
                    <BookOpen size={48} style={{ color: 'var(--text-muted)' }} />
                    <p className="empty-state-title" style={{ marginTop: '16px' }}>لا توجد تسجيلات</p>
                </div>
            )}
        </div>
    )
}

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
        default: return evaluation || '-'
    }
}
