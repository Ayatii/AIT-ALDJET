import React, { useState, useEffect } from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { ActivityIndicator, View, Text, I18nManager, TextInput } from 'react-native'
import { useFonts, Cairo_400Regular, Cairo_600SemiBold, Cairo_700Bold, Cairo_800ExtraBold } from '@expo-google-fonts/cairo'
import { ArefRuqaa_400Regular, ArefRuqaa_700Bold } from '@expo-google-fonts/aref-ruqaa'
import { supabase } from './src/lib/supabase'
import type { Session } from '@supabase/supabase-js'
import { loadSchoolInfo } from './src/lib/schoolInfo'

// Auth screens
import LoginScreen from './src/screens/LoginScreen'
import SignupScreen from './src/screens/SignupScreen'

// Parent screens
import ParentDashboard from './src/screens/ParentDashboard'
import StudentProfile from './src/screens/StudentProfile'

// Teacher screens
import TeacherDashboard from './src/screens/teacher/TeacherDashboard'
import MyGroupsScreen from './src/screens/teacher/MyGroupsScreen'
import GroupStudentsScreen from './src/screens/teacher/GroupStudentsScreen'
import TeacherStudentRecord from './src/screens/teacher/TeacherStudentRecord'
import TeacherStudentsListScreen from './src/screens/teacher/TeacherStudentsListScreen'
import MemorizationRecordScreen from './src/screens/teacher/MemorizationRecordScreen'
import AttendanceScreen from './src/screens/teacher/AttendanceScreen'

// Admin screens
import AdminDashboard from './src/screens/admin/AdminDashboard'
import StudentListScreen from './src/screens/admin/StudentListScreen'
import StudentFormScreen from './src/screens/admin/StudentFormScreen'
import GroupListScreen from './src/screens/admin/GroupListScreen'
import GroupDetailsScreen from './src/screens/admin/GroupDetailsScreen'
import TeacherListScreen from './src/screens/admin/TeacherListScreen'
import SettingsScreen from './src/screens/admin/SettingsScreen'

// Force RTL for the entire app
I18nManager.allowRTL(true)
I18nManager.forceRTL(true)

// Global defaults: ALL Text = right-aligned, RTL, Cairo font
const originalTextRender = (Text as any).render
if (originalTextRender) {
  (Text as any).render = function (props: any, ref: any) {
    return originalTextRender.call(this, {
      ...props,
      style: [{ textAlign: 'right', writingDirection: 'rtl', fontFamily: 'Cairo_400Regular' }, props.style],
    }, ref)
  }
}
// Fallback: defaultProps
; (Text as any).defaultProps = (Text as any).defaultProps || {}
  ; (Text as any).defaultProps.style = { textAlign: 'right', writingDirection: 'rtl', fontFamily: 'Cairo_400Regular' }

  // TextInput: also RTL
  ; (TextInput as any).defaultProps = (TextInput as any).defaultProps || {}
  ; (TextInput as any).defaultProps.style = { textAlign: 'right', writingDirection: 'rtl', fontFamily: 'Cairo_400Regular' }

const Stack = createNativeStackNavigator()
const Tab = createBottomTabNavigator()

// ─── Tab Icons (emoji-based) ────────────────────────────────────
function TabIcon({ label, focused }: { label: string; focused: boolean }) {
  const icons: Record<string, string> = {
    'لوحة التحكم': '🏠', 'أفواجي': '👥',
    'الطلاب': '👦', 'الأفواج': '👥', 'المشايخ': '🎓', 'الإعدادات': '⚙️',
    'أبنائي': '👨‍👧‍👦',
  }
  return <Text style={{ fontSize: 22, opacity: focused ? 1 : 0.5 }}>{icons[label] || '📋'}</Text>
}


