import { useEffect, useState } from 'react'
import { Library, Plus, FileText, Music, Video, Trash2, Upload, X, Tag, Eye, Search, Filter, MoreVertical, Image as ImageIcon, AlertCircle, Edit, Save, Check, LayoutGrid } from 'lucide-react'
import { getAllLibraryItems, createLibraryItem, updateLibraryItem, deleteLibraryItem, getAllCategories, createCategory, deleteCategory } from '../../services/database'
import { useTheme } from '../../context/ThemeContext'
import { Document, Page, pdfjs } from 'react-pdf'
import { useNotification } from '../../context/NotificationContext'
import { useConfirm } from '../../context/ConfirmContext'

// Configure PDF Worker locally using Vite's URL handling
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

// Import worker as a URL using Vite's ?url suffix
import pdfWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
pdfjs.GlobalWorkerOptions.workerSrc = pdfWorker;

interface LibraryItem {
    id: number
    title: string
    type: string
    category: string
    filePath: string
    createdAt: Date
    uid?: string
}

interface Category {
    id: number
    name: string
}

function PdfThumbnail({ filePath }: { filePath: string }) {
    const { darkMode } = useTheme()
    const [fileData, setFileData] = useState<string | null>(null)
    const [error, setError] = useState(false)

    useEffect(() => {
        let isMounted = true
        setError(false)
        setFileData(null)

        if (!filePath) {
            setError(true)
            return
        }

        window.api.readFileAsBase64(filePath)
            .then(data => {
                if (!isMounted) return
                if (!data || data.length < 100) {
                    setError(true)
                } else {
                    setFileData(data)
                }
            })
            .catch(err => {
                if (!isMounted) return
                console.error('Error loading PDF thumbnail:', err)
                setError(true)
            })

        return () => { isMounted = false }
    }, [filePath])

    if (error) return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '8px', opacity: 0.6, height: '100%', width: '100%', background: darkMode ? 'rgba(239, 68, 68, 0.1)' : '#fee2e2' }}>
            <FileText size={32} color="#ef4444" />
            <span style={{ fontSize: '10px', color: '#b91c1c' }}>معاينة غير متاحة</span>
        </div>
    )

    if (!fileData) return <div className="loading-spinner" />

    return (
        <div style={{ width: '100%', height: '100%', overflow: 'hidden', display: 'flex', justifyContent: 'center', alignItems: 'center', background: darkMode ? 'var(--bg-tertiary)' : '#f8fafc' }}>
            <Document
                file={fileData}
                loading={<div className="loading-spinner" />}
                onLoadError={() => setError(true)}
                error={<div />}
                noData={<div />}
            >
                <Page
                    pageNumber={1}
                    width={250}
                    renderTextLayer={false}
                    renderAnnotationLayer={false}
                    error={<div />}
                />
            </Document>
        </div>
    )
}

function ImageThumbnail({ filePath }: { filePath: string }) {
    const { darkMode } = useTheme()
    const [imageData, setImageData] = useState<string | null>(null)
    const [error, setError] = useState(false)

    useEffect(() => {
        let isMounted = true
        setImageData(null)
        setError(false)

        window.api.readFileAsBase64(filePath)
            .then(data => {
                if (isMounted) setImageData(data)
            })
            .catch(err => {
                console.error('Error loading image:', err)
                if (isMounted) setError(true)
            })

        return () => { isMounted = false }
    }, [filePath])

    if (error) return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--text-muted)' }}>
            <AlertCircle size={32} />
            <span style={{ fontSize: '10px', marginTop: '4px' }}>خطأ تحميل</span>
        </div>
    )

    if (!imageData) return <div className="loading-spinner" />

    return (
        <div style={{ width: '100%', height: '100%', overflow: 'hidden', background: darkMode ? 'var(--bg-tertiary)' : '#f8fafc' }}>
            <img
                src={imageData}
                alt="Preview"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
        </div>
    )
}

