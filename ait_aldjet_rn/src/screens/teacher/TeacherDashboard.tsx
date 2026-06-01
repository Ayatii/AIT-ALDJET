import React, { useState, useEffect } from 'react'
import {
    View, Text, StyleSheet, ScrollView, TouchableOpacity,
    RefreshControl, ImageBackground, Dimensions, StatusBar,
    Animated, Pressable, Image
} from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { Users, LogOut, BookOpen, CheckCircle2, Award, Calendar, Menu, X, School, AtSign, User, Star, ChevronLeft, Quote } from 'lucide-react-native'
import { C, F, G } from '../../lib/globalStyles'
import { supabase } from '../../lib/supabase'
import { subscribeSchoolInfo, SchoolInfo } from '../../lib/schoolInfo'

const { width } = Dimensions.get('window')

// --- Vibrant Islamic Green Theme ---
const EMERALD_DEEP = '#064E3B'
const EMERALD = '#047857'
const TEAL = '#0D9488'
const LIGHT_GREEN = '#10B981'
const GOLDEN = '#F59E0B'
const ZELLIGE_PATTERN = "data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l15 15-15 15-15-15zM30 60l15-15-15-15-15 15zM0 30l15-15 15 15-15 15zM60 30l-15-15-15 15 15 15z' fill='%2310b981' fill-opacity='0.06' fill-rule='evenodd'/%3E%3C/svg%3E"
const WARM_BG = '#FDFAF6'
const VK_TEXT_MAIN = '#1a1a2e'
const VK_TEXT_SUB = '#64748b'

