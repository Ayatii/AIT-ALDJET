import React, { createContext, useContext, useState, ReactNode } from 'react';
import Notification from '../components/Notification';

interface NotificationContextType {
    showNotification: (message: string, type?: 'success' | 'error' | 'info') => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export function NotificationProvider({ children }: { children: ReactNode }) {
    const [notification, setNotification] = useState<{ isVisible: boolean, message: string, title?: string }>({
        isVisible: false,
        message: '',
        title: 'نجاح'
    });

    const showNotification = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
        let title = 'نجاح';
        if (type === 'error') title = 'خطأ';
        if (type === 'info') title = 'تنبيه';

        setNotification({ isVisible: true, message, title });
        setTimeout(() => {
            setNotification(prev => ({ ...prev, isVisible: false }));
        }, 3000);
    };

    return (
        <NotificationContext.Provider value={{ showNotification }}>
            {children}
            <Notification
                isVisible={notification.isVisible}
                message={notification.message}
                title={notification.title}
                onClose={() => setNotification(prev => ({ ...prev, isVisible: false }))}
            />
        </NotificationContext.Provider>
    );
}

export function useNotification() {
    const context = useContext(NotificationContext);
    if (context === undefined) {
        throw new Error('useNotification must be used within a NotificationProvider');
    }
    return context;
}
