import { useTheme } from '../../context/ThemeContext'
import { Mail, Phone, ExternalLink, Quote, BookOpen } from 'lucide-react'
import { getSettings } from '../../services/database'
import { useState, useEffect } from 'react'

export default function About() {
    const { darkMode } = useTheme()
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

    const openLink = (url: string) => {
        // Since we're in Electron, usually we'd use shell.openExternal
        // A simple window.open works for opening default browser on standard setups usually
        window.open(url, '_blank')
    }

    return (
        <div className="page-container fade-in">
            {/* Main Header / Title Card */}
            <div style={{
                background: 'linear-gradient(135deg, #2563EB 0%, #10B981 100%)',
                borderRadius: '24px',
                padding: '40px 24px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden',
                boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                marginBottom: '40px'
            }}>
                {/* Background Pattern */}
                <div style={{
                    position: 'absolute',
                    top: 0, left: 0, right: 0, bottom: 0,
                    opacity: 0.1,
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l15 15-15 15-15-15zM30 60l15-15-15-15-15 15zM0 30l15-15 15 15-15 15zM60 30l-15-15-15 15 15 15z' fill='%23ffffff' fill-rule='evenodd'/%3E%3C/svg%3E")`,
                    backgroundSize: '40px'
                }}></div>

                <div style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '50%',
                    background: 'rgba(255,255,255,0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '20px',
                    border: '2px solid rgba(255,255,255,0.3)',
                    backdropFilter: 'blur(10px)',
                    overflow: 'hidden'
                }}>
                    {schoolLogo ? (
                        <img src={schoolLogo} alt="Logo" style={{ width: '60%', height: '60%', objectFit: 'contain' }} />
                    ) : (
                        <BookOpen size={40} color="white" />
                    )}
                </div>

                <h1 style={{
                    color: 'white',
                    fontSize: '28px',
                    fontWeight: 800,
                    margin: '0 0 10px 0',
                    fontFamily: "'Aref Ruqaa', serif",
                    textShadow: '0 2px 4px rgba(0,0,0,0.2)'
                }}>
                    تطبيق {schoolName?.replace('المدرسة القرآنية', '').trim()}
                </h1>

                <h2 style={{
                    color: 'rgba(255,255,255,0.9)',
                    fontSize: '16px',
                    fontWeight: 600,
                    margin: '0 0 20px 0',
                    textAlign: 'center',
                    fontFamily: "'Aref Ruqaa', serif",
                }}>
                    نظام متكامل لإدارة المدارس والكتاتيب القرآنية
                </h2>

                <div style={{
                    background: darkMode ? 'var(--bg-tertiary)' : 'white',
                    padding: '4px 16px',
                    borderRadius: '20px',
                    color: '#059669',
                    fontSize: '12px',
                    fontWeight: 800,
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                }}>
                    الإصدار 1.0.0
                </div>
            </div>

            {/* Content Cards */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '24px',
                alignItems: 'stretch'
            }}>
                {/* Quote Card (Left side visually, but 1st in DOM usually flex-reversed or grid) */}
                <div className="card" style={{
                    padding: '40px 32px',
                    borderRadius: '24px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minHeight: '280px',
                    borderLeft: '4px solid #3B82F6',
                    borderTop: '4px solid #3B82F6',
                    borderBottom: '4px solid #3B82F6',
                    borderRight: '1px solid var(--border-light)',
                    position: 'relative'
                }}>
                    <Quote size={40} color="var(--text-primary)" style={{ position: 'absolute', top: '24px', right: '24px', opacity: 0.8 }} />

                    <p style={{
                        color: '#3B82F6',
                        fontSize: '26px',
                        fontWeight: 800,
                        lineHeight: '1.6',
                        textAlign: 'center',
                        margin: '0 0 24px 0',
                        maxWidth: '90%'
                    }}>
                        تم إنجاز هذا العمل مجاناً لوجه الله تعالى، ونرجو منكم ألا تنسونا ووالدينا من صالح دعائكم.
                    </p>

                    <p style={{
                        color: '#D4AF37',
                        fontSize: '20px',
                        fontWeight: 700,
                        lineHeight: '1.6',
                        textAlign: 'center',
                        margin: '0 0 8px 0',
                        fontFamily: "'Aref Ruqaa', serif",
                    }}>
                        إهداءٌ خاص لفضيلة الشيخ قسوم عمارة ولـ {schoolName}
                    </p>

                    <p style={{
                        color: 'var(--text-secondary)',
                        fontSize: '16px',
                        textAlign: 'center',
                        margin: '0 0 24px 0',
                        lineHeight: '1.5',
                        fontFamily: "'Aref Ruqaa', serif",
                    }}>
                        تقديراً لجهوده المباركة في حفظ وتدريس القرآن الكريم واللغة العربية
                    </p>

                    <div style={{
                        width: '40px',
                        height: '2px',
                        backgroundColor: '#2563EB',
                        marginBottom: '24px'
                    }}></div>

                    <p style={{
                        color: 'var(--text-muted)',
                        fontSize: '14px',
                        textAlign: 'center',
                        margin: 0,
                        lineHeight: '1.5'
                    }}>
                        هذا التطبيق صدقة جارية تهدف إلى تيسير إدارة بيوت الله وخدمة كتاب الله العزيز. نسأل الله الإخلاص والقبول.
                    </p>
                </div>

                {/* Developer Profile Card */}
                <div className="card" style={{
                    padding: '32px',
                    borderRadius: '24px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    minHeight: '280px',
                    border: '1px solid rgba(0,0,0,0.05)'
                }}>
                    <div style={{
                        width: '100px',
                        height: '100px',
                        borderRadius: '50%',
                        background: '#60A5FA',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: '16px',
                    }}>
                        <User size={50} color="white" />
                    </div>

                    <h3 style={{
                        fontSize: '28px',
                        fontWeight: 800,
                        color: '#2563EB',
                        margin: '0 0 4px 0',
                    }}>
                        عياطي طاهر
                    </h3>
                    <p style={{
                        fontSize: '14px',
                        color: 'var(--text-muted)',
                        margin: '0 0 30px 0',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px'
                    }}>
                        <MapPin size={14} />
                        الجزائر
                    </p>

                    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {/* Email */}
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            padding: '16px',
                            background: darkMode ? 'var(--bg-tertiary)' : '#F8FAFC',
                            border: '1px solid var(--border-light)',
                            borderRadius: '12px'
                        }}>
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                                <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 600, marginBottom: '4px' }}>البريد الإلكتروني</span>
                                <span style={{ fontSize: '12px', fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'monospace' }}>ayati.tahar@gmail.com</span>
                            </div>
                            <a href="mailto:ayati.tahar@gmail.com" style={{
                                width: '40px', height: '40px', borderRadius: '10px',
                                background: '#3B82F6', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                color: 'white', textDecoration: 'none'
                            }}>
                                <Mail size={18} />
                            </a>
                        </div>

                        {/* Phone */}
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            padding: '12px 16px',
                            background: darkMode ? 'var(--bg-tertiary)' : '#F8FAFC',
                            border: '1px solid var(--border-light)',
                            borderRadius: '12px'
                        }}>
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                                <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 600, marginBottom: '2px' }}>رقم الهاتف</span>
                                <span style={{ fontSize: '14px', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '1px' }}>0657684243</span>
                            </div>
                            <a href="tel:0657684243" style={{
                                width: '36px', height: '36px', borderRadius: '10px',
                                background: '#3B82F6', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                boxShadow: '0 4px 8px rgba(59, 130, 246, 0.3)',
                                color: 'white', textDecoration: 'none'
                            }}>
                                <Phone size={16} />
                            </a>
                        </div>

                        {/* Research Gate */}
                        <button
                            onClick={() => openLink('https://www.researchgate.net/profile/Tahar-Ayati')}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '8px',
                                padding: '12px 16px',
                                background: darkMode ? 'var(--bg-tertiary)' : 'white',
                                border: '1px solid #10B981',
                                color: '#10B981',
                                borderRadius: '12px',
                                cursor: 'pointer',
                                marginTop: '8px',
                                fontWeight: 700,
                                fontSize: '13px',
                                transition: 'all 0.2s ease'
                            }}>
                            <span>ResearchGate Profile</span>
                            <ExternalLink size={14} />
                        </button>
                    </div>
                </div>
            </div>

        </div>
    )
}

function User({ size, color }: any) {
    return <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
}

function MapPin({ size }: any) {
    return <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
}
