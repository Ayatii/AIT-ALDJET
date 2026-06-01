import { NavLink } from 'react-router-dom'
import { useEffect, useState } from 'react'
import {
    LayoutDashboard,
    Users,
    UsersRound,
    GraduationCap,
    BookOpen,
    Calendar,
    CalendarDays,
    Award,
    Library,
    Settings,
    Contact,
    Moon,
    Sun,
    ChevronRight,
    ChevronLeft,
    ShieldCheck,
    Info,
} from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'
import { getSettings } from '../../services/database'

const navItems = [
    {
        section: 'الرئيسية',
        items: [
            { path: '/', icon: LayoutDashboard, label: 'لوحة التحكم' },
        ],
    },
    {
        section: 'إدارة',
        items: [
            { path: '/students', icon: Users, label: 'الطلاب' },
            { path: '/badges', icon: Contact, label: 'البطاقات' },
            { path: '/groups', icon: UsersRound, label: 'الأفواج' },
            { path: '/teachers', icon: GraduationCap, label: 'المشايخ' },
        ],
    },
    {
        section: 'التعليم',
        items: [
            { path: '/memorization', icon: BookOpen, label: 'متابعة الحفظ' },
            { path: '/attendance', icon: Calendar, label: 'الحضور والغياب' },
            { path: '/calendar', icon: CalendarDays, label: 'الأنشطة والمواعيد' },
            { path: '/certificates', icon: Award, label: 'الشهادات' },
        ],
    },
    {
        section: 'أخرى',
        items: [
            { path: '/library', icon: Library, label: 'المكتبة الرقمية' },
            { path: '/users', icon: ShieldCheck, label: 'إدارة الصلاحيات' },
            { path: '/settings', icon: Settings, label: 'الإعدادات' },
            { path: '/about', icon: Info, label: 'حول البرنامج' },
        ],
    },
]

