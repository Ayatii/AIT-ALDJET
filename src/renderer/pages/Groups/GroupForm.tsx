import { useEffect, useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { ArrowRight, Save, UsersRound, Users, BookOpen, Clock, GraduationCap } from 'lucide-react'
import {
    createGroup,
    updateGroup,
    getGroupById,
    getAllTeachers
} from '../../services/database'
import { useNotification } from '../../context/NotificationContext'

interface FormData {
    name: string
    subject: string
    schedule: string
    teacherId: string
}

interface Teacher {
    id: number
    name: string
}

export default function GroupForm() {
    const { id } = useParams()
    const navigate = useNavigate()
    const isEditing = Boolean(id)
    const { showNotification } = useNotification()

    const [loading, setLoading] = useState(false)
    const [teachers, setTeachers] = useState<Teacher[]>([])
    const [formData, setFormData] = useState<FormData>({
        name: '',
        subject: '',
        schedule: '',
        teacherId: '',
    })

    useEffect(() => {
        loadTeachers()
        if (isEditing) {
            loadGroup()
        }
    }, [id])

    async function loadTeachers() {
        try {
            const data = await getAllTeachers()
            setTeachers(data)
        } catch (error) {
            console.error('Error loading teachers:', error)
        }
    }

    async function loadGroup() {
        try {
            const group = await getGroupById(Number(id))
            if (group) {
                setFormData({
                    name: group.name,
                    subject: group.subject || '',
                    schedule: group.schedule || '',
                    teacherId: group.teacherId?.toString() || '',
                })
            }
        } catch (error) {
            console.error('Error loading group:', error)
        }
    }

    function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()

        if (!formData.name.trim()) {
            showNotification('الرجاء إدخال اسم الفوج', 'error')
            return
        }

        setLoading(true)

        try {
            const data = {
                name: formData.name.trim(),
                subject: formData.subject.trim() || undefined,
                schedule: formData.schedule.trim() || undefined,
                teacherId: formData.teacherId ? Number(formData.teacherId) : undefined,
            }

            if (isEditing) {
                await updateGroup(Number(id), data)
            } else {
                await createGroup(data)
            }

            navigate('/groups')
        } catch (error) {
            console.error('Error saving group:', error)
            showNotification('حدث خطأ أثناء الحفظ', 'error')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 'calc(100vh - 100px)' }}>
            <div className="page-header" style={{ width: '100%', maxWidth: '550px', marginBottom: '32px' }}>
                <div>
                    <button
                        type="button"
                        onClick={() => navigate(-1)}
                        className="btn-link hover-lift"
                        style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontFamily: 'inherit', padding: 0, marginBottom: '16px', display: 'inline-flex' }}
                    >
                        <ArrowRight size={20} />
                        العودة للأفواج
                    </button>
                    <h1 className="page-title" style={{ fontSize: '32px', letterSpacing: '-1px' }}>
                        {isEditing ? 'تعديل بيانات الفوج' : 'إضافة فوج جديد'}
                    </h1>
                    <p className="page-subtitle" style={{ fontSize: '15px' }}>
                        يرجى ملء المعلومات المطلوبة لـ {isEditing ? 'تحديث بيانات' : 'إنشاء'} الفوج الدراسي
                    </p>
                </div>
            </div>

            <div className="card glass hover-shadow" style={{
                maxWidth: '550px',
                width: '100%',
                padding: '40px',
                borderRadius: '32px',
                border: '1px solid rgba(var(--primary-rgb), 0.1)',
                boxShadow: 'var(--shadow-lg)'
            }}>
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    <div className="form-group" style={{ margin: 0 }}>
                        <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                            <UsersRound size={16} color="var(--primary)" />
                            <span>اسم الفوج *</span>
                        </label>
                        <div style={{ position: 'relative' }}>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className="form-input"
                                placeholder="مثال: الفوج الأول، التحضيري..."
                                style={{ paddingRight: '46px', height: '54px', fontSize: '15px', fontWeight: 600, borderRadius: '14px' }}
                                required
                            />
                            <div style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', opacity: 0.5 }}>
                                <Users size={18} />
                            </div>
                        </div>
                    </div>

                    <div className="form-group" style={{ margin: 0 }}>
                        <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                            <BookOpen size={16} color="var(--primary)" />
                            <span>المادة / التخصص</span>
                        </label>
                        <div style={{ position: 'relative' }}>
                            <input
                                type="text"
                                name="subject"
                                value={formData.subject}
                                onChange={handleChange}
                                className="form-input"
                                placeholder="مثال: حفظ القرآن، أحكام التجويد..."
                                style={{ paddingRight: '46px', height: '54px', fontSize: '15px', fontWeight: 600, borderRadius: '14px' }}
                            />
                            <div style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', opacity: 0.5 }}>
                                <GraduationCap size={18} />
                            </div>
                        </div>
                    </div>

                    <div className="form-group" style={{ margin: 0 }}>
                        <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                            <Clock size={16} color="var(--primary)" />
                            <span>التوقيت</span>
                        </label>
                        <div style={{ position: 'relative' }}>
                            <input
                                type="text"
                                name="schedule"
                                value={formData.schedule}
                                onChange={handleChange}
                                className="form-input"
                                placeholder="مثال: السبت والأحد 08:00 - 10:00"
                                style={{ paddingRight: '46px', height: '54px', fontSize: '15px', fontWeight: 600, borderRadius: '14px' }}
                            />
                            <div style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', opacity: 0.5 }}>
                                <Clock size={18} />
                            </div>
                        </div>
                    </div>

                    <div className="form-group" style={{ margin: 0 }}>
                        <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                            <GraduationCap size={16} color="var(--primary)" />
                            <span>الشيخ المشرف</span>
                        </label>
                        <div style={{ position: 'relative' }}>
                            <select
                                name="teacherId"
                                value={formData.teacherId}
                                onChange={handleChange}
                                className="form-input form-select"
                                style={{ paddingRight: '46px', height: '54px', fontSize: '15px', fontWeight: 600, borderRadius: '14px' }}
                            >
                                <option value="">-- اختر الشيخ المشرف --</option>
                                {teachers.map((teacher) => (
                                    <option key={teacher.id} value={teacher.id}>
                                        {teacher.name}
                                    </option>
                                ))}
                            </select>
                            <div style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', opacity: 0.5 }}>
                                <UsersRound size={18} />
                            </div>
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: '16px', marginTop: '12px' }}>
                        <button
                            type="submit"
                            className="btn btn-primary btn-lg premium-submit"
                            disabled={loading}
                            style={{ flex: 1 }}
                        >
                            <Save size={20} />
                            {loading ? 'جاري الحفظ...' : isEditing ? 'تحديث البيانات' : 'إنشاء الفوج الدراسي'}
                        </button>
                        <Link
                            to="/groups"
                            className="btn btn-secondary btn-lg"
                            style={{ flex: 1 }}
                        >
                            إلغاء
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    )
}
