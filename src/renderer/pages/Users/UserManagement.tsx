import { useEffect, useState } from 'react'
import {
    Users,
    ShieldCheck,
    UserCog,
    Search,
    RefreshCw,
    CheckCircle2,
    AlertCircle,
    UserPlus,
    Filter,
    ArrowUpDown,
    MoreVertical,
    Mail,
    Phone,
    UsersRound,
    Trash2,
    Link2,
    Link2Off,
    Edit3,
    Plus,
    X
} from 'lucide-react'
import { supabase } from '../../services/supabaseClient'
import { getAllTeachers, getAllStudents, updateStudent, updateTeacher } from '../../services/database'
import { useTheme } from '../../context/ThemeContext'
import { useNotification } from '../../context/NotificationContext'
import { useConfirm } from '../../context/ConfirmContext'

interface Profile {
    id: string
    email: string
    full_name: string
    role: string
    created_at: string
    phone?: string
}

interface LinkedEntity {
    id: number
    name: string
    type: 'teacher' | 'student' | 'admin'
    linkCode?: string
}

interface LinkedStatus {
    type: 'teacher' | 'student' | 'admin' | 'none'
    entities: LinkedEntity[]
}

interface LocalEntity {
    id: number
    name: string
    email?: string
    isLinked?: boolean
    linkCode?: string
}

