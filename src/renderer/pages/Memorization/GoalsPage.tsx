import { useEffect, useState } from 'react'
import { Target, ArrowRight, Plus, CheckCircle, Trash2, Clock, Calendar, RotateCcw } from 'lucide-react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useTheme } from '../../context/ThemeContext'
import { useConfirm } from '../../context/ConfirmContext'
import {
    getAllStudents,
    getTodayGoal,
    createDailyGoal,
    updateGoalProgress,
    getGoalStreak,
    deleteDailyGoal,
    getDailyGoalsByStudent
} from '../../services/database'

interface Student {
    id: number
    firstName: string
    lastName: string
}

interface DailyGoal {
    id: number
    targetType: string
    targetAmount: number
    achievedAmount: number
    isCompleted: boolean
    date: Date
}

export default function GoalsPage() {
    const { darkMode } = useTheme()
    const { showConfirm } = useConfirm()
    const navigate = useNavigate()
    const [searchParams] = useSearchParams()
    const urlStudentId = searchParams.get('studentId')
    const [students, setStudents] = useState<Student[]>([])
    const [selectedStudent, setSelectedStudent] = useState<number | null>(null)
    const [todayGoal, setTodayGoal] = useState<DailyGoal | null>(null)
    const [streak, setStreak] = useState(0)
    const [loading, setLoading] = useState(true)
    const [showForm, setShowForm] = useState(false)
    const [saving, setSaving] = useState(false)
    const [goalHistory, setGoalHistory] = useState<DailyGoal[]>([])
    const [showHistory, setShowHistory] = useState(false)
    const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null)

    function showToast(message: string, type: 'success' | 'error' | 'info' = 'success') {
        setToast({ message, type })
        setTimeout(() => setToast(null), 3000)
    }

    const [goalForm, setGoalForm] = useState({
        targetType: 'pages',
        targetAmount: '1'
    })

    useEffect(() => {
        loadStudents()
    }, [])

    useEffect(() => {
        if (selectedStudent) {
            loadGoalData()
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

    async function loadGoalData() {
        if (!selectedStudent) return
        try {
            const [goalData, streakData, historyData] = await Promise.all([
                getTodayGoal(selectedStudent),
                getGoalStreak(selectedStudent),
                getDailyGoalsByStudent(selectedStudent)
            ])
            setTodayGoal(goalData)
            setStreak(streakData)
            setGoalHistory(historyData || [])
        } catch (error) {
            console.error('Error loading goal:', error)
        }
    }

    async function handleCreateGoal() {
        if (!selectedStudent || !goalForm.targetAmount) return
        setSaving(true)
        try {
            await createDailyGoal({
                studentId: selectedStudent,
                targetType: goalForm.targetType,
                targetAmount: Number(goalForm.targetAmount),
                date: new Date()
            })
            await loadGoalData()
            setShowForm(false)
            showToast('✅ تم تحديد الهدف بنجاح!')
        } catch (error) {
            console.error('Error creating goal:', error)
            showToast('❌ خطأ في إنشاء الهدف', 'error')
        } finally {
            setSaving(false)
        }
    }

    async function handleUpdateProgress(newAmount: number) {
        if (!todayGoal) return
        try {
            await updateGoalProgress(todayGoal.id, newAmount)
            await loadGoalData()
            if (newAmount >= todayGoal.targetAmount) {
                showToast('🎉 تم إكمال الهدف بنجاح!')
            } else {
                showToast('📈 تم تحديث التقدم', 'info')
            }
        } catch (error) {
            console.error('Error updating progress:', error)
        }
    }

    async function handleDeleteGoal() {
        if (!todayGoal) return
        const isConfirmed = await showConfirm('هل أنت متأكد من حذف هدف اليوم؟')
        if (!isConfirmed) return
        try {
            await deleteDailyGoal(todayGoal.id)
            setTodayGoal(null)
            await loadGoalData()
            showToast('🗑️ تم حذف الهدف', 'info')
        } catch (error) {
            console.error('Error deleting goal:', error)
        }
    }

    async function handleDeleteHistoryGoal(goalId: number) {
        const isConfirmed = await showConfirm('هل أنت متأكد من حذف هذا الهدف؟')
        if (!isConfirmed) return
        try {
            await deleteDailyGoal(goalId)
            await loadGoalData()
            showToast('🗑️ تم حذف الهدف من السجل', 'info')
        } catch (error) {
            console.error('Error deleting goal:', error)
        }
    }

    async function handleResetProgress() {
        if (!todayGoal) return
        try {
            await updateGoalProgress(todayGoal.id, 0)
            await loadGoalData()
            showToast('🔄 تم إعادة التقدم', 'info')
        } catch (error) {
            console.error('Error resetting progress:', error)
        }
    }

    if (loading) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
                <div className="loader"></div>
            </div>
        )
    }

    const progressPercent = todayGoal ? Math.min((todayGoal.achievedAmount / todayGoal.targetAmount) * 100, 100) : 0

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
                        <Target size={28} style={{ color: 'var(--primary)' }} />
                        الأهداف اليومية
                    </h1>
                    <p className="page-subtitle" style={{ fontSize: '15px' }}>تحديد ومتابعة أهداف الحفظ والمراجعة</p>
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
                    {/* Streak Display */}
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '10px 16px',
                        background: streak > 0 ? 'rgba(245, 158, 11, 0.1)' : 'var(--bg-secondary)',
                        borderRadius: '12px',
                        border: streak > 0 ? '1px solid rgba(245, 158, 11, 0.3)' : '1px solid var(--border-light)'
                    }}>
                        <span style={{ fontSize: '20px' }}>{streak > 0 ? '🔥' : '❄️'}</span>
                        <span style={{ fontWeight: 800, color: streak > 0 ? '#f59e0b' : 'var(--text-muted)' }}>
                            {streak} أيام متتالية
                        </span>
                    </div>
                    {/* History Toggle */}
                    <button
                        className={`btn ${showHistory ? 'btn-primary' : 'btn-secondary'}`}
                        style={{ padding: '10px 16px', borderRadius: '12px', fontSize: '13px' }}
                        onClick={() => setShowHistory(!showHistory)}
                    >
                        <Calendar size={16} />
                        {showHistory ? 'إخفاء السجل' : 'سجل الأهداف'}
                    </button>
                </div>
            </div>

            <div className="grid grid-2" style={{ gap: '24px' }}>
                {/* Today's Goal Card */}
                <div className="card glass" style={{ padding: '32px', borderRadius: '20px' }}>
                    <h3 style={{ fontSize: '20px', fontWeight: 800, marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <Target size={22} style={{ color: 'var(--primary)' }} />
                        هدف اليوم
                    </h3>

                    {todayGoal ? (
                        <div>
                            <div style={{
                                padding: '24px',
                                background: todayGoal.isCompleted
                                    ? 'linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(52, 211, 153, 0.05))'
                                    : darkMode ? 'var(--bg-tertiary)' : 'var(--bg-secondary)',
                                borderRadius: '16px',
                                border: todayGoal.isCompleted ? '1px solid rgba(16, 185, 129, 0.3)' : 'none'
                            }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                                    <span style={{ fontSize: '16px', fontWeight: 600 }}>
                                        {getGoalTypeLabel(todayGoal.targetType)}
                                    </span>
                                    <span style={{ fontSize: '24px', fontWeight: 900, color: 'var(--primary)' }}>
                                        {todayGoal.achievedAmount} / {todayGoal.targetAmount}
                                    </span>
                                </div>

                                {/* Progress Bar */}
                                <div style={{
                                    height: '16px',
                                    background: darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.06)',
                                    borderRadius: '8px',
                                    overflow: 'hidden',
                                    marginBottom: '20px'
                                }}>
                                    <div style={{
                                        width: `${progressPercent}%`,
                                        height: '100%',
                                        background: todayGoal.isCompleted
                                            ? 'linear-gradient(90deg, #10b981, #34d399)'
                                            : 'linear-gradient(90deg, var(--primary), var(--primary-light))',
                                        borderRadius: '8px',
                                        transition: 'width 0.5s ease'
                                    }} />
                                </div>

                                {todayGoal.isCompleted ? (
                                    <div style={{
                                        padding: '16px',
                                        background: 'rgba(16, 185, 129, 0.1)',
                                        borderRadius: '12px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '10px',
                                        color: '#10b981',
                                        fontWeight: 700
                                    }}>
                                        <CheckCircle size={20} />
                                        تم تحقيق الهدف بنجاح! 🎉
                                    </div>
                                ) : (
                                    <div style={{ display: 'flex', gap: '8px' }}>
                                        <button
                                            className="btn btn-primary"
                                            style={{ flex: 1, padding: '12px', borderRadius: '12px' }}
                                            onClick={() => handleUpdateProgress(todayGoal.achievedAmount + 1)}
                                        >
                                            <Plus size={18} />
                                            إضافة تقدم
                                        </button>
                                        <button
                                            className="btn btn-secondary"
                                            style={{ padding: '12px', borderRadius: '12px' }}
                                            onClick={() => handleUpdateProgress(todayGoal.targetAmount)}
                                        >
                                            <CheckCircle size={18} />
                                            إكمال
                                        </button>
                                    </div>
                                )}
                            </div>

                            {/* Management Buttons */}
                            <div style={{ display: 'flex', gap: '8px', marginTop: '16px' }}>
                                <button
                                    className="btn"
                                    style={{
                                        flex: 1, padding: '10px', borderRadius: '10px', fontSize: '13px',
                                        background: 'rgba(245, 158, 11, 0.1)', color: '#f59e0b',
                                        border: '1px solid rgba(245, 158, 11, 0.3)'
                                    }}
                                    onClick={handleResetProgress}
                                >
                                    <RotateCcw size={14} />
                                    إعادة التقدم
                                </button>
                                <button
                                    className="btn"
                                    style={{
                                        flex: 1, padding: '10px', borderRadius: '10px', fontSize: '13px',
                                        background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444',
                                        border: '1px solid rgba(239, 68, 68, 0.3)'
                                    }}
                                    onClick={handleDeleteGoal}
                                >
                                    <Trash2 size={14} />
                                    حذف الهدف
                                </button>
                            </div>
                        </div>
                    ) : showForm ? (
                        <div style={{ padding: '24px', background: darkMode ? 'var(--bg-tertiary)' : 'var(--bg-secondary)', borderRadius: '16px' }}>
                            <div className="grid grid-2" style={{ gap: '16px', marginBottom: '16px' }}>
                                <div>
                                    <label className="form-label">نوع الهدف</label>
                                    <select
                                        value={goalForm.targetType}
                                        onChange={(e) => setGoalForm({ ...goalForm, targetType: e.target.value })}
                                        className="form-input form-select"
                                        style={{ borderRadius: '12px' }}
                                    >
                                        <option value="pages">صفحات</option>
                                        <option value="verses">آيات</option>
                                        <option value="hizb">أحزاب</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="form-label">الكمية</label>
                                    <input
                                        type="number"
                                        value={goalForm.targetAmount}
                                        onChange={(e) => setGoalForm({ ...goalForm, targetAmount: e.target.value })}
                                        className="form-input"
                                        style={{ borderRadius: '12px' }}
                                        min="1"
                                    />
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '12px' }}>
                                <button
                                    className="btn btn-primary"
                                    style={{ flex: 1, padding: '12px', borderRadius: '12px' }}
                                    onClick={handleCreateGoal}
                                    disabled={saving}
                                >
                                    {saving ? 'جاري الحفظ...' : 'تحديد الهدف'}
                                </button>
                                <button
                                    className="btn btn-secondary"
                                    style={{ padding: '12px', borderRadius: '12px' }}
                                    onClick={() => setShowForm(false)}
                                >
                                    إلغاء
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
                            <Target size={48} style={{ marginBottom: '16px', opacity: 0.3 }} />
                            <p style={{ marginBottom: '20px' }}>لم يتم تحديد هدف لليوم</p>
                            <button
                                className="btn btn-primary"
                                style={{ padding: '12px 24px', borderRadius: '12px' }}
                                onClick={() => setShowForm(true)}
                            >
                                <Plus size={18} />
                                تحديد هدف جديد
                            </button>
                        </div>
                    )}
                </div>

                {/* Tips or History */}
                {showHistory ? (
                    <div className="card glass" style={{ padding: '32px', borderRadius: '20px' }}>
                        <h3 style={{ fontSize: '20px', fontWeight: 800, marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <Calendar size={22} style={{ color: '#3b82f6' }} />
                            سجل الأهداف (آخر 30 يوم)
                        </h3>
                        {goalHistory.length > 0 ? (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '400px', overflowY: 'auto' }}>
                                {goalHistory.map(goal => (
                                    <div
                                        key={goal.id}
                                        style={{
                                            padding: '14px 16px',
                                            background: goal.isCompleted
                                                ? 'rgba(16, 185, 129, 0.06)'
                                                : darkMode ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)',
                                            borderRadius: '12px',
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            border: goal.isCompleted ? '1px solid rgba(16, 185, 129, 0.2)' : '1px solid transparent'
                                        }}
                                    >
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                            <span style={{ fontSize: '18px' }}>{goal.isCompleted ? '✅' : '❌'}</span>
                                            <div>
                                                <div style={{ fontWeight: 700, fontSize: '14px' }}>
                                                    {getGoalTypeLabel(goal.targetType)}: {goal.achievedAmount}/{goal.targetAmount}
                                                </div>
                                                <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                                                    {new Date(goal.date).toLocaleDateString('ar-DZ', {
                                                        weekday: 'short', month: 'short', day: 'numeric'
                                                    })}
                                                </div>
                                            </div>
                                        </div>
                                        <button
                                            className="btn"
                                            style={{
                                                padding: '6px 10px', borderRadius: '8px', fontSize: '12px',
                                                background: 'rgba(239, 68, 68, 0.08)', color: '#ef4444',
                                                border: '1px solid rgba(239, 68, 68, 0.2)'
                                            }}
                                            onClick={() => handleDeleteHistoryGoal(goal.id)}
                                        >
                                            <Trash2 size={12} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
                                <Calendar size={48} style={{ marginBottom: '16px', opacity: 0.3 }} />
                                <p>لا يوجد سجل أهداف بعد</p>
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="card glass" style={{ padding: '32px', borderRadius: '20px' }}>
                        <h3 style={{ fontSize: '20px', fontWeight: 800, marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <Clock size={22} style={{ color: '#f59e0b' }} />
                            نصائح للحفظ
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            {[
                                { icon: '📖', text: 'اقرأ الصفحة 5 مرات قبل الحفظ' },
                                { icon: '🔄', text: 'راجع ما حفظته 3 مرات يومياً' },
                                { icon: '🎯', text: 'حدد وقتاً ثابتاً للحفظ كل يوم' },
                                { icon: '🌙', text: 'أفضل أوقات الحفظ: بعد الفجر' },
                                { icon: '🏆', text: 'حافظ على الاستمرارية لزيادة النقاط' }
                            ].map((tip, index) => (
                                <div
                                    key={index}
                                    style={{
                                        padding: '16px',
                                        background: darkMode ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)',
                                        borderRadius: '12px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '12px'
                                    }}
                                >
                                    <span style={{ fontSize: '24px' }}>{tip.icon}</span>
                                    <span style={{ fontWeight: 600 }}>{tip.text}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

function getGoalTypeLabel(type: string): string {
    switch (type) {
        case 'pages': return 'صفحات'
        case 'verses': return 'آيات'
        case 'hizb': return 'أحزاب'
        default: return type
    }
}
