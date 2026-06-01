import React, { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import ConfirmDialog from '../components/ConfirmDialog';

interface ConfirmOptions {
    title?: string;
    message: string;
    confirmText?: string;
    cancelText?: string;
}

interface ConfirmContextType {
    showConfirm: (options: string | ConfirmOptions) => Promise<boolean>;
}

const ConfirmContext = createContext<ConfirmContextType | undefined>(undefined);

export function ConfirmProvider({ children }: { children: ReactNode }) {
    const [confirmState, setConfirmState] = useState<{
        isOpen: boolean;
        options: ConfirmOptions;
        resolve: ((value: boolean) => void) | null;
    }>({
        isOpen: false,
        options: { message: '' },
        resolve: null
    });

    const showConfirm = useCallback((options: string | ConfirmOptions): Promise<boolean> => {
        const confirmOptions = typeof options === 'string' ? { message: options } : options;

        return new Promise((resolve) => {
            setConfirmState({
                isOpen: true,
                options: confirmOptions,
                resolve
            });
        });
    }, []);

    const handleConfirm = useCallback(() => {
        if (confirmState.resolve) {
            confirmState.resolve(true);
        }
        setConfirmState(prev => ({ ...prev, isOpen: false }));
    }, [confirmState]);

    const handleCancel = useCallback(() => {
        if (confirmState.resolve) {
            confirmState.resolve(false);
        }
        setConfirmState(prev => ({ ...prev, isOpen: false }));
    }, [confirmState]);

    return (
        <ConfirmContext.Provider value={{ showConfirm }}>
            {children}
            <ConfirmDialog
                isOpen={confirmState.isOpen}
                title={confirmState.options.title || 'تأكيد الإجراء'}
                message={confirmState.options.message}
                confirmText={confirmState.options.confirmText || 'تأكيد'}
                cancelText={confirmState.options.cancelText || 'إلغاء'}
                onConfirm={handleConfirm}
                onCancel={handleCancel}
            />
        </ConfirmContext.Provider>
    );
}

export function useConfirm() {
    const context = useContext(ConfirmContext);
    if (context === undefined) {
        throw new Error('useConfirm must be used within a ConfirmProvider');
    }
    return context;
}