export default function Sidebar() {
    const { darkMode, toggleDarkMode, sidebarCollapsed, toggleSidebar } = useTheme()
    const [schoolName, setSchoolName] = useState('المدرسة القرآنية')
    const [schoolLogo, setSchoolLogo] = useState('/logo.png')

    useEffect(() => {
        getSettings().then(settings => {
            if (settings?.schoolName) {
                setSchoolName(settings.schoolName)
            }
            if (settings?.schoolLogo) {
                setSchoolLogo(settings.schoolLogo)
            }
        }).catch(() => { })
    }, [])

    return (
        <aside
            className={`sidebar glass-sidebar ${sidebarCollapsed ? 'collapsed' : ''} zellige-pattern`}
            style={{
                width: sidebarCollapsed ? '84px' : '270px',
                height: '100vh',
                position: 'sticky',
                top: 0,
                right: 0,
                display: 'flex',
                flexDirection: 'column',
                borderLeft: '1px solid var(--border-light)',
                transition: 'all 0.5s cubic-bezier(0.19, 1, 0.22, 1)',
                zIndex: 100,
                overflow: 'hidden',
                padding: '24px 0',
                background: darkMode ? 'rgba(24, 24, 27, 0.95)' : 'rgba(255, 255, 255, 0.85)',
                backdropFilter: 'blur(15px) saturate(180%)',
                boxShadow: darkMode ? '5px 0 30px rgba(0,0,0,0.5)' : 'var(--shadow-md)'
            }}
        >
            {/* Header / Logo Section */}
            <div style={{
                padding: '0 20px',
                marginBottom: '40px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: sidebarCollapsed ? 'center' : 'stretch',
                gap: '24px'
            }}>
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    padding: sidebarCollapsed ? '0' : '8px'
                }}>
                    <div className="logo-container" style={{
                        minWidth: '52px',
                        height: '52px',
                        borderRadius: '16px',
                        background: 'white',
                        boxShadow: '0 8px 16px rgba(0,0,0,0.08)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '8px',
                        transition: 'all 0.4s ease'
                    }}>
                        <img src={schoolLogo} alt="Logo" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                    </div>

                    {!sidebarCollapsed && (
                        <div className="fade-in" style={{ flex: 1, minWidth: 0 }}>
                            <h1 style={{
                                fontFamily: "'Aref Ruqaa', serif",
                                fontSize: '18px',
                                fontWeight: 700,
                                lineHeight: '1.4',
                                margin: 0,
                                color: darkMode ? '#e8e8e8' : '#1a1a1a',
                            }}>
                                {(() => {
                                    const name = schoolName || ''
                                    // Highlight القرآنية in green if present
                                    const quranicKeyword = 'القرآنية'
                                    const idx = name.indexOf(quranicKeyword)
                                    if (idx !== -1) {
                                        const before = name.substring(0, idx)
                                        const after = name.substring(idx + quranicKeyword.length)
                                        return (
                                            <>
                                                {before}<span style={{ color: '#2e7d32' }}>{quranicKeyword}</span>{after}
                                            </>
                                        )
                                    }
                                    return name
                                })()}
                            </h1>
                            <div style={{
                                width: '40px',
                                height: '2px',
                                background: 'linear-gradient(90deg, #2e7d32, transparent)',
                                marginTop: '6px',
                                borderRadius: '2px'
                            }} />
                        </div>
                    )}
                </div>
            </div>

            {/* Navigation Menus */}
            <nav style={{
                flex: 1,
                overflowY: 'auto',
                padding: '0 12px',
                msOverflowStyle: 'none',
                scrollbarWidth: 'none'
            }} className="sidebar-scroll">
                {navItems.map((section) => (
                    <div key={section.section} style={{ marginBottom: '24px' }}>
                        {!sidebarCollapsed && (
                            <h3 style={{
                                fontSize: '10px',
                                fontWeight: 800,
                                color: 'var(--text-muted)',
                                marginBottom: '12px',
                                paddingRight: '12px',
                                textTransform: 'uppercase',
                                letterSpacing: '1px',
                                opacity: 0.7
                            }}>
                                {section.section}
                            </h3>
                        )}

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                            {section.items.map((item) => (
                                <NavLink
                                    key={item.path}
                                    to={item.path}
                                    end={item.path === '/'}
                                    title={sidebarCollapsed ? item.label : ''}
                                    className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                                >
                                    <div className="link-content">
                                        <div className="icon-wrapper">
                                            <item.icon size={20} />
                                        </div>
                                        {!sidebarCollapsed && <span className="label text-truncate">{item.label}</span>}
                                    </div>
                                    <div className="active-indicator" />
                                </NavLink>
                            ))}
                        </div>
                    </div>
                ))}
            </nav>

            {/* Bottom Controls */}
            <div style={{
                padding: '16px 12px',
                marginTop: 'auto',
                display: 'flex',
                flexDirection: sidebarCollapsed ? 'column' : 'row',
                alignItems: 'center',
                gap: '8px',
                background: darkMode ? 'rgba(255,255,255, 0.02)' : 'rgba(0,0,0, 0.02)',
                borderRadius: '16px',
                margin: '0 12px'
            }}>
                <button
                    onClick={toggleDarkMode}
                    className="control-btn"
                    title={darkMode ? 'الوضع النهاري' : 'الوضع الليلي'}
                    style={{ flex: 1 }}
                >
                    {darkMode ? <Sun size={18} /> : <Moon size={18} />}
                    {!sidebarCollapsed && <span style={{ fontSize: '13px', fontWeight: 600 }}>المظهر</span>}
                </button>

                <button
                    onClick={toggleSidebar}
                    className="control-btn"
                    title={sidebarCollapsed ? "توسيع" : "تصغير"}
                    style={{ flex: sidebarCollapsed ? 'none' : 0.5 }}
                >
                    {sidebarCollapsed ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
                </button>
            </div>

            <style>{`
                .sidebar-scroll::-webkit-scrollbar {
                    display: none;
                }

                .sidebar-link {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    padding: 12px;
                    border-radius: 12px;
                    text-decoration: none;
                    color: var(--text-secondary);
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                    position: relative;
                    margin: 0 4px;
                }

                .link-content {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    z-index: 2;
                }

                .sidebar-link .icon-wrapper {
                    width: 38px;
                    height: 38px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border-radius: 10px;
                    transition: all 0.3s ease;
                }

                .sidebar-link .label {
                    font-size: 14px;
                    font-weight: 600;
                    white-space: nowrap;
                    transition: all 0.3s ease;
                }

                /* Hover State */
                .sidebar-link:hover {
                    background: ${darkMode ? 'rgba(255,255,255, 0.05)' : 'rgba(16, 185, 129, 0.08)'};
                    color: var(--primary);
                    transform: translateX(-4px);
                }

                .sidebar-link:hover .icon-wrapper {
                    background: rgba(16, 185, 129, 0.1);
                    transform: scale(1.1);
                }

                /* Active State */
                .sidebar-link.active {
                    color: white;
                    background: var(--royal-gradient);
                    box-shadow: 0 8px 16px -4px rgba(6, 95, 70, 0.4);
                }

                .sidebar-link.active .icon-wrapper {
                    color: white;
                }

                .active-indicator {
                    position: absolute;
                    right: -16px;
                    width: 4px;
                    height: 20px;
                    background: var(--primary);
                    border-radius: 4px 0 0 4px;
                    transition: all 0.3s ease;
                    opacity: 0;
                }

                .sidebar-link.active .active-indicator {
                    right: -12px;
                    opacity: 1;
                }

                /* Collapsed overrides */
                .collapsed .sidebar-link {
                    justify-content: center;
                    padding: 10px;
                }

                .collapsed .link-content {
                    gap: 0;
                }

                /* Control buttons */
                .control-btn {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 8px;
                    height: 40px;
                    width: 100%;
                    border: none;
                    background: transparent;
                    color: var(--text-secondary);
                    cursor: pointer;
                    border-radius: 10px;
                    transition: all 0.2s ease;
                }

                .control-btn:hover {
                    background: ${darkMode ? 'rgba(255,255,255, 0.08)' : 'rgba(0,0,0, 0.05)'};
                    color: var(--primary);
                }

                .collapsed .control-btn {
                    width: 40px;
                }

                .text-truncate {
                    overflow: hidden;
                    text-overflow: ellipsis;
                    max-width: 160px;
                }

                .logo-container:hover {
                    transform: scale(1.05) rotate(3deg);
                    box-shadow: 0 12px 24px rgba(0,0,0,0.12);
                }
            `}</style>
        </aside>
    )
}
