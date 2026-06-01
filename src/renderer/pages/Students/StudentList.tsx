import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Plus, Search, Eye, Edit, Trash2, Users, Printer, Download, X } from 'lucide-react'
import { getAllStudents, deleteStudent } from '../../services/database'
import { drawPDFHeader, drawPDFFooter } from '../../utils/pdfHeader'
import { useNotification } from '../../context/NotificationContext'
import { useConfirm } from '../../context/ConfirmContext'

interface Student {
    uid: string
    id: number
    firstName: string
    lastName: string
    phone?: string
    groups: any[]
    enrolledAt?: Date | string
    createdAt: Date
}

export default function StudentList() {
    const [students, setStudents] = useState<Student[]>([])
    const [loading, setLoading] = useState(true)
    const [search, setSearch] = useState('')
    const [previewUrl, setPreviewUrl] = useState<string | null>(null)
    const [isGenerating, setIsGenerating] = useState(false)
    const { showNotification } = useNotification()
    const { showConfirm } = useConfirm()
    const navigate = useNavigate()

    useEffect(() => {
        loadStudents()
    }, [])

    async function loadStudents() {
        try {
            const data = await getAllStudents()
            setStudents(data)
        } catch (error) {
            console.error('Error loading students:', error)
        } finally {
            setLoading(false)
        }
    }

    async function handleDelete(id: number) {
        const isConfirmed = await showConfirm('هل أنت متأكد من حذف هذا الطالب؟')
        if (isConfirmed) {
            try {
                await deleteStudent(id)
                await loadStudents()
            } catch (error) {
                console.error('Error deleting student:', error)
            }
        }
    }

    const filteredStudents = students.filter(student => {
        const searchLower = search.toLowerCase()
        const firstName = student.firstName.toLowerCase()
        const lastName = student.lastName.toLowerCase()
        const fullName = `${firstName} ${lastName}`
        const reverseName = `${lastName} ${firstName}`

        return fullName.includes(searchLower) ||
            reverseName.includes(searchLower) ||
            student.phone?.includes(search)
    })

    async function generateStudentsListPDF(isPreview = false) {
        setIsGenerating(true)
        try {
            const { jsPDF } = await import('jspdf')

            const doc = new jsPDF({
                orientation: 'portrait',
                unit: 'mm',
                format: 'a4'
            })

            const itemsPerPage = 20
            const pages = Math.ceil(filteredStudents.length / itemsPerPage) || 1

            for (let p = 0; p < pages; p++) {
                if (p > 0) doc.addPage()

                const canvas = document.createElement('canvas')
                canvas.width = 2480
                canvas.height = 3508
                const ctx = canvas.getContext('2d')
                if (!ctx) throw new Error('Canvas context failed')

                ctx.fillStyle = '#ffffff'
                ctx.fillRect(0, 0, canvas.width, canvas.height)
                ctx.direction = 'rtl'

                // Standard Header
                const { headerEndY } = await drawPDFHeader(
                    ctx, canvas.width,
                    'قائمة الطلاب',
                    `تاريخ الطباعة: ${new Date().toLocaleDateString('ar-DZ')}`
                )

                // Table Header
                const tableTop = headerEndY + 30
                const rowHeight = 110

                ctx.fillStyle = '#f0f4f8'
                ctx.fillRect(100, tableTop, 2280, 100)

                ctx.fillStyle = '#1e293b'
                ctx.font = 'bold 45px "Cairo", "Segoe UI", Tahoma, serif'
                ctx.textAlign = 'right'

                const colID = 2350
                const colName = 1800
                const colPhone = 1100
                const colDate = 600

                ctx.fillText('المعرف', colID, tableTop + 70)
                ctx.fillText('الاسم الكامل', colName + 100, tableTop + 70)
                ctx.fillText('رقم الهاتف', colPhone, tableTop + 70)
                ctx.fillText('تاريخ التسجيل', colDate, tableTop + 70)

                // Draw Rows
                const pageItems = filteredStudents.slice(p * itemsPerPage, (p + 1) * itemsPerPage)

                pageItems.forEach((s, idx) => {
                    const y = tableTop + 100 + ((idx + 1) * rowHeight) - 20

                    if (idx % 2 === 0) {
                        ctx.fillStyle = '#fafafa'
                        ctx.fillRect(100, y - 70, 2280, rowHeight)
                    }

                    ctx.fillStyle = '#334155'
                    ctx.font = '42px "Cairo", "Segoe UI", Tahoma, serif'
                    ctx.textAlign = 'right'

                    ctx.fillText(s.uid || String(s.id), colID, y)

                    ctx.font = 'bold 42px "Cairo", "Segoe UI", Tahoma, serif'
                    ctx.fillStyle = '#0f172a'
                    ctx.fillText(`${s.firstName} ${s.lastName}`, colName + 100, y)

                    ctx.font = '42px "Cairo", "Segoe UI", Tahoma, serif'
                    ctx.fillStyle = '#334155'
                    ctx.fillText(s.phone || '-', colPhone, y)

                    const d = new Date(s.enrolledAt || s.createdAt)
                    ctx.fillText(d.toLocaleDateString('ar-DZ'), colDate, y)

                    ctx.beginPath()
                    ctx.strokeStyle = '#e2e8f0'
                    ctx.lineWidth = 2
                    ctx.moveTo(100, y + 20)
                    ctx.lineTo(2380, y + 20)
                    ctx.stroke()
                })

                // Footer
                drawPDFFooter(ctx, canvas.width, canvas.height, p + 1, pages)

                const imgData = canvas.toDataURL('image/jpeg', 0.8)
                doc.addImage(imgData, 'JPEG', 0, 0, 210, 297)
            }

            if (isPreview) {
                const pdfData = doc.output('datauristring')
                setPreviewUrl(pdfData)
            } else {
                doc.save('students-list.pdf')
            }

        } catch (error) {
            console.error('Error generating PDF:', error)
            showNotification('حدث خطأ أثناء معالجة الملف', 'error')
        } finally {
            setIsGenerating(false)
        }
    }

    if (loading) {
        return <div className="fade-in"><p>جاري التحميل...</p></div>
    }

    return (
        <div className="fade-in">
            <div className="page-header" style={{ marginBottom: '40px' }}>
                <div>
                    <h1 className="page-title" style={{ fontSize: '32px', letterSpacing: '-1px' }}>قائمة الطلاب</h1>
                    <p className="page-subtitle" style={{ fontSize: '15px' }}>إدارة ومتابعة طلاب المدرسة القرآنية بشكل مفصل</p>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                    <button
                        onClick={() => generateStudentsListPDF(true)}
                        className="btn btn-secondary"
                        style={{ padding: '0 20px', borderRadius: '16px' }}
                        disabled={isGenerating}
                    >
                        <Printer size={20} />
                        {isGenerating ? 'جاري التحضير...' : 'طباعة القائمة'}
                    </button>
                    <div className="glass" style={{
                        padding: '10px 20px',
                        borderRadius: '16px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '10px',
                        border: '1px solid var(--border-light)'
                    }}>
                        <span style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-muted)' }}>إجمالي الطلاب:</span>
                        <span style={{ fontSize: '20px', fontWeight: 800, color: 'var(--primary)' }}>{students.length}</span>
                    </div>
                    <Link to="/students/new" className="btn btn-primary" style={{ padding: '0 24px', borderRadius: '16px' }}>
                        <Plus size={20} />
                        إضافة طالب جديد
                    </Link>
                </div>
            </div>

            {/* Premium Search */}
            <div className="search-container-premium">
                <input
                    type="text"
                    placeholder="البحث عن طريق الاسم، اللقب، أو رقم الهاتف..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="search-input-premium"
                />
                <Search size={24} className="search-icon-premium" />
            </div>

            {/* List Header */}
            <div className="segmented-row-header hide-mobile" style={{ gridTemplateColumns: '0.8fr 1.5fr 1fr 1fr 0.8fr' }}>
                <div>المعرف</div>
                <div>الاسم الكامل</div>
                <div>الهاتف</div>
                <div>تاريخ التسجيل</div>
                <div style={{ textAlign: 'left', paddingLeft: '20px' }}>الإجراءات</div>
            </div>

            {/* Students List Content */}
            {
                filteredStudents.length > 0 ? (
                    <div className="segmented-list">
                        {filteredStudents.map((student) => (
                            <div
                                key={student.id}
                                className="segmented-row hover-shine"
                                style={{ gridTemplateColumns: '0.8fr 1.5fr 1fr 1fr 0.8fr', cursor: 'pointer' }}
                                onClick={(e) => {
                                    // Prevent navigation if clicking on action buttons
                                    if ((e.target as HTMLElement).closest('button')) return
                                    navigate(`/students/${student.id}`)
                                }}
                            >
                                <div style={{ display: 'flex', alignItems: 'center' }}>
                                    <span style={{
                                        background: 'var(--bg-secondary)',
                                        padding: '6px 10px',
                                        borderRadius: '8px',
                                        fontSize: '12px',
                                        fontWeight: 700,
                                        color: 'var(--text-muted)',
                                        fontFamily: 'monospace'
                                    }}>
                                        {student.uid || '-'}
                                    </span>
                                </div>

                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <div style={{
                                        width: '40px',
                                        height: '40px',
                                        borderRadius: '12px',
                                        background: 'linear-gradient(135deg, var(--primary), var(--primary-light))',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: 'white',
                                        fontWeight: 800,
                                        fontSize: '16px',
                                        boxShadow: '0 4px 10px rgba(var(--primary-rgb), 0.2)'
                                    }}>
                                        {student.firstName.charAt(0)}
                                    </div>
                                    <span style={{ fontWeight: 700, fontSize: '16px', color: 'var(--text-primary)' }}>
                                        {student.firstName} {student.lastName}
                                    </span>
                                </div>

                                <div style={{ display: 'flex', alignItems: 'center', color: 'var(--text-secondary)', fontWeight: 600 }}>
                                    {student.phone || '-'}
                                </div>


                                <div style={{ display: 'flex', alignItems: 'center', color: 'var(--text-muted)', fontWeight: 500 }}>
                                    {new Date(student.enrolledAt || student.createdAt).toLocaleDateString('ar-DZ', { day: 'numeric', month: 'long', year: 'numeric' })}
                                </div>

                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '8px' }}>
                                    <button
                                        className="btn btn-secondary action-btn-premium"
                                        onClick={() => navigate(`/students/${student.id}`)}
                                        title="عرض الملف"
                                        style={{ width: '38px', height: '38px', padding: 0, borderRadius: '10px' }}
                                    >
                                        <Eye size={18} />
                                    </button>
                                    <button
                                        className="btn btn-secondary action-btn-premium"
                                        onClick={() => navigate(`/students/${student.id}/edit`)}
                                        title="تعديل"
                                        style={{ width: '38px', height: '38px', padding: 0, borderRadius: '10px' }}
                                    >
                                        <Edit size={18} />
                                    </button>
                                    <button
                                        className="btn btn-danger action-btn-premium"
                                        onClick={() => handleDelete(student.id)}
                                        title="حذف"
                                        style={{
                                            width: '38px',
                                            height: '38px',
                                            padding: 0,
                                            borderRadius: '10px',
                                            background: 'rgba(211, 47, 47, 0.1)',
                                            color: '#d32f2f',
                                            border: 'none'
                                        }}
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="card glass" style={{ padding: '60px 20px', textAlign: 'center', borderRadius: '24px' }}>
                        <div className="empty-state">
                            <div style={{
                                width: '100px',
                                height: '100px',
                                background: 'var(--bg-secondary)',
                                borderRadius: '30px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto 24px'
                            }}>
                                <Users size={48} color="var(--text-muted)" />
                            </div>
                            <h2 style={{ fontSize: '24px', fontWeight: 800, marginBottom: '8px' }}>لا يوجد طلاب حالياً</h2>
                            <p style={{ color: 'var(--text-muted)', marginBottom: '32px' }}>ابدأ بإضافة طلاب إلى المدرسة القرآنية للبدء في تتبع تقدمهم</p>
                            <Link to="/students/new" className="btn btn-primary" style={{ padding: '14px 32px', borderRadius: '16px' }}>
                                <Plus size={20} />
                                إضافة أول طالب للمدرسة
                            </Link>
                        </div>
                    </div>
                )
            }

            <style>{`
                .action-btn-premium {
                    transition: all 0.2s ease;
                }
                .action-btn-premium:hover {
                    background: var(--primary) !important;
                    color: white !important;
                    transform: scale(1.1);
                    box-shadow: 0 4px 10px rgba(var(--primary-rgb), 0.3);
                }
                .btn-danger.action-btn-premium:hover {
                    background: var(--error) !important;
                }
                @media (max-width: 1024px) {
                    .hide-mobile { display: none; }
                    .segmented-row { grid-template-columns: 1fr !important; gap: 12px; }
                }
            `}</style>

            {/* Preview Modal */}
            {previewUrl && (
                <div className="modal-overlay" style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    backgroundColor: 'rgba(0,0,0,0.8)', display: 'flex',
                    alignItems: 'center', justifyContent: 'center', zIndex: 10000
                }}>
                    <div style={{ position: 'relative', width: '90%', height: '90%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <button
                            className="btn btn-danger btn-sm btn-icon"
                            style={{ position: 'absolute', top: '-10px', left: '-10px' }}
                            onClick={() => setPreviewUrl(null)}
                        >
                            <X size={24} />
                        </button>

                        <div style={{ display: 'flex', gap: 'var(--spacing-md)', marginBottom: 'var(--spacing-md)' }}>
                            <button
                                className="btn btn-primary btn-sm"
                                onClick={() => {
                                    const link = document.createElement('a');
                                    link.href = previewUrl;
                                    link.download = 'students-list.pdf';
                                    link.click();
                                }}
                            >
                                <Download size={18} />
                                تحميل ملف PDF
                            </button>
                            <button className="btn btn-secondary btn-sm" onClick={() => setPreviewUrl(null)}>
                                إغلاق المعاينة
                            </button>
                        </div>

                        <div style={{ flex: 1, width: '100%', overflow: 'auto', backgroundColor: 'var(--bg-primary)', borderRadius: 'var(--radius-lg)', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)' }}>
                            <iframe
                                src={previewUrl}
                                style={{ width: '100%', height: '100%', border: 'none' }}
                                title="Certificate Preview"
                            />
                        </div>
                    </div>
                </div>
            )}
        </div >
    )
}
