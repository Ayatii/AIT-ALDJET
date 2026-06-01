import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
    Users,
    UsersRound,
    GraduationCap,
    TrendingUp,
    BookOpen,
    Calendar,
    Award,
    Clock,
    Plus,
    CheckCircle2,
    FileBadge,
    BookMarked,
    ArrowLeft,
    ChevronRight,
    Star,
    LayoutDashboard,
    Quote,
    Bell,
    BellOff,
    BellRing,
    MapPin,
    Sun,
    Sunrise,
    Sunset,
    Moon,
    CloudSun,
    CloudMoon,
    Sparkles,
    BarChart3,
    Presentation
} from 'lucide-react'
import { getDashboardStats, getSettings } from '../../services/database'
import { formatAppPath } from '../../utils/path'
import { getPrayerTimesForDate, getNextPrayer, PrayerTimeInfo } from '../../utils/prayerTimes'

interface DashboardStats {
    totalStudents: number
    totalGroups: number
    totalTeachers: number
    attendanceRate: number
    presentCount?: number
    recentMemorization: Array<{
        id: number
        surah: string
        toSurah?: string
        fromAyah?: number
        toAyah?: number
        type?: string
        student: { firstName: string; lastName: string; photo?: string }
        evaluation?: string
        createdAt: Date
    }>
    attendanceStats?: Array<{
        date: string
        displayDate: string
        present: number
        absent: number
        late: number
    }>
}

