import { useState, useEffect } from 'react'
import {
    BookOpen, CheckCircle, Clock, Search, Target, Trophy,
    ChevronLeft, ChevronRight, Zap, PlayCircle, Star, Calendar,
    AlertCircle, FileText, Check, Plus, History, X, Edit, Trash2, Edit2, Save,
    ArrowRight, RefreshCw
} from 'lucide-react'
import { Link, useSearchParams, useNavigate } from 'react-router-dom'
import { useTheme } from '../../context/ThemeContext'
import { useConfirm } from '../../context/ConfirmContext'
import {
    getAllStudents,
    getPendingReviewSessions,
    completeReviewSession,
    deleteReviewSession,
    createReviewSession,
    getCompletedReviewSessions,
    updateReviewSession
} from '../../services/database'
import { surahNames, ahzabNames, getHizbBySurah } from '../../data/quranMapping'

interface Student {
    id: number
    firstName: string
    lastName: string
}

interface ReviewSession {
    id: number
    scheduledFor: Date
    surah: string
    toSurah?: string
    hizb?: string
    toHizb?: string
    fromAyah?: number
    toAyah?: number
    isCompleted: boolean
    completedAt?: Date
    quality?: number
    notes?: string
    date?: Date
}

export default function ReviewsPage() {
    const { darkMode } = useTheme()
    const { showConfirm } = useConfirm()
    const navigate = useNavigate()
    const [searchParams] = useSearchParams()
    const urlStudentId = searchParams.get('studentId')
    const [students, setStudents] = useState<Student[]>([])
    const [selectedStudent, setSelectedStudent] = useState<number | null>(null)
    const [pendingReviews, setPendingReviews] = useState<ReviewSession[]>([])
    const [completedReviews, setCompletedReviews] = useState<ReviewSession[]>([])
    const [loading, setLoading] = useState(true)
    const [completing, setCompleting] = useState<number | null>(null)
    const [showAddForm, setShowAddForm] = useState(false)
    const [showHistory, setShowHistory] = useState(false)
    const [saving, setSaving] = useState(false)
    const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null)
    const [editingCompletedId, setEditingCompletedId] = useState<number | null>(null)
    const [editForm, setEditForm] = useState({
        surah: '', toSurah: '', hizb: '', toHizb: '',
        fromAyah: '', toAyah: '', quality: 3, notes: '',
        scheduledFor: new Date().toISOString().split('T')[0]
    })

    function showToast(message: string, type: 'success' | 'error' | 'info' = 'success') {
        setToast({ message, type })
        setTimeout(() => setToast(null), 3000)
    }

    const [reviewForm, setReviewForm] = useState({
        surah: '',
        toSurah: '',
        hizb: '',
        toHizb: '',
        fromAyah: '',
        toAyah: '',
        scheduledFor: new Date().toISOString().split('T')[0],
        notes: ''
    })

    function handleReviewFormChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
        const { name, value } = e.target
        if (name === 'surah' && value) {
            const autoHizb = getHizbBySurah(value)
            setReviewForm(prev => ({
                ...prev,
                surah: value,
                hizb: autoHizb ? `الحزب ${autoHizb}` : prev.hizb
            }))
        } else {
            setReviewForm(prev => ({ ...prev, [name]: value }))
        }
    }

    useEffect(() => {
        loadStudents()
    }, [])

    useEffect(() => {
        if (selectedStudent) {
            loadReviews()
        }
    }, [selectedStudent])

    async function loadStudents() {
        try {
            const data = await getAllStudents()
            setStudents(data)
            if (data.length > 0) {
                const initialStudentId = urlStudentId ? Number(urlStudentId) : data[0].id
                setSelectedStudent(initialStudentId)
            }
        } catch (error) {
            console.error('Error loading students:', error)
        } finally {
            setLoading(false)
        }
    }

    async function loadReviews() {
        if (!selectedStudent) return
        try {
            const [pending, completed] = await Promise.all([
                getPendingReviewSessions(selectedStudent),
                getCompletedReviewSessions(selectedStudent)
            ])
            setPendingReviews(pending)
            setCompletedReviews(completed)
        } catch (error) {
            console.error('Error loading reviews:', error)
        }
    }

    async function handleCompleteReview(reviewId: number, quality: number) {
        setCompleting(reviewId)
        try {
            await completeReviewSession(reviewId, quality)
            await loadReviews()
            const labels: Record<number, string> = { 1: 'ضعيف', 3: 'متوسط', 5: 'ممتاز' }
            showToast(`✅ تم تقييم المراجعة: ${labels[quality] || quality}`)
        } catch (error) {
            console.error('Error completing review:', error)
        } finally {
            setCompleting(null)
        }
    }

    async function handleDeleteReview(reviewId: number) {
        const isConfirmed = await showConfirm('هل أنت متأكد من حذف هذه المراجعة؟')
        if (!isConfirmed) return
        try {
            await deleteReviewSession(reviewId)
            await loadReviews()
            showToast('🗑️ تم حذف المراجعة', 'info')
        } catch (error) {
            console.error('Error deleting review:', error)
        }
    }

    async function handleAddReview() {
        if (!selectedStudent || !reviewForm.surah || !reviewForm.scheduledFor) return
        setSaving(true)
        try {
            await createReviewSession({
                studentId: selectedStudent,
                surah: reviewForm.surah,
                hizb: reviewForm.hizb || undefined,
                fromAyah: reviewForm.fromAyah ? Number(reviewForm.fromAyah) : undefined,
                toAyah: reviewForm.toAyah ? Number(reviewForm.toAyah) : undefined,
                scheduledFor: new Date(reviewForm.scheduledFor),
                notes: reviewForm.notes || undefined
            })
            await loadReviews()
            setShowAddForm(false)
            setReviewForm({ surah: '', toSurah: '', hizb: '', toHizb: '', fromAyah: '', toAyah: '', scheduledFor: new Date().toISOString().split('T')[0], notes: '' })
            showToast('✅ تم إضافة المراجعة بنجاح!')
        } catch (error) {
            console.error('Error creating review:', error)
            showToast('❌ خطأ في إضافة المراجعة', 'error')
        } finally {
            setSaving(false)
        }
    }

    function handleEditCompletedReview(review: ReviewSession) {
        setEditingCompletedId(review.id)
        setEditForm({
            surah: review.surah || '',
            toSurah: review.toSurah || '',
            hizb: review.hizb || '',
            toHizb: review.toHizb || '',
            fromAyah: review.fromAyah ? String(review.fromAyah) : '',
            toAyah: review.toAyah ? String(review.toAyah) : '',
            quality: review.quality || 3,
            notes: review.notes || '',
            scheduledFor: review.scheduledFor ? new Date(review.scheduledFor).toISOString().split('T')[0] : new Date().toISOString().split('T')[0]
        })
    }

    async function handleUpdateCompletedReview() {
        if (!editingCompletedId) return
        setSaving(true)
        try {
            await updateReviewSession(editingCompletedId, {
                surah: editForm.surah,
                toSurah: editForm.toSurah || undefined,
                hizb: editForm.hizb || undefined,
                toHizb: editForm.toHizb || undefined,
                fromAyah: editForm.fromAyah ? Number(editForm.fromAyah) : undefined,
                toAyah: editForm.toAyah ? Number(editForm.toAyah) : undefined,
                quality: editForm.quality,
                notes: editForm.notes || undefined,
                scheduledFor: new Date(editForm.scheduledFor)
            })
            await loadReviews()
            setEditingCompletedId(null)
            showToast('✅ تم تحديث المراجعة بنجاح!')
        } catch (error) {
            console.error('Error updating review:', error)
            showToast('❌ خطأ في تحديث المراجعة', 'error')
        } finally {
            setSaving(false)
        }
    }

    if (loading) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
                <div className="loader"></div>
            </div>
        )
    }

    const todayReviews = pendingReviews.filter(r => {
        const reviewDate = new Date(r.scheduledFor)
        const today = new Date()
        return reviewDate.toDateString() === today.toDateString()
    })

    const upcomingReviews = pendingReviews.filter(r => {
        const reviewDate = new Date(r.scheduledFor)
        const today = new Date()
        return reviewDate > today && reviewDate.toDateString() !== today.toDateString()
    })

    const overdueReviews = pendingReviews.filter(r => {
        const reviewDate = new Date(r.scheduledFor)
        const today = new Date()
        today.setHours(0, 0, 0, 0)
        return reviewDate < today
    })

    return (
        <div className="fade-in" style={{ position: 'relative' }}>
            {/* Toast Notification */}
            {toast && (
                <div style={{
                    position: 'fixed',
                    top: '24px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    zIndex: 9999,
                    padding: '14px 28px',
                    borderRadius: '14px',
                    background: toast.type === 'success' ? 'linear-gradient(135deg, #10b981, #34d399)'
                        : toast.type === 'error' ? 'linear-gradient(135deg, #ef4444, #f87171)'
                            : 'linear-gradient(135deg, #3b82f6, #60a5fa)',
                    color: 'white',
                    fontWeight: 700,
                    fontSize: '15px',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
                    animation: 'slideDown 0.3s ease',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                }}>
                    {toast.message}
                </div>
            )}
            <div className="page-header" style={{ marginBottom: '24px' }}>
                <div>
                    <button type="button" onClick={() => navigate(-1)} className="btn-link" style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontFamily: 'inherit', padding: 0, marginBottom: '8px', display: 'inline-flex' }}>
                        <ArrowRight size={18} />
                        العودة لمركز الحفظ
                    </button>
                    <h1 className="page-title" style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '32px', letterSpacing: '-1px' }}>
                        <RefreshCw size={28} style={{ color: 'var(--primary)' }} />
                        جدول المراجعة
                    </h1>
                    <p className="page-subtitle" style={{ fontSize: '15px' }}>متابعة وتحديث جلسات المراجعة المجدولة للطلاب</p>
                </div>
            </div>

            {/* Student Selector */}
            <div className="card glass" style={{ padding: '20px', borderRadius: '16px', marginBottom: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
                    <span style={{ fontWeight: 700 }}>الطالب:</span>
                    <select
                        value={selectedStudent || ''}
                        onChange={(e) => setSelectedStudent(Number(e.target.value))}
                        className="form-input"
                        style={{ flex: 1, maxWidth: '300px', borderRadius: '12px' }}
                    >
                        {students.map(s => (
                            <option key={s.id} value={s.id}>{s.firstName} {s.lastName}</option>
                        ))}
                    </select>
                    <div style={{
                        padding: '8px 16px',
                        background: overdueReviews.length > 0 ? 'rgba(239, 68, 68, 0.1)' : 'rgba(16, 185, 129, 0.1)',
                        borderRadius: '10px',
                        border: overdueReviews.length > 0 ? '1px solid rgba(239, 68, 68, 0.3)' : '1px solid rgba(16, 185, 129, 0.3)'
                    }}>
                        <span style={{ fontWeight: 700, color: overdueReviews.length > 0 ? '#ef4444' : '#10b981' }}>
                            {pendingReviews.length} مراجعة مطلوبة
                        </span>
                    </div>

                    {/* Action Buttons */}
                    <button
                        className="btn btn-primary"
                        style={{ padding: '10px 16px', borderRadius: '12px', fontSize: '13px' }}
                        onClick={() => setShowAddForm(!showAddForm)}
                    >
                        <Plus size={16} />
                        إضافة مراجعة
                    </button>
                    <button
                        className={`btn ${showHistory ? 'btn-primary' : 'btn-secondary'}`}
                        style={{ padding: '10px 16px', borderRadius: '12px', fontSize: '13px' }}
                        onClick={() => setShowHistory(!showHistory)}
                    >
                        <History size={16} />
                        {showHistory ? 'إخفاء السجل' : 'سجل المراجعات'}
                    </button>
                </div>
            </div>

            {/* Add Review Form */}
            {showAddForm && (
                <div className="card glass fade-in" style={{ padding: '32px', borderRadius: '24px', marginBottom: '32px', border: '1.5px dashed var(--primary-light)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                        <h3 style={{ fontSize: '20px', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <Plus size={20} style={{ color: 'var(--primary)' }} />
                            إضافة مراجعة جديدة
                        </h3>
                        <button onClick={() => setShowAddForm(false)} style={{ color: 'var(--text-muted)', border: 'none', background: 'none', cursor: 'pointer', fontSize: '20px' }}>✕</button>
                    </div>

                    {/* Row 1: Date */}
                    <div className="grid grid-2" style={{ marginBottom: '20px', gap: '20px' }}>
                        <div className="form-group" style={{ margin: 0 }}>
                            <label className="form-label" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>تاريخ المراجعة *</label>
                            <input type="date" name="scheduledFor" value={reviewForm.scheduledFor} onChange={handleReviewFormChange} className="form-input" style={{ borderRadius: '12px' }} required />
                        </div>
                        <div className="form-group" style={{ margin: 0 }}>
                            <label className="form-label" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>ملاحظات</label>
                            <input type="text" name="notes" value={reviewForm.notes} onChange={handleReviewFormChange} className="form-input" style={{ borderRadius: '12px' }} placeholder="ملاحظات إضافية..." />
                        </div>
                    </div>

                    {/* Row 2: Surahs */}
                    <div className="grid grid-2" style={{ marginBottom: '20px', gap: '20px' }}>
                        <div className="form-group" style={{ margin: 0 }}>
                            <label className="form-label" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>من سورة *</label>
                            <select name="surah" value={reviewForm.surah} onChange={handleReviewFormChange} className="form-input" style={{ borderRadius: '12px' }} required>
                                <option value="">-- اختر السورة --</option>
                                {surahNames.map(s => <option key={s} value={s}>{s}</option>)}
                            </select>
                        </div>
                        <div className="form-group" style={{ margin: 0 }}>
                            <label className="form-label" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>إلى سورة</label>
                            <select name="toSurah" value={reviewForm.toSurah} onChange={handleReviewFormChange} className="form-input" style={{ borderRadius: '12px' }}>
                                <option value="">-- اختياري --</option>
                                {surahNames.map(s => <option key={s} value={s}>{s}</option>)}
                            </select>
                        </div>
                    </div>

                    {/* Row 3: Ayahs */}
                    <div className="grid grid-2" style={{ marginBottom: '20px', gap: '20px' }}>
                        <div className="form-group" style={{ margin: 0 }}>
                            <label className="form-label" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>من آية</label>
                            <input type="number" name="fromAyah" value={reviewForm.fromAyah} onChange={handleReviewFormChange} className="form-input" style={{ borderRadius: '12px' }} min="1" />
                        </div>
                        <div className="form-group" style={{ margin: 0 }}>
                            <label className="form-label" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>إلى آية</label>
                            <input type="number" name="toAyah" value={reviewForm.toAyah} onChange={handleReviewFormChange} className="form-input" style={{ borderRadius: '12px' }} min="1" />
                        </div>
                    </div>

                    {/* Row 4: Hizbs */}
                    <div className="grid grid-2" style={{ marginBottom: '20px', gap: '20px' }}>
                        <div className="form-group" style={{ margin: 0 }}>
                            <label className="form-label" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>الحزب</label>
                            <select name="hizb" value={reviewForm.hizb} onChange={handleReviewFormChange} className="form-input" style={{ borderRadius: '12px' }}>
                                <option value="">-- الحزب --</option>
                                {ahzabNames.map(h => <option key={h} value={h}>{h}</option>)}
                            </select>
                        </div>
                        <div className="form-group" style={{ margin: 0 }}>
                            <label className="form-label" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>إلى حزب</label>
                            <select name="toHizb" value={reviewForm.toHizb} onChange={handleReviewFormChange} className="form-input" style={{ borderRadius: '12px' }}>
                                <option value="">-- اختياري --</option>
                                {ahzabNames.map(h => <option key={h} value={h}>{h}</option>)}
                            </select>
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
                        <button
                            className="btn btn-primary"
                            style={{ padding: '12px 32px', borderRadius: '14px' }}
                            onClick={handleAddReview}
                            disabled={saving || !reviewForm.surah}
                        >
                            {saving ? 'جاري الحفظ...' : 'إضافة المراجعة'}
                        </button>
                        <button
                            className="btn btn-secondary"
                            style={{ padding: '12px 24px', borderRadius: '14px' }}
                            onClick={() => setShowAddForm(false)}
                        >
                            إلغاء
                        </button>
                    </div>
                </div>
            )}

            {/* Overdue Reviews */}
            {overdueReviews.length > 0 && (
                <div className="card glass" style={{ padding: '24px', borderRadius: '20px', marginBottom: '24px', border: '1px solid rgba(239, 68, 68, 0.3)' }}>
                    <h3 style={{
                        fontSize: '18px', fontWeight: 800, marginBottom: '20px',
                        display: 'flex', alignItems: 'center', gap: '10px', color: '#ef4444'
                    }}>
                        <AlertCircle size={20} />
                        مراجعات متأخرة ({overdueReviews.length})
                    </h3>
                    <div className="table-responsive">
                        <div className="segmented-list" style={{ gap: '0' }}>
                            <div style={{
                                display: 'grid',
                                gridTemplateColumns: '1fr 2fr 1fr 1fr',
                                background: 'linear-gradient(135deg, #065f46, #10b981)',
                                borderBottom: '2px solid #f59e0b',
                                color: '#fff',
                                padding: '12px 16px',
                                fontWeight: 'bold',
                                fontSize: '14px',
                                textAlign: 'center',
                                borderTopLeftRadius: '8px',
                                borderTopRightRadius: '8px'
                            }}>
                                <div>الموعد</div>
                                <div>المحتوى</div>
                                <div>الحالة</div>
                                <div>إجراءات</div>
                            </div>
                            {overdueReviews.map((review, index) => (
                                <div key={review.id} style={{
                                    display: 'grid',
                                    gridTemplateColumns: '1fr 2fr 1fr 1fr',
                                    background: darkMode ? 'var(--bg-secondary)' : '#fff',
                                    padding: '16px',
                                    border: darkMode ? '1px solid var(--border-light)' : '1px solid #e2e8f0',
                                    borderTop: 'none',
                                    alignItems: 'center',
                                    textAlign: 'center',
                                    color: darkMode ? 'var(--text-primary)' : '#334155',
                                    fontSize: '14px',
                                    fontWeight: 600,
                                    borderBottomLeftRadius: index === overdueReviews.length - 1 ? '8px' : '0',
                                    borderBottomRightRadius: index === overdueReviews.length - 1 ? '8px' : '0'
                                }}>
                                    <div>{new Date(review.scheduledFor).toLocaleDateString('ar-DZ')}</div>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                        <span style={{ background: darkMode ? 'var(--bg-tertiary)' : '#f8fafc', padding: '4px 8px', borderRadius: '4px', border: darkMode ? '1px solid var(--border-light)' : '1px solid #e2e8f0' }}>
                                            {review.surah} {review.fromAyah ? `الآية ${review.fromAyah}` : ''}
                                        </span>
                                        {(review.toSurah || review.toAyah) && (
                                            <span style={{ background: darkMode ? 'var(--bg-tertiary)' : '#f8fafc', padding: '4px 8px', borderRadius: '4px', border: darkMode ? '1px solid var(--border-light)' : '1px solid #e2e8f0' }}>
                                                {review.toSurah || review.surah} {review.toAyah ? `الآية ${review.toAyah}` : ''}
                                            </span>
                                        )}
                                    </div>
                                    <div>
                                        <span style={{
                                            background: '#fef2f2',
                                            color: '#ef4444',
                                            padding: '6px 16px', borderRadius: '12px', fontSize: '13px', fontWeight: 'bold'
                                        }}>
                                            متأخرة
                                        </span>
                                    </div>
                                    <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                                        {completing === review.id ? (
                                            <div className="loader" style={{ width: '20px', height: '20px', margin: '0 10px' }} />
                                        ) : (
                                            <>
                                                <button onClick={() => {
                                                    const qualityStr = prompt('تقييم المراجعة (1=ضعيف, 3=متوسط, 5=ممتاز)', '5');
                                                    if (qualityStr && ['1', '3', '5'].includes(qualityStr)) {
                                                        handleCompleteReview(review.id, parseInt(qualityStr));
                                                    }
                                                }} style={{ background: '#ecfdf5', color: '#10b981', border: 'none', padding: '6px', borderRadius: '6px', cursor: 'pointer' }} title="إتمام المراجعة">
                                                    <CheckCircle size={16} />
                                                </button>
                                                <button onClick={() => handleDeleteReview(review.id)} style={{ background: '#fef2f2', color: '#ef4444', border: 'none', padding: '6px', borderRadius: '6px', cursor: 'pointer' }}>
                                                    <Trash2 size={16} />
                                                </button>
                                            </>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* Today's Reviews */}
            <div className="card glass" style={{ padding: '24px', borderRadius: '20px', marginBottom: '24px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: 800, marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Clock size={20} style={{ color: '#f59e0b' }} />
                    مراجعات اليوم ({todayReviews.length})
                </h3>
                {todayReviews.length > 0 ? (
                    <div className="table-responsive">
                        <div className="segmented-list" style={{ gap: '0' }}>
                            <div style={{
                                display: 'grid',
                                gridTemplateColumns: '1fr 2fr 1fr 1fr',
                                background: 'linear-gradient(135deg, #065f46, #10b981)',
                                borderBottom: '2px solid #f59e0b',
                                color: '#fff',
                                padding: '12px 16px',
                                fontWeight: 'bold',
                                fontSize: '14px',
                                textAlign: 'center',
                                borderTopLeftRadius: '8px',
                                borderTopRightRadius: '8px'
                            }}>
                                <div>الموعد</div>
                                <div>المحتوى</div>
                                <div>الحالة</div>
                                <div>إجراءات</div>
                            </div>
                            {todayReviews.map((review, index) => (
                                <div key={review.id} style={{
                                    display: 'grid',
                                    gridTemplateColumns: '1fr 2fr 1fr 1fr',
                                    background: darkMode ? 'var(--bg-secondary)' : '#fff',
                                    padding: '16px',
                                    border: darkMode ? '1px solid var(--border-light)' : '1px solid #e2e8f0',
                                    borderTop: 'none',
                                    alignItems: 'center',
                                    textAlign: 'center',
                                    color: darkMode ? 'var(--text-primary)' : '#334155',
                                    fontSize: '14px',
                                    fontWeight: 600,
                                    borderBottomLeftRadius: index === todayReviews.length - 1 ? '8px' : '0',
                                    borderBottomRightRadius: index === todayReviews.length - 1 ? '8px' : '0'
                                }}>
                                    <div>{new Date(review.scheduledFor).toLocaleDateString('ar-DZ')}</div>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                        <span style={{ background: darkMode ? 'var(--bg-tertiary)' : '#f8fafc', padding: '4px 8px', borderRadius: '4px', border: darkMode ? '1px solid var(--border-light)' : '1px solid #e2e8f0' }}>
                                            {review.surah} {review.fromAyah ? `الآية ${review.fromAyah}` : ''}
                                        </span>
                                        {(review.toSurah || review.toAyah) && (
                                            <span style={{ background: darkMode ? 'var(--bg-tertiary)' : '#f8fafc', padding: '4px 8px', borderRadius: '4px', border: darkMode ? '1px solid var(--border-light)' : '1px solid #e2e8f0' }}>
                                                {review.toSurah || review.surah} {review.toAyah ? `الآية ${review.toAyah}` : ''}
                                            </span>
                                        )}
                                    </div>
                                    <div>
                                        <span style={{
                                            background: '#fff7ed',
                                            color: '#ea580c',
                                            padding: '6px 16px', borderRadius: '12px', fontSize: '13px', fontWeight: 'bold'
                                        }}>
                                            اليوم
                                        </span>
                                    </div>
                                    <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                                        {completing === review.id ? (
                                            <div className="loader" style={{ width: '20px', height: '20px', margin: '0 10px' }} />
                                        ) : (
                                            <>
                                                <button onClick={() => {
                                                    const qualityStr = prompt('تقييم المراجعة (1=ضعيف, 3=متوسط, 5=ممتاز)', '5');
                                                    if (qualityStr && ['1', '3', '5'].includes(qualityStr)) {
                                                        handleCompleteReview(review.id, parseInt(qualityStr));
                                                    }
                                                }} style={{ background: '#ecfdf5', color: '#10b981', border: 'none', padding: '6px', borderRadius: '6px', cursor: 'pointer' }} title="إتمام المراجعة">
                                                    <CheckCircle size={16} />
                                                </button>
                                                <button onClick={() => handleDeleteReview(review.id)} style={{ background: '#fef2f2', color: '#ef4444', border: 'none', padding: '6px', borderRadius: '6px', cursor: 'pointer' }}>
                                                    <Trash2 size={16} />
                                                </button>
                                            </>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ) : (
                    <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
                        <CheckCircle size={48} style={{ marginBottom: '16px', opacity: 0.3, color: '#10b981' }} />
                        <p>لا توجد مراجعات مطلوبة اليوم</p>
                    </div>
                )}
            </div>

            {/* Upcoming Reviews */}
            {upcomingReviews.length > 0 && (
                <div className="card glass" style={{ padding: '24px', borderRadius: '20px', marginBottom: '24px' }}>
                    <h3 style={{ fontSize: '18px', fontWeight: 800, marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <Calendar size={20} style={{ color: '#3b82f6' }} />
                        مراجعات قادمة ({upcomingReviews.length})
                    </h3>
                    <div className="table-responsive">
                        <div className="segmented-list" style={{ gap: '0' }}>
                            <div style={{
                                display: 'grid',
                                gridTemplateColumns: '1fr 2fr 1fr 1fr',
                                background: 'linear-gradient(135deg, #065f46, #10b981)',
                                borderBottom: '2px solid #f59e0b',
                                color: '#fff',
                                padding: '12px 16px',
                                fontWeight: 'bold',
                                fontSize: '14px',
                                textAlign: 'center',
                                borderTopLeftRadius: '8px',
                                borderTopRightRadius: '8px'
                            }}>
                                <div>الموعد</div>
                                <div>المحتوى</div>
                                <div>الحالة</div>
                                <div>إجراءات</div>
                            </div>
                            {upcomingReviews.slice(0, 10).map((review, index) => (
                                <div key={review.id} style={{
                                    display: 'grid',
                                    gridTemplateColumns: '1fr 2fr 1fr 1fr',
                                    background: darkMode ? 'var(--bg-secondary)' : '#fff',
                                    padding: '16px',
                                    border: darkMode ? '1px solid var(--border-light)' : '1px solid #e2e8f0',
                                    borderTop: 'none',
                                    alignItems: 'center',
                                    textAlign: 'center',
                                    color: darkMode ? 'var(--text-primary)' : '#334155',
                                    fontSize: '14px',
                                    fontWeight: 600,
                                    borderBottomLeftRadius: index === Math.min(upcomingReviews.length, 10) - 1 ? '8px' : '0',
                                    borderBottomRightRadius: index === Math.min(upcomingReviews.length, 10) - 1 ? '8px' : '0'
                                }}>
                                    <div>{new Date(review.scheduledFor).toLocaleDateString('ar-DZ')}</div>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                        <span style={{ background: darkMode ? 'var(--bg-tertiary)' : '#f8fafc', padding: '4px 8px', borderRadius: '4px', border: darkMode ? '1px solid var(--border-light)' : '1px solid #e2e8f0' }}>
                                            {review.surah} {review.fromAyah ? `الآية ${review.fromAyah}` : ''}
                                        </span>
                                        {(review.toSurah || review.toAyah) && (
                                            <span style={{ background: darkMode ? 'var(--bg-tertiary)' : '#f8fafc', padding: '4px 8px', borderRadius: '4px', border: darkMode ? '1px solid var(--border-light)' : '1px solid #e2e8f0' }}>
                                                {review.toSurah || review.surah} {review.toAyah ? `الآية ${review.toAyah}` : ''}
                                            </span>
                                        )}
                                    </div>
                                    <div>
                                        <span style={{
                                            background: '#f8fafc',
                                            color: '#64748b',
                                            padding: '6px 16px', borderRadius: '12px', fontSize: '13px', fontWeight: 'bold'
                                        }}>
                                            قادمة
                                        </span>
                                    </div>
                                    <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                                        {completing === review.id ? (
                                            <div className="loader" style={{ width: '20px', height: '20px', margin: '0 10px' }} />
                                        ) : (
                                            <>
                                                <button onClick={() => {
                                                    const qualityStr = prompt('تقييم المراجعة (1=ضعيف, 3=متوسط, 5=ممتاز)', '5');
                                                    if (qualityStr && ['1', '3', '5'].includes(qualityStr)) {
                                                        handleCompleteReview(review.id, parseInt(qualityStr));
                                                    }
                                                }} style={{ background: '#ecfdf5', color: '#10b981', border: 'none', padding: '6px', borderRadius: '6px', cursor: 'pointer' }} title="إتمام المراجعة">
                                                    <CheckCircle size={16} />
                                                </button>
                                                <button onClick={() => handleDeleteReview(review.id)} style={{ background: '#fef2f2', color: '#ef4444', border: 'none', padding: '6px', borderRadius: '6px', cursor: 'pointer' }}>
                                                    <Trash2 size={16} />
                                                </button>
                                            </>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* Completed Reviews History */}
            {showHistory && (
                <div className="card glass" style={{ padding: '24px', borderRadius: '20px' }}>
                    <h3 style={{ fontSize: '18px', fontWeight: 800, marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <History size={20} style={{ color: '#10b981' }} />
                        سجل المراجعات المكتملة ({completedReviews.length})
                    </h3>
                    {completedReviews.length > 0 ? (
                        <div className="table-responsive">
                            <div className="segmented-list" style={{ gap: '0' }}>
                                <div style={{
                                    display: 'grid',
                                    gridTemplateColumns: '1fr 2fr 1fr 1fr 1fr',
                                    background: 'linear-gradient(135deg, #065f46, #10b981)',
                                    borderBottom: '2px solid #f59e0b',
                                    color: '#fff',
                                    padding: '12px 16px',
                                    fontWeight: 'bold',
                                    fontSize: '14px',
                                    textAlign: 'center',
                                    borderTopLeftRadius: '8px',
                                    borderTopRightRadius: '8px'
                                }}>
                                    <div>التاريخ</div>
                                    <div>المحتوى</div>
                                    <div>التقييم</div>
                                    <div>ملاحظات</div>
                                    <div>العمليات</div>
                                </div>
                                {completedReviews.map((review, index) => (
                                    <div
                                        key={review.id}
                                        style={{
                                            padding: '0',
                                            background: darkMode ? 'var(--bg-secondary)' : '#fff',
                                            border: darkMode ? '1px solid var(--border-light)' : '1px solid #e2e8f0',
                                            borderTop: 'none',
                                            borderBottomLeftRadius: index === completedReviews.length - 1 ? '8px' : '0',
                                            borderBottomRightRadius: index === completedReviews.length - 1 ? '8px' : '0',
                                        }}
                                    >
                                        {editingCompletedId === review.id ? (
                                            /* Inline Edit Form — same layout as Add form */
                                            <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '12px', borderBottom: '1px solid var(--border-light)' }}>
                                                    <span style={{ fontWeight: 800, fontSize: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                        <Edit size={16} style={{ color: 'var(--primary)' }} />
                                                        تعديل المراجعة
                                                    </span>
                                                    <button onClick={() => setEditingCompletedId(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: '4px' }}>
                                                        <X size={18} />
                                                    </button>
                                                </div>

                                                {/* Row 1: Date + Notes */}
                                                <div className="grid grid-2" style={{ gap: '16px' }}>
                                                    <div className="form-group" style={{ margin: 0 }}>
                                                        <label className="form-label" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>تاريخ المراجعة *</label>
                                                        <input type="date" value={editForm.scheduledFor} onChange={e => setEditForm(p => ({ ...p, scheduledFor: e.target.value }))} className="form-input" style={{ borderRadius: '12px' }} />
                                                    </div>
                                                    <div className="form-group" style={{ margin: 0 }}>
                                                        <label className="form-label" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>ملاحظات</label>
                                                        <input type="text" value={editForm.notes} onChange={e => setEditForm(p => ({ ...p, notes: e.target.value }))} className="form-input" style={{ borderRadius: '12px' }} placeholder="ملاحظات إضافية..." />
                                                    </div>
                                                </div>

                                                {/* Row 2: Surahs */}
                                                <div className="grid grid-2" style={{ gap: '16px' }}>
                                                    <div className="form-group" style={{ margin: 0 }}>
                                                        <label className="form-label" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>من سورة *</label>
                                                        <select value={editForm.surah} onChange={e => {
                                                            const val = e.target.value
                                                            const autoHizb = val ? getHizbBySurah(val) : null
                                                            setEditForm(p => ({ ...p, surah: val, hizb: autoHizb ? `الحزب ${autoHizb}` : p.hizb }))
                                                        }} className="form-input" style={{ borderRadius: '12px' }} required>
                                                            <option value="">-- اختر السورة --</option>
                                                            {surahNames.map(s => <option key={s} value={s}>{s}</option>)}
                                                        </select>
                                                    </div>
                                                    <div className="form-group" style={{ margin: 0 }}>
                                                        <label className="form-label" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>إلى سورة</label>
                                                        <select value={editForm.toSurah} onChange={e => setEditForm(p => ({ ...p, toSurah: e.target.value }))} className="form-input" style={{ borderRadius: '12px' }}>
                                                            <option value="">-- اختياري --</option>
                                                            {surahNames.map(s => <option key={s} value={s}>{s}</option>)}
                                                        </select>
                                                    </div>
                                                </div>

                                                {/* Row 3: Ayahs */}
                                                <div className="grid grid-2" style={{ gap: '16px' }}>
                                                    <div className="form-group" style={{ margin: 0 }}>
                                                        <label className="form-label" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>من آية</label>
                                                        <input type="number" value={editForm.fromAyah} onChange={e => setEditForm(p => ({ ...p, fromAyah: e.target.value }))} className="form-input" style={{ borderRadius: '12px' }} min="1" />
                                                    </div>
                                                    <div className="form-group" style={{ margin: 0 }}>
                                                        <label className="form-label" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>إلى آية</label>
                                                        <input type="number" value={editForm.toAyah} onChange={e => setEditForm(p => ({ ...p, toAyah: e.target.value }))} className="form-input" style={{ borderRadius: '12px' }} min="1" />
                                                    </div>
                                                </div>

                                                {/* Row 4: Hizbs */}
                                                <div className="grid grid-2" style={{ gap: '16px' }}>
                                                    <div className="form-group" style={{ margin: 0 }}>
                                                        <label className="form-label" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>الحزب</label>
                                                        <select value={editForm.hizb} onChange={e => setEditForm(p => ({ ...p, hizb: e.target.value }))} className="form-input" style={{ borderRadius: '12px' }}>
                                                            <option value="">-- الحزب --</option>
                                                            {ahzabNames.map(h => <option key={h} value={h}>{h}</option>)}
                                                        </select>
                                                    </div>
                                                    <div className="form-group" style={{ margin: 0 }}>
                                                        <label className="form-label" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>إلى حزب</label>
                                                        <select value={editForm.toHizb} onChange={e => setEditForm(p => ({ ...p, toHizb: e.target.value }))} className="form-input" style={{ borderRadius: '12px' }}>
                                                            <option value="">-- اختياري --</option>
                                                            {ahzabNames.map(h => <option key={h} value={h}>{h}</option>)}
                                                        </select>
                                                    </div>
                                                </div>

                                                {/* Quality Rating */}
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                                    <span style={{ fontSize: '13px', color: 'var(--text-muted)', fontWeight: 700 }}>التقييم:</span>
                                                    {[
                                                        { quality: 1, label: 'ضعيف', color: '#ef4444', emoji: '📝' },
                                                        { quality: 3, label: 'متوسط', color: '#f59e0b', emoji: '👍' },
                                                        { quality: 5, label: 'ممتاز', color: '#10b981', emoji: '🌟' }
                                                    ].map(({ quality, label, color, emoji }) => (
                                                        <button
                                                            key={quality}
                                                            onClick={() => setEditForm(p => ({ ...p, quality }))}
                                                            style={{
                                                                padding: '8px 16px',
                                                                borderRadius: '10px',
                                                                fontSize: '13px',
                                                                fontWeight: 700,
                                                                background: editForm.quality === quality ? `${color}25` : 'transparent',
                                                                color: color,
                                                                border: editForm.quality === quality ? `2px solid ${color}` : `1px solid ${color}30`,
                                                                cursor: 'pointer',
                                                                transition: 'all 0.2s',
                                                                transform: editForm.quality === quality ? 'scale(1.05)' : 'scale(1)'
                                                            }}
                                                        >
                                                            {emoji} {label}
                                                        </button>
                                                    ))}
                                                </div>

                                                {/* Actions */}
                                                <div style={{ display: 'flex', gap: '12px', marginTop: '4px' }}>
                                                    <button onClick={handleUpdateCompletedReview} className="btn btn-primary" style={{ padding: '12px 32px', borderRadius: '14px', display: 'flex', alignItems: 'center', gap: '6px' }} disabled={saving || !editForm.surah}>
                                                        <Save size={16} />
                                                        {saving ? 'جاري الحفظ...' : 'حفظ التعديلات'}
                                                    </button>
                                                    <button onClick={() => setEditingCompletedId(null)} className="btn btn-secondary" style={{ padding: '12px 24px', borderRadius: '14px' }}>إلغاء</button>
                                                </div>
                                            </div>
                                        ) : (
                                            /* Normal Display */
                                            < div style={{
                                                display: 'grid',
                                                gridTemplateColumns: '1fr 2fr 1fr 1fr 1fr',
                                                alignItems: 'center',
                                                textAlign: 'center',
                                                width: '100%',
                                                color: darkMode ? 'var(--text-primary)' : '#334155',
                                                fontSize: '14px',
                                                fontWeight: 600,
                                            }}>
                                                <div>{new Date(review.scheduledFor).toLocaleDateString('ar-DZ')}</div>
                                                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                                    <span style={{ background: darkMode ? 'var(--bg-tertiary)' : '#f8fafc', padding: '4px 8px', borderRadius: '4px', border: darkMode ? '1px solid var(--border-light)' : '1px solid #e2e8f0' }}>
                                                        {review.surah} {review.fromAyah ? `الآية ${review.fromAyah}` : ''}
                                                    </span>
                                                    {(review.toSurah || review.toAyah) && (
                                                        <span style={{ background: darkMode ? 'var(--bg-tertiary)' : '#f8fafc', padding: '4px 8px', borderRadius: '4px', border: darkMode ? '1px solid var(--border-light)' : '1px solid #e2e8f0' }}>
                                                            {review.toSurah || review.surah} {review.toAyah ? `الآية ${review.toAyah}` : ''}
                                                        </span>
                                                    )}
                                                </div>
                                                <div style={{ display: 'flex', justifyContent: 'center', gap: '2px', color: '#f59e0b' }}>
                                                    {[...Array(5)].map((_, i) => (
                                                        <Star key={i} size={14} fill={i < (review.quality || 0) ? '#f59e0b' : 'none'} />
                                                    ))}
                                                </div>
                                                <div style={{ fontSize: '13px', color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={review.notes || ''}>
                                                    {review.notes || '-'}
                                                </div>
                                                <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                                                    <button onClick={() => handleEditCompletedReview(review)} style={{ background: '#f1f5f9', color: '#475569', border: 'none', padding: '6px', borderRadius: '6px', cursor: 'pointer' }} title="تعديل">
                                                        <Edit size={16} />
                                                    </button>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
                            <History size={48} style={{ marginBottom: '16px', opacity: 0.3 }} />
                            <p>لا توجد مراجعات مكتملة بعد</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    )
}
