import { useEffect, useState } from 'react'
import { Calendar, Check, X, Save, Filter, Search, CalendarCheck, Users, Send, Clock, Printer, Download } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'
import {
    getAllStudents,
    getAllGroups,
    getAttendanceByDate,
    updateAttendance,
    createAttendance
} from '../../services/database'
import { drawPDFHeader, drawPDFFooter } from '../../utils/pdfHeader'
import { useNotification } from '../../context/NotificationContext'

interface Student {
    id: number
    firstName: string
    lastName: string
    groups: Array<{ id: number; name: string }>
}

interface AttendanceRecord {
    id?: number
    studentId: number
    status: 'present' | 'absent' | 'late'
    reason?: string
}

export default function AttendanceView() {
    const { darkMode } = useTheme()
    const [students, setStudents] = useState<Student[]>([])
    const [groups, setGroups] = useState<Array<{ id: number; name: string }>>([])
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])
    const [selectedGroup, setSelectedGroup] = useState('')
    const [attendance, setAttendance] = useState<Record<number, AttendanceRecord>>({})
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [searchTerm, setSearchTerm] = useState('')
    const [previewUrl, setPreviewUrl] = useState<string | null>(null)
    const [isGenerating, setIsGenerating] = useState(false)
    const { showNotification } = useNotification()

    useEffect(() => {
        loadData()
    }, [])

    useEffect(() => {
        if (selectedDate) {
            loadAttendance()
        }
    }, [selectedDate])

    async function loadData() {
        try {
            const [studentsData, groupsData] = await Promise.all([
                getAllStudents(),
                getAllGroups()
            ])
            setStudents(studentsData)
            setGroups(groupsData)
        } catch (error) {
            console.error('Error loading data:', error)
        } finally {
            setLoading(false)
        }
    }

    async function loadAttendance() {
        try {
            const data = await getAttendanceByDate(new Date(selectedDate))
            const attendanceMap: Record<number, AttendanceRecord> = {}
            data.forEach((record: any) => {
                attendanceMap[record.studentId] = {
                    id: record.id,
                    studentId: record.studentId,
                    status: record.status,
                    reason: record.reason
                }
            })
            setAttendance(attendanceMap)
        } catch (error) {
            console.error('Error loading attendance:', error)
        }
    }

    async function handleSave() {
        setSaving(true)
        try {
            const date = new Date(selectedDate)

            for (const [studentId, record] of Object.entries(attendance)) {
                if (record.id) {
                    await updateAttendance(record.id, { status: record.status, reason: record.reason })
                } else {
                    await createAttendance({
                        date,
                        status: record.status,
                        reason: record.reason,
                        studentId: Number(studentId)
                    })
                }
            }

            await loadAttendance()
        } catch (error) {
            console.error('Error saving attendance:', error)
        } finally {
            setSaving(false)
        }
    }

    async function generateAttendancePDF(isPreview = false) {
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
                // A4 @ 300DPI
                canvas.width = 2480
                canvas.height = 3508
                const ctx = canvas.getContext('2d')
                if (!ctx) throw new Error('Canvas context failed')

                // Bg
                ctx.fillStyle = '#ffffff'
                ctx.fillRect(0, 0, canvas.width, canvas.height)
                ctx.direction = 'rtl'

                // Standard Header
                const dateStr = new Date(selectedDate).toLocaleDateString('ar-DZ', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
                let dateLine = `التاريخ: ${dateStr}`
                if (selectedGroup) {
                    const gName = groups.find(g => g.id === Number(selectedGroup))?.name
                    if (gName) dateLine += ` - الفوج: ${gName}`
                }
                const { headerEndY } = await drawPDFHeader(
                    ctx, canvas.width,
                    'قائمة الحضور والغياب',
                    dateLine
                )

                // Stats Summary Box
                if (p === 0) {
                    const statsY = headerEndY + 10
                    ctx.fillStyle = '#f8fafc'
                    ctx.beginPath()
                    ctx.roundRect(100, statsY, 2280, 150, 20)
                    ctx.fill()
                    ctx.strokeStyle = '#e2e8f0'
                    ctx.lineWidth = 2
                    ctx.stroke()

                    ctx.textAlign = 'center'
                    ctx.font = 'bold 40px "Cairo", "Segoe UI", Tahoma, serif'

                    // Present
                    ctx.fillStyle = '#16a34a'
                    ctx.fillText(`حاضر: ${presentCount}`, 2000, statsY + 90)

                    // Absent
                    ctx.fillStyle = '#dc2626'
                    ctx.fillText(`غائب: ${absentCount}`, 1240, statsY + 90)

                    // Late
                    ctx.fillStyle = '#d97706'
                    ctx.fillText(`متأخر: ${lateCount}`, 480, statsY + 90)
                }

                // Table Header
                const tableTop = p === 0 ? headerEndY + 190 : headerEndY + 30
                const rowHeight = 110

                // Draw Header BG
                ctx.fillStyle = '#f1f5f9'
                ctx.fillRect(100, tableTop, 2280, 100)

                // Headers Text
                ctx.fillStyle = '#1e293b'
                ctx.font = 'bold 45px "Cairo", "Segoe UI", Tahoma, serif'
                ctx.textAlign = 'right'

                // Columns X
                const colName = 2300
                const colGroup = 1500
                const colStatus = 1000
                const colReason = 500

                ctx.fillText('الاسم الكامل', colName, tableTop + 70)
                ctx.fillText('الفوج', colGroup, tableTop + 70)
                ctx.fillText('الحالة', colStatus, tableTop + 70)
                ctx.fillText('ملاحظات / سبب الغياب', colReason, tableTop + 70)

                // Draw Rows
                const pageItems = filteredStudents.slice(p * itemsPerPage, (p + 1) * itemsPerPage)

                pageItems.forEach((s, idx) => {
                    const y = tableTop + 100 + ((idx + 1) * rowHeight) - 20
                    const record = attendance[s.id]

                    // Stripe
                    if (idx % 2 === 0) {
                        ctx.fillStyle = '#fafafa'
                        ctx.fillRect(100, y - 70, 2280, rowHeight)
                    }

                    ctx.fillStyle = '#334155'
                    ctx.font = 'bold 42px "Cairo", "Segoe UI", Tahoma, serif'
                    ctx.textAlign = 'right'

                    // Name
                    ctx.fillStyle = '#0f172a'
                    ctx.fillText(`${s.firstName} ${s.lastName}`, colName, y)

                    // Group
                    ctx.font = '38px "Cairo", "Segoe UI", Tahoma, serif'
                    const sGroups = s.groups?.map(g => g.name).join('، ') || '-'
                    ctx.fillStyle = '#64748b'
                    ctx.fillText(sGroups, colGroup, y)

                    // Status
                    let statusText = 'غير مسجل'
                    let statusColor = '#94a3b8'

                    if (record?.status === 'present') {
                        statusText = 'حاضر'
                        statusColor = '#16a34a'
                    } else if (record?.status === 'absent') {
                        statusText = 'غائب'
                        statusColor = '#dc2626'
                    } else if (record?.status === 'late') {
                        statusText = 'متأخر'
                        statusColor = '#d97706'
                    }

                    ctx.fillStyle = statusColor
                    ctx.font = 'bold 42px "Cairo", "Segoe UI", Tahoma, serif'
                    ctx.fillText(statusText, colStatus, y)

                    // Reason
                    ctx.fillStyle = '#334155'
                    ctx.font = '38px "Cairo", "Segoe UI", Tahoma, serif'
                    ctx.fillText(record?.reason || '-', colReason, y)

                    // Border
                    ctx.beginPath()
                    ctx.strokeStyle = '#e2e8f0'
                    ctx.lineWidth = 1
                    ctx.moveTo(100, y + 20)
                    ctx.lineTo(2380, y + 20)
                    ctx.stroke()
                })

                drawPDFFooter(ctx, canvas.width, canvas.height, p + 1, pages)

                const imgData = canvas.toDataURL('image/jpeg', 0.8)
                doc.addImage(imgData, 'JPEG', 0, 0, 210, 297)
            }

            if (isPreview) {
                const pdfData = doc.output('datauristring')
                setPreviewUrl(pdfData)
            } else {
                doc.save(`attendance-${selectedDate}.pdf`)
            }

        } catch (error) {
            console.error('Error generating PDF:', error)
            showNotification('حدث خطأ أثناء معالجة الملف', 'error')
        } finally {
            setIsGenerating(false)
        }
    }

    const filteredStudents = students.filter(s => {
        const matchesGroup = selectedGroup ? s.groups?.some(g => g.id === Number(selectedGroup)) : true
        const matchesSearch = searchTerm ?
            `${s.firstName} ${s.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) : true
        return matchesGroup && matchesSearch
    })

    const presentCount = filteredStudents.filter(s => attendance[s.id]?.status === 'present').length
    const absentCount = filteredStudents.filter(s => attendance[s.id]?.status === 'absent').length
    const lateCount = filteredStudents.filter(s => attendance[s.id]?.status === 'late').length

    if (loading) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
                <div className="loader"></div>
            </div>
        )
    }

    return (
        <div className="fade-in">
            <div className="page-header" style={{ marginBottom: '40px' }}>
                <div>
                    <h1 className="page-title" style={{ fontSize: '32px', letterSpacing: '-1px' }}>إدارة الحضور</h1>
                    <p className="page-subtitle" style={{ fontSize: '15px' }}>سجل حضور وغياب الطلاب بشكل يومي ومنظم</p>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                    <button
                        className="btn btn-secondary"
                        onClick={() => generateAttendancePDF(true)}
                        disabled={isGenerating || filteredStudents.length === 0}
                        style={{ height: '48px', padding: '0 24px', borderRadius: '14px' }}
                    >
                        <Printer size={18} />
                        <span>طباعة القائمة</span>
                    </button>
                    <button
                        className="btn btn-primary premium-btn"
                        onClick={handleSave}
                        disabled={saving || Object.keys(attendance).length === 0}
                        style={{ height: '48px', padding: '0 32px', borderRadius: '14px' }}
                    >
                        <Send size={18} />
                        <span>{saving ? 'جاري الحفظ...' : 'حفظ التغييرات'}</span>
                    </button>
                </div>
            </div>

            <div className="card glass" style={{ padding: '24px', borderRadius: '24px', marginBottom: '32px', border: '1px solid var(--border-light)' }}>
                <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', alignItems: 'center' }}>
                    <div style={{ flex: '1', minWidth: '200px', position: 'relative' }}>
                        <Search size={18} style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                        <input
                            type="text"
                            placeholder="بحث عن طالب..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="form-input"
                            style={{ paddingRight: '48px', height: '52px', borderRadius: '14px' }}
                        />
                    </div>

                    <div style={{ minWidth: '180px' }}>
                        <div style={{ position: 'relative' }}>
                            <Calendar size={18} style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--primary)' }} />
                            <input
                                type="date"
                                value={selectedDate}
                                onChange={(e) => setSelectedDate(e.target.value)}
                                className="form-input"
                                style={{ paddingRight: '48px', height: '52px', borderRadius: '14px' }}
                            />
                        </div>
                    </div>

                    <div style={{ minWidth: '200px' }}>
                        <div style={{ position: 'relative' }}>
                            <Filter size={18} style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--primary)' }} />
                            <select
                                value={selectedGroup}
                                onChange={(e) => setSelectedGroup(e.target.value)}
                                className="form-input"
                                style={{ paddingRight: '48px', height: '52px', borderRadius: '14px' }}
                            >
                                <option value="">جميع الأفواج</option>
                                {groups.map((group) => (
                                    <option key={group.id} value={group.id}>{group.name}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: '8px', marginLeft: 'auto' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 16px', borderRadius: '14px', background: 'rgba(var(--success-rgb), 0.05)', border: '1px solid rgba(var(--success-rgb), 0.1)' }}>
                            <span style={{ fontWeight: 800, color: 'var(--success)', fontSize: '16px' }}>{presentCount}</span>
                            <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 600 }}>حاضر</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 16px', borderRadius: '14px', background: 'rgba(var(--error-rgb), 0.05)', border: '1px solid rgba(var(--error-rgb), 0.1)' }}>
                            <span style={{ fontWeight: 800, color: 'var(--error)', fontSize: '16px' }}>{absentCount}</span>
                            <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 600 }}>غائب</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 16px', borderRadius: '14px', background: 'rgba(255, 160, 0, 0.05)', border: '1px solid rgba(255, 160, 0, 0.1)' }}>
                            <span style={{ fontWeight: 800, color: '#ffa000', fontSize: '16px' }}>{lateCount}</span>
                            <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 600 }}>متأخر</span>
                        </div>
                    </div>
                </div>
            </div>

            {filteredStudents.length > 0 ? (
                <div className="segmented-list" style={{ background: darkMode ? 'var(--bg-primary)' : 'white', borderRadius: '24px', padding: '8px', border: '1px solid var(--border-light)' }}>
                    {filteredStudents.map((student, index) => {
                        const record = attendance[student.id]
                        const isPresent = record?.status === 'present'
                        const isAbsent = record?.status === 'absent'
                        const isLate = record?.status === 'late'

                        return (
                            <div key={student.id} className="segmented-row" style={{ gridTemplateColumns: '80px 1.2fr 1fr 2fr', padding: '16px 24px', alignItems: 'center' }}>
                                <div style={{ fontSize: '16px', fontWeight: 800, color: 'var(--text-muted)' }}>
                                    {String(index + 1).padStart(2, '0')}
                                </div>
                                <div style={{ fontSize: '16px', fontWeight: 800, color: 'var(--text-primary)' }}>
                                    {student.firstName} {student.lastName}
                                </div>
                                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                                    {student.groups?.map(group => (
                                        <span key={group.id} className="badge badge-info" style={{ fontSize: '10px' }}>{group.name}</span>
                                    ))}
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'center', gap: '8px' }}>
                                    <button
                                        onClick={() => setAttendance(prev => ({
                                            ...prev,
                                            [student.id]: { studentId: student.id, status: 'present', id: prev[student.id]?.id }
                                        }))}
                                        className={`btn ${isPresent ? 'btn-primary' : 'btn-secondary'}`}
                                        style={{ height: '38px', borderRadius: '10px', fontSize: '12px', flex: 1 }}
                                    >
                                        <Check size={14} /> حاضر
                                    </button>
                                    <button
                                        onClick={() => setAttendance(prev => ({
                                            ...prev,
                                            [student.id]: { studentId: student.id, status: 'late', id: prev[student.id]?.id }
                                        }))}
                                        className={`btn ${isLate ? 'btn-warning' : 'btn-secondary'}`}
                                        style={{ height: '38px', borderRadius: '10px', fontSize: '12px', flex: 1 }}
                                    >
                                        <Clock size={14} /> متأخر
                                    </button>
                                    <button
                                        onClick={() => setAttendance(prev => ({
                                            ...prev,
                                            [student.id]: { studentId: student.id, status: 'absent', id: prev[student.id]?.id }
                                        }))}
                                        className={`btn ${isAbsent ? 'btn-danger' : 'btn-secondary'}`}
                                        style={{ height: '38px', borderRadius: '10px', fontSize: '12px', flex: 1 }}
                                    >
                                        <X size={14} /> غائب
                                    </button>
                                </div>
                            </div>
                        )
                    })}
                </div>
            ) : (
                <div className="empty-state" style={{ padding: '80px' }}>
                    <Calendar size={48} color="var(--text-muted)" />
                    <p className="empty-state-title">لا يوجد طلاب</p>
                </div>
            )}

            <style>{`
                .premium-btn {
                    box-shadow: 0 10px 25px -5px rgba(var(--primary-rgb), 0.4);
                }
                .loader {
                    width: 32px;
                    height: 32px;
                    border: 4px solid rgba(var(--primary-rgb), 0.1);
                    border-left-color: var(--primary);
                    border-radius: 50%;
                    animation: spin 1s linear infinite;
                }
                @keyframes spin {
                    to { transform: rotate(360deg); }
                }
            `}</style>

            {/* Preview Modal */}
            {
                previewUrl && (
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
                                        link.download = `attendance-${selectedDate}.pdf`;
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
                                    title="Attendance Preview"
                                />
                            </div>
                        </div>
                    </div>
                )
            }
        </div >
    )
}