export default function TeacherDashboard({ navigation }: any) {
    const [stats, setStats] = useState({ students: 0, groups: 0, todayEntries: 0, todayAttendance: 0 })
    const [refreshing, setRefreshing] = useState(false)
    const [teacherName, setTeacherName] = useState('')
    const [userEmail, setUserEmail] = useState('')
    const [schoolInfo, setSchoolInfo] = useState<SchoolInfo | null>(null)
    const [latestAchievements, setLatestAchievements] = useState<any[]>([])

    // Drawer State
    const [drawerOpen, setDrawerOpen] = useState(false)
    const drawerWidth = width * 0.78

    // Animate from `drawerWidth` (hidden to the right) to `0` (visible on the right)
    const drawerAnim = React.useRef(new Animated.Value(-drawerWidth)).current
    const overlayAnim = React.useRef(new Animated.Value(0)).current

    const toggleDrawer = (open: boolean) => {
        if (open) setDrawerOpen(true)
        Animated.parallel([
            Animated.spring(drawerAnim, { toValue: open ? 0 : -drawerWidth, useNativeDriver: true, tension: 65, friction: 11 }),
            Animated.timing(overlayAnim, { toValue: open ? 1 : 0, duration: 250, useNativeDriver: true }),
        ]).start(() => {
            if (!open) setDrawerOpen(false)
        })
    }

    useEffect(() => {
        const unsubscribe = subscribeSchoolInfo(setSchoolInfo)
        return () => { unsubscribe() } // Prevent boolean return type error
    }, [])

    const loadStats = async () => {
        try {
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) return
            setTeacherName(user.user_metadata?.name || user.user_metadata?.full_name || 'الأستاذ')
            setUserEmail(user.email || '')

            const today = new Date().toISOString().split('T')[0]

            const { data: teacherRow } = await supabase
                .from('teachers').select('id, name').eq('email', user.email).single()
            const teacherId = teacherRow?.id
            if (teacherRow?.name) setTeacherName(teacherRow.name)

            let groupIds: number[] = []
            if (teacherId) {
                const { data } = await supabase.from('groups').select('id').eq('teacher_id', teacherId)
                groupIds = (data || []).map((g: any) => g.id)
            }

            let studentIds: number[] = []
            if (groupIds.length > 0) {
                const { data: sgData } = await supabase
                    .from('student_groups')
                    .select('student_id')
                    .in('group_id', groupIds)
                studentIds = (sgData || []).map((r: any) => r.student_id)
            }

            let memCount = 0
            if (studentIds.length > 0) {
                const { count } = await supabase
                    .from('memorization')
                    .select('id', { count: 'exact', head: true })
                    .in('student_id', studentIds)
                    .gte('date', today + 'T00:00:00')
                    .lte('date', today + 'T23:59:59')
                memCount = count || 0
            }

            let attCount = 0
            if (studentIds.length > 0) {
                const { count } = await supabase
                    .from('attendance')
                    .select('id', { count: 'exact', head: true })
                    .in('student_id', studentIds)
                    .gte('date', today + 'T00:00:00')
                    .lte('date', today + 'T23:59:59')
                attCount = count || 0
            }

            let achievements = []
            if (studentIds.length > 0) {
                const { data: achData } = await supabase
                    .from('memorization')
                    .select('*, student:students(first_name, last_name, photo)')
                    .in('student_id', studentIds)
                    .order('date', { ascending: false })
                    .limit(5)
                achievements = achData || []
            }
            setLatestAchievements(achievements)

            setStats({ students: studentIds.length, groups: groupIds.length, todayEntries: memCount, todayAttendance: attCount })
        } catch (e) { console.error(e) }
        finally { setRefreshing(false) }
    }

    useEffect(() => { loadStats() }, [])

    const formatDate = (dateStr: string) => {
        if (!dateStr) return ''
        const date = new Date(dateStr)
        return `${date.getDate()}/${date.getMonth() + 1}`
    }

    const getEvalColor = (ev: string) => {
        if (!ev) return EMERALD
        const e = ev.toLowerCase()
        if (e.includes('ممتاز') || e === 'excellent') return '#059669' // Emerald Green
        if (e.includes('جيد جدا') || e === 'very_good') return '#0891B2' // Cyan/Teal
        if (e.includes('جيد') || e === 'good') return '#2563EB' // Royal Blue
        if (e.includes('مقبول') || e === 'acceptable') return '#D97706' // Amber/Orange
        if (e.includes('ضعيف') || e === 'weak') return '#DC2626' // Red
        return EMERALD
    }

    const evalLabel = (ev: string) => {
        if (!ev) return '-'
        const e = ev.toLowerCase()
        if (e.includes('ممتاز') || e === 'excellent') return 'ممتاز'
        if (e.includes('جيد جدا') || e === 'very_good') return 'جيد جداً'
        if (e.includes('جيد') || e === 'good') return 'جيد'
        if (e.includes('مقبول') || e === 'acceptable') return 'مقبول'
        if (e.includes('ضعيف') || e === 'weak') return 'ضعيف'
        return ev
    }

    const handleLogout = async () => { await supabase.auth.signOut() }

    const CARDS = [
        { label: 'الأفواج', value: stats.groups, Icon: Users, color: '#3B82F6', bg: '#EFF6FF', screen: 'أفواجي' },
        { label: 'الطلاب', value: stats.students, Icon: BookOpen, color: '#10B981', bg: '#ECFDF5', screen: 'MyStudents' },
        { label: 'سجلات حفظ اليوم', value: stats.todayEntries, Icon: Award, color: EMERALD, bg: '#ECFDF5', screen: 'MemorizationRecord' },
        { label: 'تسجيل الحضور', value: stats.todayAttendance, Icon: CheckCircle2, color: '#F59E0B', bg: '#FFFBEB', screen: 'Attendance' },
    ]

    return (
        <ImageBackground source={{ uri: ZELLIGE_PATTERN }} style={[st.screen, { backgroundColor: WARM_BG }]} imageStyle={{ resizeMode: 'repeat', opacity: 0.8 }}>
            <StatusBar barStyle="light-content" backgroundColor={EMERALD_DEEP} />

            {/* Minimal Appbar & Greeting Area */}
            <LinearGradient colors={[EMERALD_DEEP, EMERALD, TEAL]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={st.header}>
                <ImageBackground source={{ uri: ZELLIGE_PATTERN }} style={StyleSheet.absoluteFill} imageStyle={{ opacity: 0.12, resizeMode: 'repeat' }} />

                {/* Top bar (Left alignment natively expects simple flex-row, allowing title left side, menu right side) */}
                <View style={st.appbarTop}>
                    <View style={st.logoContainer}>
                        {schoolInfo?.school_logo ? (
                            <Image source={{ uri: schoolInfo.school_logo }} style={st.logoImg} resizeMode="contain" />
                        ) : (
                            <View style={st.logoPlaceholder}><School size={18} color={EMERALD} /></View>
                        )}
                    </View>
                    <View style={{ flex: 1, alignItems: 'flex-start' }}>
                        <Text style={st.schoolName} numberOfLines={1}>{schoolInfo?.school_name || 'مدرسة لتحفيظ القرآن'}</Text>
                        <View style={{ height: 3, width: 40, backgroundColor: GOLDEN, marginTop: 2, borderRadius: 2 }} />
                    </View>
                    <TouchableOpacity style={st.menuBtn} onPress={() => toggleDrawer(true)}>
                        <Menu size={26} color="#fff" />
                    </TouchableOpacity>
                </View>

                {/* Teacher Greeting Area */}
                <View style={st.headerTop}>
                    <View style={st.parentInfo}>
                        <Text style={st.parentGreeting}>
                            مرحباً بك المشيخ <Text style={st.parentName}>{teacherName}</Text>
                        </Text>
                        <Text style={st.parentGreetingSub}>في لوحة تحكم المعلمين</Text>
                    </View>
                </View>
            </LinearGradient>

            <ScrollView
                contentContainerStyle={{ paddingBottom: 100, paddingTop: 16 }}
                refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); loadStats() }} colors={[LIGHT_GREEN]} />}
            >
                {/* Stats Section */}
                <View style={st.sectionHeader}>
                    <Text style={st.sectionTitle}>نظرة عامة على النشاط</Text>
                </View>

                <View style={st.grid}>
                    {CARDS.map((c, i) => (
                        <TouchableOpacity
                            key={i}
                            style={[st.vkCard, st.statCard, { borderLeftColor: c.color, borderLeftWidth: 3 }]}
                            onPress={() => navigation.navigate(c.screen)}
                            activeOpacity={0.8}
                        >
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                                <View style={{ width: 38, height: 38, borderRadius: 12, backgroundColor: c.bg, justifyContent: 'center', alignItems: 'center' }}>
                                    <c.Icon size={20} color={c.color} />
                                </View>
                                <Text style={{ fontSize: 24, fontFamily: F.xb, color: VK_TEXT_MAIN }}>{c.value}</Text>
                            </View>
                            <Text style={{ fontSize: 12, fontFamily: F.sb, color: VK_TEXT_SUB, marginTop: 8, textAlign: 'left' }}>{c.label}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Latest Achievement Section */}
                <View style={[st.vkCard, { marginHorizontal: 16, marginTop: 8, padding: 16, backgroundColor: '#FCFDFB' }]}>
                    <View style={st.achievementHeader}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                            <View style={st.quoteIconContainer}>
                                <Quote size={14} color={EMERALD} />
                            </View>
                            <Text style={st.achievementTitle}>آخر إنجازات الحفظ</Text>
                        </View>

                        <TouchableOpacity style={st.fullRecordBtn} onPress={() => navigation.navigate('MemorizationRecord')}>
                            <Text style={st.fullRecordTxt}>السجل الكامل</Text>
                            <ChevronLeft size={16} color={EMERALD} />
                        </TouchableOpacity>
                    </View>

                    {latestAchievements.length > 0 ? (
                        <View style={st.achievementList}>
                            {latestAchievements.map((item, index) => (
                                <View key={item.id} style={st.achievementItem}>
                                    <View style={st.avatarContainer}>
                                        {item.student?.photo ? (
                                            <ImageBackground source={{ uri: item.student.photo }} style={st.avatar} imageStyle={{ borderRadius: 8 }} />
                                        ) : (
                                            <View style={[st.avatar, st.avatarPlaceholder]}>
                                                <User size={20} color={EMERALD} />
                                            </View>
                                        )}
                                    </View>

                                    <View style={st.studentDetails}>
                                        <Text style={st.studentName}>{item.student?.first_name} {item.student?.last_name}</Text>
                                        <View style={st.surahContainer}>
                                            <Star size={12} color={GOLDEN} fill={GOLDEN} />
                                            <Text style={st.surahName}>سورة {item.surah}</Text>
                                        </View>
                                    </View>

                                    <View style={st.itemBadges}>
                                        {item.evaluation && (
                                            <View style={[st.evalBadge, { backgroundColor: getEvalColor(item.evaluation) + '20' }]}>
                                                <Text style={[st.evalBadgeTxt, { color: getEvalColor(item.evaluation) }]}>{evalLabel(item.evaluation)}</Text>
                                            </View>
                                        )}
                                    </View>
                                </View>
                            ))}
                        </View>
                    ) : (
                        <View style={{ padding: 20, alignItems: 'center' }}>
                            <Text style={{ fontFamily: F.r, color: VK_TEXT_SUB }}>لا توجد إنجازات مسجلة مؤخراً</Text>
                        </View>
                    )}
                </View>
            </ScrollView>

            {/* Custom Drawer Overlay */}
            {drawerOpen && (
                <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(0,0,0,0.5)', opacity: overlayAnim, zIndex: 100 }]}>
                    <Pressable style={StyleSheet.absoluteFill} onPress={() => toggleDrawer(false)} />
                </Animated.View>
            )}

            {/* Custom Drawer Panel (Positioned Right, Animating X Translation) */}
            {drawerOpen && (
                <Animated.View style={[st.drawer, { transform: [{ translateX: drawerAnim }] }]}>
                    <View style={st.drawerHeader}>
                        <TouchableOpacity onPress={() => toggleDrawer(false)} style={st.drawerCloseBtn}>
                            <X size={26} color={VK_TEXT_MAIN} />
                        </TouchableOpacity>
                        <Text style={st.drawerTitle}>القائمة</Text>
                    </View>

                    <ScrollView style={st.drawerScroll} contentContainerStyle={{ padding: 24, paddingBottom: 60 }} showsVerticalScrollIndicator={false}>
                        {/* School Section */}
                        <View style={st.drawerSection}>
                            <View style={st.drawerIconBg}><School size={22} color={EMERALD_DEEP} /></View>
                            <View style={{ flex: 1 }}>
                                <Text style={st.drawerSectionTitle}>المدرسة</Text>
                                <Text style={st.drawerSchoolName} numberOfLines={2}>{schoolInfo?.school_name || 'مدرسة لتحفيظ القرآن'}</Text>
                            </View>
                        </View>

                        {/* Teacher Section */}
                        <View style={[st.drawerSection, { marginTop: 32 }]}>
                            <View style={st.drawerIconBg}><User size={22} color={EMERALD_DEEP} /></View>
                            <View style={{ flex: 1 }}>
                                <Text style={st.drawerSectionTitle}>الحساب</Text>
                                <Text style={st.drawerParentName} numberOfLines={1}>{teacherName}</Text>
                                <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
                                    <AtSign size={12} color={VK_TEXT_SUB} />
                                    <Text style={st.drawerParentEmail} numberOfLines={1}> {userEmail}</Text>
                                </View>
                            </View>
                        </View>

                        <View style={st.drawerDivider} />

                        {/* Navigation Section */}
                        <TouchableOpacity style={[st.drawerSection, { marginBottom: 20 }]} onPress={() => { toggleDrawer(false); navigation.navigate('Attendance'); }}>
                            <View style={[st.drawerIconBg, { backgroundColor: '#FFFBEB' }]}><CheckCircle2 size={22} color="#F59E0B" /></View>
                            <View style={{ flex: 1 }}>
                                <Text style={st.drawerParentName}>إدارة الحضور</Text>
                                <Text style={st.drawerParentEmail}>سجل حضور وغياب الطلاب</Text>
                            </View>
                        </TouchableOpacity>

                        <TouchableOpacity style={[st.drawerSection, { marginBottom: 20 }]} onPress={() => { toggleDrawer(false); navigation.navigate('MemorizationRecord'); }}>
                            <View style={[st.drawerIconBg, { backgroundColor: '#ECFDF5' }]}><BookOpen size={22} color={EMERALD} /></View>
                            <View style={{ flex: 1 }}>
                                <Text style={st.drawerParentName}>سجل الحفظ</Text>
                                <Text style={st.drawerParentEmail}>عرض سجلات الحفظ السابقة</Text>
                            </View>
                        </TouchableOpacity>
                    </ScrollView>

                    {/* Logout Button */}
                    <TouchableOpacity style={st.drawerLogoutBtn} onPress={() => { toggleDrawer(false); handleLogout(); }}>
                        <LogOut size={22} color="#EF4444" />
                        <Text style={st.drawerLogoutTxt}>تسجيل الخروج</Text>
                    </TouchableOpacity>
                </Animated.View>
            )}

        </ImageBackground>
    )
}