export default function UserManagement() {
    const { darkMode } = useTheme()
    const [loading, setLoading] = useState(true)
    const [profiles, setProfiles] = useState<Profile[]>([])
    const [searchQuery, setSearchQuery] = useState('')
    const [roleFilter, setRoleFilter] = useState('all')
    const [linkedData, setLinkedData] = useState<Record<string, LinkedStatus>>({})
    const { showNotification } = useNotification()
    const { showConfirm } = useConfirm()

    const [linkSearchQuery, setLinkSearchQuery] = useState('')

    // Selection state for modals
    const [selectedProfile, setSelectedProfile] = useState<Profile | null>(null)
    const [showLinkModal, setShowLinkModal] = useState(false)
    const [showAddModal, setShowAddModal] = useState(false)
    const [localEntities, setLocalEntities] = useState<LocalEntity[]>([])
    const [linkingLoading, setLinkingLoading] = useState(false)

    // Form state for adding user
    const [newUser, setNewUser] = useState({
        full_name: '',
        email: '',
        role: 'parent',
        password: 'Password123!' // Default password for simplicity in this school context
    })

    useEffect(() => {
        loadData()
    }, [])

    async function loadData() {
        setLoading(true)
        try {
            // 1. Fetch Supabase Profiles
            const { data: profileData, error } = await supabase
                .from('profiles')
                .select('*')
                .order('created_at', { ascending: false })

            if (error) throw error
            const fetchedProfiles = profileData || []
            setProfiles(fetchedProfiles)

            // 2. Fetch Local Teachers & Students for linking
            const teachers = await getAllTeachers()
            const students = await getAllStudents()

            const statusMap: Record<string, LinkedStatus> = {}

            fetchedProfiles.forEach(profile => {
                const entities: LinkedEntity[] = []
                let type: 'teacher' | 'student' | 'admin' | 'none' = 'none'

                // Check if linked to teacher
                const linkedTeachers = teachers.filter(t => (t as any).email?.toLowerCase() === profile.email?.toLowerCase())
                if (linkedTeachers.length > 0) {
                    type = 'teacher'
                    linkedTeachers.forEach(t => entities.push({ id: t.id, name: t.name, type: 'teacher' }))
                }

                // Check if linked to student(s) (via parent email)
                const linkedStudents = students.filter(s => s.parentEmail?.toLowerCase() === profile.email?.toLowerCase())
                if (linkedStudents.length > 0) {
                    type = 'student'
                    linkedStudents.forEach(s => entities.push({ id: s.id, name: `${s.firstName} ${s.lastName}`, type: 'student', linkCode: s.linkCode }))
                }

                // Default if role is admin
                if (profile.role === 'admin' && entities.length === 0) {
                    type = 'admin'
                    entities.push({ id: 0, name: 'مسؤول', type: 'admin' })
                }

                statusMap[profile.id] = { type, entities }
            })

            setLinkedData(statusMap)
        } catch (error) {
            console.error('Error loading users:', error)
            showNotification('حدث خطأ أثناء تحميل قائمة المستخدمين', 'error')
        } finally {
            setLoading(false)
        }
    }

    async function handleRoleChange(profileId: string, newRole: string) {
        try {
            const { error } = await supabase
                .from('profiles')
                .update({ role: newRole })
                .eq('id', profileId)

            if (error) throw error

            setProfiles(prev => prev.map(p => p.id === profileId ? { ...p, role: newRole } : p))
            showNotification('تم تحديث الصلاحيات بنجاح')
        } catch (error) {
            console.error('Error updating role:', error)
            showNotification('حدث خطأ أثناء تحديث الصلاحيات', 'error')
        }
    }

    async function handleDeleteUser(profileId: string) {
        const isConfirmed = await showConfirm('هل أنت متأكد من حذف هذا المستخدم نهائياً من النظام؟ (لا يمكن التراجع)')
        if (!isConfirmed) return

        try {
            // Note: In a real app, you'd also delete from Supabase Auth via Admin API or Edge Function
            // For now, we delete from the profiles table
            const { error } = await supabase
                .from('profiles')
                .delete()
                .eq('id', profileId)

            if (error) throw error

            setProfiles(prev => prev.filter(p => p.id !== profileId))
            showNotification('تم حذف المستخدم بنجاح')
        } catch (error) {
            console.error('Error deleting user:', error)
            showNotification('حدث خطأ أثناء حذف المستخدم', 'error')
        }
    }

    async function openLinkModal(profile: Profile) {
        setSelectedProfile(profile)
        setLinkingLoading(true)
        setShowLinkModal(true)

        try {
            if (profile.role === 'teacher') {
                const teachers = await getAllTeachers()
                setLocalEntities(teachers.map(t => ({
                    id: t.id,
                    name: t.name,
                    email: (t as any).email,
                    isLinked: !!(t as any).email
                })))
            } else {
                // Default to students for parents/students
                const students = await getAllStudents()
                setLocalEntities(students.map(s => ({
                    id: s.id,
                    name: `${s.firstName} ${s.lastName}`,
                    email: s.parentEmail,
                    isLinked: !!s.parentEmail,
                    linkCode: s.linkCode
                })))
            }
        } catch (error) {
            console.error('Error loading local entities:', error)
        } finally {
            setLinkingLoading(false)
        }
    }

    async function handleManualLink(entity: LocalEntity) {
        if (!selectedProfile) return

        try {
            if (selectedProfile.role === 'teacher') {
                await updateTeacher(entity.id, { email: selectedProfile.email })
            } else {
                await updateStudent(entity.id, {
                    parentEmail: selectedProfile.email,
                    parentUid: selectedProfile.id
                })
            }

            showNotification('تم الربط بنجاح')
            setShowLinkModal(false)
            loadData()
        } catch (error) {
            console.error('Error linking:', error)
            showNotification('حدث خطأ أثناء الربط', 'error')
        }
    }

    async function handleUnlink(profileId: string, entity: LinkedEntity) {
        const isConfirmed = await showConfirm(`هل تريد فك الارتباط بين هذا الحساب و ${entity.type === 'teacher' ? 'الشيخ' : 'الطالب'} ${entity.name}؟`)
        if (!isConfirmed) return

        try {
            if (entity.type === 'teacher') {
                await updateTeacher(entity.id, { email: '' })
            } else if (entity.type === 'student') {
                await updateStudent(entity.id, {
                    parentEmail: null as any,
                    parentUid: null as any
                })
            }

            showNotification('تم فك الارتباط بنجاح')
            loadData()
        } catch (error) {
            console.error('Error unlinking:', error)
            showNotification('حدث خطأ أثناء فك الارتباط', 'error')
        }
    }

    async function handleAddUser(e: React.FormEvent) {
        e.preventDefault()
        setLinkingLoading(true)

        try {
            // In a real app with Admin API, you'd use supabase.auth.admin.createUser
            // Since we might not have service role key in the client, we simulate profile creation
            // or trigger an invite if the backend supports it.
            // For now, we manually insert into profiles (assuming RLS allows it for admins)
            const { data: authData, error: authError } = await supabase.auth.signUp({
                email: newUser.email,
                password: newUser.password,
                options: {
                    data: {
                        full_name: newUser.full_name,
                        role: newUser.role
                    }
                }
            })

            if (authError) throw authError

            showNotification('تم إنشاء الحساب بنجاح. سيتم إرسال بريد تفعيل للمستخدم.')
            setShowAddModal(false)
            loadData()
        } catch (error: any) {
            console.error('Error adding user:', error)
            showNotification(`خطأ: ${error.message || 'حدث خطأ غير متوقع'}`, 'error')
        } finally {
            setLinkingLoading(false)
        }
    }

    const filteredProfiles = profiles.filter(p => {
        const matchesSearch =
            p.full_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.email?.toLowerCase().includes(searchQuery.toLowerCase())
        const matchesRole = roleFilter === 'all' || p.role === roleFilter
        return matchesSearch && matchesRole
    })

    return (
        <div className="fade-in" style={{ paddingBottom: '100px' }}>
            <div className="page-header" style={{ marginBottom: '32px' }}>
                <div>
                    <h1 className="page-title" style={{ fontSize: '32px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <UserCog size={32} color="var(--primary)" />
                        إدارة المستخدمين والوصول
                    </h1>
                    <p className="page-subtitle" style={{ fontSize: '15px' }}>
                        التحكم في حسابات أولياء الأمور، المشايخ وصلاحيات الإدارة
                    </p>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                    <button
                        className="btn btn-primary"
                        onClick={() => setShowAddModal(true)}
                        style={{ borderRadius: '14px', height: '48px', padding: '0 24px' }}
                    >
                        <UserPlus size={18} />
                        إضافة مستخدم جديد
                    </button>
                    <button
                        className="btn btn-secondary"
                        onClick={loadData}
                        disabled={loading}
                        style={{ borderRadius: '14px', height: '48px' }}
                    >
                        <RefreshCw size={18} className={loading ? 'spin' : ''} />
                        تحديث البيانات
                    </button>
                </div>
            </div>

            {/* Stats Summary Area */}
            <div className="grid grid-3" style={{ gap: '20px', marginBottom: '32px' }}>
                <div className="card glass-card" style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <div style={{ padding: '15px', borderRadius: '16px', background: 'rgba(56, 142, 60, 0.1)', color: '#388e3c' }}>
                        <ShieldCheck size={28} />
                    </div>
                    <div>
                        <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-muted)', fontWeight: 700 }}>المديرين</p>
                        <h4 style={{ margin: 0, fontSize: '24px', fontWeight: 900 }}>{profiles.filter(p => p.role === 'admin').length}</h4>
                    </div>
                </div>
                <div className="card glass-card" style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <div style={{ padding: '15px', borderRadius: '16px', background: 'rgba(37, 99, 235, 0.1)', color: '#2563eb' }}>
                        <Users size={28} />
                    </div>
                    <div>
                        <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-muted)', fontWeight: 700 }}>المشايخ (السحابة)</p>
                        <h4 style={{ margin: 0, fontSize: '24px', fontWeight: 900 }}>{profiles.filter(p => p.role === 'teacher').length}</h4>
                    </div>
                </div>
                <div className="card glass-card" style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <div style={{ padding: '15px', borderRadius: '16px', background: 'rgba(255, 160, 0, 0.1)', color: '#ffa000' }}>
                        <UsersRound size={28} />
                    </div>
                    <div>
                        <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-muted)', fontWeight: 700 }}>أولياء الأمور</p>
                        <h4 style={{ margin: 0, fontSize: '24px', fontWeight: 900 }}>{profiles.filter(p => p.role === 'parent').length}</h4>
                    </div>
                </div>
            </div>

            {/* Search & Filters */}
            <div className="card glass-card" style={{ padding: '20px', marginBottom: '24px', borderRadius: '18px' }}>
                <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                    <div style={{ position: 'relative', flex: 1 }}>
                        <Search size={18} style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                        <input
                            type="text"
                            className="form-input premium-input"
                            placeholder="بحث عن مستخدم بالاسم أو البريد الإلكتروني..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            style={{ height: '48px', paddingRight: '48px', borderRadius: '14px' }}
                        />
                    </div>

                    <div style={{ width: '200px' }}>
                        <select
                            className="form-input premium-input"
                            value={roleFilter}
                            onChange={(e) => setRoleFilter(e.target.value)}
                            style={{ height: '48px', borderRadius: '14px' }}
                        >
                            <option value="all">كل الرتب</option>
                            <option value="admin">مدير</option>
                            <option value="teacher">شيخ</option>
                            <option value="parent">ولي أمر</option>
                            <option value="student">طالب (دخول مباشر)</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Users Table */}
            <div className="card glass-card" style={{ padding: '0', borderRadius: '24px', overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-light)' }}>
                            <th style={{ textAlign: 'right', padding: '18px 24px', color: 'var(--text-muted)', fontWeight: 700, fontSize: '12px' }}>المستخدم</th>
                            <th style={{ textAlign: 'right', padding: '18px 24px', color: 'var(--text-muted)', fontWeight: 700, fontSize: '12px' }}>الرتبة</th>
                            <th style={{ textAlign: 'right', padding: '18px 24px', color: 'var(--text-muted)', fontWeight: 700, fontSize: '12px' }}>حالة الربط</th>
                            <th style={{ textAlign: 'right', padding: '18px 24px', color: 'var(--text-muted)', fontWeight: 700, fontSize: '12px' }}>تاريخ التسجيل</th>
                            <th style={{ textAlign: 'center', padding: '18px 24px', color: 'var(--text-muted)', fontWeight: 700, fontSize: '12px' }}>الإجراءات</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredProfiles.length > 0 ? filteredProfiles.map((p) => (
                            <tr key={p.id} className="table-row-hover" style={{ borderBottom: '1px solid var(--border-light)' }}>
                                <td style={{ padding: '20px 24px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                                        <div style={{
                                            width: '44px', height: '44px', borderRadius: '14px',
                                            background: 'var(--bg-tertiary)', display: 'flex',
                                            alignItems: 'center', justifyContent: 'center',
                                            fontWeight: 900, color: 'var(--primary)',
                                            fontSize: '18px', border: '1px solid var(--border-light)'
                                        }}>
                                            {p.full_name?.charAt(0) || 'U'}
                                        </div>
                                        <div>
                                            <p style={{ margin: 0, fontWeight: 700, fontSize: '15px' }}>{p.full_name}</p>
                                            <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                                <Mail size={12} /> {p.email}
                                            </p>
                                        </div>
                                    </div>
                                </td>
                                <td style={{ padding: '20px 24px' }}>
                                    <select
                                        value={p.role}
                                        onChange={(e) => handleRoleChange(p.id, e.target.value)}
                                        style={{
                                            padding: '6px 12px', borderRadius: '8px',
                                            fontSize: '13px', fontWeight: 600,
                                            border: '1px solid var(--border-medium)',
                                            background: p.role === 'admin' ? 'rgba(56, 142, 60, 0.1)' : 'var(--bg-tertiary)',
                                            color: p.role === 'admin' ? '#1b5e20' : 'var(--text-primary)'
                                        }}
                                    >
                                        <option value="parent">ولي أمر</option>
                                        <option value="teacher">شيخ</option>
                                        <option value="admin">مدير</option>
                                        <option value="student">طالب</option>
                                    </select>
                                </td>
                                <td style={{ padding: '20px 24px' }}>
                                    {linkedData[p.id] && linkedData[p.id].entities.length > 0 ? (
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                            {linkedData[p.id].entities.map(entity => (
                                                <div key={entity.id} style={{
                                                    display: 'inline-flex', alignItems: 'center', gap: '8px',
                                                    padding: '6px 12px', borderRadius: '20px',
                                                    background: 'rgba(56, 142, 60, 0.08)', color: '#388e3c',
                                                    fontSize: '12px', fontWeight: 600
                                                }}>
                                                    <CheckCircle2 size={14} />
                                                    <span style={{ whiteSpace: 'nowrap' }}>
                                                        {entity.type === 'teacher' ? 'شيخ' : entity.type === 'admin' ? 'مدير' : 'طالب'}: {entity.name}
                                                    </span>
                                                    {entity.linkCode && (
                                                        <span style={{
                                                            fontSize: '10px',
                                                            background: 'rgba(56, 142, 60, 0.15)',
                                                            padding: '2px 6px',
                                                            borderRadius: '4px',
                                                            fontFamily: 'monospace',
                                                            fontWeight: 900
                                                        }} title="رمز الربط">
                                                            {entity.linkCode}
                                                        </span>
                                                    )}
                                                    {p.role !== 'admin' && (
                                                        <button
                                                            onClick={() => handleUnlink(p.id, entity)}
                                                            style={{ border: 'none', background: 'transparent', color: '#ef4444', padding: '0 4px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                                                            title="فك الارتباط"
                                                        >
                                                            <X size={12} />
                                                        </button>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div style={{
                                            display: 'inline-flex', alignItems: 'center', gap: '6px',
                                            padding: '6px 12px', borderRadius: '20px',
                                            background: 'rgba(239, 68, 68, 0.08)', color: '#ef4444',
                                            fontSize: '12px', fontWeight: 600
                                        }}>
                                            <AlertCircle size={14} />
                                            غير مرتبط ببيانات محلية
                                        </div>
                                    )}
                                </td>
                                <td style={{ padding: '20px 24px', fontSize: '13px', color: 'var(--text-muted)' }}>
                                    {new Date(p.created_at).toLocaleDateString('ar-DZ')}
                                </td>
                                <td style={{ padding: '20px 24px', textAlign: 'center' }}>
                                    <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                                        {p.role !== 'admin' && (
                                            <button
                                                className="btn btn-icon btn-sm"
                                                title="إضافة رابط جديد"
                                                onClick={() => openLinkModal(p)}
                                                style={{ border: 'none', background: 'rgba(37, 99, 235, 0.05)', color: '#2563eb', borderRadius: '10px', width: '34px', height: '34px' }}
                                            >
                                                <Link2 size={16} />
                                            </button>
                                        )}
                                        <button
                                            className="btn btn-icon btn-sm"
                                            title="حذف المستخدم"
                                            onClick={() => handleDeleteUser(p.id)}
                                            style={{ border: 'none', background: 'rgba(239, 68, 68, 0.05)', color: '#ef4444', borderRadius: '10px', width: '34px', height: '34px' }}
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        )) : (
                            <tr>
                                <td colSpan={5} style={{ padding: '60px', textAlign: 'center' }}>
                                    <Users size={48} color="var(--text-muted)" style={{ opacity: 0.3, marginBottom: '16px' }} />
                                    <p style={{ color: 'var(--text-muted)', fontSize: '15px' }}>لا يوجد مستخدمون مطابقون للبحث</p>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Manual Link Modal */}
            {showLinkModal && selectedProfile && (
                <div style={{
                    position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    zIndex: 1000, backdropFilter: 'blur(4px)'
                }}>
                    <div className="card glass-card fade-in" style={{ width: '500px', maxHeight: '80vh', display: 'flex', flexDirection: 'column', padding: '0', borderRadius: '28px' }}>
                        <div style={{ padding: '24px', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <h3 style={{ margin: 0 }}>ربط {selectedProfile.full_name} بـ {selectedProfile.role === 'teacher' ? 'شيخ' : 'طالب'}</h3>
                            <button onClick={() => setShowLinkModal(false)} className="btn-icon" style={{ border: 'none', background: 'transparent' }}><X size={20} /></button>
                        </div>
                        <div style={{ flex: 1, overflowY: 'auto', padding: '20px' }}>
                            <div className="form-group" style={{ marginBottom: '20px' }}>
                                <label className="form-label">ابحث في القائمة المحلية</label>
                                <input
                                    type="text"
                                    className="form-input premium-input"
                                    placeholder="بحث بالاسم..."
                                    value={linkSearchQuery}
                                    onChange={e => setLinkSearchQuery(e.target.value)}
                                />
                            </div>

                            {linkingLoading ? (
                                <p style={{ textAlign: 'center', padding: '20px' }}>جاري التحميل...</p>
                            ) : (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                    {localEntities
                                        .filter(e => e.name.toLowerCase().includes(linkSearchQuery.toLowerCase()))
                                        .map(entity => (
                                            <div key={entity.id} style={{
                                                padding: '12px 16px', borderRadius: '14px',
                                                background: 'var(--bg-tertiary)', border: '1px solid var(--border-light)',
                                                display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                                            }}>
                                                <div>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                        <p style={{ margin: 0, fontWeight: 700 }}>{entity.name}</p>
                                                        {entity.linkCode && (
                                                            <span style={{ fontSize: '10px', background: 'rgba(0,0,0,0.05)', padding: '1px 5px', borderRadius: '4px', fontFamily: 'monospace' }}>
                                                                {entity.linkCode}
                                                            </span>
                                                        )}
                                                    </div>
                                                    <p style={{ margin: 0, fontSize: '11px', color: 'var(--text-muted)' }}>{entity.email || 'غير مرتبط'}</p>
                                                </div>
                                                <button
                                                    className="btn btn-primary btn-sm"
                                                    disabled={entity.isLinked}
                                                    onClick={() => handleManualLink(entity)}
                                                    style={{ padding: '6px 12px', fontSize: '12px', borderRadius: '8px' }}
                                                >
                                                    {entity.isLinked ? 'مرتبط مسبقاً' : 'ربط الآن'}
                                                </button>
                                            </div>
                                        ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Add User Modal */}
            {showAddModal && (
                <div style={{
                    position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    zIndex: 1000, backdropFilter: 'blur(4px)'
                }}>
                    <div className="card glass-card fade-in" style={{ width: '450px', padding: '32px', borderRadius: '28px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                            <h3 style={{ margin: 0 }}>إضافة مستخدم جديد</h3>
                            <button onClick={() => setShowAddModal(false)} className="btn-icon" style={{ border: 'none', background: 'transparent' }}><X size={20} /></button>
                        </div>

                        <form onSubmit={handleAddUser}>
                            <div className="form-group" style={{ marginBottom: '16px' }}>
                                <label className="form-label">الاسم الكامل</label>
                                <input
                                    type="text" required className="form-input premium-input"
                                    value={newUser.full_name}
                                    onChange={e => setNewUser({ ...newUser, full_name: e.target.value })}
                                />
                            </div>
                            <div className="form-group" style={{ marginBottom: '16px' }}>
                                <label className="form-label">البريد الإلكتروني</label>
                                <input
                                    type="email" required className="form-input premium-input"
                                    value={newUser.email}
                                    onChange={e => setNewUser({ ...newUser, email: e.target.value })}
                                />
                            </div>
                            <div className="form-group" style={{ marginBottom: '16px' }}>
                                <label className="form-label">الرتبة</label>
                                <select
                                    className="form-input premium-input"
                                    value={newUser.role}
                                    onChange={e => setNewUser({ ...newUser, role: e.target.value })}
                                >
                                    <option value="parent">ولي أمر</option>
                                    <option value="teacher">شيخ</option>
                                    <option value="admin">مدير</option>
                                </select>
                            </div>
                            <div className="form-group" style={{ marginBottom: '24px' }}>
                                <label className="form-label">كلمة المرور (مؤقتة)</label>
                                <input
                                    type="text" className="form-input premium-input"
                                    value={newUser.password}
                                    onChange={e => setNewUser({ ...newUser, password: e.target.value })}
                                />
                            </div>

                            <button
                                type="submit"
                                className="btn btn-primary"
                                disabled={linkingLoading}
                                style={{ width: '100%', height: '48px', borderRadius: '14px' }}
                            >
                                {linkingLoading ? 'جاري الإرسال...' : 'إنشاء الحساب وإرسال دعوة'}
                            </button>
                        </form>
                    </div>
                </div>
            )}

            <style>{`
                .table-row-hover {
                    transition: all 0.2s ease;
                }
                .table-row-hover:hover {
                    background: rgba(var(--primary-rgb), 0.02);
                }
                .spin {
                    animation: spin 1s linear infinite;
                }
                @keyframes spin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
                .btn-icon:hover {
                    transform: scale(1.1);
                    background: rgba(var(--primary-rgb), 0.1);
                }
            `}</style>
        </div>
    )
}
