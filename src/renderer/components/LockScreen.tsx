import { useState, useRef, useEffect } from 'react'
import { Lock, Unlock, AlertCircle } from 'lucide-react'

interface LockScreenProps {
    onUnlock: () => void
    savedPassword?: string
    schoolName?: string
    schoolLogo?: string
}

export default function LockScreen({ onUnlock, savedPassword, schoolName, schoolLogo }: LockScreenProps) {
    const [password, setPassword] = useState('')
    const [error, setError] = useState(false)
    const [isShaking, setIsShaking] = useState(false)
    const inputRef = useRef<HTMLInputElement>(null)

    useEffect(() => {
        // Focus the input when component mounts
        inputRef.current?.focus()
    }, [])

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()

        if (password === savedPassword) {
            setError(false)
            onUnlock()
        } else {
            setError(true)
            setPassword('')
            setIsShaking(true)
            setTimeout(() => setIsShaking(false), 500)
            inputRef.current?.focus()
        }
    }

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'var(--bg-primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
            backgroundImage: `radial-gradient(circle at center, rgba(var(--primary-rgb), 0.05) 0%, transparent 70%)`
        }}>
            <div className={`card ${isShaking ? 'shake' : ''}`} style={{
                padding: '40px',
                borderRadius: '24px',
                width: '100%',
                maxWidth: '400px',
                boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center'
            }}>
                {schoolLogo ? (
                    <img
                        src={schoolLogo}
                        alt="شعار المدرسة"
                        style={{ width: '80px', height: '80px', objectFit: 'contain', marginBottom: '20px' }}
                    />
                ) : (
                    <div style={{
                        width: '80px',
                        height: '80px',
                        borderRadius: '20px',
                        backgroundColor: 'var(--primary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        marginBottom: '20px',
                        boxShadow: '0 10px 20px rgba(var(--primary-rgb), 0.3)'
                    }}>
                        <Lock size={40} />
                    </div>
                )}

                <h2 style={{ fontSize: '24px', fontWeight: 800, marginBottom: '8px', color: 'var(--text-primary)' }}>
                    {schoolName || 'تطبيق مدرستي'}
                </h2>
                <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginBottom: '30px' }}>
                    التطبيق محمي. يرجى إدخال كلمة المرور للمتابعة.
                </p>

                <form onSubmit={handleSubmit} style={{ width: '100%' }}>
                    <div className="form-group" style={{ marginBottom: '20px', position: 'relative' }}>
                        <input
                            ref={inputRef}
                            type="password"
                            value={password}
                            onChange={(e) => {
                                setPassword(e.target.value)
                                setError(false)
                            }}
                            placeholder="كلمة المرور"
                            className="form-input"
                            style={{
                                fontSize: '16px',
                                padding: '12px 16px',
                                textAlign: 'center',
                                letterSpacing: '4px',
                                borderColor: error ? '#ef4444' : 'var(--border-medium)',
                                backgroundColor: error ? 'rgba(239, 68, 68, 0.05)' : 'var(--bg-secondary)'
                            }}
                        />
                        {error && (
                            <div style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: '#ef4444' }}>
                                <AlertCircle size={18} />
                            </div>
                        )}
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary"
                        style={{
                            width: '100%',
                            height: '46px',
                            fontSize: '15px',
                            borderRadius: '12px',
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            gap: '8px'
                        }}
                        disabled={!password}
                    >
                        <Unlock size={18} />
                        فتح التطبيق
                    </button>
                </form>

                {error && (
                    <p style={{ color: '#ef4444', fontSize: '13px', marginTop: '15px', margin: '15px 0 0 0' }}>
                        كلمة المرور غير صحيحة، يرجى المحاولة مرة أخرى.
                    </p>
                )}
            </div>

            <style>{`
                @keyframes shake {
                    0%, 100% { transform: translateX(0); }
                    10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
                    20%, 40%, 60%, 80% { transform: translateX(5px); }
                }
                .shake {
                    animation: shake 0.5s cubic-bezier(.36,.07,.19,.97) both;
                }
            `}</style>
        </div>
    )
}