export default function Dashboard() {
    const [stats, setStats] = useState<DashboardStats | null>(null)
    const [loading, setLoading] = useState(true)
    const [currentTime, setCurrentTime] = useState(new Date())
    const [prayerTimes, setPrayerTimes] = useState<PrayerTimeInfo[]>([])
    const [nextPrayer, setNextPrayer] = useState<{ name: string; time: string; remaining: string } | null>(null)
    const [schoolName, setSchoolName] = useState('آيت علجت')
    const [notificationsEnabled, setNotificationsEnabled] = useState(true)

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date())
        }, 1000)
        return () => clearInterval(timer)
    }, [])

    // Update prayer info only when local minute changes (more efficient)
    useEffect(() => {
        updatePrayerInfo(currentTime)
    }, [currentTime.getMinutes(), currentTime.getHours()])

    function updatePrayerInfo(date: Date = new Date()) {
        try {
            setPrayerTimes(getPrayerTimesForDate(date))
            setNextPrayer(getNextPrayer(date))
        } catch (error) {
            console.error('Error updating prayer times:', error)
        }
    }

    async function loadStats() {
        try {
            const data = await getDashboardStats()
            setStats(data as any)
        } catch (error) {
            console.error('Error loading stats:', error)
        } finally {
            setTimeout(() => setLoading(false), 300)
        }
    }

    async function loadSettings() {
        try {
            const settings = await getSettings()
            if (settings && settings.schoolName) {
                setSchoolName(settings.schoolName)
            }
        } catch (error) {
            console.error('Error loading settings:', error)
        }
    }

    useEffect(() => {
        loadStats()
        loadSettings()
    }, [])

    const { gregorian, hijri, dayName } = (() => {
        const greg = currentTime.toLocaleDateString('ar-DZ', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        })
        const hijr = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-uma', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        }).format(currentTime)
        const day = currentTime.toLocaleDateString('ar-DZ', { weekday: 'long' })

        return { gregorian: greg, hijri: hijr, dayName: day }
    })()

    const getGreeting = () => {
        const hour = currentTime.getHours()
        if (hour < 5) return 'ليلة مباركة'
        if (hour < 12) return 'صباح مبارك'
        if (hour < 18) return 'مساء الخير'
        return 'طابت ليلتك'
    }

    const formatTime = (date: Date) => {
        const hours = date.getHours().toString().padStart(2, '0');
        const minutes = date.getMinutes().toString().padStart(2, '0');
        const seconds = date.getSeconds().toString().padStart(2, '0');
        return `${hours}:${minutes}:${seconds}`;
    }

    if (loading) {
        return <DashboardSkeleton />
    }

    return (
        <div className="fade-in" style={{ minHeight: '100%', paddingBottom: '40px', maxWidth: '1440px', margin: '0 auto', padding: '0 20px' }}>
            {/* Header Section */}
            <div className="page-header" style={{ marginBottom: '40px' }}>
                <div>
                    <h1 className="page-title" style={{ fontSize: '32px', letterSpacing: '-1px' }}>
                        {getGreeting()}، أهلاً بك! ✨
                    </h1>
                    <p className="page-subtitle" style={{ fontSize: '15px' }}>
                        <span style={{ color: 'var(--primary)', fontWeight: 800 }}>{schoolName}</span>
                    </p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
                    <div className="andalusian-shadow sophisticated-glass" style={{
                        padding: '12px 24px',
                        borderRadius: '20px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '16px',
                        border: '1px solid var(--border-light)',
                        boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.05)'
                    }}>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '2px' }}>
                            <span style={{
                                fontSize: '15px',
                                fontWeight: 800,
                                color: 'var(--gold)',
                                fontFamily: "'Cairo', sans-serif",
                                lineHeight: 1.2
                            }}>
                                {hijri}
                            </span>
                            <span style={{
                                fontSize: '11px',
                                fontWeight: 600,
                                color: 'var(--text-muted)',
                                opacity: 0.8
                            }}>
                                {dayName} • {gregorian}
                            </span>
                        </div>
                        <div style={{ height: '30px', width: '1px', background: 'var(--border-light)' }}></div>
                        <div style={{
                            width: '38px',
                            height: '38px',
                            borderRadius: '12px',
                            background: 'rgba(16, 185, 129, 0.08)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'var(--primary)',
                            border: '1px solid rgba(16, 185, 129, 0.1)'
                        }}>
                            <Calendar size={16} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Hero / Prayer Times Section */}
            <section className="andalusian-shadow arch-card royal-gradient" style={{
                marginBottom: '20px',
                padding: '0',
                display: 'flex',
                flexDirection: 'column',
                minHeight: '135px',
                overflow: 'hidden'
            }}>
                <div style={{
                    padding: '8px 40px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flex: 1,
                    position: 'relative',
                    overflow: 'hidden',
                }}>
                    {/* Background Decorative Arches (Subtle) */}
                    <div style={{
                        position: 'absolute',
                        right: '-50px',
                        top: '-50px',
                        width: '250px',
                        height: '250px',
                        border: '30px solid rgba(255,255,255,0.02)',
                        borderRadius: '125px',
                        pointerEvents: 'none',
                        zIndex: 0
                    }}></div>

                    {/* Right: Clock & Location Unit (Now First in RTL flow or just swapped) */}
                    <div style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'flex-start',
                        textAlign: 'right',
                        gap: '6px',
                        position: 'relative',
                        zIndex: 1
                    }}>
                        <div style={{
                            fontSize: '48px',
                            fontWeight: 900,
                            fontFamily: "'Cairo', sans-serif",
                            lineHeight: 0.9,
                            color: 'white',
                            textShadow: '0 8px 30px rgba(0,0,0,0.3)',
                        }}>
                            {formatTime(currentTime)}
                        </div>

                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            padding: '4px 12px',
                            background: 'rgba(251, 191, 36, 0.15)',
                            borderRadius: '100px',
                            border: '1px solid rgba(251, 191, 36, 0.25)',
                            backdropFilter: 'blur(10px)'
                        }}>
                            <MapPin size={10} color="var(--gold-light)" />
                            <span style={{ fontSize: '11px', fontWeight: 800, color: 'var(--gold-light)', letterSpacing: '0.5px' }}>
                                سحاولة، الجزائر
                            </span>
                        </div>

                        <div style={{ position: 'absolute', top: '-40px', right: '-20px', opacity: 0.5 }}>
                            <button
                                onClick={() => setNotificationsEnabled(!notificationsEnabled)}
                                className="smooth-transition"
                                style={{
                                    width: '32px',
                                    height: '32px',
                                    borderRadius: '10px',
                                    background: notificationsEnabled ? 'rgba(251, 191, 36, 0.1)' : 'rgba(255, 255, 255, 0.05)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: notificationsEnabled ? 'var(--gold-light)' : 'white',
                                    border: '1px solid rgba(255,255,255,0.1)',
                                    cursor: 'pointer'
                                }}
                            >
                                {notificationsEnabled ? <BellRing size={14} /> : <BellOff size={14} />}
                            </button>
                        </div>
                    </div>

                    {/* Centered Quote in Middle */}
                    <div style={{
                        position: 'absolute',
                        inset: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        pointerEvents: 'none',
                        zIndex: 1
                    }}>
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            opacity: 0.9,
                            whiteSpace: 'nowrap',
                            pointerEvents: 'auto',
                            background: 'rgba(255, 255, 255, 0.03)',
                            padding: '6px 16px',
                            borderRadius: '100px',
                            backdropFilter: 'blur(5px)'
                        }}>
                            <Quote size={12} color="var(--gold-light)" />
                            <p style={{ margin: 0, fontSize: '15px', fontWeight: 800, color: 'white', fontStyle: 'italic', letterSpacing: '0.3px', fontFamily: "'Cairo', sans-serif" }}>
                                "خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ"
                            </p>
                        </div>
                    </div>

                    {/* Left/Middle: Next Prayer Unit */}
                    <div style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '12px',
                        position: 'relative',
                        zIndex: 1,
                        flex: 1,
                        alignItems: 'flex-end'
                    }}>
                        {nextPrayer && (
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '20px',
                                background: 'rgba(255, 255, 255, 0.08)',
                                backdropFilter: 'blur(20px)',
                                padding: '10px 24px',
                                borderRadius: '20px',
                                border: '1px solid rgba(255,255,255,0.15)',
                                width: 'fit-content',
                                minWidth: '320px',
                                boxShadow: '0 12px 35px rgba(0,0,0,0.15)'
                            }}>
                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', flex: '0 0 auto' }}>
                                    <span style={{ fontSize: '14px', color: 'rgba(255,255,255,0.6)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.8px' }}>الصلاة القادمة</span>
                                    <span style={{ fontSize: '26px', fontWeight: 900, color: 'white', lineHeight: 1.1 }}>{nextPrayer.name}</span>
                                </div>
                                <div style={{ width: '1px', height: '32px', background: 'rgba(255,255,255,0.15)', margin: '0 15px' }}></div>
                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', flex: '1', whiteSpace: 'nowrap' }}>
                                    <span style={{ fontSize: '14px', color: 'rgba(255,255,255,0.6)', fontWeight: 800, marginBottom: '2px', letterSpacing: '0.5px' }}>الوقت المتبقي</span>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <div className="pulse-slow" style={{ width: '7px', height: '7px', borderRadius: '50%', background: 'var(--gold-light)' }}></div>
                                        <span style={{ fontSize: '20px', fontWeight: 900, color: 'var(--gold-light)', whiteSpace: 'nowrap' }}>{nextPrayer.remaining}</span>
                                    </div>
                                </div>
                            </div>
                        )}


                    </div>
                </div>

                {/* Prayer Times Grid */}
                <div style={{
                    background: 'rgba(0,0,0,0.25)',
                    padding: '10px 30px',
                    display: 'flex',
                    gap: '8px',
                    backdropFilter: 'blur(35px)',
                    position: 'relative',
                    borderTop: '1px solid rgba(255,255,255,0.08)'
                }}>
                    {prayerTimes.map((prayer) => {
                        const isNext = nextPrayer?.name === prayer.name;

                        // Map icons to prayers
                        const prayerIcons: Record<string, any> = {
                            'الفجر': CloudMoon,
                            'الشروق': Sunrise,
                            'الظهر': Sun,
                            'العصر': CloudSun,
                            'المغرب': Sunset,
                            'العشاء': Moon
                        };
                        const Icon = prayerIcons[prayer.name] || Sparkles;

                        return (
                            <div key={prayer.id} className="smooth-transition" style={{
                                flex: 1,
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                padding: '8px 10px',
                                borderRadius: '15px',
                                background: isNext ? 'rgba(255,255,255,0.12)' : 'transparent',
                                border: isNext ? '1px solid rgba(255,255,255,0.2)' : '1px solid transparent',
                                transform: isNext ? 'scale(1.04) translateY(-1px)' : 'none',
                                position: 'relative',
                                overflow: 'hidden',
                                boxShadow: isNext ? '0 10px 20px -10px rgba(0,0,0,0.5)' : 'none'
                            }}>
                                <div style={{
                                    width: '36px',
                                    height: '36px',
                                    borderRadius: '11px',
                                    background: isNext ? 'var(--gold)' : 'rgba(255,255,255,0.05)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    marginBottom: '6px',
                                    color: isNext ? 'white' : 'rgba(255,255,255,0.4)',
                                    transition: 'all 0.4s'
                                }}>
                                    <Icon size={22} strokeWidth={2.5} />
                                </div>
                                <span style={{ fontSize: '14px', fontWeight: 800, color: isNext ? 'white' : 'rgba(255,255,255,0.5)', marginBottom: '1px', textTransform: 'uppercase' }}>{prayer.name}</span>
                                <span style={{ fontSize: '20px', fontWeight: 900, color: 'white' }}>{prayer.time}</span>

                                {isNext && (
                                    <div style={{
                                        position: 'absolute',
                                        bottom: 0,
                                        left: 0,
                                        height: '3px',
                                        width: '100%',
                                        background: 'var(--gold)',
                                        boxShadow: '0 0 15px var(--gold)'
                                    }}></div>
                                )}
                            </div>
                        )
                    })}
                </div>
            </section>

            <section style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '30px' }}>
                <StatCard icon={GraduationCap} value={stats?.totalStudents || 0} label="عدد الطلبة" color="#8b5cf6" />
                <StatCard 
                    icon={Calendar} 
                    value={
                        (stats?.presentCount !== undefined && stats.presentCount > 0) 
                            ? stats.presentCount 
                            : (stats?.attendanceStats?.slice(-1)[0]?.present || 0)
                    } 
                    label="حضور اليوم" 
                    color="#10b981" 
                />
                <StatCard icon={Presentation} value={stats?.totalTeachers || 0} label="عدد الأساتذة" color="#f59e0b" />
                <StatCard icon={Users} value={stats?.totalGroups || 0} label="عدد الأفواج" color="#2563eb" />
            </section>

            {/* Quick Actions Section */}
            <section style={{ marginBottom: '40px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                    <div style={{ width: '32px', height: '8px', background: 'var(--gold)', borderRadius: '100px' }}></div>
                    <h2 style={{ fontSize: '20px', fontWeight: 900, color: 'var(--text-primary)', margin: 0 }}>الوصول السريع</h2>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '15px' }}>
                    <QuickActionCard to="/students/new" icon={Plus} label="إضافة طالب" color="#065f46" description="تسجيل طالب" />
                    <QuickActionCard to="/attendance" icon={CheckCircle2} label="سجل الحضور" color="#1e3a8a" description="رصد الغياب" />
                    <QuickActionCard to="/memorization" icon={BookMarked} label="متابعة الحفظ" color="#d97706" description="رصد التقدم" />
                    <QuickActionCard to="/certificates" icon={FileBadge} label="الشهادات" color="#b91c1c" description="إصدار الشهادات" />
                </div>
            </section>

            {/* Split Content Area: Recent Memorization & Attendance Chart */}
            <div style={{ display: 'grid', gridTemplateColumns: '400px 1fr', gap: '30px', alignItems: 'start' }}>
                {/* Recent Activity / Memorization */}
                <section className="andalusian-shadow arch-card" style={{ background: 'var(--bg-primary)', height: '100%' }}>
                    <div style={{
                        padding: '16px 24px',
                        borderBottom: '1px solid var(--border-light)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        background: 'var(--ivory)'
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <div style={{
                                width: '30px',
                                height: '30px',
                                borderRadius: '8px',
                                background: 'rgba(var(--primary-rgb), 0.1)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: 'var(--primary)'
                            }}>
                                <Quote size={16} />
                            </div>
                            <h3 style={{ fontSize: '16px', fontWeight: 900, color: 'var(--text-primary)', margin: 0 }}>آخر التسميعات</h3>
                        </div>
                    </div>

                    <div style={{ padding: '0' }}>
                        {stats?.recentMemorization && stats.recentMemorization.length > 0 ? (
                            <table style={{ width: '100%', borderCollapse: 'collapse', direction: 'rtl' }}>
                                <thead style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-light)' }}>
                                    <tr>
                                        <th style={{ padding: '12px 16px', textAlign: 'right', fontSize: '12px', color: 'var(--text-muted)', fontWeight: 800 }}>الطالب</th>
                                        <th style={{ padding: '12px 16px', textAlign: 'right', fontSize: '12px', color: 'var(--text-muted)', fontWeight: 800 }}>السورة</th>
                                        <th style={{ padding: '12px 16px', textAlign: 'center', fontSize: '12px', color: 'var(--text-muted)', fontWeight: 800 }}>التقييم</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {stats.recentMemorization.map((item) => (
                                        <tr key={item.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                                            <td style={{ padding: '12px 16px', fontSize: '13px', fontWeight: 700, color: 'var(--text-primary)' }}>
                                                {item.student.firstName} {item.student.lastName}
                                            </td>
                                            <td style={{ padding: '12px 16px', fontSize: '13px', fontWeight: 700, color: 'var(--text-muted)' }}>
                                                {item.surah}
                                                {item.fromAyah && item.toAyah && (
                                                    <span style={{ fontSize: '11px', color: 'var(--text-muted)', opacity: 0.7, marginRight: '6px' }}>
                                                        ({item.fromAyah} - {item.toAyah})
                                                    </span>
                                                )}
                                                {item.toSurah && item.toSurah !== item.surah && (
                                                    <span style={{ fontSize: '11px', color: 'var(--text-muted)', opacity: 0.7 }}>
                                                         إلى {item.toSurah}
                                                    </span>
                                                )}
                                            </td>
                                            <td style={{ padding: '12px 16px', textAlign: 'center' }}>
                                                <div style={{
                                                    padding: '4px 10px',
                                                    borderRadius: '100px',
                                                    background: getEvaluationColor(item.evaluation || '').bg,
                                                    color: 'white',
                                                    fontSize: '10px',
                                                    fontWeight: 900,
                                                    display: 'inline-block'
                                                }}>
                                                    {getEvaluationLabel(item.evaluation || '')}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        ) : (
                            <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
                                <p style={{ fontWeight: 700, fontSize: '13px' }}>لا توجد تسجيلات حديثة</p>
                            </div>
                        )}
                    </div>
                </section>

                {/* Attendance Chart */}
                <section className="andalusian-shadow arch-card" style={{ background: 'var(--bg-primary)', overflow: 'hidden' }}>
                    <div style={{
                        padding: '16px 24px',
                        borderBottom: '1px solid var(--border-light)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        background: 'var(--ivory)'
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <div style={{
                                width: '38px',
                                height: '38px',
                                borderRadius: '10px',
                                background: 'rgba(var(--primary-rgb), 0.1)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: 'var(--primary)'
                            }}>
                                <BarChart3 size={18} />
                            </div>
                            <h3 style={{ fontSize: '17px', fontWeight: 900, color: 'var(--text-primary)', margin: 0 }}>📊 إحصائيات الحضور (آخر 7 أيام)</h3>
                        </div>
                        
                        <div style={{ display: 'flex', gap: '15px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                <div style={{ width: '10px', height: '10px', borderRadius: '2px', background: '#059669' }}></div>
                                <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-muted)' }}>حاضر</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                <div style={{ width: '10px', height: '10px', borderRadius: '2px', background: '#dc2626' }}></div>
                                <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-muted)' }}>غائب</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                <div style={{ width: '10px', height: '10px', borderRadius: '2px', background: '#d97706' }}></div>
                                <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-muted)' }}>متأخر</span>
                            </div>
                        </div>
                    </div>

                    <div style={{ padding: '30px 40px', direction: 'ltr' }}>
                        <AttendanceChart data={stats?.attendanceStats || []} />
                    </div>
                </section>
            </div>
        </div>
    )
}

function AttendanceChart({ data }: { data: any[] }) {
    const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
    const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });

    if (!data || data.length === 0) return null;

    const maxVal = Math.max(...data.map(d => Math.max(d.present, d.absent, d.late, 1)), 5);
    const height = 200;

    const handleMouseMove = (e: React.MouseEvent, idx: number) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setTooltipPos({ 
            x: rect.left + rect.width / 2, 
            y: rect.top - 10 
        });
        setHoveredIdx(idx);
    };

    return (
        <div style={{ width: '100%', height: `${height + 40}px`, display: 'flex', alignItems: 'flex-end', gap: '2%', paddingBottom: '30px', position: 'relative' }}>
            {/* Y-Axis Grid Lines */}
            {[0, 0.25, 0.5, 0.75, 1].map((p, i) => (
                <div key={i} style={{
                    position: 'absolute',
                    bottom: `${p * height + 30}px`,
                    left: 0,
                    width: '100%',
                    height: '1px',
                    background: 'var(--border-light)',
                    opacity: 0.5,
                    zIndex: 0
                }}>
                    <span style={{
                        position: 'absolute',
                        left: '-30px',
                        top: '-10px',
                        fontSize: '10px',
                        fontWeight: 700,
                        color: 'var(--text-muted)'
                    }}>
                        {Math.round(p * maxVal)}
                    </span>
                </div>
            ))}

            {data.map((day, idx) => (
                <div 
                    key={idx} 
                    onMouseEnter={(e) => handleMouseMove(e, idx)}
                    onMouseMove={(e) => handleMouseMove(e, idx)}
                    onMouseLeave={() => setHoveredIdx(null)}
                    style={{ 
                        flex: 1, 
                        display: 'flex', 
                        flexDirection: 'column', 
                        alignItems: 'center', 
                        gap: '10px', 
                        zIndex: 1, 
                        position: 'relative',
                        cursor: 'pointer'
                    }}
                >
                    <div style={{ 
                        display: 'flex', 
                        alignItems: 'flex-end', 
                        gap: '4px', 
                        height: `${height}px`, 
                        width: '100%', 
                        justifyContent: 'center',
                        padding: '0 4px',
                        borderRadius: '8px',
                        background: hoveredIdx === idx ? 'var(--bg-secondary)' : 'transparent',
                        transition: 'background 0.2s'
                    }}>
                        {/* Present Bar */}
                        <div className="smooth-transition" style={{
                            width: '12px',
                            height: `${(day.present / maxVal) * height}px`,
                            background: '#059669',
                            borderRadius: '4px 4px 0 0',
                            boxShadow: '0 4px 12px rgba(5, 150, 105, 0.2)',
                            minHeight: day.present > 0 ? '4px' : '0'
                        }}></div>
                        
                        {/* Absent Bar */}
                        <div className="smooth-transition" style={{
                            width: '12px',
                            height: `${(day.absent / maxVal) * height}px`,
                            background: '#dc2626',
                            borderRadius: '4px 4px 0 0',
                            boxShadow: '0 4px 12px rgba(220, 38, 38, 0.2)',
                            minHeight: day.absent > 0 ? '4px' : '0'
                        }}></div>
                        
                        {/* Late Bar */}
                        <div className="smooth-transition" style={{
                            width: '12px',
                            height: `${(day.late / maxVal) * height}px`,
                            background: '#d97706',
                            borderRadius: '4px 4px 0 0',
                            boxShadow: '0 4px 12px rgba(217, 119, 6, 0.2)',
                            minHeight: day.late > 0 ? '4px' : '0'
                        }}></div>
                    </div>
                    
                    <span style={{ 
                        fontSize: '11px', 
                        fontWeight: 800, 
                        color: hoveredIdx === idx ? 'var(--primary)' : 'var(--text-muted)',
                        fontFamily: "'Cairo', sans-serif",
                        transition: 'color 0.2s'
                    }}>
                        {day.displayDate}
                    </span>
                </div>
            ))}

            {/* Custom Premium Tooltip */}
            {hoveredIdx !== null && (
                <div style={{
                    position: 'fixed',
                    left: `${tooltipPos.x}px`,
                    top: `${tooltipPos.y}px`,
                    transform: 'translate(-50%, -100%)',
                    background: 'var(--bg-primary)',
                    borderRadius: '12px',
                    boxShadow: '0 10px 25px rgba(0,0,0,0.15), 0 0 1px rgba(0,0,0,0.1)',
                    padding: '0',
                    zIndex: 9999,
                    pointerEvents: 'none',
                    minWidth: '120px',
                    animation: 'scaleIn 0.15s ease-out',
                    border: '1px solid var(--border-light)'
                }}>
                    <div style={{ 
                        padding: '8px 12px', 
                        background: 'var(--bg-secondary)', 
                        borderBottom: '1px solid var(--border-light)',
                        borderRadius: '12px 12px 0 0',
                        fontSize: '12px',
                        fontWeight: 800,
                        color: 'var(--text-muted)',
                        textAlign: 'center'
                    }}>
                        {data[hoveredIdx].displayDate}
                    </div>
                    <div style={{ padding: '8px 12px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '15px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#059669' }}></div>
                                <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-secondary)' }}>حاضر</span>
                            </div>
                            <span style={{ fontSize: '12px', fontWeight: 900, color: '#059669' }}>{data[hoveredIdx].present}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '15px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#dc2626' }}></div>
                                <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-secondary)' }}>غائب</span>
                            </div>
                            <span style={{ fontSize: '12px', fontWeight: 900, color: '#dc2626' }}>{data[hoveredIdx].absent}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '15px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#d97706' }}></div>
                                <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-secondary)' }}>متأخر</span>
                            </div>
                            <span style={{ fontSize: '12px', fontWeight: 900, color: '#d97706' }}>{data[hoveredIdx].late}</span>
                        </div>
                    </div>
                </div>
            )}

            <style>{`
                @keyframes scaleIn {
                    from { transform: translate(-50%, -90%) scale(0.95); opacity: 0; }
                    to { transform: translate(-50%, -100%) scale(1); opacity: 1; }
                }
            `}</style>
        </div>
    );
}

