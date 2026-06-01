import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Plus, Edit, Trash2, GraduationCap, Users, Phone, ArrowRight, BookOpen, Star } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'
import { useConfirm } from '../../context/ConfirmContext'
import { getAllTeachers, deleteTeacher } from '../../services/database'

interface Teacher {
    id: number
    name: string
    phone?: string
    specialty?: string
    groups: Array<{ id: number; name: string }>
}

export default function TeacherList() {
    const { darkMode } = useTheme()
    const { showConfirm } = useConfirm()
    const [teachers, setTeachers] = useState<Teacher[]>([])
    const [loading, setLoading] = useState(true)
    const navigate = useNavigate()

    useEffect(() => {
        loadTeachers()
    }, [])

    async function loadTeachers() {
        try {
            const data = await getAllTeachers()
            setTeachers(data)
        } catch (error) {
            console.error('Error loading teachers:', error)
        } finally {
            setLoading(false)
        }
    }

    async function handleDelete(id: number) {
        const isConfirmed = await showConfirm('هل أنت متأكد من حذف هذا الشيخ؟')
        if (isConfirmed) {
            try {
                await deleteTeacher(id)
                await loadTeachers()
            } catch (error) {
                console.error('Error deleting teacher:', error)
            }
        }
    }

    if (loading) {
        return <div className="fade-in"><div className="loading-container"><p>جاري التحميل...</p></div></div>
    }

    return (
        <div className="fade-in">
            <div className="page-header" style={{ marginBottom: '40px' }}>
                <div>
                    <h1 className="page-title" style={{ fontSize: '32px', letterSpacing: '-1px' }}>المشايخ</h1>
                    <p className="page-subtitle" style={{ fontSize: '15px' }}>إدارة مشايخ المدرسة القرآنية</p>
                </div>
                <Link to="/teachers/new" className="btn btn-primary" style={{ padding: '0 28px', borderRadius: '16px' }}>
                    <Plus size={20} />
                    إضافة شيخ جديد
                </Link>
            </div>

            {teachers.length > 0 ? (
                <div className="grid grid-3" style={{ gap: '24px' }}>
                    {teachers.map((teacher) => (
                        <div
                            key={teacher.id}
                            className="card glass hover-shine"
                            style={{
                                cursor: 'default',
                                padding: '24px',
                                borderRadius: '24px',
                                border: darkMode ? '1px solid var(--border-medium)' : '1px solid rgba(37, 99, 235, 0.15)',
                                position: 'relative',
                                display: 'flex',
                                flexDirection: 'column',
                                transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                                willChange: 'transform',
                                boxShadow: darkMode ? '0 10px 30px -10px rgba(0, 0, 0, 0.3)' : '0 10px 30px -10px rgba(37, 99, 235, 0.15)'
                            }}
                        >
                            <div style={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                width: '100%',
                                height: '6px',
                                background: 'linear-gradient(90deg, #2563eb, #60a5fa)', // Blue Gradient
                                borderTopLeftRadius: '24px',
                                borderTopRightRadius: '24px',
                                opacity: 1
                            }}></div>

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                                    <div style={{
                                        width: '56px',
                                        height: '56px',
                                        borderRadius: '18px',
                                        background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.1), rgba(37, 99, 235, 0.05))',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: '#2563eb',
                                        boxShadow: 'inset 0 0 0 1px rgba(37, 99, 235, 0.2)',
                                        position: 'relative',
                                        overflow: 'hidden'
                                    }}>
                                        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(45deg, transparent, rgba(255,255,255,0.4), transparent)', opacity: 0.5 }}></div>
                                        <GraduationCap size={28} strokeWidth={1.5} />
                                    </div>
                                    <div>
                                        <h3 style={{ fontSize: '19px', fontWeight: 800, color: darkMode ? 'var(--text-primary)' : '#1e40af', marginBottom: '4px', letterSpacing: '-0.5px' }}>{teacher.name}</h3>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', fontSize: '13px', fontWeight: 600 }}>
                                            <Users size={14} />
                                            <span>{teacher.groups.length} أفواج</span>
                                        </div>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', gap: '8px' }}>
                                    <button
                                        className="btn btn-secondary action-btn-blue"
                                        style={{ width: '38px', height: '38px', padding: 0, borderRadius: '12px' }}
                                        onClick={() => navigate(`/teachers/${teacher.id}/edit`)}
                                    >
                                        <Edit size={18} strokeWidth={2} />
                                    </button>
                                    <button
                                        className="btn btn-danger"
                                        style={{ width: '38px', height: '38px', padding: 0, borderRadius: '12px', background: 'rgba(239, 68, 68, 0.08)', color: 'var(--error)', border: 'none' }}
                                        onClick={() => handleDelete(teacher.id)}
                                    >
                                        <Trash2 size={18} strokeWidth={2} />
                                    </button>
                                </div>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', flex: 1 }}>
                                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '12px', marginTop: '4px' }}>
                                    <div style={{
                                        background: darkMode ? 'var(--bg-secondary)' : 'linear-gradient(to bottom, rgba(255,255,255,0.9), rgba(239, 246, 255, 0.8))',
                                        padding: '12px',
                                        borderRadius: '16px',
                                        border: '1px solid var(--border-medium)'
                                    }}>
                                        <p style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', marginBottom: '6px', letterSpacing: '0.5px' }}>التخصص</p>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <BookOpen size={16} color="#2563eb" strokeWidth={2} style={{ flexShrink: 0 }} />
                                            <p style={{ fontSize: '14px', color: '#1e40af', fontWeight: 700, lineHeight: '1.4' }}>{teacher.specialty || '-----'}</p>
                                        </div>
                                    </div>
                                    <div style={{
                                        background: darkMode ? 'var(--bg-secondary)' : 'linear-gradient(to bottom, rgba(255,255,255,0.9), rgba(239, 246, 255, 0.8))',
                                        padding: '12px',
                                        borderRadius: '16px',
                                        border: '1px solid var(--border-medium)'
                                    }}>
                                        <p style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', marginBottom: '6px', letterSpacing: '0.5px' }}>الهاتف</p>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <Phone size={16} color="#2563eb" strokeWidth={2} style={{ flexShrink: 0 }} />
                                            <p style={{ fontSize: '14px', color: '#1e40af', fontWeight: 700, direction: 'ltr', whiteSpace: 'nowrap' }}>{teacher.phone || '-----'}</p>
                                        </div>
                                    </div>
                                </div>

                                {teacher.groups.length > 0 ? (
                                    <div style={{ marginTop: '12px' }}>
                                        <p style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 700, marginBottom: '8px' }}>الأفواج المسندة:</p>
                                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                            {teacher.groups.slice(0, 3).map(g => (
                                                <span key={g.id} style={{
                                                    fontSize: '11px',
                                                    padding: '5px 12px',
                                                    borderRadius: '10px',
                                                    background: 'rgba(37, 99, 235, 0.08)',
                                                    color: '#2563eb',
                                                    fontWeight: 700,
                                                    border: '1px solid rgba(37, 99, 235, 0.15)'
                                                }}>
                                                    {g.name}
                                                </span>
                                            ))}
                                            {teacher.groups.length > 3 && (
                                                <span style={{ fontSize: '11px', color: 'var(--text-muted)', padding: '4px' }}>+{teacher.groups.length - 3}</span>
                                            )}
                                        </div>
                                    </div>
                                ) : (
                                    <div style={{ marginTop: '12px', padding: '12px', borderRadius: '12px', background: darkMode ? 'var(--bg-secondary)' : 'rgba(0,0,0,0.02)', textAlign: 'center' }}>
                                        <p style={{ fontSize: '12px', color: 'var(--text-muted)', fontStyle: 'italic' }}>لا توجد أفواج مسندة لهذا الشيخ</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="card glass" style={{ padding: '80px 20px', textAlign: 'center', borderRadius: '32px' }}>
                    <div className="empty-state">
                        <div style={{
                            width: '100px',
                            height: '100px',
                            background: 'var(--bg-secondary)',
                            borderRadius: '32px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            margin: '0 auto 24px',
                            boxShadow: '0 20px 40px -10px rgba(0,0,0,0.1)'
                        }}>
                            <GraduationCap size={48} color="var(--text-muted)" strokeWidth={1} />
                        </div>
                        <h2 style={{ fontSize: '24px', fontWeight: 800, marginBottom: '8px' }}>لا يوجد مشايخ حالياً</h2>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '32px' }}>قم بإضافة أول شيخ للمدرسة القرآنية للبدء في تنظيم الحلقات</p>
                        <Link to="/teachers/new" className="btn btn-primary" style={{ padding: '14px 32px', borderRadius: '16px' }}>
                            <Plus size={20} />
                            إضافة أول شيخ
                        </Link>
                    </div>
                </div>
            )}

            <style>{`
                .action-btn-blue {
                    transition: all 0.2s ease;
                }
                .action-btn-blue:hover {
                    background: #2563eb !important;
                    color: white !important;
                    transform: scale(1.1);
                    box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
                }
                .card:hover {
                    border-color: #2563eb !important;
                    transform: translateY(-8px);
                }
            `}</style>
        </div>
    )
}
