import { ReactNode } from 'react'
import Sidebar from './Sidebar.tsx'
import ConnectivityStatus from '../ConnectivityStatus'
import { useTheme } from '../../context/ThemeContext'
import { Menu } from 'lucide-react'

interface LayoutProps {
    children: ReactNode
}

export default function Layout({ children }: LayoutProps) {
    return (
        <div className="app-layout">
            <ConnectivityStatus />
            <Sidebar />
            <main className="main-content">
                {children}
            </main>
        </div>
    )
}
