import { useEffect, useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { ArrowRight, Save, Upload, Camera, X } from 'lucide-react'
import {
    createStudent,
    updateStudent,
    getStudentById,
    getAllGroups,
    getLatestStudentUID
} from '../../services/database'
import { supabase } from '../../services/supabaseClient'
import { useNotification } from '../../context/NotificationContext'

interface FormData {
    firstName: string
    lastName: string
    birthDate: string
    enrolledAt: string
    phone: string
    address: string
    guardian: string
    groupId: string
    uid: string
    photo: string
    parentEmail?: string
}

interface Group {
    id: number
    name: string
}

export default function StudentForm() {
    const { id } = useParams()
    const navigate = useNavigate()
    const isEditing = Boolean(id)
    const { showNotification } = useNotification()

    const [loading, setLoading] = useState(false)
    const [groups, setGroups] = useState<Group[]>([])
    const [formData, setFormData] = useState<FormData>({
        firstName: '',
        lastName: '',
        birthDate: '',
        enrolledAt: new Date().toISOString().split('T')[0],
        phone: '',
        address: '',
        guardian: '',
        groupId: '',
        uid: '',
        photo: '',
        parentEmail: '',
    })
    const [photoPreview, setPhotoPreview] = useState<string | null>(null)
    const [photoFile, setPhotoFile] = useState<{ name: string, base64: string } | null>(null)

    useEffect(() => {
        loadGroups()
        if (isEditing) {
            loadStudent()
        } else {
            autoGenerateUID()
        }
    }, [id])

    async function autoGenerateUID() {
        try {
            const latestUID = await getLatestStudentUID()
            let nextNumber = 1
            if (latestUID && latestUID.startsWith('AG-')) {
                const numPart = latestUID.split('-')[1]
                if (!isNaN(parseInt(numPart))) {
                    nextNumber = parseInt(numPart) + 1
                }
            }
            const newUID = `AG-${String(nextNumber).padStart(4, '0')}`
            setFormData(prev => ({ ...prev, uid: newUID }))
        } catch (error) {
            console.error('Error auto-generating UID:', error)
        }
    }

    async function loadGroups() {
        try {
            const data = await getAllGroups()
            setGroups(data)
        } catch (error) {
            console.error('Error loading groups:', error)
        }
    }

    async function loadStudent() {
        try {
            const student = await getStudentById(Number(id))
            if (student) {
                setFormData({
                    firstName: student.firstName,
                    lastName: student.lastName,
                    birthDate: student.birthDate
                        ? new Date(student.birthDate).toISOString().split('T')[0]
                        : '',
                    enrolledAt: student.enrolledAt
                        ? new Date(student.enrolledAt).toISOString().split('T')[0]
                        : new Date(student.createdAt).toISOString().split('T')[0],
                    phone: student.phone || '',
                    address: student.address || '',
                    guardian: student.guardian || '',
                    groupId: student.groups?.[0]?.groupId?.toString() || '',
                    uid: student.uid || '',
                    photo: student.photo || '',
                    parentEmail: student.parentEmail || '',
                })
                if (student.photo) {
                    if (student.photo.startsWith('http')) {
                        setPhotoPreview(student.photo)
                    } else {
                        window.api.readFileAsBase64(student.photo).then(setPhotoPreview)
                    }
                }
            }
        } catch (error) {
            console.error('Error loading student:', error)
        }
    }

    function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    async function handlePhotoChange(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0]
        if (!file) return

        const reader = new FileReader()
        reader.onload = async () => {
            const base64 = reader.result as string
            setPhotoPreview(base64)
            setPhotoFile({ name: file.name, base64 })
        }
        reader.readAsDataURL(file)
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()

        if (!formData.firstName.trim() || !formData.lastName.trim()) {
            showNotification('الرجاء إدخال الاسم الكامل', 'error')
            return
        }

        setLoading(true)

        try {
            const data = {
                firstName: formData.firstName.trim(),
                lastName: formData.lastName.trim(),
                birthDate: formData.birthDate ? new Date(formData.birthDate) : undefined,
                enrolledAt: formData.enrolledAt ? new Date(formData.enrolledAt) : undefined,
                phone: formData.phone.trim() || undefined,
                address: formData.address.trim() || undefined,
                guardian: formData.guardian.trim() || undefined,
                groupId: formData.groupId ? Number(formData.groupId) : undefined,
                parentEmail: formData.parentEmail?.trim() || undefined,
            }

            // Resolve parentEmail to parentUid if provided
            let parentUid = undefined
            if (data.parentEmail) {
                const { data: profile, error } = await supabase
                    .from('profiles')
                    .select('id')
                    .eq('email', data.parentEmail)
                    .single()

                if (error) {
                    console.warn('Parent account not found for:', data.parentEmail)
                    showNotification('Attention: Compte parent non trouvé sur Supabase. L\'élève sera enregistré mais pas encore lié à l\'application mobile.', 'info')
                } else if (profile) {
                    parentUid = profile.id
                    showNotification('Succès: Compte parent trouvé et lié !', 'success')
                }
            }

            let savedPhotoPath = formData.photo
            let studentId: number

            if (isEditing) {
                studentId = Number(id)
                if (photoFile) {
                    // Upload to Supabase Storage
                    const ext = photoFile.name.split('.').pop()
                    const cleanName = `${Date.now()}_${Math.random().toString(36).substring(7)}.${ext}`
                    const base64Data = photoFile.base64.split(';base64,').pop()
                    if (base64Data) {
                        const byteCharacters = atob(base64Data);
                        const byteNumbers = new Array(byteCharacters.length);
                        for (let i = 0; i < byteCharacters.length; i++) {
                            byteNumbers[i] = byteCharacters.charCodeAt(i);
                        }
                        const byteArray = new Uint8Array(byteNumbers);
                        const blob = new Blob([byteArray], { type: `image/${ext === 'png' ? 'png' : 'jpeg'}` });

                        const { data: uploadData, error: uploadError } = await supabase.storage
                            .from('student-photos')
                            .upload(cleanName, blob, { upsert: true })

                        if (uploadError) {
                            console.error('Error uploading photo:', uploadError)
                            // fallback to local if storage isn't set up yet
                            savedPhotoPath = await window.api.saveStudentFile(studentId, photoFile.name, photoFile.base64, 'photo')
                        } else if (uploadData) {
                            const { data: { publicUrl } } = supabase.storage.from('student-photos').getPublicUrl(cleanName)
                            savedPhotoPath = publicUrl
                        }
                    }
                }
                await updateStudent(studentId, { ...data, photo: savedPhotoPath, uid: formData.uid, parentUid })
            } else {
                const newStudent = await createStudent({ ...data, uid: formData.uid, parentUid })
                studentId = newStudent.id
                if (photoFile) {
                    const ext = photoFile.name.split('.').pop()
                    const cleanName = `${Date.now()}_${Math.random().toString(36).substring(7)}.${ext}`
                    const base64Data = photoFile.base64.split(';base64,').pop()
                    if (base64Data) {
                        const byteCharacters = atob(base64Data);
                        const byteNumbers = new Array(byteCharacters.length);
                        for (let i = 0; i < byteCharacters.length; i++) {
                            byteNumbers[i] = byteCharacters.charCodeAt(i);
                        }
                        const byteArray = new Uint8Array(byteNumbers);
                        const blob = new Blob([byteArray], { type: `image/${ext === 'png' ? 'png' : 'jpeg'}` });

                        const { data: uploadData, error: uploadError } = await supabase.storage
                            .from('student-photos')
                            .upload(cleanName, blob, { upsert: true })

                        if (uploadError) {
                            console.error('Error uploading photo:', uploadError)
                            savedPhotoPath = await window.api.saveStudentFile(studentId, photoFile.name, photoFile.base64, 'photo')
                        } else if (uploadData) {
                            const { data: { publicUrl } } = supabase.storage.from('student-photos').getPublicUrl(cleanName)
                            savedPhotoPath = publicUrl
                        }
                    }
                    await updateStudent(studentId, { photo: savedPhotoPath })
                }
            }

            navigate(`/students/${studentId}`)
        } catch (error) {
            console.error('Error saving student:', error)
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
                        العودة لقائمة الطلاب
                    </button>
                    <h1 className="page-title" style={{ fontSize: '32px', letterSpacing: '-1px' }}>
                        {isEditing ? 'تعديل بيانات الطالب' : 'إضافة طالب جديد'}
                    </h1>
                    <p className="page-subtitle" style={{ fontSize: '15px' }}>
                        يرجى ملء المعلومات المطلوبة لـ {isEditing ? 'تحديث بيانات' : 'تسجيل'} الطالب
                    </p>
                </div>
            </div>

            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                <form onSubmit={handleSubmit} className="premium-form">
                    {/* Section 1: Basic Info */}
                    <div className="card glass-card" style={{ marginBottom: '24px', padding: '32px' }}>
                        <h3 style={{ marginBottom: '24px', fontSize: '18px', fontWeight: 800, color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <div style={{ width: '8px', height: '18px', background: 'var(--primary)', borderRadius: '4px' }}></div>
                            المعلومات الأساسية
                        </h3>

                        {/* Row 1: Registration Date - ID */}
                        <div className="grid grid-2" style={{ gap: '24px', marginBottom: '24px' }}>
                            <div className="form-group">
                                <label className="form-label">تاريخ التسجيل</label>
                                <input
                                    type="date"
                                    name="enrolledAt"
                                    value={formData.enrolledAt}
                                    onChange={handleChange}
                                    className="form-input premium-input"
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">رقم التعريف (ID)</label>
                                <input
                                    type="text"
                                    name="uid"
                                    value={formData.uid}
                                    onChange={handleChange}
                                    className="form-input premium-input"
                                    style={{ fontFamily: 'monospace', fontSize: '15px' }}
                                    placeholder="AG-0000"
                                />
                            </div>
                        </div>

                        {/* Row 2: Names */}
                        <div className="grid grid-2" style={{ gap: '24px', marginBottom: '24px' }}>
                            <div className="form-group">
                                <label className="form-label">الاسم الأول *</label>
                                <input
                                    type="text"
                                    name="firstName"
                                    value={formData.firstName}
                                    onChange={handleChange}
                                    className="form-input premium-input"
                                    placeholder="مثال: محمد"
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">اللقب *</label>
                                <input
                                    type="text"
                                    name="lastName"
                                    value={formData.lastName}
                                    onChange={handleChange}
                                    className="form-input premium-input"
                                    placeholder="مثال: بن يوسف"
                                    required
                                />
                            </div>
                        </div>

                        {/* Row 3: Birth Date - Photo */}
                        <div className="grid grid-2" style={{ gap: '24px', marginBottom: '24px' }}>
                            <div className="form-group">
                                <label className="form-label">تاريخ الميلاد</label>
                                <input
                                    type="date"
                                    name="birthDate"
                                    value={formData.birthDate}
                                    onChange={handleChange}
                                    className="form-input premium-input"
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">الصورة الشخصية</label>
                                <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                                    <div style={{
                                        width: '64px',
                                        height: '64px',
                                        borderRadius: '16px',
                                        background: 'var(--bg-secondary)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        border: '2px dashed var(--border-light)',
                                        overflow: 'hidden',
                                        position: 'relative',
                                        transition: 'all 0.3s ease'
                                    }}>
                                        {photoPreview ? (
                                            <img src={photoPreview} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                        ) : (
                                            <Camera size={24} style={{ color: 'var(--text-muted)' }} />
                                        )}
                                    </div>
                                    <label className="btn btn-secondary btn-sm action-btn-form" style={{ cursor: 'pointer' }}>
                                        <Upload size={14} />
                                        رفع صورة
                                        <input type="file" accept="image/*" onChange={handlePhotoChange} style={{ display: 'none' }} />
                                    </label>
                                    {photoPreview && (
                                        <button type="button" className="btn btn-danger btn-sm btn-icon action-btn-form" onClick={() => { setPhotoPreview(null); setPhotoFile(null); setFormData(p => ({ ...p, photo: '' })) }}>
                                            <X size={16} />
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Row 4: Group (Standalone) */}
                        <div className="form-group">
                            <label className="form-label">الفوج الدراسي</label>
                            <select
                                name="groupId"
                                value={formData.groupId}
                                onChange={handleChange}
                                className="form-input premium-input"
                                style={{
                                    appearance: 'none',
                                    background: `var(--input-bg) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%23757b75' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E") no-repeat left 15px center`
                                }}
                            >
                                <option value="">-- اختر الفوج --</option>
                                {groups.map((group) => (
                                    <option key={group.id} value={group.id}>
                                        {group.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>


                    {/* Section 3: Contact Info */}
                    <div className="card glass-card" style={{ marginBottom: '24px', padding: '32px' }}>
                        <h3 style={{ marginBottom: '24px', fontSize: '18px', fontWeight: 800, color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <div style={{ width: '8px', height: '18px', background: 'var(--primary)', borderRadius: '4px' }}></div>
                            معلومات التواصل
                        </h3>

                        <div className="form-group" style={{ marginBottom: '24px' }}>
                            <label className="form-label">رقم الهاتف</label>
                            <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                className="form-input premium-input"
                                placeholder="0550 00 00 00"
                            />
                        </div>

                        <div className="form-group" style={{ marginBottom: '24px' }}>
                            <label className="form-label">العنوان السكني</label>
                            <input
                                type="text"
                                name="address"
                                value={formData.address}
                                onChange={handleChange}
                                className="form-input premium-input"
                                placeholder="أدخل العنوان الكامل"
                            />
                        </div>

                        <div className="form-group" style={{ marginBottom: '24px' }}>
                            <label className="form-label">اسم الولي (للقصر)</label>
                            <input
                                type="text"
                                name="guardian"
                                value={formData.guardian}
                                onChange={handleChange}
                                className="form-input premium-input"
                                placeholder="الاسم الكامل للولي"
                            />
                        </div>

                        <div className="form-group" style={{ marginTop: '24px' }}>
                            <label className="form-label" style={{ color: 'var(--primary)', fontWeight: 'bold' }}>بريد حساب الولي (للتطبيق)</label>
                            <input
                                type="email"
                                name="parentEmail"
                                value={formData.parentEmail}
                                onChange={handleChange}
                                className="form-input premium-input"
                                placeholder="parent@email.com"
                                style={{ border: '2px solid var(--primary-light)' }}
                            />
                            <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>
                                سيتم استخدام هذا البريد لربط الطالب بحساب الولي على تطبيق الهاتف
                            </p>
                        </div>
                    </div>

                    {/* Submit Actions */}
                    <div style={{
                        display: 'flex',
                        gap: '16px',
                        marginTop: '40px',
                        padding: '24px',
                        background: 'rgba(var(--bg-primary-rgb), 0.5)',
                        backdropFilter: 'blur(8px)',
                        borderRadius: '24px',
                        border: '1px solid var(--border-light)',
                        justifyContent: 'flex-end'
                    }}>
                        <Link to="/students" className="btn btn-secondary btn-lg" style={{ flex: 1 }}>
                            إلغاء العملية
                        </Link>
                        <button type="submit" className="btn btn-primary btn-lg premium-submit" disabled={loading} style={{ flex: 1 }}>
                            <Save size={20} />
                            {loading ? 'جاري الحفظ...' : isEditing ? 'تحديث البيانات' : 'تسجيل الطالب'}
                        </button>
                    </div>
                </form>
            </div >
        </div >
    )
}