function QuickActionCard({ to, icon: Icon, label, color, description }: any) {
    return (
        <Link to={to} className="andalusian-shadow hover-lift" style={{
            background: `${color}12`,
            backdropFilter: 'blur(20px)',
            borderRadius: '20px',
            padding: '12px 16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            border: `1px solid ${color}20`,
            position: 'relative',
            overflow: 'hidden'
        }}>
            <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '12px',
                background: `${color}15`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: color,
                boxShadow: `0 8px 20px -5px ${color}30`
            }}>
                <Icon size={22} strokeWidth={2.5} />
            </div>
            <div>
                <h4 style={{ margin: '0 0 2px 0', fontSize: '15px', fontWeight: 900, color: 'var(--text-primary)' }}>{label}</h4>
                <p style={{ margin: 0, fontSize: '11px', color: 'var(--text-muted)', fontWeight: 600 }}>{description}</p>
            </div>
            <div style={{ position: 'absolute', top: 0, left: 0, width: '4px', height: '100%', background: color, opacity: 0.6 }}></div>
        </Link>
    )
}

function StatCard({ icon: Icon, value, label, color }: any) {
    return (
        <div className="andalusian-shadow hover-lift" style={{
            background: 'var(--bg-primary)',
            borderRadius: '12px',
            padding: '16px 20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '15px',
            borderRight: `6px solid ${color}`,
            minHeight: '80px',
            position: 'relative'
        }}>
            <div style={{
                width: '45px',
                height: '45px',
                borderRadius: '10px',
                background: 'var(--bg-secondary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text-muted)',
                opacity: 0.8
            }}>
                <Icon size={24} />
            </div>
            <div style={{ textAlign: 'right', flex: 1 }}>
                <div style={{ fontSize: '12px', fontWeight: 800, color: color, marginBottom: '4px' }}>{label}</div>
                <div style={{ fontSize: '24px', fontWeight: 900, color: 'var(--text-primary)', lineHeight: 1 }}>{value}</div>
            </div>
        </div>
    )
}

function DashboardSkeleton() {
    return (
        <div style={{ padding: '40px', maxWidth: '1400px', margin: '0 auto', opacity: 0.5 }}>
            <div style={{ height: '80px', background: 'var(--bg-tertiary)', borderRadius: '24px', marginBottom: '40px', width: '400px' }}></div>
            <div style={{ height: '350px', background: 'var(--bg-tertiary)', borderRadius: '40px', marginBottom: '60px' }}></div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '40px' }}>
                <div style={{ height: '400px', background: 'var(--bg-tertiary)', borderRadius: '32px' }}></div>
                <div style={{ height: '400px', background: 'var(--bg-tertiary)', borderRadius: '32px' }}></div>
            </div>
        </div>
    )
}

function getEvaluationColor(evaluation: string) {
    switch (evaluation) {
        case 'excellent': return { bg: '#065f46', text: 'white' }
        case 'good': return { bg: '#1e3a8a', text: 'white' }
        case 'acceptable': return { bg: '#d97706', text: 'white' }
        case 'weak': return { bg: '#b91c1c', text: 'white' }
        default: return { bg: 'var(--bg-tertiary)', text: 'var(--text-primary)' }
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