// ─── Admin Tab Navigator ────────────────────────────────────────
function AdminTabs() {
  return (
    <Tab.Navigator screenOptions={({ route }) => ({
      headerShown: false,
      tabBarIcon: ({ focused }) => <TabIcon label={route.name} focused={focused} />,
      tabBarActiveTintColor: '#10B981',
      tabBarInactiveTintColor: '#9CA3AF',
      tabBarStyle: { backgroundColor: '#fff', borderTopWidth: 0, elevation: 8, height: 60, paddingBottom: 8 },
      tabBarLabelStyle: { fontSize: 11, fontFamily: 'Cairo_600SemiBold', textAlign: 'right' },
    })}>
      <Tab.Screen name="لوحة التحكم" component={AdminDashboard} />
      <Tab.Screen name="الطلاب" component={StudentListScreen} />
      <Tab.Screen name="الأفواج" component={GroupListScreen} />
      <Tab.Screen name="المشايخ" component={TeacherListScreen} />
      <Tab.Screen name="الإعدادات" component={SettingsScreen} />
    </Tab.Navigator>
  )
}

// ─── Main App ───────────────────────────────────────────────────
export default function App() {
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)
  const [role, setRole] = useState<string>('parent')

  const [fontsLoaded] = useFonts({
    Cairo_400Regular,
    Cairo_600SemiBold,
    Cairo_700Bold,
    Cairo_800ExtraBold,
    ArefRuqaa_400Regular,
    ArefRuqaa_700Bold,
  })

  // Fetch the actual role from profiles table (source of truth)
  const fetchRole = async (user: any) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .single()
      
      if (!error && data && data.role) {
        setRole(data.role)
      }
    } catch (_e) {
      // Ignore network errors, it'll just stick to the fallback role
    }
  }

  useEffect(() => {
    loadSchoolInfo()
    let isMounted = true

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!isMounted) return
      setSession(session)
      if (session?.user) {
        // 1. Immediately use the stored metadata role to prevent waiting
        setRole(session.user.user_metadata?.role || 'parent')
        // 2. Fetch the true role in the background
        fetchRole(session.user)
      }
      setLoading(false)
    }).catch((_e) => {
      if (isMounted) setLoading(false)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!isMounted) return
      setSession(session)
      if (session?.user) {
        setRole(session.user.user_metadata?.role || 'parent')
        fetchRole(session.user)
      } else {
        setLoading(false)
      }
    })

    return () => {
      isMounted = false
      subscription.unsubscribe()
    }
  }, [])

  if (loading || !fontsLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F0FDF4' }}>
        <ActivityIndicator size="large" color="#10B981" />
      </View>
    )
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_left' }}>
        {!session ? (
          <>
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Signup" component={SignupScreen} />
          </>
        ) : role === 'admin' ? (
          <>
            <Stack.Screen name="AdminHome" component={AdminTabs} />
            <Stack.Screen name="StudentProfile" component={StudentProfile} />
            <Stack.Screen name="StudentForm" component={StudentFormScreen} />
            <Stack.Screen name="GroupDetails" component={GroupDetailsScreen} />
          </>
        ) : role === 'teacher' || role === 'cheikh' ? (
          <>
            <Stack.Screen name="TeacherHome" component={TeacherDashboard} />
            <Stack.Screen name="أفواجي" component={MyGroupsScreen} />
            <Stack.Screen name="MyStudents" component={TeacherStudentsListScreen} />
            <Stack.Screen name="GroupStudents" component={GroupStudentsScreen} />
            <Stack.Screen name="TeacherStudentRecord" component={TeacherStudentRecord} />
            <Stack.Screen name="MemorizationRecord" component={MemorizationRecordScreen} />
            <Stack.Screen name="Attendance" component={AttendanceScreen} />
            <Stack.Screen name="StudentProfile" component={StudentProfile} />
          </>
        ) : (
          <>
            <Stack.Screen name="ParentDashboard" component={ParentDashboard} />
            <Stack.Screen name="StudentProfile" component={StudentProfile} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  )
}
