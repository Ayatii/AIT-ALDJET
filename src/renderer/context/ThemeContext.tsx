import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';

interface ThemeContextType {
    darkMode: boolean;
    toggleDarkMode: () => void;
    sidebarCollapsed: boolean;
    setSidebarCollapsed: (collapsed: boolean) => void;
    toggleSidebar: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
    const [darkMode, setDarkMode] = useState(() => {
        const saved = localStorage.getItem('darkMode');
        return saved ? JSON.parse(saved) : false;
    });

    const [sidebarCollapsed, setSidebarCollapsed] = useState(() => {
        const saved = localStorage.getItem('sidebarCollapsed');
        return saved ? JSON.parse(saved) : false;
    });

    useEffect(() => {
        localStorage.setItem('darkMode', JSON.stringify(darkMode));
        if (darkMode) {
            document.documentElement.classList.add('dark-mode');
        } else {
            document.documentElement.classList.remove('dark-mode');
        }
    }, [darkMode]);

    // Handle focus sync to prevent theme reset in multi-window dev env
    useEffect(() => {
        const syncTheme = () => {
            const saved = localStorage.getItem('darkMode');
            if (saved !== null) {
                const isDark = JSON.parse(saved);
                if (isDark !== darkMode) setDarkMode(isDark);
            }
        };
        window.addEventListener('focus', syncTheme);
        window.addEventListener('storage', syncTheme);
        return () => {
            window.removeEventListener('focus', syncTheme);
            window.removeEventListener('storage', syncTheme);
        };
    }, [darkMode]);

    useEffect(() => {
        localStorage.setItem('sidebarCollapsed', JSON.stringify(sidebarCollapsed));
    }, [sidebarCollapsed]);

    const toggleDarkMode = () => setDarkMode(!darkMode);
    const toggleSidebar = () => setSidebarCollapsed(!sidebarCollapsed);

    return (
        <ThemeContext.Provider value={{
            darkMode,
            toggleDarkMode,
            sidebarCollapsed,
            setSidebarCollapsed,
            toggleSidebar
        }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
};