export default function LibraryView() {
    const { darkMode } = useTheme()
    const [items, setItems] = useState<LibraryItem[]>([])
    const [categories, setCategories] = useState<Category[]>([])
    const [loading, setLoading] = useState(true)
    const [showForm, setShowForm] = useState(false)
    const [showCategoryForm, setShowCategoryForm] = useState(false)
    const [saving, setSaving] = useState(false)
    const [editingId, setEditingId] = useState<number | null>(null)
    const { showNotification } = useNotification()
    const { showConfirm } = useConfirm()

    // Filters
    const [selectedCategory, setSelectedCategory] = useState('')
    const [selectedType, setSelectedType] = useState('all')
    const [searchQuery, setSearchQuery] = useState('')

    const [newCategoryName, setNewCategoryName] = useState('')

    const [formData, setFormData] = useState({
        title: '',
        type: 'pdf',
        category: '',
        filePath: ''
    })

    useEffect(() => {
        loadData()
    }, [])

    async function loadData() {
        try {
            const [itemsData, categoriesData] = await Promise.all([
                getAllLibraryItems(),
                getAllCategories()
            ])
            setItems(itemsData)
            setCategories(categoriesData)
        } catch (error) {
            console.error('Error loading data:', error)
        } finally {
            setLoading(false)
        }
    }

    function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    function handleEdit(item: LibraryItem) {
        setFormData({
            title: item.title,
            type: item.type,
            category: item.category,
            filePath: item.filePath
        })
        setEditingId(item.id)
        setShowForm(true)
    }

    function resetForm() {
        setFormData({ title: '', type: 'pdf', category: '', filePath: '' })
        setEditingId(null)
        setShowForm(false)
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        if (!formData.title || !formData.category || !formData.filePath) return
        setSaving(true)
        try {
            if (editingId) {
                await updateLibraryItem(editingId, {
                    title: formData.title,
                    type: formData.type,
                    category: formData.category,
                    filePath: formData.filePath,
                })
            } else {
                await createLibraryItem({
                    title: formData.title,
                    type: formData.type,
                    category: formData.category,
                    filePath: formData.filePath,
                })
            }
            resetForm()
            await loadData()
        } catch (error) {
            console.error(error)
            showNotification('حدث خطأ أثناء الحفظ', 'error')
        } finally {
            setSaving(false)
        }
    }

    async function handleAddCategory(e: React.FormEvent) {
        e.preventDefault()
        if (!newCategoryName.trim()) return
        try {
            await createCategory(newCategoryName.trim())
            setNewCategoryName('')
            setShowCategoryForm(false)
            await loadData()
        } catch (error) { console.error(error) }
    }

    async function handleDeleteCategory(id: number) {
        const isConfirmed = await showConfirm('هل أنت متأكد من حذف هذا التصنيف؟')
        if (isConfirmed) {
            try { await deleteCategory(id); await loadData() }
            catch (error) { console.error(error) }
        }
    }

    async function handleDelete(id: number) {
        const isConfirmed = await showConfirm('هل أنت متأكد من حذف هذا العنصر؟')
        if (isConfirmed) {
            try { await deleteLibraryItem(id); await loadData() }
            catch (error) { console.error(error) }
        }
    }

    function getTypeIcon(type: string, filePath: string) {
        if (type === 'pdf') return <PdfThumbnail filePath={filePath} />
        if (type === 'image') return <ImageThumbnail filePath={filePath} />

        switch (type) {
            case 'audio': return (
                <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: darkMode ? 'linear-gradient(135deg, rgba(22, 163, 74, 0.15) 0%, rgba(22, 163, 74, 0.1) 100%)' : 'linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%)', color: '#16a34a' }}>
                    <div style={{ padding: '16px', background: darkMode ? 'var(--bg-primary)' : 'white', borderRadius: '50%', boxShadow: '0 4px 12px rgba(22, 163, 74, 0.15)' }}>
                        <Music size={40} fill="currentColor" strokeWidth={1.5} />
                    </div>
                </div>
            )
            case 'video': return (
                <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: darkMode ? 'linear-gradient(135deg, rgba(37, 99, 235, 0.15) 0%, rgba(37, 99, 235, 0.1) 100%)' : 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)', color: '#2563eb' }}>
                    <div style={{ padding: '16px', background: darkMode ? 'var(--bg-primary)' : 'white', borderRadius: '50%', boxShadow: '0 4px 12px rgba(37, 99, 235, 0.15)' }}>
                        <Video size={40} fill="currentColor" strokeWidth={1.5} />
                    </div>
                </div>
            )
            default: return null
        }
    }

    function getTypeColor(type: string) {
        switch (type) {
            case 'pdf': return '#ef4444'
            case 'audio': return '#22c55e'
            case 'video': return '#3b82f6'
            case 'image': return '#8b5cf6'
            default: return '#64748b'
        }
    }

    const filteredItems = items.filter(item => {
        const matchesCategory = selectedCategory ? item.category === selectedCategory : true
        const matchesType = selectedType === 'all' ? true : item.type === selectedType
        const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase())
        return matchesCategory && matchesType && matchesSearch
    })

    if (loading) return <div className="fade-in"><div className="loading-spinner" /></div>

    return (
        <div className="fade-in" style={{ paddingBottom: '40px' }}>
            {/* Forms Overlay */}
            {showForm && (
                <div className="modal-overlay fade-in" onClick={resetForm} style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px', backdropFilter: 'blur(8px)' }}>
                    <div className="glass-card" onClick={e => e.stopPropagation()} style={{ width: '100%', maxWidth: '600px', padding: '32px', borderRadius: '24px', background: darkMode ? 'var(--bg-primary)' : 'white', position: 'relative', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)', animation: 'slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                            <h3 style={{ fontSize: '24px', fontWeight: 800, color: 'var(--primary-dark)' }}>
                                {editingId ? 'تعديل المحتوى' : 'إضافة محتوى جديد'}
                            </h3>
                            <button onClick={resetForm} className="btn-icon circle-btn hover-danger" style={{ background: darkMode ? 'var(--bg-tertiary)' : '#f1f5f9', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }}>
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit}>
                            <div className="form-group" style={{ marginBottom: '20px' }}>
                                <label className="form-label" style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '8px', display: 'block' }}>عنوان المحتوى</label>
                                <input
                                    type="text"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleChange}
                                    className="form-input premium-input"
                                    placeholder="اسم الكتاب أو الملف"
                                    required
                                    style={{ height: '48px', fontSize: '15px' }}
                                />
                            </div>

                            <div className="grid grid-2" style={{ gap: '20px', marginBottom: '20px' }}>
                                <div className="form-group">
                                    <label className="form-label" style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '8px', display: 'block' }}>النوع</label>
                                    <div className="select-wrapper" style={{ position: 'relative' }}>
                                        <select
                                            name="type"
                                            value={formData.type}
                                            onChange={handleChange}
                                            className="form-input premium-input"
                                            required
                                            style={{ height: '48px', fontSize: '15px', appearance: 'none' }}
                                        >
                                            <option value="pdf">كتاب (PDF)</option>
                                            <option value="audio">صوت (Audio)</option>
                                            <option value="video">فيديو (Video)</option>
                                            <option value="image">صورة (Image)</option>
                                        </select>
                                        <div style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: 'var(--text-muted)' }}>
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg>
                                        </div>
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label className="form-label" style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '8px', display: 'block' }}>التصنيف</label>
                                    <div className="select-wrapper" style={{ position: 'relative' }}>
                                        <select
                                            name="category"
                                            value={formData.category}
                                            onChange={handleChange}
                                            className="form-input premium-input"
                                            required
                                            style={{ height: '48px', fontSize: '15px', appearance: 'none' }}
                                        >
                                            <option value="">اختر التصنيف</option>
                                            {categories.map((cat) => <option key={cat.id} value={cat.name}>{cat.name}</option>)}
                                        </select>
                                        <div style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: 'var(--text-muted)' }}>
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="form-group" style={{ marginBottom: '32px' }}>
                                <label className="form-label" style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '8px', display: 'block' }}>الملف المرفق</label>
                                <div style={{ display: 'flex', gap: '8px' }}>
                                    <div
                                        onClick={async () => { const path = await window.api.selectFile(); if (path) setFormData({ ...formData, filePath: path }) }}
                                        style={{
                                            flex: 1,
                                            border: '2px dashed var(--border-light)',
                                            borderRadius: '16px',
                                            padding: '24px',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            alignItems: 'center',
                                            gap: '12px',
                                            cursor: 'pointer',
                                            background: darkMode ? 'var(--bg-tertiary)' : '#f8fafc',
                                            transition: 'all 0.2s',
                                            textAlign: 'center'
                                        }}
                                        className="hover-bg-gray"
                                    >
                                        <div style={{ background: darkMode ? 'var(--bg-primary)' : 'white', padding: '12px', borderRadius: '50%', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
                                            <Upload size={24} color="var(--primary)" />
                                        </div>
                                        <div style={{ width: '100%', overflow: 'hidden' }}>
                                            <span style={{ display: 'block', fontSize: '14px', fontWeight: 500, color: formData.filePath ? 'var(--text-primary)' : 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', direction: 'ltr' }}>
                                                {formData.filePath || 'اضغط هنا لاختيار ملف من الجهاز'}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '16px', paddingTop: '20px', borderTop: '1px solid var(--border-light)' }}>
                                <button type="button" onClick={resetForm} className="btn btn-secondary btn-lg btn-animate" style={{ flex: 1, height: '50px', borderRadius: '12px', fontSize: '16px' }}>إلغاء</button>
                                <button type="submit" className="btn btn-primary btn-lg premium-submit btn-animate" disabled={saving} style={{ flex: 1, height: '50px', borderRadius: '12px', fontSize: '16px', boxShadow: '0 4px 12px rgba(var(--primary-rgb), 0.3)' }}>
                                    {saving ? 'جاري الحفظ...' : <><Save size={20} /> حفظ البيانات</>}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Header */}
            <div className="page-header" style={{ marginBottom: '40px' }}>
                <div>
                    <h1 className="page-title" style={{ fontSize: '32px', letterSpacing: '-1px' }}>المكتبة الرقمية</h1>
                    <p className="page-subtitle" style={{ fontSize: '15px' }}>تصفح وإدارة المحتوى التعليمي</p>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                    <button className="btn btn-secondary glass-effect btn-animate" onClick={() => setShowCategoryForm(!showCategoryForm)} style={{ height: '48px', padding: '0 24px', borderRadius: '12px', fontWeight: 600 }}>
                        <Tag size={18} />
                        <span>التصنيفات</span>
                    </button>
                    <button className="btn btn-primary shadow-md btn-animate" onClick={() => { resetForm(); setShowForm(true) }} style={{ height: '48px', padding: '0 24px', fontSize: '15px', borderRadius: '12px', fontWeight: 600, boxShadow: '0 4px 12px rgba(var(--primary-rgb), 0.3)' }}>
                        <Plus size={20} />
                        <span>إضافة محتوى</span>
                    </button>
                </div>
            </div>

            {/* Category Manager (Improved) */}
            {showCategoryForm && (
                <div className="fade-in glass-card" style={{ marginBottom: '32px', padding: '24px', borderRadius: '20px', background: darkMode ? 'var(--bg-primary)' : 'white', border: '1px solid var(--border-light)', boxShadow: '0 4px 20px rgba(0,0,0,0.03)', animation: 'slideUp 0.3s ease-out' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', paddingBottom: '16px', borderBottom: '1px solid var(--border-light)' }}>
                        <h3 style={{ fontSize: '18px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Tag size={20} className="text-primary" />
                            إدارة التصنيفات
                        </h3>
                        <button onClick={() => setShowCategoryForm(false)} className="btn-icon hover-danger" style={{ borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: darkMode ? 'var(--bg-tertiary)' : '#f1f5f9' }}><X size={16} /></button>
                    </div>
                    <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', alignItems: 'flex-start' }}>
                        <form onSubmit={handleAddCategory} style={{ display: 'flex', gap: '8px', width: '320px' }}>
                            <input
                                type="text"
                                value={newCategoryName}
                                onChange={(e) => setNewCategoryName(e.target.value)}
                                className="form-input premium-input"
                                placeholder="اسم التصنيف الجديد..."
                                style={{ flex: 1, height: '44px', borderRadius: '10px' }}
                            />
                            <button type="submit" className="btn btn-primary btn-animate" style={{ height: '44px', width: '44px', padding: 0, borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Plus size={22} /></button>
                        </form>
                        <div style={{ width: '1px', background: 'var(--border-light)', alignSelf: 'stretch' }}></div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', flex: 1 }}>
                            {categories.map((cat) => (
                                <span key={cat.id} className="badge" style={{ background: darkMode ? 'var(--bg-tertiary)' : '#f8fafc', padding: '8px 16px', borderRadius: '12px', border: '1px solid var(--border-light)', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', transition: 'all 0.2s' }}>
                                    {cat.name}
                                    <button onClick={() => handleDeleteCategory(cat.id)} style={{ color: 'var(--text-muted)', cursor: 'pointer', display: 'flex', padding: '4px', borderRadius: '50%', background: darkMode ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.05)' }} className="hover-danger"><X size={14} /></button>
                                </span>
                            ))}
                            {categories.length === 0 && <span style={{ color: 'var(--text-muted)', fontSize: '14px', alignSelf: 'center' }}>لا توجد تصنيفات حالياً</span>}
                        </div>
                    </div>
                </div>
            )}

            {/* Smart Toolbar */}
            <div className="glass-card shadow-sm" style={{ padding: '8px 16px', borderRadius: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', flexWrap: 'wrap', gap: '16px', position: 'sticky', top: '10px', zIndex: 10, backdropFilter: 'blur(12px)', backgroundColor: darkMode ? 'rgba(30, 30, 32, 0.8)' : 'rgba(255, 255, 255, 0.8)' }}>
                <div style={{ display: 'flex', gap: '4px' }}>
                    {[
                        { id: 'all', label: 'الكل', icon: Library },
                        { id: 'pdf', label: 'كتب', icon: FileText },
                        { id: 'audio', label: 'صوتيات', icon: Music },
                        { id: 'video', label: 'مرئيات', icon: Video },
                        { id: 'image', label: 'صور', icon: ImageIcon },
                    ].map(type => (
                        <button
                            key={type.id}
                            onClick={() => setSelectedType(type.id)}
                            style={{
                                display: 'flex', alignItems: 'center', gap: '6px',
                                padding: '8px 16px', borderRadius: '10px',
                                border: 'none',
                                background: selectedType === type.id ? 'var(--primary)' : 'transparent',
                                color: selectedType === type.id ? 'white' : 'var(--text-secondary)',
                                fontSize: '13px', fontWeight: selectedType === type.id ? 600 : 500,
                                cursor: 'pointer', transition: 'all 0.2s'
                            }}
                        >
                            <type.icon size={16} />
                            <span>{type.label}</span>
                        </button>
                    ))}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1, justifyContent: 'flex-end', minWidth: '300px' }}>
                    <div style={{ display: 'flex', gap: '6px', overflowX: 'auto', maxWidth: '300px', scrollbarWidth: 'none' }} className="hide-scrollbar">
                        <button onClick={() => setSelectedCategory('')} style={{ whiteSpace: 'nowrap', padding: '6px 14px', borderRadius: '20px', fontSize: '12px', border: !selectedCategory ? '1px solid var(--primary)' : '1px solid var(--border-light)', background: !selectedCategory ? 'var(--primary)' : (darkMode ? 'var(--bg-tertiary)' : 'white'), color: !selectedCategory ? 'white' : 'var(--text-secondary)', cursor: 'pointer', fontWeight: !selectedCategory ? 600 : 500 }}>الكل</button>
                        {categories.map(cat => (
                            <button key={cat.id} onClick={() => setSelectedCategory(cat.name)} style={{ whiteSpace: 'nowrap', padding: '6px 14px', borderRadius: '20px', fontSize: '12px', border: selectedCategory === cat.name ? '1px solid var(--primary)' : '1px solid var(--border-light)', background: selectedCategory === cat.name ? 'var(--primary)' : (darkMode ? 'var(--bg-tertiary)' : 'white'), color: selectedCategory === cat.name ? 'white' : 'var(--text-secondary)', cursor: 'pointer', fontWeight: selectedCategory === cat.name ? 600 : 500 }}>{cat.name}</button>
                        ))}
                    </div>
                    <div style={{ width: '1px', height: '24px', background: 'var(--border-light)' }} />
                    <div style={{ position: 'relative', width: '200px' }}>
                        <Search size={16} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                        <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="form-input" placeholder="بحث..." style={{ paddingRight: '36px', height: '36px', borderRadius: '20px', fontSize: '13px', background: darkMode ? 'var(--bg-tertiary)' : '#f8fafc', border: '1px solid transparent', boxShadow: 'none' }} />
                    </div>
                </div>
            </div>

            {/* Grid */}
            <div className="grid grid-4" style={{ gap: '24px' }}>
                {filteredItems.map((item, index) => (
                    <div
                        key={item.id}
                        className="card-hover-effect"
                        style={{
                            background: darkMode ? 'var(--bg-primary)' : 'white',
                            borderRadius: '16px',
                            overflow: 'hidden',
                            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
                            border: '1px solid var(--border-light)',
                            position: 'relative',
                            display: 'flex',
                            flexDirection: 'column',
                            height: '100%',
                            animation: `fadeInUp 0.5s ease-out forwards ${index * 0.05}s`,
                            opacity: 0, // Start hidden for animation
                            transform: 'translateY(20px)' // Start offset for animation
                        }}
                    >
                        {/* Thumbnail */}
                        <div style={{ height: '180px', position: 'relative', background: darkMode ? 'var(--bg-tertiary)' : '#f8fafc', borderBottom: '1px solid var(--border-light)' }}>
                            <div style={{ width: '100%', height: '100%' }}>{getTypeIcon(item.type, item.filePath)}</div>

                            {/* Type Badge */}
                            <div style={{ position: 'absolute', top: '12px', right: '12px', background: darkMode ? 'rgba(30,30,32,0.9)' : 'rgba(255,255,255,0.95)', padding: '4px 8px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '4px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                                {item.type === 'pdf' ? <FileText size={12} color={getTypeColor('pdf')} /> : item.type === 'audio' ? <Music size={12} color={getTypeColor('audio')} /> : item.type === 'video' ? <Video size={12} color={getTypeColor('video')} /> : <ImageIcon size={12} color={getTypeColor('image')} />}
                                <span style={{ fontSize: '11px', fontWeight: 700, color: darkMode ? 'var(--text-primary)' : '#334155' }}>
                                    {item.type === 'pdf' ? 'كتاب' : item.type === 'audio' ? 'صوت' : item.type === 'video' ? 'فيديو' : 'صورة'}
                                </span>
                            </div>

                            {/* Hover Actions (Edit & Delete) */}
                            <div className="hover-action-overlay" style={{ position: 'absolute', top: '0', left: '0', width: '100%', height: '100%', background: 'rgba(0,0,0,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', opacity: 0, transition: 'opacity 0.2s', backdropFilter: 'blur(2px)' }}>
                                <button onClick={() => handleEdit(item)} style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'white', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 4px 12px rgba(0,0,0,0.2)', color: 'var(--primary)', transform: 'translateY(10px)', transition: 'transform 0.2s' }} title="تعديل">
                                    <Edit size={18} />
                                </button>
                                <button onClick={() => handleDelete(item.id)} style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'white', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 4px 12px rgba(0,0,0,0.2)', color: '#ef4444', transform: 'translateY(10px)', transition: 'transform 0.2s, color 0.2s' }} className="hover-text-danger" title="حذف">
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </div>

                        {/* Content */}
                        <div style={{ padding: '16px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                            <div style={{ marginBottom: 'auto' }}>
                                <span style={{ fontSize: '11px', color: darkMode ? '#4ade80' : '#166534', fontWeight: 700, background: darkMode ? 'rgba(22, 163, 74, 0.15)' : '#dcfce7', padding: '2px 8px', borderRadius: '4px' }}>{item.category}</span>
                                <h4 style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-primary)', marginTop: '8px', lineHeight: '1.4', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }} title={item.title}>
                                    {item.title}
                                </h4>
                            </div>

                            <button
                                onClick={() => window.api.openFile(item.filePath)}
                                className="btn-primary"
                                style={{
                                    width: '100%',
                                    marginTop: '16px',
                                    padding: '10px',
                                    borderRadius: '10px',
                                    display: 'flex',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    gap: '8px',
                                    fontSize: '13px',
                                    fontWeight: 600,
                                    border: 'none',
                                    cursor: 'pointer'
                                }}
                            >
                                <Eye size={16} />
                                مطالعة المحتوى
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {filteredItems.length === 0 && !loading && (
                <div style={{ textAlign: 'center', padding: '60px 0', opacity: 0.7, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: darkMode ? 'var(--bg-tertiary)' : '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                        <LayoutGrid size={40} color="var(--text-muted)" />
                    </div>
                    <p style={{ fontSize: '16px', color: 'var(--text-secondary)', fontWeight: 500 }}>لا توجد عناصر مطابقة</p>
                    <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>جرب تغيير الفلاتر أو إضافة محتوى جديد</p>
                </div>
            )}

            <style>{`
                @keyframes fadeInUp {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes slideUp {
                    from { opacity: 0; transform: translateY(50px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .btn-animate { transition: transform 0.1s; }
                .btn-animate:active { transform: scale(0.96); }
                .glass-card { backdrop-filter: blur(10px); }
                .hide-scrollbar::-webkit-scrollbar { display: none; }
                .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
                
                .hover-action-overlay:hover { opacity: 1 !important; }
                .card-hover-effect:hover .hover-action-overlay { opacity: 1 !important; }
                .card-hover-effect:hover .hover-action-overlay button { transform: translateY(0) !important; }
                .card-hover-effect:hover { border-color: var(--primary); box-shadow: 0 10px 30px -10px rgba(0,0,0,0.1) !important; transform: translateY(-4px); transition: all 0.3s ease; }
            `}</style>
        </div>
    )
}
