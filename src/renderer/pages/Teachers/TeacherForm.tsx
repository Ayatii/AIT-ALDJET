import { useEffect, useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { ArrowRight, Save } from 'lucide-react'
import { createTeacher, updateTeacher, getTeacherById } from '../../services/database'
import { useNotification } from '../../context/NotificationContext'

interface FormData {
    name: string
    email: string
    phone: string
    specialty: string
}

export default function TeacherForm() {
    const { id } = useParams()
    const navigate = useNavigate()
    const isEditing = Boolean(id)
    const { showNotification } = useNotification()

    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState<FormData>({
        name: '',
        email: '',
        phone: '',
        specialty: '',
    })

    useEffect(() => {
        if (isEditing) {
            loadTeacher()
        }
    }, [id])

    async function loadTeacher() {
        try {
            const teacher = await getTeacherById(Number(id))
            if (teacher) {
                setFormData({
                    name: teacher.name,
                    email: (teacher as any).email || '',
                    phone: teacher.phone || '',
                    specialty: teacher.specialty || '',
                })
            }
        } catch (error) {
            console.error('Error loading teacher:', error)
        }
    }

    function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()

        if (!formData.name.trim()) {
            showNotification('الرجاء إدخال اسم الشيخ', 'error')
            return
        }

        setLoading(true)

        try {
            const data = {
                name: formData.name.trim(),
                email: formData.email.trim() || undefined,
                phone: formData.phone.trim() || undefined,
                specialty: formData.specialty.trim() || undefined,
            }

            if (isEditing) {
                await updateTeacher(Number(id), data)
            } else {
                await createTeacher(data)
            }

            navigate('/teachers')
        } catch (error) {
            console.error('Error saving teacher:', error)
            showNotification('حدث خطأ أثناء الحفظ', 'error')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="fade-in">
            <div className="page-header" style={{ marginBottom: '40px' }}>
                <div>
                    <button type="button" onClick={() => navigate(-1)} className="btn-link" style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontFamily: 'inherit', padding: 0, marginBottom: '12px' }}>
                        <ArrowRight size={20} />
                        العودة للمشايخ
                    </button>
                    <h1 className="page-title" style={{ fontSize: '32px', letterSpacing: '-1px' }}>
                        {isEditing ? 'تعديل بيانات الشيخ' : 'إضافة شيخ جديد'}
                    </h1>
                    <p className="page-subtitle" style={{ fontSize: '15px' }}>
                        يرجى ملء المعلومات المطلوبة لـ {isEditing ? 'تحديث بيانات' : 'إنشاء سجل'} الشيخ
                    </p>
                </div>
            </div>

            <div style={{ maxWidth: '600px', margin: '0 auto' }}>
                <form onSubmit={handleSubmit} className="premium-form">
                    <div className="card glass-card" style={{ padding: '40px', borderRadius: '28px' }}>
                        <div className="form-group" style={{ marginBottom: '24px' }}>
                            <label className="form-label" style={{ fontWeight: 700, marginBottom: '10px', display: 'block' }}>الاسم الكامل *</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className="form-input premium-input"
                                style={{ height: '54px', borderRadius: '16px' }}
                                placeholder="أدخل اسم الشيخ"
                                required
                            />
                        </div>

                        <div className="form-group" style={{ marginBottom: '24px' }}>
                            <label className="form-label" style={{ fontWeight: 700, marginBottom: '10px', display: 'block' }}>البريد الإلكتروني (للدخول للتطبيق)</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                className="form-input premium-input"
                                style={{ height: '54px', borderRadius: '16px' }}
                                placeholder="teacher@school.com"
                            />
                        </div>

                        <div className="form-group" style={{ marginBottom: '24px' }}>
                            <label className="form-label" style={{ fontWeight: 700, marginBottom: '10px', display: 'block' }}>رقم الهاتف</label>
                            <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                className="form-input premium-input"
                                style={{ height: '54px', borderRadius: '16px' }}
                                placeholder="0550123456"
                            />
                        </div>

                        <div className="form-group" style={{ marginBottom: '32px' }}>
                            <label className="form-label" style={{ fontWeight: 700, marginBottom: '10px', display: 'block' }}>التخصص</label>
                            <input
                                type="text"
                                name="specialty"
                                value={formData.specialty}
                                onChange={handleChange}
                                className="form-input premium-input"
                                style={{ height: '54px', borderRadius: '16px' }}
                                placeholder="مثال: حفظ القرآن، التجويد"
                            />
                        </div>

                        <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '8px' }}>
                            <Link to="/teachers" className="btn btn-secondary" style={{ padding: '0 32px', borderRadius: '14px', height: '52px', fontWeight: 700 }}>
                                إلغاء
                            </Link>
                            <button
                                type="submit"
                                className="btn"
                                disabled={loading}
                                style={{
                                    padding: '0 32px',
                                    borderRadius: '14px',
                                    height: '52px',
                                    fontWeight: 700,
                                    background: '#388e3c',
                                    color: 'white',
                                    boxShadow: '0 4px 12px rgba(56, 142, 60, 0.2)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px'
                                }}
                            >
                                <Save size={20} />
                                {loading ? 'جاري الحفظ...' : 'حفظ'}
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    )
}
