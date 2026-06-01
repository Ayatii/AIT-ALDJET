import { HashRouter, Routes, Route } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { getSettings } from './services/database'
import Layout from './components/Layout/Layout'
import { ThemeProvider } from './context/ThemeContext'
import { NotificationProvider } from './context/NotificationContext'
import { ConfirmProvider } from './context/ConfirmContext'
import LockScreen from './components/LockScreen'
import Dashboard from './pages/Dashboard'
import StudentList from './pages/Students/StudentList'
import StudentForm from './pages/Students/StudentForm'
import StudentProfile from './pages/Students/StudentProfile'
import GroupList from './pages/Groups/GroupList'
import GroupForm from './pages/Groups/GroupForm'
import GroupDetails from './pages/Groups/GroupDetails'
import TeacherList from './pages/Teachers/TeacherList'
import TeacherForm from './pages/Teachers/TeacherForm'
import AttendanceView from './pages/Attendance/AttendanceView'
import MemorizationEntry from './pages/Memorization/MemorizationEntry'
import GoalsPage from './pages/Memorization/GoalsPage'
import ReviewsPage from './pages/Memorization/ReviewsPage'
import CertificateList from './pages/Certificates/CertificateList'
import LibraryView from './pages/Library/LibraryView'
import CalendarView from './pages/Calendar/CalendarView'
import Settings from './pages/Settings'
import Badges from './pages/Badges/Badges'
import UserManagement from './pages/Users/UserManagement'
import About from './pages/About'

function App() {
    const [isLocked, setIsLocked] = useState(false)
    const [appPassword, setAppPassword] = useState<string | undefined>()
    const [schoolName, setSchoolName] = useState<string | undefined>()
    const [schoolLogo, setSchoolLogo] = useState<string | undefined>()
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        loadSettings()
    }, [])

    async function loadSettings() {
        try {
            const settings = await getSettings()
            if (settings.appPassword) {
                setAppPassword(settings.appPassword)
                setIsLocked(true)
            }
            setSchoolName(settings.schoolName)
            if (settings.schoolLogo) {
                setSchoolLogo(settings.schoolLogo)
            }
        } catch (error) {
            console.error('Error loading settings for LockScreen', error)
        } finally {
            setLoading(false)
        }
    }

    if (loading) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
                جاري التحميل...
            </div>
        )
    }

    if (isLocked) {
        return (
            <LockScreen
                onUnlock={() => setIsLocked(false)}
                savedPassword={appPassword}
                schoolName={schoolName}
                schoolLogo={schoolLogo}
            />
        )
    }

    return (
        <HashRouter>
            <ThemeProvider>
                <NotificationProvider>
                    <ConfirmProvider>
                        <Layout>
                            <Routes>
                                <Route path="/" element={<Dashboard />} />

                                {/* Students */}
                                <Route path="/students" element={<StudentList />} />
                                <Route path="/students/new" element={<StudentForm />} />
                                <Route path="/students/:id" element={<StudentProfile />} />
                                <Route path="/students/:id/edit" element={<StudentForm />} />
                                <Route path="/badges" element={<Badges />} />

                                {/* Groups */}
                                <Route path="/groups" element={<GroupList />} />
                                <Route path="/groups/new" element={<GroupForm />} />
                                <Route path="/groups/:id" element={<GroupDetails />} />
                                <Route path="/groups/:id/edit" element={<GroupForm />} />

                                {/* Teachers */}
                                <Route path="/teachers" element={<TeacherList />} />
                                <Route path="/teachers/new" element={<TeacherForm />} />
                                <Route path="/teachers/:id/edit" element={<TeacherForm />} />

                                {/* Attendance & Calendar */}
                                <Route path="/attendance" element={<AttendanceView />} />
                                <Route path="/calendar" element={<CalendarView />} />

                                {/* Memorization */}
                                <Route path="/memorization" element={<MemorizationEntry />} />
                                <Route path="/memorization/reviews" element={<ReviewsPage />} />
                                <Route path="/memorization/goals" element={<GoalsPage />} />

                                {/* Certificates */}
                                <Route path="/certificates" element={<CertificateList />} />

                                {/* Library */}
                                <Route path="/library" element={<LibraryView />} />

                                {/* Settings */}
                                <Route path="/settings" element={<Settings />} />
                                <Route path="/users" element={<UserManagement />} />
                                <Route path="/about" element={<About />} />
                            </Routes>
                        </Layout>
                    </ConfirmProvider>
                </NotificationProvider>
            </ThemeProvider>
        </HashRouter>
    )
}

export default App