const st = StyleSheet.create({
    screen: { flex: 1 },

    // Header
    header: {
        paddingTop: 50, paddingBottom: 24,
        borderBottomLeftRadius: 30, borderBottomRightRadius: 30,
        elevation: 8, shadowColor: EMERALD_DEEP, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 12,
        overflow: 'hidden',
    },
    appbarTop: {
        flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
        paddingHorizontal: 20, marginBottom: 16,
    },
    schoolName: { fontFamily: 'ArefRuqaa_700Bold', fontSize: 20, color: '#fff', textAlign: 'left' },
    menuBtn: {
        width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.15)',
        justifyContent: 'center', alignItems: 'center',
    },
    logoContainer: {
        width: 40, height: 40,
        justifyContent: 'center', alignItems: 'center', marginRight: 12,
    },
    logoImg: { width: 40, height: 40, borderRadius: 8 },
    logoPlaceholder: { width: 28, height: 28, justifyContent: 'center', alignItems: 'center' },

    headerTop: { paddingHorizontal: 24, marginTop: 4 },
    parentInfo: { alignItems: 'flex-start' }, // ALIGN LEFT
    parentGreeting: { fontFamily: F.sb, fontSize: 14, color: 'rgba(255,255,255,0.85)', textAlign: 'left' },
    parentName: { fontFamily: F.xb, fontSize: 18, color: GOLDEN, marginLeft: 4 },
    parentGreetingSub: { fontFamily: F.r, fontSize: 11, color: 'rgba(255,255,255,0.7)', marginTop: 4, textAlign: 'left' },

    sectionHeader: { paddingHorizontal: 20, marginBottom: 12 },
    sectionTitle: { fontFamily: F.xb, fontSize: 16, color: VK_TEXT_MAIN, textAlign: 'left' },

    // Grid System
    grid: {
        flexDirection: 'row', flexWrap: 'wrap',
        paddingHorizontal: 16, gap: 8,
        marginBottom: 8,
    },

    // VK Style Cards
    vkCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        borderWidth: 0.5,
        borderColor: 'rgba(0,0,0,0.04)',
        shadowColor: EMERALD_DEEP, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.06, shadowRadius: 10,
        elevation: 2,
    },
    statCard: {
        width: (width - 40) / 2, // 2 columns to perfectly match Parent Dashboard gap of 8 and horizontal padding of 16 (16*2 + 8 = 40)
        padding: 16,
    },

    actionBtn: {
        backgroundColor: EMERALD_DEEP,
        flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
        paddingVertical: 12, borderRadius: 10,
        gap: 8,
    },
    actionBtnTxt: { fontFamily: F.b, fontSize: 14, color: '#fff' },

    // Achievement Section Styles
    achievementHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    achievementTitle: {
        fontFamily: F.xb,
        fontSize: 16,
        color: VK_TEXT_MAIN,
    },
    quoteIconContainer: {
        width: 32,
        height: 32,
        borderRadius: 8,
        backgroundColor: '#ECFDF5',
        justifyContent: 'center',
        alignItems: 'center',
    },
    fullRecordBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F0FDF4',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        gap: 4,
    },
    fullRecordTxt: {
        fontFamily: F.b,
        fontSize: 12,
        color: EMERALD,
    },
    achievementList: {
        gap: 12,
    },
    achievementItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 12,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#F3F4F6',
    },
    avatarContainer: {
        marginRight: 12,
    },
    avatar: {
        width: 44,
        height: 44,
        borderRadius: 8,
    },
    avatarPlaceholder: {
        backgroundColor: '#ECFDF5',
        justifyContent: 'center',
        alignItems: 'center',
    },
    studentDetails: {
        flex: 1,
        alignItems: 'flex-start',
        marginLeft: 12,
    },
    studentName: {
        fontFamily: F.xb,
        fontSize: 14,
        color: VK_TEXT_MAIN,
        marginBottom: 2,
    },
    surahContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    surahName: {
        fontFamily: F.sb,
        fontSize: 12,
        color: EMERALD,
    },
    itemBadges: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    evalBadge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 6,
    },
    evalBadgeTxt: {
        fontFamily: F.b,
        fontSize: 10,
    },
    recordDateSmall: {
        fontFamily: F.r,
        fontSize: 10,
        color: VK_TEXT_SUB,
    },

    // Drawer Styles
    drawer: {
        position: 'absolute', top: 0, bottom: 0, right: 0, width: width * 0.78,
        backgroundColor: WARM_BG, zIndex: 101,
        shadowColor: '#000', shadowOffset: { width: -4, height: 0 }, shadowOpacity: 0.15, shadowRadius: 12, elevation: 12,
    },
    drawerHeader: {
        flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
        padding: 24, paddingTop: 60, borderBottomWidth: 1, borderBottomColor: 'rgba(0,0,0,0.05)',
        backgroundColor: '#fff',
    },
    drawerTitle: { fontFamily: F.xb, fontSize: 20, color: VK_TEXT_MAIN },
    drawerCloseBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#F3F4F6', justifyContent: 'center', alignItems: 'center' },
    drawerScroll: { flex: 1, backgroundColor: WARM_BG },
    drawerSection: { flexDirection: 'row', alignItems: 'center', gap: 16 },
    drawerIconBg: { width: 48, height: 48, borderRadius: 16, backgroundColor: '#ECFDF5', justifyContent: 'center', alignItems: 'center' },
    drawerSectionTitle: { fontFamily: F.r, fontSize: 12, color: VK_TEXT_SUB, textAlign: 'left', marginBottom: 2 },
    drawerSchoolName: { fontFamily: F.b, fontSize: 16, color: VK_TEXT_MAIN, textAlign: 'left', lineHeight: 24 },
    drawerParentName: { fontFamily: F.b, fontSize: 16, color: VK_TEXT_MAIN, textAlign: 'left' },
    drawerParentEmail: { fontFamily: F.r, fontSize: 13, color: VK_TEXT_SUB, flex: 1, textAlign: 'left' },
    drawerDivider: { height: 1, backgroundColor: 'rgba(0,0,0,0.05)', marginVertical: 32 },
    drawerLogoutBtn: {
        flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10,
        padding: 20, paddingBottom: 40, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: 'rgba(0,0,0,0.05)',
    },
    drawerLogoutTxt: { fontFamily: F.b, fontSize: 15, color: '#EF4444' }
})
