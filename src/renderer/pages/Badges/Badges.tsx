import React, { useEffect, useState, useRef } from 'react'
import { Printer, Search, Users, CheckSquare, Square, X } from 'lucide-react'
import { getAllStudents, getSettings } from '../../services/database'
import { QRCodeSVG } from 'qrcode.react'
import { formatAppPath } from '../../utils/path'
import { useNotification } from '../../context/NotificationContext'

interface Student {
    uid: string
    id: number
    firstName: string
    lastName: string
    birthDate?: Date | string
    phone?: string
    photo?: string
    groups: any[]
}

export default function Badges() {
    const [students, setStudents] = useState<Student[]>([])
    const [loading, setLoading] = useState(true)
    const [search, setSearch] = useState('')
    const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set())

    const [schoolName, setSchoolName] = useState('المدرسة القرآنية')
    const [schoolLogo, setSchoolLogo] = useState('/logo.png')

    // Print Preview State
    const [showPrintPreview, setShowPrintPreview] = useState(false)
    const { showNotification } = useNotification()

    useEffect(() => {
        loadData()
    }, [])

    async function loadData() {
        try {
            const [studentsData, settingsData] = await Promise.all([
                getAllStudents(),
                getSettings()
            ])

            const processedStudents = studentsData.map(student => ({
                ...student,
                photo: student.photo ? formatAppPath(student.photo) : undefined
            }))

            setStudents(processedStudents)

            if (settingsData) {
                if (settingsData.schoolName) setSchoolName(settingsData.schoolName)
                if (settingsData.schoolLogo) setSchoolLogo(settingsData.schoolLogo)
            }
        } catch (error) {
            console.error('Error loading data:', error)
        } finally {
            setLoading(false)
        }
    }

    const filteredStudents = students.filter(student => {
        const searchLower = search.toLowerCase()
        const fullName = `${student.firstName} ${student.lastName}`.toLowerCase()
        return fullName.includes(searchLower) || student.phone?.includes(search)
    })

    const handleSelectAll = () => {
        if (selectedIds.size === filteredStudents.length && filteredStudents.length > 0) {
            setSelectedIds(new Set())
        } else {
            setSelectedIds(new Set(filteredStudents.map(s => s.id)))
        }
    }

    const handleSelect = (id: number) => {
        const newSelected = new Set(selectedIds)
        if (newSelected.has(id)) {
            newSelected.delete(id)
        } else {
            newSelected.add(id)
        }
        setSelectedIds(newSelected)
    }

    const handlePrint = () => {
        if (selectedIds.size === 0) {
            showNotification('الرجاء تحديد طالب واحد على الأقل', 'error')
            return
        }
        setShowPrintPreview(true)
    }

    const confirmPrint = () => {
        // Find the printable area and print it
        const printContent = document.getElementById('printable-badges')
        if (!printContent) return

        const originalContents = document.body.innerHTML
        document.body.innerHTML = printContent.innerHTML
        window.print()
        document.body.innerHTML = originalContents
        window.location.reload() // Quick way to restore React state cleanly after DOM manipulation
    }

    if (loading) {
        return <div className="fade-in"><p>جاري التحميل...</p></div>
    }

    const selectedStudentsToPrint = students.filter(s => selectedIds.has(s.id))

    // Chunk students into pages of 10 (2 columns x 5 rows)
    const itemsPerPage = 10
    const pages = []
    for (let i = 0; i < selectedStudentsToPrint.length; i += itemsPerPage) {
        pages.push(selectedStudentsToPrint.slice(i, i + itemsPerPage))
    }

    return (
        <div className="fade-in" style={{ paddingBottom: '40px' }}>
            <div className="page-header" style={{ marginBottom: '40px' }}>
                <div>
                    <h1 className="page-title" style={{ fontSize: '32px', letterSpacing: '-1px' }}>البطاقات</h1>
                    <p className="page-subtitle" style={{ fontSize: '15px' }}>إصدار وطباعة بطاقات هوية الطلاب</p>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                    <div className="glass" style={{
                        padding: '10px 20px',
                        borderRadius: '16px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '10px',
                        border: '1px solid var(--border-light)'
                    }}>
                        <span style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-muted)' }}>المحدد:</span>
                        <span style={{ fontSize: '20px', fontWeight: 800, color: 'var(--primary)' }}>{selectedIds.size}</span>
                    </div>
                    <button
                        onClick={handlePrint}
                        className="btn btn-primary"
                        style={{ padding: '0 24px', borderRadius: '16px' }}
                        disabled={selectedIds.size === 0}
                    >
                        <Printer size={20} />
                        طباعة البطاقات
                    </button>
                </div>
            </div>

            {/* Premium Search */}
            <div className="search-container-premium">
                <input
                    type="text"
                    placeholder="البحث عن طريق الاسم أو رقم الهاتف..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="search-input-premium"
                />
                <Search size={24} className="search-icon-premium" />
            </div>

            {/* List Header */}
            <div className="segmented-row-header hide-mobile" style={{ gridTemplateColumns: '80px 1fr 1.5fr 1.5fr 1fr' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <button onClick={handleSelectAll} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}>
                        {selectedIds.size > 0 && selectedIds.size === filteredStudents.length ? <CheckSquare size={20} /> : <Square size={20} />}
                    </button>
                </div>
                <div>المعرف</div>
                <div>الاسم الكامل</div>
                <div>المجموعة / الفوج</div>
                <div>رقم الهاتف</div>
            </div>

            {/* Students List */}
            {filteredStudents.length > 0 ? (
                <div className="segmented-list">
                    {filteredStudents.map((student) => (
                        <div
                            key={student.id}
                            className="segmented-row hover-shine"
                            style={{ gridTemplateColumns: '80px 1fr 1.5fr 1.5fr 1fr', cursor: 'pointer' }}
                            onClick={() => handleSelect(student.id)}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: selectedIds.has(student.id) ? 'var(--primary)' : 'var(--text-muted)' }}>
                                {selectedIds.has(student.id) ? <CheckSquare size={22} /> : <Square size={22} />}
                            </div>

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
                                    {student.uid || student.id}
                                </span>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <div style={{
                                    width: '36px',
                                    height: '36px',
                                    borderRadius: '10px',
                                    background: 'var(--bg-secondary)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    overflow: 'hidden'
                                }}>
                                    {student.photo ? (
                                        <img src={student.photo} alt="Student" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    ) : (
                                        <Users size={18} color="var(--text-muted)" />
                                    )}
                                </div>
                                <span style={{ fontWeight: 700, fontSize: '15px' }}>
                                    {student.firstName} {student.lastName}
                                </span>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', color: 'var(--text-secondary)' }}>
                                {student.groups?.length > 0 ? student.groups.map((g: any) => g?.group?.name).filter(Boolean).join('، ') || 'بدون فوج' : 'بدون فوج'}
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', color: 'var(--text-secondary)' }}>
                                {student.phone || '-'}
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="empty-state glass">
                    <p>لا توجد نتائج مطابقة</p>
                </div>
            )}

            {/* Print Preview Modal */}
            {showPrintPreview && (
                <div className="modal-overlay" style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    backgroundColor: 'rgba(0,0,0,0.8)', display: 'flex',
                    alignItems: 'center', justifyContent: 'center', zIndex: 10000
                }}>
                    <div style={{ position: 'relative', width: '90%', height: '90%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <button
                            className="btn btn-danger btn-sm btn-icon"
                            style={{ position: 'absolute', top: '-10px', left: '-10px' }}
                            onClick={() => setShowPrintPreview(false)}
                        >
                            <X size={24} />
                        </button>

                        <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                            <button className="btn btn-primary" onClick={confirmPrint}>
                                <Printer size={20} /> تأكيد الطباعة
                            </button>
                            <button className="btn btn-secondary" onClick={() => setShowPrintPreview(false)}>إلغاء</button>
                        </div>

                        {/* Preview Area Container */}
                        <div style={{ flex: 1, width: '100%', overflow: 'auto', backgroundColor: '#525659', padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px', borderRadius: '12px' }}>

                            {/* Hidden element for actual printing (extracted during print) */}
                            <div id="printable-badges" className="print-only-wrapper">
                                {/* Print CSS settings */}
                                <style dangerouslySetInnerHTML={{
                                    __html: `
                                    @media print {
                                        @page {
                                            size: A4;
                                            margin: 0;
                                        }
                                        body {
                                            margin: 0;
                                            padding: 0;
                                            background: white !important;
                                            -webkit-print-color-adjust: exact !important;
                                            print-color-adjust: exact !important;
                                        }
                                        .badge-page {
                                            width: 210mm;
                                            height: 297mm;
                                            padding: 8mm 15mm;
                                            margin: 0 !important;
                                            box-sizing: border-box;
                                            page-break-after: always;
                                            display: grid;
                                            grid-template-columns: repeat(2, 85.6mm);
                                            grid-template-rows: repeat(5, 54mm);
                                            gap: 2mm 10mm; /* Vertical/Horizontal spacing between badges */
                                            justify-content: center;
                                            align-content: flex-start;
                                        }
                                        /* Badge specific styling for print */
                                        .student-badge-card {
                                            border: 1px solid #e2e8f0;
                                            border-radius: 8px;
                                            overflow: hidden;
                                            position: relative;
                                            background: white;
                                            box-shadow: none !important;
                                        }
                                    }
                                    
                                    /* Screen specific styling for preview */
                                    @media screen {
                                        .print-only-wrapper {
                                            display: contents;
                                        }
                                        .badge-page {
                                            width: 210mm;
                                            height: 297mm;
                                            padding: 8mm 15mm;
                                            margin: 0 auto;
                                            background: white;
                                            box-shadow: 0 4px 20px rgba(0,0,0,0.1);
                                            box-sizing: border-box;
                                            display: grid;
                                            grid-template-columns: repeat(2, 85.6mm);
                                            grid-template-rows: repeat(5, 54mm);
                                            gap: 2mm 10mm;
                                            justify-content: center;
                                            align-content: flex-start;
                                        }
                                    }

                                    /* Universal Badge Styles (A4 scale) */
                                    .student-badge-card {
                                        width: 85.6mm;
                                        height: 54mm;
                                        border-radius: 6px;
                                        overflow: hidden;
                                        position: relative;
                                        background: white;
                                        display: flex;
                                        flex-direction: row;
                                        border: 0.5px solid #cbd5e1;
                                        direction: rtl;
                                        font-family: 'Cairo', sans-serif;
                                    }

                                    .badge-header-bg {
                                        position: absolute;
                                        top: 0;
                                        left: 0;
                                        right: 0;
                                        height: 38%;
                                        background: linear-gradient(135deg, #065f46, #10b981);
                                        border-bottom: 2px solid #f59e0b;
                                        z-index: 0;
                                    }

                                    .badge-content {
                                        position: relative;
                                        z-index: 1;
                                        display: flex;
                                        width: 100%;
                                        height: 100%;
                                        padding: 8px 10px;
                                        gap: 12px;
                                    }

                                    .badge-right {
                                        display: flex;
                                        flex-direction: column;
                                        align-items: center;
                                        justify-content: space-between;
                                        width: 25%;
                                        padding-top: 2px;
                                    }

                                    .badge-left {
                                        display: flex;
                                        flex-direction: column;
                                        width: 75%;
                                        padding-top: 2px;
                                    }

                                    .badge-photo {
                                        width: 22mm;
                                        height: 26mm;
                                        background: white;
                                        border: 2px solid white;
                                        border-radius: 6px;
                                        object-fit: cover;
                                        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
                                    }

                                    .badge-qr-container {
                                        margin-top: auto;
                                        margin-bottom: 2px;
                                        background: white;
                                        padding: 2px;
                                        border-radius: 4px;
                                        display: flex;
                                        align-items: center;
                                        justify-content: center;
                                        border: 1px solid #e2e8f0;
                                    }

                                    .badge-school-name {
                                        color: white;
                                        font-size: 16px;
                                        font-weight: 800;
                                        text-align: center;
                                        margin-bottom: 4px;
                                        letter-spacing: 0.5px;
                                        font-family: 'Aref Ruqaa', serif;
                                    }

                                    .badge-student-name {
                                        font-size: 15px;
                                        font-weight: 800;
                                        color: #0f172a;
                                        margin-top: 6px;
                                        margin-bottom: 4px;
                                        border-bottom: 1px dashed #cbd5e1;
                                        padding-bottom: 3px;
                                    }

                                    .badge-detail {
                                        font-size: 9px;
                                        color: #334155;
                                        margin-bottom: 3px;
                                        display: flex;
                                        align-items: center;
                                        gap: 6px;
                                    }

                                    .badge-detail-label {
                                        font-weight: 800;
                                        color: #0f172a;
                                        min-width: 35px;
                                    }

                                    .badge-footer {
                                        position: absolute;
                                        bottom: 0;
                                        left: 0;
                                        right: 0;
                                        height: 4mm;
                                        background: #065f46;
                                    }

                                    .badge-footer-text {
                                        position: absolute;
                                        bottom: 1.5mm;
                                        left: 10px;
                                        color: white;
                                        font-size: 6px;
                                        font-weight: 700;
                                        letter-spacing: 1px;
                                        z-index: 2;
                                    }
                                `}} />

                                {pages.map((pageStudents, pageIndex) => (
                                    <div key={pageIndex} className="badge-page">
                                        {pageStudents.map(student => (
                                            <div key={student.id} className="student-badge-card">
                                                <div className="badge-header-bg"></div>
                                                <div className="badge-content">

                                                    {/* Right side (Photo + QR) */}
                                                    <div className="badge-right">
                                                        {student.photo ? (
                                                            <img src={student.photo} alt="Student" className="badge-photo" />
                                                        ) : (
                                                            <div className="badge-photo" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f1f5f9' }}>
                                                                <Users size={24} color="#94a3b8" />
                                                            </div>
                                                        )}
                                                        <div className="badge-qr-container">
                                                            <QRCodeSVG value={student.uid || String(student.id)} size={32} level="M" />
                                                        </div>
                                                    </div>

                                                    {/* Left side (Details) */}
                                                    <div className="badge-left">
                                                        <div style={{ minHeight: '16mm', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                                            <div className="badge-school-name">{schoolName}</div>
                                                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '2px' }}>
                                                                <img src={schoolLogo} alt="Logo" style={{ height: '36px', width: '36px', objectFit: 'contain', background: 'white', borderRadius: '50%', padding: '2px' }} />
                                                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', lineHeight: '1.2' }}>
                                                                    <span style={{ fontSize: '14px', color: '#fcd34d', fontWeight: '900' }}>بطاقة طالب</span>
                                                                    <span style={{ fontSize: '10px', color: '#ecfdf5', fontWeight: 'bold', letterSpacing: '0.5px' }}>STUDENT ID CARD</span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="badge-student-name">
                                                            {student.firstName} {student.lastName}
                                                        </div>

                                                        <div className="badge-detail" style={{ marginTop: '2px' }}>
                                                            <span className="badge-detail-label">الفــوج:</span>
                                                            <span>{student.groups?.length > 0 ? student.groups[0]?.group?.name || 'بدون فوج' : 'بدون فوج'}</span>
                                                        </div>
                                                        <div className="badge-detail">
                                                            <span className="badge-detail-label">الميــلاد:</span>
                                                            <span>{student.birthDate ? new Date(student.birthDate).toLocaleDateString('ar-DZ') : '-'}</span>
                                                        </div>
                                                        <div className="badge-detail">
                                                            <span className="badge-detail-label">الهاتــف:</span>
                                                            <span>{student.phone || '-'}</span>
                                                        </div>
                                                        <div className="badge-detail">
                                                            <span className="badge-detail-label">المعرف:</span>
                                                            <span style={{ fontFamily: 'monospace', fontSize: '10px', background: '#f1f5f9', padding: '1px 4px', borderRadius: '3px' }}>{student.uid || student.id}</span>
                                                        </div>


                                                    </div>

                                                </div>
                                                <div className="badge-footer"></div>
                                                <div className="badge-footer-text">{new Date().getFullYear()} / {new Date().getFullYear() + 1}</div>
                                            </div>
                                        ))}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
