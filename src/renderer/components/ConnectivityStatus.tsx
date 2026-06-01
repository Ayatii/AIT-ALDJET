import { useState, useEffect } from 'react'
import { WifiOff, RefreshCw, X, CheckCircle2 } from 'lucide-react'

export default function ConnectivityStatus() {
    const [isOnline, setIsOnline] = useState(navigator.onLine)
    const [showBackOnline, setShowBackOnline] = useState(false)
    const [isSyncing, setIsSyncing] = useState(false)

    useEffect(() => {
        const handleOnline = () => {
            setIsOnline(true)
            setShowBackOnline(true)
            // Auto-hide back online message after 10 seconds
            const timer = setTimeout(() => setShowBackOnline(false), 10000)
            return () => clearTimeout(timer)
        }
        const handleOffline = () => {
            setIsOnline(false)
            setShowBackOnline(false)
        }

        window.addEventListener('online', handleOnline)
        window.addEventListener('offline', handleOffline)

        return () => {
            window.removeEventListener('online', handleOnline)
            window.removeEventListener('offline', handleOffline)
        }
    }, [])

    const handleSync = async () => {
        if (isSyncing) return
        setIsSyncing(true)
        try {
            if (window.api && window.api.triggerManualSync) {
                const success = await window.api.triggerManualSync()
                if (success) {
                    setShowBackOnline(false)
                }
            }
        } catch (error) {
            console.error('Manual sync error:', error)
        } finally {
            setIsSyncing(false)
        }
    }

    if (!isOnline) {
        return (
            <div style={{
                position: 'fixed',
                top: '20px',
                left: '50%',
                transform: 'translateX(-50%)',
                zIndex: 9999,
                background: '#ff9800',
                color: 'white',
                padding: '10px 24px',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
                fontWeight: 700,
                fontSize: '14px',
                animation: 'slideDown 0.3s ease-out'
            }}>
                <WifiOff size={18} />
                <span>أنت غير متصل بالإنترنت. التغييرات ستحفظ محلياً.</span>
                <style>{`
                    @keyframes slideDown {
                        from { transform: translate(-50%, -100%); opacity: 0; }
                        to { transform: translate(-50%, 0); opacity: 1; }
                    }
                `}</style>
            </div>
        )
    }

    if (showBackOnline) {
        return (
            <div style={{
                position: 'fixed',
                top: '20px',
                left: '50%',
                transform: 'translateX(-50%)',
                zIndex: 9999,
                background: '#4caf50',
                color: 'white',
                padding: '8px 20px',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                gap: '15px',
                boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
                fontWeight: 600,
                fontSize: '13px',
                animation: 'slideDown 0.3s ease-out'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <CheckCircle2 size={18} />
                    <span>تم استعادة الاتصال! هل تريد المزامنة الآن؟</span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <button
                        onClick={handleSync}
                        disabled={isSyncing}
                        style={{
                            background: 'white',
                            color: '#4caf50',
                            border: 'none',
                            padding: '4px 12px',
                            borderRadius: '6px',
                            fontSize: '12px',
                            fontWeight: 700,
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px'
                        }}
                    >
                        {isSyncing ? <RefreshCw size={14} className="spin" /> : <RefreshCw size={14} />}
                        {isSyncing ? 'جاري المزامنة...' : 'مزامنة'}
                    </button>

                    <button
                        onClick={() => setShowBackOnline(false)}
                        style={{
                            background: 'transparent',
                            color: 'white',
                            border: 'none',
                            cursor: 'pointer',
                            padding: '4px'
                        }}
                    >
                        <X size={16} />
                    </button>
                </div>

                <style>{`
                    .spin { animation: spin 1s linear infinite; }
                    @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
                    @keyframes slideDown {
                        from { transform: translate(-50%, -100%); opacity: 0; }
                        to { transform: translate(-50%, 0); opacity: 1; }
                    }
                `}</style>
            </div>
        )
    }

    return null
}
