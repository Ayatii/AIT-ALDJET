import React, { useEffect, useState } from 'react';
import { AlertCircle, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface ConfirmDialogProps {
    isOpen: boolean;
    title: string;
    message: string;
    confirmText: string;
    cancelText: string;
    onConfirm: () => void;
    onCancel: () => void;
}

export default function ConfirmDialog({
    isOpen,
    title,
    message,
    confirmText,
    cancelText,
    onConfirm,
    onCancel
}: ConfirmDialogProps) {
    const { darkMode } = useTheme();
    const [isAnimating, setIsAnimating] = useState(false);
    const [renderDialog, setRenderDialog] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setRenderDialog(true);
            setTimeout(() => setIsAnimating(true), 10);

            // Handle escape key
            const handleKeyDown = (e: KeyboardEvent) => {
                if (e.key === 'Escape') {
                    handleClose(onCancel);
                } else if (e.key === 'Enter') {
                    handleClose(onConfirm);
                }
            };
            window.addEventListener('keydown', handleKeyDown);
            return () => window.removeEventListener('keydown', handleKeyDown);
        } else {
            setIsAnimating(false);
            const timer = setTimeout(() => setRenderDialog(false), 300); // match transition duration
            return () => clearTimeout(timer);
        }
    }, [isOpen, onConfirm, onCancel]);

    const handleClose = (action: () => void) => {
        setIsAnimating(false);
        setTimeout(() => {
            action();
        }, 300);
    };

    if (!renderDialog) return null;

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 10000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
            backgroundColor: isAnimating ? 'rgba(0,0,0,0.5)' : 'rgba(0,0,0,0)',
            backdropFilter: isAnimating ? 'blur(8px)' : 'blur(0px)',
            transition: 'all 0.3s ease-out'
        }}>
            <div
                onClick={e => e.stopPropagation()}
                style={{
                    width: '100%',
                    maxWidth: '430px',
                    backgroundColor: darkMode ? 'var(--bg-primary)' : 'white',
                    borderRadius: '24px',
                    padding: '32px',
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                    transform: isAnimating ? 'scale(1) translateY(0)' : 'scale(0.95) translateY(20px)',
                    opacity: isAnimating ? 1 : 0,
                    transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                    position: 'relative',
                    overflow: 'hidden'
                }}
            >
                {/* Red side accent for warnings */}
                <div style={{
                    position: 'absolute',
                    right: 0,
                    top: 0,
                    bottom: 0,
                    width: '6px',
                    backgroundColor: '#ef4444' // red
                }} />

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '20px' }}>
                    <div style={{
                        width: '56px',
                        height: '56px',
                        borderRadius: '50%',
                        backgroundColor: darkMode ? 'rgba(239, 68, 68, 0.1)' : '#fee2e2',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#ef4444',
                        flexShrink: 0
                    }}>
                        <AlertCircle size={32} />
                    </div>

                    <div style={{ flex: 1 }}>
                        <h3 style={{
                            margin: '0 0 12px 0',
                            fontSize: '20px',
                            fontWeight: 800,
                            color: darkMode ? 'var(--text-primary)' : '#1f2937',
                            lineHeight: 1.2
                        }}>
                            {title}
                        </h3>
                        <p style={{
                            margin: 0,
                            fontSize: '15px',
                            color: darkMode ? 'var(--text-secondary)' : '#4b5563',
                            lineHeight: 1.6
                        }}>
                            {message}
                        </p>
                    </div>
                </div>

                <div style={{
                    display: 'flex',
                    gap: '12px',
                    marginTop: '32px',
                    borderTop: `1px solid ${darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)'}`,
                    paddingTop: '24px'
                }}>
                    <button
                        onClick={() => handleClose(onCancel)}
                        className="btn btn-secondary btn-animate"
                        style={{
                            flex: 1,
                            height: '46px',
                            borderRadius: '12px',
                            fontSize: '15px',
                            fontWeight: 600,
                            backgroundColor: darkMode ? 'rgba(255,255,255,0.05)' : '#f1f5f9',
                            color: darkMode ? 'var(--text-secondary)' : '#64748b'
                        }}
                    >
                        {cancelText}
                    </button>
                    <button
                        onClick={() => handleClose(onConfirm)}
                        className="btn btn-primary btn-animate"
                        autoFocus
                        style={{
                            flex: 1,
                            height: '46px',
                            borderRadius: '12px',
                            fontSize: '15px',
                            fontWeight: 600,
                            backgroundColor: '#ef4444', // Red button
                            boxShadow: '0 4px 12px rgba(239, 68, 68, 0.3)'
                        }}
                    >
                        {confirmText}
                    </button>
                </div>

                {/* Close 'X' button */}
                <button
                    onClick={() => handleClose(onCancel)}
                    style={{
                        position: 'absolute',
                        top: '16px',
                        left: '16px',
                        background: 'none',
                        border: 'none',
                        padding: '8px',
                        cursor: 'pointer',
                        color: darkMode ? 'var(--text-muted)' : '#9ca3af',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderRadius: '50%',
                        transition: 'all 0.2s',
                    }}
                    onMouseOver={(e) => {
                        e.currentTarget.style.backgroundColor = darkMode ? 'rgba(255,255,255,0.05)' : '#f3f4f6';
                        e.currentTarget.style.color = darkMode ? 'var(--text-primary)' : '#4b5563';
                    }}
                    onMouseOut={(e) => {
                        e.currentTarget.style.backgroundColor = 'transparent';
                        e.currentTarget.style.color = darkMode ? 'var(--text-muted)' : '#9ca3af';
                    }}
                >
                    <X size={20} />
                </button>
            </div>
        </div>
    );
}
