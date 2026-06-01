import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, User, GraduationCap, X, Command } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'

export default function Header() {
    const [query, setQuery] = useState('')
    const [results, setResults] = useState<{ students: any[], teachers: any[] }>({ students: [], teachers: [] })
    const [showResults, setShowResults] = useState(false)
    const [searching, setSearching] = useState(false)
    const { darkMode } = useTheme()
    const navigate = useNavigate()
    const searchInputRef = useRef<HTMLInputElement>(null)
    const searchRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault()
                searchInputRef.current?.focus()
            }
        }
        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [])

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
                setShowResults(false)
            }
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    useEffect(() => {
        const handleSearch = async () => {
            if (query.trim().length < 2) {
                setResults({ students: [], teachers: [] })
                setSearching(false)
                return
            }

            setSearching(true)
            try {
                const data = await window.api.globalSearch(query)
                setResults(data)
                setShowResults(true)
            } catch (error) {
                console.error('Search error:', error)
            } finally {
                setSearching(false)
            }
        }

        const timeoutId = setTimeout(handleSearch, 300)
        return () => clearTimeout(timeoutId)
    }, [query])

    const handleResultClick = (type: 'student' | 'teacher', id: number) => {
        setQuery('')
        setShowResults(false)
        if (type === 'student') {
            navigate(`/students/${id}`)
        } else {
            navigate(`/teachers/${id}/edit`)
        }
    }

    return (
        <header style={{
            height: '70px',
            display: 'flex',
            alignItems: 'center',
            padding: '0 32px',
            background: darkMode ? 'rgba(24, 24, 27, 0.8)' : 'rgba(255, 255, 255, 0.8)',
            backdropFilter: 'blur(10px)',
            borderBottom: '1px solid var(--border-light)',
            position: 'sticky',
            top: 0,
            zIndex: 90,
            justifyContent: 'space-between'
        }}>
            <div ref={searchRef} style={{ position: 'relative', width: '400px' }}>
                <div style={{ position: 'relative' }}>
                    <Search
                        size={18}
                        style={{
                            position: 'absolute',
                            right: '12px',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            color: 'var(--text-muted)'
                        }}
                    />
                    <input
                        ref={searchInputRef}
                        type="text"
                        placeholder="البحث عن طالب أو شيخ..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onFocus={() => query.length >= 2 && setShowResults(true)}
                        style={{
                            width: '100%',
                            height: '40px',
                            background: darkMode ? 'var(--bg-tertiary)' : '#f1f5f9',
                            border: '1px solid var(--border-light)',
                            borderRadius: '12px',
                            padding: '0 40px 0 40px',
                            fontSize: '14px',
                            color: 'var(--text-primary)',
                            outline: 'none',
                            transition: 'all 0.2s ease',
                            boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
                        }}
                        className="header-search-input"
                    />
                    <div style={{
                        position: 'absolute',
                        left: '12px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        background: darkMode ? 'var(--bg-primary)' : 'white',
                        padding: '2px 6px',
                        borderRadius: '6px',
                        border: '1px solid var(--border-light)',
                        opacity: 0.6
                    }}>
                        <Command size={10} />
                        <span style={{ fontSize: '10px', fontWeight: 700 }}>K</span>
                    </div>
                </div>

                {/* Search Results Dropdown */}
                {showResults && (query.length >= 2) && (
                    <div className="fade-in" style={{
                        position: 'absolute',
                        top: '48px',
                        right: 0,
                        left: 0,
                        background: darkMode ? 'var(--bg-primary)' : 'white',
                        borderRadius: '16px',
                        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
                        border: '1px solid var(--border-medium)',
                        overflow: 'hidden',
                        padding: '8px'
                    }}>
                        {searching ? (
                            <div style={{ padding: '20px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '13px' }}>
                                جاري البحث...
                            </div>
                        ) : results.students.length === 0 && results.teachers.length === 0 ? (
                            <div style={{ padding: '20px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '13px' }}>
                                لا توجد نتائج لـ "{query}"
                            </div>
                        ) : (
                            <>
                                {results.students.length > 0 && (
                                    <div style={{ marginBottom: '8px' }}>
                                        <div style={{ padding: '8px 12px', fontSize: '11px', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase' }}>الطلاب</div>
                                        {results.students.map(s => (
                                            <div
                                                key={s.id}
                                                onClick={() => handleResultClick('student', s.id)}
                                                className="search-result-item"
                                            >
                                                <div className="icon-box" style={{ background: 'rgba(var(--primary-rgb), 0.1)', color: 'var(--primary)' }}>
                                                    <User size={14} />
                                                </div>
                                                <div style={{ flex: 1 }}>
                                                    <div style={{ fontSize: '13px', fontWeight: 700 }}>{s.firstName} {s.lastName}</div>
                                                    <div style={{ fontSize: '11px', opacity: 0.6 }}>{s.uid}</div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {results.teachers.length > 0 && (
                                    <div>
                                        <div style={{ padding: '8px 12px', fontSize: '11px', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase' }}>المشايخ</div>
                                        {results.teachers.map(t => (
                                            <div
                                                key={t.id}
                                                onClick={() => handleResultClick('teacher', t.id)}
                                                className="search-result-item"
                                            >
                                                <div className="icon-box" style={{ background: 'rgba(var(--warning-rgb), 0.1)', color: 'var(--warning)' }}>
                                                    <GraduationCap size={14} />
                                                </div>
                                                <div style={{ flex: 1 }}>
                                                    <div style={{ fontSize: '13px', fontWeight: 700 }}>{t.name}</div>
                                                    <div style={{ fontSize: '11px', opacity: 0.6 }}>{t.phone}</div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                )}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                {/* Future: Notifications or User Profile */}
            </div>

            <style>{`
                .header-search-input:focus {
                    background: ${darkMode ? 'var(--bg-primary)' : 'white'} !important;
                    border-color: var(--primary) !important;
                    box-shadow: 0 0 0 4px rgba(var(--primary-rgb), 0.1) !important;
                }
                .search-result-item {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    padding: 10px 12px;
                    border-radius: 10px;
                    cursor: pointer;
                    transition: all 0.2s ease;
                    color: var(--text-primary);
                }
                .search-result-item:hover {
                    background: ${darkMode ? 'rgba(255,255,255,0.05)' : '#f8fafc'};
                    transform: translateX(-4px);
                    color: var(--primary);
                }
                .icon-box {
                    width: 32px;
                    height: 32px;
                    border-radius: 8px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
            `}</style>
        </header>
    )
}
