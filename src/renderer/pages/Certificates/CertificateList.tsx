import { useEffect, useState } from 'react'
import { Award, Plus, Download, Trash2, FileText, Upload, Edit, User, Calendar, ArrowRight } from 'lucide-react'
import { SearchableSelect } from '../../components/SearchableSelect'
import { useTheme } from '../../context/ThemeContext'
import {
    getAllStudents,
    getAllCertificates,
    createCertificate,
    updateCertificate,
    deleteCertificate,
    getSettings
} from '../../services/database'
import { useNotification } from '../../context/NotificationContext'
import { useConfirm } from '../../context/ConfirmContext'

interface Student {
    id: number
    firstName: string
    lastName: string
}

interface CertificateRecord {
    id: number
    studentId: number
    title: string
    description?: string
    issuedAt: Date
    hizbNumber?: number
    isFullQuran: boolean
    showDescription: boolean
    showHizb: boolean
    showType: boolean
    student: { firstName: string; lastName: string }
}

export default function CertificateList() {
    const { darkMode } = useTheme()
    const [students, setStudents] = useState<Student[]>([])
    const [certificates, setCertificates] = useState<CertificateRecord[]>([])
    const [loading, setLoading] = useState(true)
    const [showForm, setShowForm] = useState(false)
    const [saving, setSaving] = useState(false)
    const [previewUrl, setPreviewUrl] = useState<string | null>(null)
    const [previewCert, setPreviewCert] = useState<CertificateRecord | null>(null)
    const { showNotification } = useNotification()
    const { showConfirm } = useConfirm()

    const [editCertId, setEditCertId] = useState<number | null>(null)

    const [formData, setFormData] = useState({
        studentId: '',
        title: '',
        description: '',
        type: 'hizb', // hizb | full
        hizbNumber: '',
        showDescription: true,
        showHizb: true,
        showType: true
    })

    useEffect(() => {
        loadData()
    }, [])

    async function loadData() {
        try {
            const [studentsData, certificatesData] = await Promise.all([
                getAllStudents(),
                getAllCertificates()
            ])
            setStudents(studentsData)
            setCertificates(certificatesData)
        } catch (error) {
            console.error('Error loading data:', error)
        } finally {
            setLoading(false)
        }
    }

    function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
        const { name, value, type } = e.target as HTMLInputElement
        const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
        setFormData(prev => ({ ...prev, [name]: val }))
    }

    function handleEdit(cert: CertificateRecord) {
        setFormData({
            studentId: String(cert.studentId || ''),
            title: cert.title,
            description: cert.description || '',
            type: cert.isFullQuran ? 'full' : 'hizb',
            hizbNumber: String(cert.hizbNumber || ''),
            showDescription: cert.showDescription ?? true,
            showHizb: cert.showHizb ?? true,
            showType: cert.showType ?? true
        })
        setEditCertId(cert.id)
        setShowForm(true)
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()

        if (!formData.studentId || !formData.title) {
            showNotification('الرجاء اختيار الطالب وإدخال عنوان الشهادة', 'error')
            return
        }

        setSaving(true)

        try {
            const data = {
                studentId: Number(formData.studentId),
                title: formData.title,
                description: formData.description || undefined,
                hizbNumber: (formData.type === 'hizb' && formData.hizbNumber) ? Number(formData.hizbNumber) : undefined,
                isFullQuran: formData.type === 'full',
                showDescription: formData.showDescription,
                showHizb: formData.showHizb,
                showType: formData.showType
            }

            if (editCertId) {
                await updateCertificate(editCertId, data)
            } else {
                await createCertificate(data)
            }

            setFormData({
                studentId: '',
                title: '',
                description: '',
                type: 'hizb',
                hizbNumber: '',
                showDescription: true,
                showHizb: true,
                showType: true
            })
            setEditCertId(null)
            setShowForm(false)
            await loadData()
        } catch (error) {
            console.error('Error saving certificate:', error)
            showNotification('حدث خطأ أثناء الحفظ', 'error')
        } finally {
            setSaving(false)
        }
    }

    async function handleDelete(id: number) {
        const isConfirmed = await showConfirm('هل أنت متأكد من حذف هذه الشهادة؟')
        if (isConfirmed) {
            try {
                await deleteCertificate(id)
                await loadData()
            } catch (error) {
                console.error('Error deleting:', error)
            }
        }
    }

    async function generatePDF(cert: CertificateRecord, action: 'save' | 'preview' | 'print' = 'save') {
        if (action === 'save') setSaving(true)
        try {
            const settings = await getSettings()
            const { jsPDF } = await import('jspdf')

            const canvas = document.createElement('canvas')
            const ctx = canvas.getContext('2d')
            if (!ctx) throw new Error('Could not create canvas context')

            // High resolution for clear text (A4 Landscape)
            canvas.width = 2970
            canvas.height = 2100

            // 1. Load Template
            const templatePath = 'C:/Users/Eskander/.gemini/antigravity/brain/614cf0f8-1799-425c-9983-dc59736e3955/uploaded_image_1769013574517.jpg'
            const templateB64 = await window.api.readFileAsBase64(templatePath)

            const templateImg = new Image()
            await new Promise((resolve, reject) => {
                templateImg.onload = resolve
                templateImg.onerror = reject
                templateImg.src = templateB64
            })

            ctx.drawImage(templateImg, 0, 0, canvas.width, canvas.height)

            // 2. Text Style Configuration
            ctx.direction = 'rtl'
            ctx.textBaseline = 'bottom' // Sit ON the lines
            ctx.fillStyle = '#0f4c81'

            // Line 1: School Name
            ctx.textAlign = 'center'
            ctx.font = 'bold 80px "Cairo", "Segoe UI", Tahoma, serif'
            ctx.fillText(settings.schoolName || 'المدرسة القرآنية', canvas.width * 0.44, 929)

            // Line 2: Student Name
            ctx.font = 'bold 80px "Cairo", "Segoe UI", Tahoma, serif'
            ctx.fillText(`${cert.student.firstName} ${cert.student.lastName}`, canvas.width * 0.57, 1100)

            // Line 3: Achievement Details
            ctx.fillStyle = '#0f4c81'
            ctx.font = 'bold 80px "Cairo", "Segoe UI", Arial, sans-serif'
            let achievementDetail = cert.title

            if (cert.showType) {
                const typeTxt = cert.isFullQuran ? 'القرآن الكريم كاملاً' : (cert.showHizb && cert.hizbNumber ? `الحزب ${cert.hizbNumber}` : '')
                if (typeTxt) achievementDetail += ` - ${typeTxt}`
            } else if (cert.showHizb && cert.hizbNumber && !cert.isFullQuran) {
                achievementDetail += ` - الحزب ${cert.hizbNumber}`
            }

            ctx.fillText(achievementDetail, canvas.width * 0.7, 1400)

            // Line 4: Description
            ctx.fillStyle = '#0f4c81'
            ctx.font = 'bold 60px "Cairo", "Segoe UI", Arial, sans-serif'
            if (cert.description && cert.showDescription) {
                ctx.fillText(cert.description, canvas.width * 0.6, 1490)
            }

            // Date (Bottom Left signature area - Centered on yellow line)
            const dateStr = new Date(cert.issuedAt).toLocaleDateString('ar-DZ')
            ctx.fillStyle = '#0f4c81'
            ctx.font = 'bold 70px "Cairo", "Segoe UI", Arial, sans-serif'
            ctx.fillText(dateStr, canvas.width * 0.27, 1645)

            // 3. School Logo (Overlay on gold seal)
            if (settings.schoolLogo) {
                const logoImg = new Image()
                await new Promise((resolve, reject) => {
                    logoImg.onload = resolve
                    logoImg.onerror = reject
                    logoImg.src = settings.schoolLogo
                })
                ctx.drawImage(logoImg, 2350, 500, 240, 240)
            }

            const imgQuality = action === 'preview' ? 0.7 : 0.95
            const finalImgData = canvas.toDataURL('image/jpeg', imgQuality)

            if (action === 'preview') {
                setPreviewUrl(finalImgData)
                setPreviewCert(cert)
                return
            }

            // 4. Save/Print PDF
            const doc = new jsPDF({
                orientation: 'landscape',
                unit: 'mm',
                format: 'a4'
            })

            doc.addImage(finalImgData, 'JPEG', 0, 0, 297, 210)

            if (action === 'save') {
                doc.save(`شهادة_${cert.student.firstName}_${cert.student.lastName}.pdf`)
            } else if (action === 'print') {
                doc.autoPrint()
                window.open(doc.output('bloburl'), '_blank')
            }

        } catch (error) {
            console.error('Error generating PDF:', error)
            showNotification('حدث خطأ أثناء معالجة الشهادة.', 'error')
        } finally {
            if (action === 'save') setSaving(false)
        }
    }

    if (loading) {
        return <div className="fade-in"><p>جاري التحميل...</p></div>
    }

    return (
        <div className="fade-in">
            <div className="page-header" style={{ marginBottom: '40px' }}>
                <div>
                    <h1 className="page-title" style={{ fontSize: '32px', letterSpacing: '-1px' }}>الشهادات</h1>
                    <p className="page-subtitle" style={{ fontSize: '15px' }}>إصدار وإدارة شهادات الطلاب</p>
                </div>
                <button
                    className="btn btn-success"
                    style={{
                        padding: '0 28px',
                        borderRadius: '16px',
                        height: '48px',
                        fontWeight: 700,
                        background: '#388e3c',
                        color: 'white',
                        boxShadow: '0 4px 12px rgba(56, 142, 60, 0.2)',
                        fontSize: '15px'
                    }}
                    onClick={() => setShowForm(!showForm)}
                >
                    <Plus size={20} />
                    إصدار شهادة جديدة
                </button>
            </div>

            {/* Compact Form */}
            {showForm && (
                <div className="card glass-card" style={{ marginBottom: '40px', padding: '32px', borderRadius: '32px' }}>
                    <h3 className="card-title" style={{ fontSize: '20px', fontWeight: 800, marginBottom: '24px' }}>
                        {editCertId ? 'تعديل بيانات الشهادة' : 'إصدار شهادة جديدة'}
                    </h3>
                    <form onSubmit={handleSubmit} className="premium-form">
                        <div className="grid grid-2" style={{ gap: '24px', marginBottom: '24px' }}>
                            <div className="form-group">
                                <label className="form-label" style={{ fontWeight: 700, marginBottom: '8px', display: 'block', fontSize: '13px' }}>الطالب *</label>
                                <SearchableSelect
                                    value={formData.studentId}
                                    onChange={(val: string | number) => setFormData(prev => ({ ...prev, studentId: String(val) }))}
                                    options={students.map(s => ({ value: s.id, label: `${s.firstName} ${s.lastName}` }))}
                                    placeholder="-- اختر الطالب --"
                                    style={{ height: '52px', borderRadius: '16px', fontSize: '15px' }}
                                    disabled={!!editCertId}
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label" style={{ fontWeight: 700, marginBottom: '8px', display: 'block', fontSize: '13px' }}>عنوان الشهادة *</label>
                                <input
                                    type="text"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleChange}
                                    className="form-input"
                                    style={{ height: '52px', borderRadius: '16px', fontSize: '15px' }}
                                    placeholder="مثال: إتمام حفظ جزء عمّ"
                                    required
                                />
                            </div>
                        </div>

                        <div className="grid grid-2" style={{ gap: '24px', marginBottom: '24px' }}>
                            <div className="form-group">
                                <label className="form-label" style={{ fontWeight: 700, marginBottom: '8px', display: 'block', fontSize: '13px' }}>نوع الشهادة *</label>
                                <select
                                    name="type"
                                    value={formData.type}
                                    onChange={handleChange}
                                    className="form-input form-select"
                                    style={{ height: '52px', borderRadius: '16px', fontSize: '15px' }}
                                    required
                                >
                                    <option value="hizb">إتمام حفظ حزب</option>
                                    <option value="full">إتمام حفظ القرآن كاملاً</option>
                                </select>
                            </div>

                            <div className="form-group">
                                {formData.type === 'hizb' && (
                                    <>
                                        <label className="form-label" style={{ fontWeight: 700, marginBottom: '8px', display: 'block', fontSize: '13px' }}>رقم الحزب</label>
                                        <input
                                            type="number"
                                            name="hizbNumber"
                                            value={formData.hizbNumber}
                                            onChange={handleChange}
                                            className="form-input"
                                            style={{ height: '52px', borderRadius: '16px', fontSize: '15px' }}
                                            placeholder="مثال: 1"
                                            min="1"
                                            max="60"
                                        />
                                    </>
                                )}
                            </div>
                        </div>

                        <div className="form-group" style={{ marginBottom: '24px' }}>
                            <label className="form-label" style={{ fontWeight: 700, marginBottom: '8px', display: 'block', fontSize: '13px' }}>الوصف</label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                className="form-input"
                                style={{ borderRadius: '16px', padding: '16px', fontSize: '15px' }}
                                rows={2}
                                placeholder="تفاصيل إضافية..."
                            />
                        </div>

                        <div className="form-group" style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: '20px',
                            marginBottom: '32px',
                            padding: '16px 24px',
                            background: darkMode ? 'var(--bg-secondary)' : 'rgba(240, 244, 248, 0.5)',
                            borderRadius: '16px',
                            border: '1px solid var(--border-medium)'
                        }}>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '13px', fontWeight: 600 }}>
                                <input
                                    type="checkbox"
                                    name="showType"
                                    checked={formData.showType}
                                    onChange={handleChange}
                                    style={{ width: '16px', height: '16px' }}
                                />
                                إظهار نوع الشهادة
                            </label>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '13px', fontWeight: 600 }}>
                                <input
                                    type="checkbox"
                                    name="showHizb"
                                    checked={formData.showHizb}
                                    onChange={handleChange}
                                    style={{ width: '16px', height: '16px' }}
                                />
                                إظهار رقم الحزب
                            </label>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '13px', fontWeight: 600 }}>
                                <input
                                    type="checkbox"
                                    name="showDescription"
                                    checked={formData.showDescription}
                                    onChange={handleChange}
                                    style={{ width: '16px', height: '16px' }}
                                />
                                إظهار الوصف
                            </label>
                        </div>

                        <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                            <button
                                type="button"
                                className="btn btn-secondary"
                                style={{ padding: '0 32px', borderRadius: '12px', height: '48px', fontWeight: 700, fontSize: '15px' }}
                                onClick={() => {
                                    setShowForm(false)
                                    setEditCertId(null)
                                    setFormData({
                                        studentId: '',
                                        title: '',
                                        description: '',
                                        type: 'hizb',
                                        hizbNumber: '',
                                        showDescription: true,
                                        showHizb: true,
                                        showType: true
                                    })
                                }}
                            >
                                إلغاء
                            </button>
                            <button
                                type="submit"
                                className="btn btn-success"
                                disabled={saving}
                                style={{
                                    padding: '0 32px',
                                    borderRadius: '12px',
                                    height: '48px',
                                    fontWeight: 700,
                                    background: '#388e3c',
                                    color: 'white',
                                    boxShadow: '0 4px 12px rgba(56, 142, 60, 0.2)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '10px',
                                    fontSize: '15px'
                                }}
                            >
                                <Award size={18} />
                                {saving ? 'جاري الحفظ...' : (editCertId ? 'تعديل الشهادة' : 'إصدار الشهادة')}
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* Compact Certificates Grid */}
            {certificates.length > 0 ? (
                <div className="grid grid-3" style={{ gap: '24px' }}>
                    {certificates.map((cert) => (
                        <div
                            key={cert.id}
                            className="card glass hover-shine"
                            style={{
                                padding: '24px',
                                borderRadius: '24px',
                                border: '1px solid rgba(245, 158, 11, 0.15)', // Gold border
                                position: 'relative',
                                display: 'flex',
                                flexDirection: 'column',
                                transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                                willChange: 'transform',
                                boxShadow: '0 10px 30px -10px rgba(245, 158, 11, 0.15)' // Gold shadow
                            }}
                        >
                            <div style={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                width: '100%',
                                height: '6px',
                                background: 'linear-gradient(90deg, #f59e0b, #fbbf24)', // Gold gradient
                                borderTopLeftRadius: '24px',
                                borderTopRightRadius: '24px',
                                opacity: 1
                            }}></div>

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                                    <div style={{
                                        width: '52px',
                                        height: '52px',
                                        borderRadius: '16px',
                                        background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.1), rgba(245, 158, 11, 0.05))',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: '#f59e0b',
                                        boxShadow: 'inset 0 0 0 1px rgba(245, 158, 11, 0.2)',
                                        position: 'relative',
                                        overflow: 'hidden'
                                    }}>
                                        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(45deg, transparent, rgba(255,255,255,0.4), transparent)', opacity: 0.5 }}></div>
                                        <Award size={26} strokeWidth={1.5} />
                                    </div>
                                    <div>
                                        <h3 style={{ fontSize: '17px', fontWeight: 800, color: '#b45309', marginBottom: '4px', lineHeight: '1.2' }}>{cert.title}</h3>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', fontSize: '13px', fontWeight: 600 }}>
                                            <User size={14} />
                                            <span>{cert.student.firstName} {cert.student.lastName}</span>
                                        </div>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', gap: '8px' }}>
                                    <button
                                        className="btn btn-secondary action-btn-gold"
                                        style={{ width: '36px', height: '36px', padding: 0, borderRadius: '12px' }}
                                        onClick={() => handleEdit(cert)}
                                    >
                                        <Edit size={16} strokeWidth={2} />
                                    </button>
                                    <button
                                        className="btn btn-danger"
                                        style={{ width: '36px', height: '36px', padding: 0, borderRadius: '12px', background: 'rgba(239, 68, 68, 0.08)', color: 'var(--error)', border: 'none' }}
                                        onClick={() => handleDelete(cert.id)}
                                    >
                                        <Trash2 size={16} strokeWidth={2} />
                                    </button>
                                </div>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', flex: 1 }}>
                                <div style={{
                                    background: darkMode ? 'var(--bg-secondary)' : 'linear-gradient(to bottom, rgba(255,255,255,0.9), rgba(255, 251, 235, 0.8))',
                                    padding: '12px',
                                    borderRadius: '16px',
                                    border: '1px solid var(--border-medium)'
                                }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <Calendar size={16} color="#f59e0b" strokeWidth={2} />
                                            <span style={{ fontSize: '12px', color: '#b45309', fontWeight: 600 }}>تاريخ الإصدار</span>
                                        </div>
                                        <span style={{ fontSize: '13px', color: '#b45309', fontWeight: 800, fontFamily: 'monospace' }}>
                                            {new Date(cert.issuedAt).toLocaleDateString('ar-DZ')}
                                        </span>
                                    </div>
                                </div>

                                {cert.description && (
                                    <div style={{ padding: '0 4px', marginTop: '4px' }}>
                                        <p style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: '1.6', margin: 0, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                                            {cert.description}
                                        </p>
                                    </div>
                                )}
                            </div>

                            <div
                                style={{
                                    marginTop: '20px',
                                    padding: '12px',
                                    background: 'rgba(245, 158, 11, 0.08)',
                                    borderRadius: '16px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '8px',
                                    cursor: 'pointer',
                                    color: '#b45309',
                                    fontWeight: 700,
                                    fontSize: '14px',
                                    transition: 'all 0.2s',
                                    border: '1px solid rgba(245, 158, 11, 0.15)'
                                }}
                                className="action-btn-gold-bg"
                                onClick={() => generatePDF(cert, 'preview')}
                            >
                                <FileText size={18} strokeWidth={2} />
                                <span>معاينة الشهادة</span>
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
                            <Award size={48} color="var(--text-muted)" strokeWidth={1} />
                        </div>
                        <h2 style={{ fontSize: '24px', fontWeight: 800, marginBottom: '8px' }}>لا توجد شهادات حالياً</h2>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '32px' }}>ابدأ بإصدار أول شهادة لتكريم الطلاب المتميزين</p>
                        <button
                            className="btn btn-success"
                            style={{
                                padding: '14px 32px',
                                borderRadius: '16px',
                                background: '#388e3c',
                                color: 'white',
                                fontWeight: 700,
                                fontSize: '15px'
                            }}
                            onClick={() => setShowForm(true)}
                        >
                            <Plus size={20} />
                            إصدار أول شهادة
                        </button>
                    </div>
                </div>
            )}

            {/* Compact Preview Modal */}
            {previewUrl && previewCert && (
                <div className="modal-overlay" style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: 'rgba(0,0,0,0.8)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 2000,
                    padding: '24px',
                    backdropFilter: 'blur(6px)'
                }}>
                    <div className="card glass-card" style={{
                        maxWidth: '1000px',
                        width: '100%',
                        maxHeight: '95vh',
                        overflowY: 'auto',
                        padding: '32px',
                        borderRadius: '32px',
                        position: 'relative'
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                            <h3 className="card-title" style={{ fontSize: '20px', fontWeight: 800 }}>معاينة الشهادة</h3>
                            <button
                                className="btn btn-secondary"
                                style={{ padding: '8px 20px', borderRadius: '12px', fontSize: '14px' }}
                                onClick={() => setPreviewUrl(null)}
                            >
                                إغلاق
                            </button>
                        </div>

                        <div style={{
                            border: '1px solid var(--border-light)',
                            borderRadius: '20px',
                            overflow: 'hidden',
                            marginBottom: '32px',
                            boxShadow: '0 20px 40px rgba(0,0,0,0.15)'
                        }}>
                            <img src={previewUrl} alt="Preview" style={{ width: '100%', display: 'block' }} />
                        </div>

                        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
                            <button
                                className="btn btn-success"
                                style={{
                                    padding: '0 32px',
                                    height: '52px',
                                    borderRadius: '16px',
                                    background: '#388e3c',
                                    color: 'white',
                                    fontWeight: 700,
                                    fontSize: '15px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '10px'
                                }}
                                onClick={() => {
                                    generatePDF(previewCert)
                                    setPreviewUrl(null)
                                }}
                            >
                                <Download size={20} />
                                تحميل (PDF)
                            </button>
                            <button
                                className="btn btn-secondary"
                                style={{
                                    padding: '0 32px',
                                    height: '52px',
                                    borderRadius: '16px',
                                    fontWeight: 700,
                                    fontSize: '15px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '10px'
                                }}
                                onClick={() => {
                                    if (previewCert) {
                                        generatePDF(previewCert, 'print')
                                    }
                                }}
                            >
                                <FileText size={20} />
                                طباعة
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <style>{`
                .action-btn-gold {
                    transition: all 0.2s ease;
                }
                .action-btn-gold:hover {
                    background: #f59e0b !important;
                    color: white !important;
                    transform: scale(1.1);
                    box-shadow: 0 4px 12px rgba(245, 158, 11, 0.3);
                }
                .action-btn-gold-bg:hover {
                    background: #f59e0b !important;
                    color: white !important;
                    box-shadow: 0 4px 12px rgba(245, 158, 11, 0.3);
                }
                .card:hover {
                    border-color: #f59e0b !important;
                    transform: translateY(-8px);
                }
            `}</style>
        </div>
    )
}
