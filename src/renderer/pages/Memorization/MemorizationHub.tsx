import { useEffect, useState } from 'react'
import {
    BookOpen, Target, Trophy, Calendar, TrendingUp, Clock, Star,
    ChevronLeft, Users, Zap, CheckCircle, AlertCircle, RefreshCw
} from 'lucide-react'
import { SearchableSelect } from '../../components/SearchableSelect'
import { useTheme } from '../../context/ThemeContext'
import {
    getAllStudents,
    getMemorizationStats,
    getPendingReviewSessions
} from '../../services/database'
import { useNavigate } from 'react-router-dom'

interface Student {
    id: number
    firstName: string
    lastName: string
    photo?: string
}

interface Stats {
    totalPages: number
    completedCount: number
    completionRate: number
    avgReviewQuality: number
    goalAchievementRate: number
    totalRecitationMinutes: number
    weeklyPages: number
}

interface ReviewSession {
    id: number
    scheduledFor: Date
    surah: string
    hizb?: string
    isCompleted: boolean
}

export default function MemorizationHub() {
    const { darkMode } = useTheme()
    const navigate = useNavigate()
    const [students, setStudents] = useState<Student[]>([])
    const [selectedStudent, setSelectedStudent] = useState<number | null>(null)
    const [stats, setStats] = useState<Stats | null>(null)
    const [pendingReviews, setPendingReviews] = useState<ReviewSession[]>([])
    const [loading, setLoading] = useState(true)
    const [loadingStats, setLoadingStats] = useState(false)

    useEffect(() => {
        loadInitialData()
    }, [])

    useEffect(() => {
        if (selectedStudent) {
            loadStudentData(selectedStudent)
        }
    }, [selectedStudent])

    async function loadInitialData() {
        try {
            const studentsData = await getAllStudents()
            setStudents(studentsData)
            if (studentsData.length > 0) {
                setSelectedStudent(studentsData[0].id)
            }
        } catch (error) {
            console.error('Error loading data:', error)
        } finally {
            setLoading(false)
        }
    }

    async function loadStudentData(studentId: number) {
        setLoadingStats(true)
        try {
            const [statsData, reviewsData] = await Promise.all([
                getMemorizationStats(studentId),
                getPendingReviewSessions(studentId)
            ])
            setStats(statsData)
            setPendingReviews(reviewsData)
        } catch (error) {
            console.error('Error loading student data:', error)
        } finally {
            setLoadingStats(false)
        }
    }

    if (loading) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
                <div className="loader"></div>
            </div>
        )
    }

    const selectedStudentData = students.find(s => s.id === selectedStudent)

    return (
        <div className="fade-in">
            {/* Standard Page Header */}
            <div className="page-header" style={{ marginBottom: '40px' }}>
                <div>
                    <h1 className="page-title" style={{ fontSize: '32px', letterSpacing: '-1px' }}>مركز الحفظ</h1>
                    <p className="page-subtitle" style={{ fontSize: '15px' }}>إدارة شاملة لرحلة حفظ القرآن الكريم والمراجعة المستمرة</p>
                </div>
            </div>

            {/* Student Selector Card */}
            <div className="card glass-card" style={{ padding: '24px', borderRadius: '24px', marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: 'rgba(16, 185, 129, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10b981' }}>
                    <Users size={28} />
                </div>
                <div style={{ flex: 1 }}>
                    <label style={{ display: 'block', fontSize: '14px', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '8px' }}>اختر الطالب لعرض ومتابعة الحفظ</label>
                    <div style={{ position: 'relative' }}>
                        <SearchableSelect
                            value={selectedStudent || ''}
                            onChange={(val: string | number) => setSelectedStudent(Number(val))}
                            options={students.map(s => ({ value: s.id, label: `${s.firstName} ${s.lastName}` }))}
                            placeholder="-- اختر الطالب --"
                            className="premium-input"
                            style={{ height: '54px', fontSize: '16px', fontWeight: 700, borderRadius: '16px' }}
                        />
                    </div>
                </div>
            </div>

            {loadingStats ? (
                <div style={{ display: 'flex', justifyContent: 'center', padding: '60px' }}>
                    <div className="loader"></div>
                </div>
            ) : (
                <>
                    {/* Stats Grid */}
                    <div className="grid grid-3" style={{ gap: '16px', marginBottom: '24px' }}>
                        <StatCard
                            icon={<BookOpen size={24} />}
                            label="صفحات محفوظة"
                            value={stats?.totalPages || 0}
                            color="#10b981"
                            darkMode={darkMode}
                        />
                        <StatCard
                            icon={<CheckCircle size={24} />}
                            label="نسبة الإتمام"
                            value={`${stats?.completionRate || 0}%`}
                            color="#3b82f6"
                            darkMode={darkMode}
                        />
                        <StatCard
                            icon={<Clock size={24} />}
                            label="المراجعات المعلقة"
                            value={pendingReviews.length || 0}
                            color="#8b5cf6"
                            darkMode={darkMode}
                        />
                    </div>

                    {/* Main Content Area */}
                    <div style={{ marginBottom: '24px' }}>
                        {/* Pending Reviews Card */}
                        <div className="card glass" style={{ padding: '24px', borderRadius: '20px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
                                <h3 style={{ fontSize: '18px', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <RefreshCw size={20} style={{ color: '#f59e0b' }} />
                                    مراجعات اليوم
                                </h3>
                                <span className="badge badge-warning" style={{ padding: '6px 12px' }}>
                                    {pendingReviews.length} مراجعة
                                </span>
                            </div>
                            {pendingReviews.length > 0 ? (
                                <div className="table-responsive">
                                    <div className="segmented-list" style={{ gap: '0' }}>
                                        <div style={{
                                            display: 'grid',
                                            gridTemplateColumns: '1.5fr 3fr 1fr',
                                            background: 'linear-gradient(135deg, #065f46, #10b981)',
                                            borderBottom: '2px solid #f59e0b',
                                            color: '#fff',
                                            padding: '14px 20px',
                                            fontWeight: 'bold',
                                            fontSize: '14px',
                                            textAlign: 'center',
                                            borderTopLeftRadius: '12px',
                                            borderTopRightRadius: '12px'
                                        }}>
                                            <div>الموعد</div>
                                            <div>السورة / الحزب</div>
                                            <div>إجراءات</div>
                                        </div>

                                        {pendingReviews.slice(0, 4).map((review, index) => (
                                            <div
                                                key={review.id}
                                                style={{
                                                    display: 'grid',
                                                    gridTemplateColumns: '1.5fr 3fr 1fr',
                                                    background: darkMode ? 'rgba(255,255,255,0.02)' : '#ffffff',
                                                    padding: '16px 20px',
                                                    border: '1px solid var(--border-color)',
                                                    borderTop: 'none',
                                                    alignItems: 'center',
                                                    textAlign: 'center',
                                                    color: 'var(--text-primary)',
                                                    fontSize: '14px',
                                                    fontWeight: 600,
                                                    borderBottomLeftRadius: index === Math.min(pendingReviews.length, 4) - 1 ? '12px' : '0',
                                                    borderBottomRightRadius: index === Math.min(pendingReviews.length, 4) - 1 ? '12px' : '0'
                                                }}
                                            >
                                                <div style={{ color: 'var(--text-secondary)' }}>{new Date(review.scheduledFor).toLocaleDateString('ar-DZ')}</div>
                                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                                                    <span style={{
                                                        background: darkMode ? 'rgba(16, 185, 129, 0.1)' : '#ecfdf5',
                                                        color: '#10b981',
                                                        padding: '6px 12px',
                                                        borderRadius: '8px',
                                                    }}>
                                                        {review.surah}
                                                    </span>
                                                    {review.hizb && (
                                                        <span style={{
                                                            background: darkMode ? 'rgba(245, 158, 11, 0.1)' : '#fffbeb',
                                                            color: '#f59e0b',
                                                            padding: '6px 12px',
                                                            borderRadius: '8px',
                                                        }}>
                                                            {review.hizb}
                                                        </span>
                                                    )}
                                                </div>
                                                <div>
                                                    <button
                                                        className="btn btn-primary"
                                                        style={{ padding: '8px 16px', borderRadius: '10px', fontSize: '13px', background: 'linear-gradient(135deg, #10b981, #059669)', border: 'none' }}
                                                        onClick={() => navigate(`/memorization/reviews?studentId=${selectedStudent}`)}
                                                    >
                                                        بدء
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    {pendingReviews.length > 4 && (
                                        <div style={{ textAlign: 'center', marginTop: '16px' }}>
                                            <button
                                                className="btn btn-link"
                                                style={{ color: '#10b981', fontWeight: 800 }}
                                                onClick={() => navigate(`/memorization/reviews?studentId=${selectedStudent}`)}
                                            >
                                                عرض جميع المراجعات ({pendingReviews.length})
                                            </button>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <div style={{ textAlign: 'center', padding: '24px', color: 'var(--text-muted)' }}>
                                    <CheckCircle size={40} style={{ marginBottom: '12px', opacity: 0.3, color: '#10b981' }} />
                                    <p>لا توجد مراجعات مطلوبة اليوم</p>
                                </div>
                            )}
                        </div>
                    </div>


                    {/* Quick Actions */}
                    <div className="grid grid-3" style={{ gap: '16px', marginTop: '24px' }}>
                        <QuickAction
                            icon={<BookOpen size={24} />}
                            label="تسجيل حفظ"
                            onClick={() => navigate('/memorization/entry')}
                            color="#10b981"
                            darkMode={darkMode}
                        />
                        <QuickAction
                            icon={<RefreshCw size={24} />}
                            label="جدول المراجعة"
                            onClick={() => navigate(`/memorization/reviews?studentId=${selectedStudent}`)}
                            color="#3b82f6"
                            darkMode={darkMode}
                        />
                        <QuickAction
                            icon={<TrendingUp size={24} />}
                            label="الإحصائيات"
                            onClick={() => navigate('/memorization/statistics')}
                            color="#8b5cf6"
                            darkMode={darkMode}
                        />
                    </div>
                </>
            )}
        </div>
    )
}

function StatCard({ icon, label, value, color, darkMode }: {
    icon: React.ReactNode
    label: string
    value: string | number
    color: string
    darkMode: boolean
}) {
    return (
        <div className="card glass hover-shine" style={{
            padding: '24px',
            borderRadius: '20px',
            background: darkMode
                ? `linear-gradient(135deg, ${color}15, ${color}05)`
                : `linear-gradient(135deg, ${color}10, #ffffff)`,
            border: `1px solid ${color}20`,
            boxShadow: `0 8px 24px ${color}10`,
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
                <div style={{
                    color,
                    background: `${color}15`,
                    padding: '12px',
                    borderRadius: '14px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}>
                    {icon}
                </div>
                <span style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-secondary)' }}>{label}</span>
            </div>
            <div style={{ fontSize: '36px', fontWeight: 900, color, lineHeight: 1 }}>{value}</div>
        </div>
    )
}

function QuickAction({ icon, label, onClick, color, darkMode }: {
    icon: React.ReactNode
    label: string
    onClick: () => void
    color: string
    darkMode: boolean
}) {
    return (
        <button
            onClick={onClick}
            className="card glass hover-shine"
            style={{
                padding: '28px 24px',
                borderRadius: '20px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '16px',
                cursor: 'pointer',
                border: `1px solid ${color}20`,
                background: darkMode ? `linear-gradient(135deg, var(--bg-secondary), ${color}05)` : `linear-gradient(135deg, #ffffff, ${color}05)`,
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                boxShadow: `0 4px 12px ${color}08`
            }}
        >
            <div style={{
                width: '64px',
                height: '64px',
                borderRadius: '18px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: `linear-gradient(135deg, ${color}20, ${color}10)`,
                color,
                boxShadow: `inset 0 2px 4px rgba(255,255,255,0.5), 0 8px 16px ${color}15`
            }}>
                {icon}
            </div>
            <span style={{ fontWeight: 800, fontSize: '16px', color: 'var(--text-primary)' }}>{label}</span>
        </button>
    )
}

