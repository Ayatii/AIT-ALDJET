import { useEffect, useState } from 'react'
import { Check, X } from 'lucide-react'

interface NotificationProps {
    message: string
    title?: string
    isVisible: boolean
    onClose: () => void
    duration?: number
}

export default function Notification({ message, title = 'نجاح', isVisible, onClose, duration = 3000 }: NotificationProps) {
    const [isAnimating, setIsAnimating] = useState(false)

    useEffect(() => {
        if (isVisible) {
            setIsAnimating(true)
            const timer = setTimeout(() => {
                handleClose()
            }, duration)
            return () => clearTimeout(timer)
        }
    }, [isVisible, duration])

    const handleClose = () => {
        setIsAnimating(false)
        setTimeout(() => {
            onClose()
        }, 300) // Match transition duration
    }

    if (!isVisible && !isAnimating) return null

    return (
        <div style={{
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            backgroundColor: 'white',
            borderRadius: '16px',
            padding: '16px 20px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
            minWidth: '320px',
            gap: '16px',
            transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
            transform: isAnimating ? 'translateY(0) scale(1)' : 'translateY(20px) scale(0.95)',
            opacity: isAnimating ? 1 : 0,
            overflow: 'hidden'
        }}>
            {/* Green side accent */}
            <div style={{
                position: 'absolute',
                right: 0,
                top: 0,
                bottom: 0,
                width: '6px',
                backgroundColor: '#22c55e'
            }} />

            <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                backgroundColor: '#22c55e',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                flexShrink: 0
            }}>
                <Check size={20} />
            </div>

            <div style={{ flex: 1, paddingRight: '10px' }}>
                <h4 style={{ margin: 0, fontSize: '15px', fontWeight: 800, color: '#1f2937', marginBottom: '4px' }}>
                    {title}
                </h4>
                <p style={{ margin: 0, fontSize: '13px', color: '#6b7280' }}>
                    {message}
                </p>
            </div>

            <button
                onClick={handleClose}
                style={{
                    background: 'none',
                    border: 'none',
                    padding: '4px',
                    cursor: 'pointer',
                    color: '#9ca3af',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '50%',
                    transition: 'background-color 0.2s'
                }}
                onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#f3f4f6'}
                onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
            >
                <X size={16} />
            </button>
        </div>
    )
}
