import { useState, useEffect } from 'react'
import { Calendar, Plus, ChevronRight, ChevronLeft, Clock, MapPin, X, Trash2, Info, Star, CheckCircle, Activity, Edit3 } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'
import { useNotification } from '../../context/NotificationContext'
import { useConfirm } from '../../context/ConfirmContext'

interface CalendarEvent {
    id: number
    title: string
    description?: string
    startDate: string
    endDate?: string
    type: string
    color: string
    isImportant: boolean
    isCompleted: boolean
}

export default function CalendarView() {
    const { darkMode } = useTheme()
    const [events, setEvents] = useState<CalendarEvent[]>([])
    const [currentDate, setCurrentDate] = useState(new Date())
    const [showModal, setShowModal] = useState(false)
    const [loading, setLoading] = useState(true)
    const [editingId, setEditingId] = useState<number | null>(null)
    const { showNotification } = useNotification()
    const { showConfirm } = useConfirm()
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        startDate: new Date().toISOString().split('T')[0],
        type: 'event',
        color: '#10b981',
        isImportant: false,
        isCompleted: false
    })

    useEffect(() => {
        loadEvents()
    }, [])

    async function loadEvents() {
        try {
            const data = await window.api.getAllEvents()
            setEvents(data)
        } catch (error) {
            console.error('Error loading events:', error)
        } finally {
            setLoading(false)
        }
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        try {
            if (editingId) {
                await window.api.updateEvent(editingId, formData)
            } else {
                await window.api.createEvent(formData)
            }
            setShowModal(false)
            setEditingId(null)
            setFormData({
                title: '',
                description: '',
                startDate: new Date().toISOString().split('T')[0],
                type: 'event',
                color: '#10b981',
                isImportant: false,
                isCompleted: false
            })
            loadEvents()
        } catch (error) {
            console.error('Error saving event:', error)
        }
    }

    async function handleDelete(id: number) {
        const isConfirmed = await showConfirm('هل أنت متأكد من حذف هذا الحدث؟')
        if (isConfirmed) {
            try {
                await window.api.deleteEvent(id)
                loadEvents()
            } catch (error) {
                console.error('Error deleting event:', error)
            }
        }
    }

    async function toggleStatus(id: number, status: boolean) {
        // Optimistic update
        setEvents(prevEvents => prevEvents.map(e =>
            e.id === id ? { ...e, isCompleted: status } : e
        ))

        try {
            await window.api.toggleEventStatus(id, status)
            // We can skip reloading to keep it snappy, or reload silently
            loadEvents()
        } catch (error) {
            console.error('Error toggling status:', error)
            // Revert on error
            setEvents(prevEvents => prevEvents.map(e =>
                e.id === id ? { ...e, isCompleted: !status } : e
            ))
            showNotification('حدث خطأ أثناء تحديث حالة المهمة', 'error')
        }
    }

    async function toggleImportance(id: number, importance: boolean) {
        // Optimistic update
        setEvents(prevEvents => prevEvents.map(e =>
            e.id === id ? { ...e, isImportant: importance } : e
        ))

        try {
            await window.api.toggleEventImportance(id, importance)
            loadEvents()
        } catch (error) {
            console.error('Error toggling importance:', error)
            // Revert on error
            setEvents(prevEvents => prevEvents.map(e =>
                e.id === id ? { ...e, isImportant: !importance } : e
            ))
        }
    }

    const handleEdit = (event: CalendarEvent) => {
        setEditingId(event.id)
        setFormData({
            title: event.title,
            description: event.description || '',
            startDate: new Date(event.startDate).toISOString().split('T')[0],
            type: event.type,
            color: event.color || '#10b981',
            isImportant: event.isImportant,
            isCompleted: event.isCompleted
        })
        setShowModal(true)
    }

    const nextMonth = () => {
        const next = new Date(currentDate)
        next.setMonth(next.getMonth() + 1)
        setCurrentDate(next)
    }

    const prevMonth = () => {
        const prev = new Date(currentDate)
        prev.setMonth(prev.getMonth() - 1)
        setCurrentDate(prev)
    }

    const handleDayClick = (dayNum: number) => {
        const selectedDate = new Date(year, month, dayNum)
        // Adjust for timezone to get correct YYYY-MM-DD
        const offset = selectedDate.getTimezoneOffset()
        const adjustedDate = new Date(selectedDate.getTime() - (offset * 60 * 1000))
        setFormData({
            ...formData,
            startDate: adjustedDate.toISOString().split('T')[0]
        })
        setShowModal(true)
    }

    const daysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate()
    const firstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay()

    const year = currentDate.getFullYear()
    const month = currentDate.getMonth()
    const monthName = currentDate.toLocaleString('ar-DZ', { month: 'long' })

    const days = []
    const startOffset = firstDayOfMonth(year, month)

    for (let i = 0; i < startOffset; i++) {
        days.push(null)
    }
    for (let i = 1; i <= daysInMonth(year, month); i++) {
        days.push(i)
    }

    const getEventsForDay = (day: number) => {
        return events.filter(e => {
            const eventDate = new Date(e.startDate)
            return eventDate.getDate() === day &&
                eventDate.getMonth() === month &&
                eventDate.getFullYear() === year
        })
    }

    return (
        <div className="zellige-pattern fade-in" style={{ minHeight: '100%' }}>
            {/* Page Header */}
            <div className="page-header" style={{ marginBottom: '40px' }}>
                <div>
                    <h1 className="page-title" style={{ fontSize: '32px', letterSpacing: '-1px' }}>برنامج الأنشطة والمواعيد</h1>
                    <p className="page-subtitle" style={{ fontSize: '15px' }}>نظّم فعاليات وأنشطة المدرسة وأدر مهام الفريق بكل سهولة واحترافية</p>
                </div>

                <button
                    onClick={() => {
                        setEditingId(null)
                        setFormData({
                            title: '',
                            description: '',
                            startDate: new Date().toISOString().split('T')[0],
                            type: 'event',
                            color: '#10b981',
                            isImportant: false,
                            isCompleted: false
                        })
                        setShowModal(true)
                    }}
                    className="btn btn-primary btn-lg"
                >
                    <Plus size={20} />
                    إضافة حدث جديد
                </button>
            </div>

            <div className="calendar-layout" style={{ display: 'grid', gridTemplateColumns: 'minmax(240px, 260px) 1fr', gap: '20px', alignItems: 'start' }}>

                {/* Sidebar Panel */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-lg)' }}>

                    {/* Tasks List */}
                    <div className="glass-card" style={{ padding: 'var(--spacing-md)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <div style={{ background: 'rgba(59, 130, 246, 0.1)', padding: '10px', borderRadius: '12px', color: '#3b82f6' }}>
                                    <CheckCircle size={20} />
                                </div>
                                <h3 className="card-title" style={{ margin: 0, fontSize: '16px' }}>قائمة المهام</h3>
                            </div>
                            <button
                                onClick={() => {
                                    setEditingId(null)
                                    setFormData({
                                        title: '',
                                        description: '',
                                        startDate: new Date().toISOString().split('T')[0],
                                        type: 'task',
                                        color: '#3b82f6',
                                        isImportant: false,
                                        isCompleted: false
                                    })
                                    setShowModal(true)
                                }}
                                className="btn-icon btn-sm"
                                style={{ width: '32px', height: '32px', background: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6', borderRadius: '8px', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                                title="إضافة مهمة جديدة"
                            >
                                <Plus size={18} />
                            </button>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            {events.filter(e => e.type === 'task').length > 0 ? (
                                events.filter(e => e.type === 'task').slice(0, 5).map(task => (
                                    <div key={task.id} style={{
                                        padding: '10px',
                                        borderRadius: '12px',
                                        background: darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.5)',
                                        border: '1px solid var(--border-light)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '12px',
                                        transition: 'all 0.2s'
                                    }}>
                                        <input
                                            type="checkbox"
                                            checked={task.isCompleted}
                                            onChange={(e) => toggleStatus(task.id, e.target.checked)}
                                            style={{ cursor: 'pointer', width: '18px', height: '18px', accentColor: 'var(--primary)' }}
                                        />
                                        <div style={{ flex: 1, fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)', textDecoration: task.isCompleted ? 'line-through' : 'none' }}>
                                            {task.title}
                                        </div>
                                        <div style={{ display: 'flex', gap: '6px' }}>
                                            <button
                                                onClick={() => handleEdit(task)}
                                                className="btn-icon btn-sm"
                                                style={{
                                                    width: '32px',
                                                    height: '32px',
                                                    borderRadius: '8px',
                                                    background: darkMode ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.05)',
                                                    color: 'var(--text-secondary)',
                                                    padding: 0,
                                                    border: 'none',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center'
                                                }}
                                            >
                                                <Edit3 size={15} />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(task.id)}
                                                className="btn-icon btn-sm"
                                                style={{
                                                    width: '32px',
                                                    height: '32px',
                                                    borderRadius: '8px',
                                                    background: 'rgba(239, 68, 68, 0.1)',
                                                    color: '#ef4444',
                                                    padding: 0,
                                                    border: 'none',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center'
                                                }}
                                            >
                                                <Trash2 size={15} />
                                            </button>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div style={{ textAlign: 'center', padding: '20px', color: 'var(--text-muted)', fontSize: '13px' }}>لا توجد مهام حالياً</div>
                            )}
                        </div>
                    </div>

                    {/* Important Events */}
                    <div className="glass-card" style={{ padding: 'var(--spacing-md)', borderRight: '4px solid var(--gold)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <div style={{ background: 'rgba(245, 158, 11, 0.1)', padding: '10px', borderRadius: '12px', color: '#f59e0b' }}>
                                    <Star size={20} fill="#f59e0b" />
                                </div>
                                <h3 className="card-title" style={{ margin: 0, fontSize: '16px' }}>أحداث مهمة</h3>
                            </div>
                            <button
                                onClick={() => {
                                    setEditingId(null)
                                    setFormData({
                                        title: '',
                                        description: '',
                                        startDate: new Date().toISOString().split('T')[0],
                                        type: 'event',
                                        color: '#f59e0b',
                                        isImportant: true,
                                        isCompleted: false
                                    })
                                    setShowModal(true)
                                }}
                                className="btn-icon btn-sm"
                                style={{ width: '32px', height: '32px', background: 'rgba(245, 158, 11, 0.1)', color: '#f59e0b', borderRadius: '8px', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                                title="إضافة حدث مهم"
                            >
                                <Plus size={18} />
                            </button>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            {events.filter(e => e.isImportant).length > 0 ? (
                                events.filter(e => e.isImportant).slice(0, 4).map(event => (
                                    <div key={event.id} style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '12px',
                                        padding: '12px',
                                        background: darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.5)',
                                        borderRadius: '12px',
                                        border: '1px solid var(--border-light)',
                                        cursor: 'pointer',
                                        transition: 'all 0.2s'
                                    }}
                                        className="hover-scale-up"
                                        onClick={() => handleEdit(event)}
                                    >
                                        <div style={{
                                            minWidth: '40px',
                                            height: '40px',
                                            borderRadius: '10px',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            color: 'white',
                                            background: event.color,
                                            boxShadow: 'var(--shadow-sm)'
                                        }}>
                                            <span style={{ fontSize: '16px', fontWeight: 800, lineHeight: 1 }}>{new Date(event.startDate).getDate()}</span>
                                        </div>
                                        <div style={{ flex: 1, minWidth: 0 }}>
                                            <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{event.title}</div>
                                            <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{new Date(event.startDate).toLocaleDateString('ar-DZ', { month: 'long', weekday: 'long' })}</div>
                                        </div>
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation()
                                                handleDelete(event.id)
                                            }}
                                            className="btn-icon btn-sm"
                                            style={{
                                                width: '32px',
                                                height: '32px',
                                                borderRadius: '8px',
                                                background: 'rgba(239, 68, 68, 0.1)',
                                                color: '#ef4444',
                                                padding: 0,
                                                border: 'none',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center'
                                            }}
                                        >
                                            <Trash2 size={15} />
                                        </button>
                                    </div>
                                ))
                            ) : (
                                <div style={{ textAlign: 'center', padding: '20px', color: 'var(--text-muted)', fontSize: '13px' }}>لا توجد أحداث مهمة</div>
                            )}
                        </div>
                    </div>

                    {/* Recent Activity */}
                    <div className="glass-card" style={{ padding: 'var(--spacing-md)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <div style={{ background: 'rgba(16, 185, 129, 0.1)', padding: '10px', borderRadius: '12px', color: 'var(--primary)' }}>
                                    <Activity size={20} />
                                </div>
                                <h3 className="card-title" style={{ margin: 0, fontSize: '16px' }}>آخر الأنشطة</h3>
                            </div>
                            <button
                                onClick={() => {
                                    setEditingId(null)
                                    setFormData({
                                        title: '',
                                        description: '',
                                        startDate: new Date().toISOString().split('T')[0],
                                        type: 'event',
                                        color: '#10b981',
                                        isImportant: false,
                                        isCompleted: false
                                    })
                                    setShowModal(true)
                                }}
                                className="btn-icon btn-sm"
                                style={{ width: '32px', height: '32px', background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', borderRadius: '8px', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                                title="إضافة نشاط"
                            >
                                <Plus size={18} />
                            </button>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {events.length > 0 ? events.slice(0, 3).map(event => (
                                <div key={event.id} style={{
                                    display: 'flex',
                                    gap: '12px',
                                    alignItems: 'center',
                                    padding: '8px',
                                    borderRadius: '8px',
                                    cursor: 'pointer',
                                    transition: 'background 0.2s'
                                }}
                                    className="hover-scale-up"
                                    onClick={() => handleEdit(event)}
                                >
                                    <div style={{ width: '4px', height: '36px', background: event.color, borderRadius: '4px' }} />
                                    <div style={{ flex: 1 }}>
                                        <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-primary)' }}>{event.title}</div>
                                        <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{new Date(event.startDate).toLocaleDateString('ar-DZ')}</div>
                                    </div>
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation()
                                            handleDelete(event.id)
                                        }}
                                        className="btn-icon btn-sm"
                                        style={{
                                            width: '32px',
                                            height: '32px',
                                            borderRadius: '8px',
                                            background: 'rgba(239, 68, 68, 0.1)',
                                            color: '#ef4444',
                                            padding: 0,
                                            border: 'none',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center'
                                        }}
                                    >
                                        <Trash2 size={15} />
                                    </button>
                                </div>
                            )) : (
                                <div style={{ textAlign: 'center', padding: '20px', color: 'var(--text-muted)', fontSize: '13px' }}>لا توجد أنشطة</div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Main Calendar Grid */}
                <div className="glass-card" style={{ padding: '24px' }}>
                    {/* Calendar Controls */}
                    <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '32px',
                        paddingBottom: '24px',
                        borderBottom: '1px solid var(--border-light)'
                    }}>
                        <button onClick={prevMonth} className="btn-icon" style={{
                            background: 'var(--bg-tertiary)',
                            borderRadius: '50%',
                            width: '40px',
                            height: '40px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            border: '1px solid var(--border-light)'
                        }}>
                            <ChevronRight size={20} color="var(--text-secondary)" />
                        </button>

                        <div style={{ textAlign: 'center' }}>
                            <h2 style={{ fontSize: '24px', fontWeight: 900, color: 'var(--emerald)', margin: 0 }}>
                                {monthName}
                            </h2>
                            <span style={{ fontSize: '16px', color: 'var(--text-muted)', fontWeight: 600 }}>{year}</span>
                        </div>

                        <button onClick={nextMonth} className="btn-icon" style={{
                            background: 'var(--bg-tertiary)',
                            borderRadius: '50%',
                            width: '40px',
                            height: '40px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            border: '1px solid var(--border-light)'
                        }}>
                            <ChevronLeft size={20} color="var(--text-secondary)" />
                        </button>
                    </div>

                    {/* Weekday Headers */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '8px', marginBottom: '8px' }}>
                        {['أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'].map(day => (
                            <div key={day} style={{
                                textAlign: 'center',
                                padding: '12px',
                                fontWeight: 700,
                                fontSize: '13px',
                                color: 'var(--text-muted)',
                                textTransform: 'uppercase',
                                letterSpacing: '0.5px'
                            }}>
                                {day}
                            </div>
                        ))}
                    </div>

                    {/* Days Grid */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '8px' }}>
                        {days.map((day, idx) => {
                            const dayEvents = day ? getEventsForDay(day) : []
                            const isToday = day === new Date().getDate() && month === new Date().getMonth() && year === new Date().getFullYear()

                            return (
                                <div
                                    key={idx}
                                    onClick={() => day && handleDayClick(day)}
                                    style={{
                                        // aspectRatio removed for compactness
                                        minHeight: '80px',
                                        background: isToday ? 'var(--bg-primary)' : (day ? (darkMode ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.4)') : 'transparent'),
                                        border: isToday ? '2px solid var(--primary)' : (day ? '1px solid var(--border-light)' : 'none'),
                                        borderRadius: '12px',
                                        padding: '6px',
                                        cursor: day ? 'pointer' : 'default',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '4px',
                                        transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                                        boxShadow: isToday ? 'var(--shadow-md)' : 'none',
                                        position: 'relative',
                                        overflow: 'hidden'
                                    }}
                                    className={day ? 'hover-scale-up' : ''}
                                    onMouseEnter={(e) => {
                                        if (day) {
                                            e.currentTarget.style.background = darkMode ? 'var(--bg-tertiary)' : 'white'
                                            e.currentTarget.style.boxShadow = 'var(--shadow-md)'
                                            e.currentTarget.style.transform = 'translateY(-4px)'
                                            e.currentTarget.style.borderColor = 'var(--primary-light)'
                                            e.currentTarget.style.zIndex = '10'
                                        }
                                    }}
                                    onMouseLeave={(e) => {
                                        if (day) {
                                            e.currentTarget.style.background = isToday ? 'var(--bg-primary)' : (darkMode ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.4)')
                                            e.currentTarget.style.boxShadow = isToday ? 'var(--shadow-md)' : 'none'
                                            e.currentTarget.style.transform = 'none'
                                            e.currentTarget.style.borderColor = isToday ? 'var(--primary)' : 'var(--border-light)'
                                            e.currentTarget.style.zIndex = '1'
                                        }
                                    }}
                                >
                                    {day && (
                                        <>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                                <span style={{
                                                    fontSize: '13px',
                                                    fontWeight: 700,
                                                    color: isToday ? 'var(--primary)' : 'var(--text-secondary)',
                                                    width: '24px',
                                                    height: '24px',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    borderRadius: '50%',
                                                    background: isToday ? 'rgba(16, 185, 129, 0.1)' : 'transparent'
                                                }}>{day}</span>

                                                {dayEvents.length > 0 && (
                                                    <span style={{
                                                        fontSize: '10px',
                                                        fontWeight: 800,
                                                        background: 'var(--royal-gradient)',
                                                        color: 'white',
                                                        padding: '2px 6px',
                                                        borderRadius: '6px',
                                                        minWidth: '18px',
                                                        textAlign: 'center'
                                                    }}>{dayEvents.length}</span>
                                                )}
                                            </div>

                                            <div style={{ display: 'flex', flexDirection: 'column', gap: '3px', flex: 1, overflow: 'hidden' }}>
                                                {dayEvents.slice(0, 3).map(e => (
                                                    <div
                                                        key={e.id}
                                                        style={{
                                                            fontSize: '10px',
                                                            fontWeight: 700,
                                                            padding: '4px 6px',
                                                            borderRadius: '6px',
                                                            background: e.isCompleted ? 'var(--bg-tertiary)' : e.color,
                                                            color: 'white',
                                                            whiteSpace: 'nowrap',
                                                            overflow: 'hidden',
                                                            textOverflow: 'ellipsis',
                                                            opacity: e.isCompleted ? 0.7 : 1,
                                                            textDecoration: e.isCompleted ? 'line-through' : 'none',
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            gap: '4px'
                                                        }}
                                                    >
                                                        {e.isImportant && <Star size={8} fill="white" />}
                                                        {e.title}
                                                    </div>
                                                ))}
                                                {dayEvents.length > 3 && (
                                                    <div style={{ fontSize: '9px', color: 'var(--text-muted)', textAlign: 'center', marginTop: 'auto' }}>
                                                        +{dayEvents.length - 3} المزيد
                                                    </div>
                                                )}
                                            </div>
                                        </>
                                    )}
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>

            {/* Modal */}
            {showModal && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'rgba(0,0,0,0.5)',
                    backdropFilter: 'blur(4px)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 1000,
                    animation: 'fadeIn 0.2s ease-out'
                }}>
                    <div className="glass-card" style={{
                        width: '500px',
                        padding: '32px',
                        boxShadow: 'var(--shadow-lg)',
                        border: '1px solid rgba(255,255,255,var(--glass-border))',
                        animation: 'scaleUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <div style={{ background: 'var(--royal-gradient)', padding: '10px', borderRadius: '12px', color: 'white' }}>
                                    <Calendar size={20} />
                                </div>
                                <h2 style={{ fontSize: '20px', fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
                                    {editingId ? 'تعديل الحدث' : 'إضافة حدث جديد'}
                                </h2>
                            </div>
                            <button onClick={() => setShowModal(false)} className="btn-icon" style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', fontWeight: 700, color: 'var(--text-secondary)' }}>عنوان النشاط</label>
                                <input
                                    type="text"
                                    required
                                    className="form-input"
                                    style={{ width: '100%', height: '48px', borderRadius: '12px', border: '1px solid var(--border-light)', padding: '0 16px', background: 'var(--bg-secondary)' }}
                                    placeholder="مثال: اجتماع مجلس الإدارة..."
                                    value={formData.title}
                                    onChange={e => setFormData({ ...formData, title: e.target.value })}
                                />
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
                                <div className="form-group">
                                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', fontWeight: 700, color: 'var(--text-secondary)' }}>التاريخ</label>
                                    <input
                                        type="date"
                                        required
                                        className="form-input"
                                        style={{ width: '100%', height: '48px', borderRadius: '12px', border: '1px solid var(--border-light)', padding: '0 16px', background: 'var(--bg-secondary)' }}
                                        value={formData.startDate}
                                        onChange={e => setFormData({ ...formData, startDate: e.target.value })}
                                    />
                                </div>
                                <div className="form-group">
                                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', fontWeight: 700, color: 'var(--text-secondary)' }}>النوع</label>
                                    <select
                                        className="form-input"
                                        style={{ width: '100%', height: '48px', borderRadius: '12px', border: '1px solid var(--border-light)', padding: '0 16px', background: 'var(--bg-secondary)' }}
                                        value={formData.type}
                                        onChange={e => setFormData({ ...formData, type: e.target.value })}
                                    >
                                        <option value="event">نشاط عام</option>
                                        <option value="task">مهمة عمل</option>
                                        <option value="meeting">اجتماع</option>
                                        <option value="exam">اختبار</option>
                                        <option value="holiday">عطلة</option>
                                    </select>
                                </div>
                            </div>

                            <div style={{ marginBottom: '24px' }}>
                                <label style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', padding: '12px', background: 'var(--bg-tertiary)', borderRadius: '12px' }}>
                                    <input
                                        type="checkbox"
                                        checked={formData.isImportant}
                                        onChange={e => setFormData({ ...formData, isImportant: e.target.checked })}
                                        style={{ width: '18px', height: '18px', accentColor: '#f59e0b' }}
                                    />
                                    <span style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)' }}>تمييز كحدث مهم</span>
                                    <Star size={16} fill={formData.isImportant ? "#f59e0b" : "none"} color={formData.isImportant ? "#f59e0b" : "var(--text-muted)"} />
                                </label>
                            </div>

                            <div className="form-group" style={{ marginBottom: '32px' }}>
                                <label style={{ display: 'block', marginBottom: '12px', fontSize: '13px', fontWeight: 700, color: 'var(--text-secondary)' }}>لون الحدث</label>
                                <div style={{ display: 'flex', gap: '12px' }}>
                                    {['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'].map(c => (
                                        <div
                                            key={c}
                                            onClick={() => setFormData({ ...formData, color: c })}
                                            style={{
                                                width: '32px',
                                                height: '32px',
                                                borderRadius: '50%',
                                                background: c,
                                                cursor: 'pointer',
                                                border: formData.color === c ? '3px solid white' : 'none',
                                                boxShadow: formData.color === c ? `0 0 0 2px ${c}` : 'none',
                                                transition: 'all 0.2s'
                                            }}
                                        />
                                    ))}
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '12px' }}>
                                <button
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    className="btn btn-secondary"
                                    style={{ flex: 1 }}
                                >
                                    إلغاء
                                </button>
                                <button
                                    type="submit"
                                    className="btn btn-primary"
                                    style={{ flex: 1 }}
                                >
                                    {editingId ? 'حفظ التعديلات' : 'إضافة الحدث'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <style>{`
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                @keyframes scaleUp {
                    from { transform: scale(0.95); opacity: 0; }
                    to { transform: scale(1); opacity: 1; }
                }
            `}</style>
        </div>
    )
}
