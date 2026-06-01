import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Plus, Edit, Trash2, UsersRound, Users, Clock, GraduationCap, ArrowRight } from 'lucide-react'
import { getAllGroups, deleteGroup } from '../../services/database'
import { useConfirm } from '../../context/ConfirmContext'

interface Group {
    id: number
    name: string
    subject?: string
    schedule?: string
    teacher?: { name: string }
    students: Array<{ id: number }>
}

export default function GroupList() {
    const { showConfirm } = useConfirm()
    const [groups, setGroups] = useState<Group[]>([])
    const [loading, setLoading] = useState(true)
    const navigate = useNavigate()

    useEffect(() => {
        loadGroups()
    }, [])

    async function loadGroups() {
        try {
            const data = await getAllGroups()
            setGroups(data)
        } catch (error) {
            console.error('Error loading groups:', error)
        } finally {
            setLoading(false)
        }
    }

    async function handleDelete(id: number) {
        const isConfirmed = await showConfirm('هل أنت متأكد من حذف هذا الفوج؟')
        if (isConfirmed) {
            try {
                await deleteGroup(id)
                await loadGroups()
            } catch (error) {
                console.error('Error deleting group:', error)
            }
        }
    }

    if (loading) {
        return <div className="fade-in"><p>جاري التحميل...</p></div>
    }

    return (
        <div className="fade-in">
            <div className="page-header" style={{ marginBottom: '40px' }}>
                <div>
                    <h1 className="page-title" style={{ fontSize: '32px', letterSpacing: '-1px' }}>الأفواج الدراسية</h1>
                    <p className="page-subtitle" style={{ fontSize: '15px' }}>إدارة ومتابعة أفواج المدرسة القرآنية</p>
                </div>
                <Link to="/groups/new" className="btn btn-primary" style={{ padding: '0 28px', borderRadius: '16px' }}>
                    <Plus size={20} />
                    إضافة فوج جديد
                </Link>
            </div>

            {groups.length > 0 ? (
                <div className="grid grid-3" style={{ gap: '24px' }}>
                    {groups.map((group) => (
                        <div
                            key={group.id}
                            className="card glass hover-shine"
                            style={{
                                cursor: 'pointer',
                                padding: '24px',
                                borderRadius: '24px',
                                border: '1px solid rgba(var(--primary-rgb), 0.1)',
                                position: 'relative',
                                display: 'flex',
                                flexDirection: 'column',
                                transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                                willChange: 'transform'
                            }}
                            onClick={() => navigate(`/groups/${group.id}`)}
                        >
                            <div style={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                width: '100%',
                                height: '6px',
                                background: 'linear-gradient(to left, var(--primary), var(--primary-light))',
                                borderTopLeftRadius: '24px',
                                borderTopRightRadius: '24px',
                                opacity: 0.8
                            }}></div>

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                                    <div style={{
                                        width: '48px',
                                        height: '48px',
                                        borderRadius: '16px',
                                        background: 'linear-gradient(135deg, rgba(var(--primary-rgb), 0.1), rgba(var(--primary-rgb), 0.05))',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: 'var(--primary)',
                                        boxShadow: 'inset 0 0 0 1px rgba(var(--primary-rgb), 0.1)'
                                    }}>
                                        <UsersRound size={24} />
                                    </div>
                                    <div>
                                        <h3 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '2px' }}>{group.name}</h3>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', fontSize: '12px', fontWeight: 700 }}>
                                            <Users size={12} />
                                            <span>{group.students.length} طالب مسجل</span>
                                        </div>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', gap: '8px' }} onClick={(e) => e.stopPropagation()}>
                                    <button
                                        className="btn btn-secondary action-btn-premium"
                                        style={{ width: '36px', height: '36px', padding: 0, borderRadius: '10px' }}
                                        onClick={() => navigate(`/groups/${group.id}/edit`)}
                                    >
                                        <Edit size={16} />
                                    </button>
                                    <button
                                        className="btn btn-danger"
                                        style={{ width: '36px', height: '36px', padding: 0, borderRadius: '10px', background: 'rgba(211, 47, 47, 0.05)', color: 'var(--error)', border: 'none' }}
                                        onClick={() => handleDelete(group.id)}
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', flex: 1 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <GraduationCap size={16} color="var(--primary)" style={{ opacity: 0.7 }} />
                                    <div>
                                        <p style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: 600, margin: 0 }}>الشيخ المشرف</p>
                                        <p style={{ fontSize: '14px', color: 'var(--text-primary)', fontWeight: 700, margin: 0 }}>{group.teacher?.name || 'لم يتم التعيين'}</p>
                                    </div>
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginTop: '4px' }}>
                                    <div style={{ background: 'rgba(var(--bg-primary-rgb), 0.5)', padding: '10px', borderRadius: '14px', border: '1px solid var(--border-light)' }}>
                                        <p style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', marginBottom: '4px' }}>المادة</p>
                                        <p style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{group.subject || 'القرآن الكريم'}</p>
                                    </div>
                                    <div style={{ background: 'rgba(var(--bg-primary-rgb), 0.5)', padding: '10px', borderRadius: '14px', border: '1px solid var(--border-light)' }}>
                                        <p style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', marginBottom: '4px' }}>التوقيت</p>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: 700 }}>{group.schedule || '-'}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div style={{
                                marginTop: '20px',
                                padding: '12px 16px',
                                background: 'rgba(var(--primary-rgb), 0.03)',
                                borderRadius: '12px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between'
                            }}>
                                <span style={{ fontSize: '12px', fontWeight: 800, color: 'var(--primary)' }}>عرض التفاصيل</span>
                                <ArrowRight size={14} color="var(--primary)" />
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
                            margin: '0 auto 24px'
                        }}>
                            <UsersRound size={48} color="var(--text-muted)" />
                        </div>
                        <h2 style={{ fontSize: '24px', fontWeight: 800, marginBottom: '8px' }}>لا توجد أفواج حالياً</h2>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '32px' }}>قم بإضافة أول فوج للمدرسة القرآنية للبدء في تنظيم الطلاب</p>
                        <Link to="/groups/new" className="btn btn-primary" style={{ padding: '14px 32px', borderRadius: '16px' }}>
                            <Plus size={20} />
                            إنشاء أول فوج
                        </Link>
                    </div>
                </div>
            )}

            <style>{`
                .action-btn-premium {
                    transition: all 0.2s ease;
                }
                .action-btn-premium:hover {
                    background: var(--primary) !important;
                    color: white !important;
                    transform: scale(1.1);
                    box-shadow: 0 4px 12px rgba(var(--primary-rgb), 0.3);
                }
                .card:hover {
                    border-color: var(--primary) !important;
                    transform: translateY(-8px);
                }
            `}</style>
        </div>
    )
}
