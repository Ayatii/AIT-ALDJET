import React, { useState, useEffect, useCallback } from 'react'
import {
    View, Text, StyleSheet, TouchableOpacity, ScrollView,
    Alert, ActivityIndicator, RefreshControl, TextInput, Modal, Image, Dimensions, ImageBackground, Animated, Pressable
} from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { LogOut, Plus, ChevronLeft, FileText, Award, Calendar, CheckCircle2, BookOpen, Clock, User, Hash, MapPin, Phone, Mail, Users, GraduationCap, Star, Link2, Menu, X, School, AtSign } from 'lucide-react-native'
import { C, F, G } from '../lib/globalStyles'
import { supabase } from '../lib/supabase'
import { calculateCompletedAhzab, getHizbProgress, formatHizbRange } from '../lib/quranMapping'
import { subscribeSchoolInfo, SchoolInfo } from '../lib/schoolInfo'

const { width } = Dimensions.get('window')
const CARD_W = (width - 48 - 10) / 2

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
const VK_BORDER = 'rgba(0,0,0,0.05)'

const vkCardStyle = {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 0.5,
    borderColor: 'rgba(0,0,0,0.06)',
    shadowColor: '#064E3B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
}

// --- Date / Eval Helpers ---
const fDate = (d: string | null | undefined) => {
    if (!d) return '-'
    try {
        const str = String(d)
        const datePart = str.split('T')[0]
        const [year, month, day] = datePart.split('-')
        if (year && month && day) return `${parseInt(day)}/${parseInt(month)}/${year}`
        return new Date(str).toLocaleDateString('ar-DZ')
    } catch { return String(d) }
}

const evalLabel = (ev: string) => {
    if (!ev) return '-'
    const e = ev.toLowerCase()
    if (e === 'excellent' || e.includes('ممتاز')) return 'ممتاز'
    if (e === 'very_good' || e.includes('جيد جداً') || e.includes('جيد جدا')) return 'جيد جداً'
    if (e === 'good' || e.includes('جيد')) return 'جيد'
    if (e === 'acceptable' || e.includes('مقبول')) return 'مقبول'
    if (e === 'weak' || e.includes('ضعيف')) return 'ضعيف'
    return ev
}
const evalColor = (ev: string) => {
    const l = evalLabel(ev)
    if (l === 'ممتاز' || l === 'جيد' || l === 'جيد جداً') return { bg: '#DCFCE7', c: '#16A34A' }
    if (l === 'مقبول') return { bg: '#FEF3C7', c: '#D97706' }
    if (l === 'ضعيف') return { bg: '#FEE2E2', c: '#DC2626' }
    return { bg: '#F3F4F6', c: '#6B7280' }
}

export default function ParentDashboard({ navigation }: any) {
    const [user, setUser] = useState<any>(null)
    const [children, setChildren] = useState<any[]>([])
    const [activeChildId, setActiveChildId] = useState<number | null>(null)

    // School Settings
    const [schoolSettings, setSchoolSettings] = useState<SchoolInfo | null>(null)

    useEffect(() => {
        const unsubscribe = subscribeSchoolInfo(setSchoolSettings)
        return () => { unsubscribe() }
    }, [])

    const [loading, setLoading] = useState(true)
    const [dataLoading, setDataLoading] = useState(false)
    const [refreshing, setRefreshing] = useState(false)

    const [showAddModal, setShowAddModal] = useState(false)
    const [linkCode, setLinkCode] = useState('')
    const [addLoading, setAddLoading] = useState(false)

    // Drawer
    const [drawerOpen, setDrawerOpen] = useState(false)
    const drawerWidth = width * 0.78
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

    // Student profile data
    const [hifz, setHifz] = useState<any[]>([])
    const [revSessions, setRevSessions] = useState<any[]>([])
    const [plans, setPlans] = useState<any[]>([])
    const [attendance, setAttendance] = useState<any[]>([])
    const [doneAhzab, setDoneAhzab] = useState<Set<number>>(new Set())

    const [tab, setTab] = useState(0)
    const tabs = ['المعلومات', 'خارطة الأحزاب', 'سجل الحفظ', 'متابعة المراجعة', 'سجل الحضور']

    // 1. Load User & Children
    const loadParentAndChildren = useCallback(async () => {
        try {
            const { data: { user: authUser } } = await supabase.auth.getUser()
            if (!authUser) return
            setUser(authUser)

            const { data: linked } = await supabase.from('students').select('*').eq('parent_id', authUser.id)
            if (linked && linked.length > 0) {
                setChildren(linked)
                if (!activeChildId) setActiveChildId(linked[0].id)
            } else {
                // No linked children found. The user must link via code or admin action.
                setChildren([])
            }
        } catch (e: any) { Alert.alert('خطأ', e.message) }
        finally { setLoading(false); setRefreshing(false) }
    }, [activeChildId])
    useEffect(() => {
        loadParentAndChildren()
    }, [loadParentAndChildren])

    // 2. Load Full Student Profile Data
    const loadChildData = useCallback(async (childId: number) => {
        setDataLoading(true)
        try {
            // Fetch student details with group
            const { data: freshStu } = await supabase.from('students').select('*').eq('id', childId).maybeSingle()
            const { data: sgDataArr } = await supabase
                .from('student_groups')
                .select('group_id, groups(id, name, teacher_id, teachers(name))')
                .eq('student_id', childId)
                .limit(1)
            const sgData = sgDataArr ? sgDataArr[0] : null

            if (freshStu) {
                const groupName = (sgData as any)?.groups?.name || freshStu.group_name || 'بدون مجموعة'
                const teacherName = (sgData as any)?.groups?.teachers?.name || '-'
                const updatedChildren = children.map(c =>
                    c.id === childId ? { ...freshStu, group_name: groupName, teacher_name: teacherName } : c
                )
                setChildren(updatedChildren)
            }

            // Memorization records
            const { data: memData } = await supabase
                .from('memorization').select('*')
                .eq('student_id', childId)
                .or('type.is.null,type.eq.memorization,type.eq.حفظ')
                .order('id', { ascending: false })

            // Reviews
            const { data: revData } = await supabase
                .from('review_sessions').select('*')
                .eq('student_id', childId)
                .order('scheduled_for', { ascending: false })

            // Plans
            const { data: planData } = await supabase
                .from('memorization_plans').select('*')
                .eq('student_id', childId)

            // Attendance
            const { data: attData } = await supabase
                .from('attendance').select('*')
                .eq('student_id', childId)
                .order('date', { ascending: false })

            const normH = (r: any) => ({ ...r, isCompleted: r.is_completed ?? false, toSurah: r.to_surah, toHizb: r.to_hizb, fromAyah: r.from_ayah, toAyah: r.to_ayah })
            const normP = (p: any) => ({ ...p, targetHizb: p.target_hizb, targetToHizb: p.target_to_hizb })

            const h = (memData || []).map(normH)
            const rv = revData || []
            const np = (planData || []).map(normP)

            setHifz(h)
            setRevSessions(rv)
            setPlans(np)
            setAttendance(attData || [])

            // Calculate completed ahzab
            const base = calculateCompletedAhzab(h, np)
            const done = new Set(base)
            for (let i = 1; i <= 60; i++) {
                if (!done.has(i)) {
                    const p = getHizbProgress(i, h)
                    if (p.percentage === 100) done.add(i)
                }
            }
            setDoneAhzab(done)
        } catch (e) { console.error(e) }
        finally { setDataLoading(false) }
    }, [children])

    useEffect(() => { if (activeChildId) { setTab(0); loadChildData(activeChildId) } }, [activeChildId])

    // Realtime listener
    useEffect(() => {
        if (!activeChildId) return
        const channel = supabase.channel(`parent-${activeChildId}`)
        channel
            .on('postgres_changes', { event: '*', schema: 'public', table: 'memorization', filter: `student_id=eq.${activeChildId}` }, () => loadChildData(activeChildId))
            .on('postgres_changes', { event: '*', schema: 'public', table: 'review_sessions', filter: `student_id=eq.${activeChildId}` }, () => loadChildData(activeChildId))
            .on('postgres_changes', { event: '*', schema: 'public', table: 'attendance', filter: `student_id=eq.${activeChildId}` }, () => loadChildData(activeChildId))
            .on('postgres_changes', { event: '*', schema: 'public', table: 'students', filter: `id=eq.${activeChildId}` }, () => loadChildData(activeChildId))
            .subscribe()
        return () => { supabase.removeChannel(channel) }
    }, [activeChildId])

    // --- Actions ---
    const handleAddChild = async () => {
        if (!linkCode.trim()) return
        setAddLoading(true)
        try {
            const { data: { user: authUser } } = await supabase.auth.getUser()
            if (!authUser) throw new Error('Not logged in')
            const { data: student, error: findErr } = await supabase.from('students').select('*').eq('link_code', linkCode.trim().toUpperCase()).single()
            if (findErr || !student) { Alert.alert('خطأ', 'رمز الربط غير صحيح.'); return }

            // Ensure email matches if parent_email or mother_email is set
            const userEmail = authUser.email?.toLowerCase()
            const sParentEmail = student.parent_email?.toLowerCase()
            const sMotherEmail = student.mother_email?.toLowerCase()

            if (sParentEmail || sMotherEmail) {
                if (userEmail !== sParentEmail && userEmail !== sMotherEmail) {
                    Alert.alert('خطأ', 'عذراً، هذا الرمز مخصص لبريد إلكتروني آخر. يرجى التأكد من البريد الإلكتروني المسجل عند الإدارة.')
                    return
                }
            } else {
                // Block linking if no email is set to prevent unauthorized access
                Alert.alert('خطأ', 'لم يتم العثور على بريد إلكتروني مسجل لهذا الطالب في قاعدة بيانات المدرسة. يرجى مراجعة الإدارة لتسجيل بريدك الإلكتروني أولاً قبل عملية الربط.')
                return
            }

            const { error: updateErr } = await supabase.from('students').update({
                parent_id: authUser.id,
                parent_email: student.parent_email || authUser.email
            }).eq('id', student.id)
            if (updateErr) throw updateErr
            Alert.alert('✅ نجاح', `تم ربط ${student.first_name} ${student.last_name} بحسابك`)
            setShowAddModal(false); setLinkCode(''); loadParentAndChildren()
        } catch (e: any) { Alert.alert('خطأ', e.message) }
        finally { setAddLoading(false) }
    }

    const handleLogout = async () => { await supabase.auth.signOut() }

    const activeChild = children.find(c => c.id === activeChildId)
    const photoUrl = activeChild?.photo_url || activeChild?.photo
    const hasValidPhoto = photoUrl && photoUrl.startsWith('http')

    const attRate = attendance.length > 0
        ? Math.round(attendance.filter(a => a.status === 'present' || a.status === 'حاضر').length / attendance.length * 100) : 0

    // Review stats
    const today = new Date().toISOString().split('T')[0]
    const overdueRev = revSessions.filter(r => { const d = (r.scheduled_for || r.date || '').split('T')[0]; return d < today && !r.is_completed && !r.quality })
    const todayRev = revSessions.filter(r => { const d = (r.scheduled_for || r.date || '').split('T')[0]; return d === today && !r.is_completed && !r.quality })
    const upcomingRev = revSessions.filter(r => { const d = (r.scheduled_for || r.date || '').split('T')[0]; return d > today && !r.is_completed && !r.quality })
    const completedRev = revSessions.filter(r => r.is_completed || r.quality)

    if (loading) return (
        <View style={[st.center, { backgroundColor: WARM_BG }]}>
            <ActivityIndicator size="large" color={EMERALD_DEEP} />
        </View>
    )

    return (
        <ImageBackground source={{ uri: ZELLIGE_PATTERN }} style={[st.screen, { backgroundColor: WARM_BG }]} imageStyle={{ resizeMode: 'repeat', opacity: 0.8 }}>
            {/* Header — Minimal Appbar */}
            <LinearGradient colors={[EMERALD_DEEP, EMERALD, TEAL]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={st.header}>
                <ImageBackground source={{ uri: ZELLIGE_PATTERN }} style={StyleSheet.absoluteFill} imageStyle={{ opacity: 0.12, resizeMode: 'repeat' }} />

                {/* Top bar */}
                <View style={st.appbarTop}>
                    <View style={st.logoContainer}>
                        {schoolSettings?.school_logo ? (
                            <Image source={{ uri: schoolSettings.school_logo }} style={st.logoImg} resizeMode="contain" />
                        ) : (
                            <View style={st.logoPlaceholder}><School size={18} color={EMERALD} /></View>
                        )}
                    </View>
                    <View style={{ flex: 1, alignItems: 'flex-start' }}>
                        <Text style={st.schoolName} numberOfLines={1}>{schoolSettings?.school_name || 'مدرسة لتحفيظ القرآن'}</Text>
                        <View style={{ height: 3, width: 40, backgroundColor: GOLDEN, marginTop: 2, borderRadius: 2 }} />
                    </View>
                    <TouchableOpacity style={st.menuBtn} onPress={() => toggleDrawer(true)}>
                        <Menu size={26} color="#fff" />
                    </TouchableOpacity>
                </View>

                {/* Parent Greeting Area */}
                <View style={st.headerTop}>
                    <View style={st.parentInfo}>
                        <Text style={st.parentGreeting}>
                            مرحباً بك <Text style={st.parentName}>{user?.user_metadata?.name || user?.user_metadata?.full_name || 'ولي الأمر'}</Text>
                        </Text>
                        <Text style={st.parentGreetingSub}>في فضاء الأولياء وتتبع الحفظ</Text>
                    </View>
                </View>

                {children.length > 0 && (
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={st.childScroll} contentContainerStyle={{ paddingHorizontal: 16, flexDirection: 'row-reverse' as const, zIndex: 10 }}>
                        <TouchableOpacity style={[st.childTab, { backgroundColor: '#FFFFFF' }]} onPress={() => setShowAddModal(true)}>
                            <Plus size={16} color={EMERALD_DEEP} />
                        </TouchableOpacity>
                        {children.map(child => {
                            const isActive = child.id === activeChildId
                            return (
                                <TouchableOpacity key={child.id} style={[st.childTab, isActive && st.childTabActive]} onPress={() => setActiveChildId(child.id)}>
                                    <Text style={[st.childTabText, isActive && st.childTabTextActive]}>{child.first_name}</Text>
                                </TouchableOpacity>
                            )
                        })}
                    </ScrollView>
                )}
            </LinearGradient>

            {children.length === 0 ? (
                <View style={st.emptyState}>
                    <View style={[st.vkCard, { padding: 30, alignItems: 'center' }]}>
                        <Text style={{ fontSize: 50, marginBottom: 15 }}>👨‍👦</Text>
                        <Text style={{ fontFamily: F.b, fontSize: 18, color: C.text, marginBottom: 8 }}>لا يوجد أبناء مرتبطين</Text>
                        <Text style={{ fontFamily: F.r, fontSize: 14, color: C.sub, textAlign: 'center', marginBottom: 24 }}>
                            يرجى إضافة رمز الربط الخاص بابنك لتتمكن من متابعة مساره القرآني.
                        </Text>
                        <TouchableOpacity style={{ backgroundColor: C.primary, borderRadius: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 12, paddingHorizontal: 20, width: '100%' }} onPress={() => setShowAddModal(true)}>
                            <Plus size={20} color={C.white} style={{ marginRight: 8 }} />
                            <Text style={{ fontFamily: F.b, color: C.white, fontSize: 16 }}>إضافة طالب جديد</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            ) : (
                <ScrollView
                    contentContainerStyle={{ paddingBottom: 100 }}
                    refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); loadParentAndChildren(); if (activeChildId) loadChildData(activeChildId) }} />}
                >
                    {dataLoading ? (
                        <ActivityIndicator style={{ marginTop: 50 }} size="large" color={C.primary} />
                    ) : (
                        <>
                            {/* Student Profile Header */}
                            <View style={st.profileHeader}>
                                {/* Avatar overlapping the top edge of the card */}
                                <View style={st.profileAvatarContainer}>
                                    <View style={st.profileRing}>
                                        {hasValidPhoto
                                            ? <Image source={{ uri: photoUrl }} style={st.profileAvatar} resizeMode="cover" />
                                            : <View style={st.profileAvatarPH}><Text style={st.profileAvatarTxt}>{(activeChild?.first_name || '')[0]}{(activeChild?.last_name || '')[0]}</Text></View>}
                                    </View>
                                </View>

                                {/* Profil details placed below avatar */}
                                <View style={st.profileDetails}>
                                    <Text style={st.profileName}>{activeChild?.first_name} {activeChild?.last_name}</Text>
                                    <View style={st.profileGroupBadge}>
                                        <Text style={st.profileGroupTxt}>{activeChild?.group_name || 'بدون مجموعة'}</Text>
                                    </View>
                                </View>
                            </View>

                            {/* Stats Row */}
                            <View style={st.statsRow}>
                                <StatCard label="سجلات الحفظ" value={String(hifz.length)} icon="📖" color="#10B981" />
                                <StatCard label="المراجعات" value={String(revSessions.length)} icon="🔄" color="#6366F1" />
                                <StatCard label="نسبة الحضور" value={`${attRate}%`} icon="✅" color="#F59E0B" />
                                <StatCard label="الأحزاب المكتملة" value={`${doneAhzab.size}/60`} icon="🏆" color="#EF4444" />
                            </View>

                            {/* Tabs */}
                            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 16 }} contentContainerStyle={{ paddingHorizontal: 16, gap: 8, flexDirection: 'row' }}>
                                {tabs.map((t, i) => (
                                    <TouchableOpacity key={i} onPress={() => setTab(i)} style={[st.tabBtn, tab === i && st.tabBtnActive]}>
                                        <Text style={[st.tabBtnTxt, tab === i && st.tabBtnTxtActive]}>{t}</Text>
                                    </TouchableOpacity>
                                ))}
                            </ScrollView>

                            {/* Tab Content */}
                            <View style={{ paddingHorizontal: 16, marginTop: 16 }}>
                                {tab === 0 && <InfoTab stu={activeChild} />}
                                {tab === 1 && <HizbMap hifz={hifz} done={doneAhzab} />}
                                {tab === 2 && <HifzTab data={hifz} />}
                                {tab === 3 && <RevTab overdue={overdueRev} todayRev={todayRev} upcoming={upcomingRev} completed={completedRev} />}
                                {tab === 4 && <AttTab data={attendance} />}
                            </View>
                        </>
                    )}
                </ScrollView>
            )}

            {/* Add Child Modal */}
            <Modal visible={showAddModal} transparent animationType="fade">
                <View style={st.modalOverlay}>
                    <View style={[st.vkCard, st.modalCard]}>
                        <View style={st.modalIconBox}><Plus size={32} color={EMERALD_DEEP} /></View>
                        <Text style={st.modalTitle}>إضافة طالب جديد</Text>
                        <Text style={st.modalSub}>أدخل رمز الربط المزود من طرف إدارة المدرسة</Text>
                        <TextInput
                            style={st.modalInput}
                            value={linkCode}
                            onChangeText={setLinkCode}
                            placeholder="A1B2C3D4"
                            placeholderTextColor={C.sub}
                            textAlign="center"
                            autoCapitalize="characters"
                        />
                        <View style={st.modalBtns}>
                            <TouchableOpacity style={st.modalCancel} onPress={() => setShowAddModal(false)}>
                                <Text style={st.modalCancelTxt}>إلغاء</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={[st.modalConfirm, { backgroundColor: EMERALD_DEEP }]} onPress={handleAddChild} disabled={addLoading}>
                                {addLoading ? <ActivityIndicator color="#fff" size="small" /> : <Text style={st.modalConfirmTxt}>تحقق وربط</Text>}
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>

            {/* Custom Drawer Overlay */}
            {drawerOpen && (
                <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(0,0,0,0.5)', opacity: overlayAnim, zIndex: 100 }]}>
                    <Pressable style={StyleSheet.absoluteFill} onPress={() => toggleDrawer(false)} />
                </Animated.View>
            )}

            {/* Custom Drawer Panel */}
            {drawerOpen && (
                <Animated.View style={[st.drawer, { transform: [{ translateX: drawerAnim }] }]}>
                    <View style={st.drawerHeader}>
                        <Text style={st.drawerTitle}>القائمة</Text>
                        <TouchableOpacity onPress={() => toggleDrawer(false)} style={st.drawerCloseBtn}>
                            <X size={26} color={VK_TEXT_MAIN} />
                        </TouchableOpacity>
                    </View>

                    <ScrollView style={st.drawerScroll} contentContainerStyle={{ padding: 24, paddingBottom: 60 }} showsVerticalScrollIndicator={false}>
                        {/* School Section */}
                        <View style={st.drawerSection}>
                            <View style={st.drawerIconBg}><School size={22} color={EMERALD_DEEP} /></View>
                            <View style={{ flex: 1 }}>
                                <Text style={st.drawerSectionTitle}>المدرسة</Text>
                                <Text style={st.drawerSchoolName} numberOfLines={2}>{schoolSettings?.school_name || 'مدرسة لتحفيظ القرآن'}</Text>
                            </View>
                        </View>

                        {/* Parent Section */}
                        <View style={[st.drawerSection, { marginTop: 32 }]}>
                            <View style={st.drawerIconBg}><User size={22} color={EMERALD_DEEP} /></View>
                            <View style={{ flex: 1 }}>
                                <Text style={st.drawerSectionTitle}>الحساب</Text>
                                <Text style={st.drawerParentName} numberOfLines={1}>{user?.user_metadata?.name || user?.user_metadata?.full_name || 'ولي الأمر'}</Text>
                                <View style={{ flexDirection: 'row-reverse', alignItems: 'center', marginTop: 4 }}>
                                    <AtSign size={12} color={VK_TEXT_SUB} />
                                    <Text style={st.drawerParentEmail} numberOfLines={1}> {user?.email}</Text>
                                </View>
                            </View>
                        </View>

                        <View style={st.drawerDivider} />
                    </ScrollView>

                    {/* Logout Button */}
                    <TouchableOpacity style={st.drawerLogoutBtn} onPress={() => { toggleDrawer(false); handleLogout(); }}>
                        <LogOut size={22} color="#EF4444" style={{ transform: [{ scaleX: -1 }] }} />
                        <Text style={st.drawerLogoutTxt}>تسجيل الخروج</Text>
                    </TouchableOpacity>
                </Animated.View>
            )}
        </ImageBackground>
    )
}

/* ─── Stat Card ─── */
function StatCard({ label, value, icon, color }: any) {
    const iconBgMap: Record<string, string> = { '#10B981': '#D1FAE5', '#6366F1': '#E0E7FF', '#F59E0B': '#FEF3C7', '#EF4444': '#FEE2E2' }
    const iconBg = iconBgMap[color] || '#F3F4F6'
    return (
        <View style={[st.statCard, { borderLeftColor: color, borderLeftWidth: 3 }]}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text style={{ fontSize: 22, fontFamily: F.xb, color: VK_TEXT_MAIN }}>{value}</Text>
                <View style={{ width: 34, height: 34, borderRadius: 10, backgroundColor: iconBg, justifyContent: 'center', alignItems: 'center' }}>
                    <Text style={{ fontSize: 17 }}>{icon}</Text>
                </View>
            </View>
            <Text style={{ fontSize: 10, fontFamily: F.sb, color: VK_TEXT_SUB, marginTop: 4, textAlign: 'right' }}>{label}</Text>
        </View>
    )
}

/* ─── InfoTab ─── */
function InfoTab({ stu }: any) {
    if (!stu) return null
    const items = [
        { Icon: Hash, lb: 'رقم التعريف', v: stu.uid || '-', c: '#6366F1', bg: '#EEF2FF', isCode: false },
        { Icon: User, lb: 'الاسم الكامل', v: `${stu.first_name} ${stu.last_name}`, c: '#047857', bg: '#ECFDF5' },
        { Icon: Calendar, lb: 'تاريخ الميلاد', v: fDate(stu.birth_date), c: '#0D9488', bg: '#F0FDFA' },
        { Icon: Calendar, lb: 'تاريخ التسجيل', v: fDate(stu.enrolled_at), c: '#0D9488', bg: '#F0FDFA' },
        { Icon: MapPin, lb: 'العنوان', v: stu.address || '-', c: '#F59E0B', bg: '#FEF3C7' },
        { Icon: User, lb: 'اسم الوصي', v: stu.guardian && String(stu.guardian) !== '0' ? stu.guardian : '-', c: '#8B5CF6', bg: '#F3F0FF' },
        { Icon: Phone, lb: 'رقم الهاتف', v: stu.phone || '-', c: '#3B82F6', bg: '#EFF6FF' },
        { Icon: Mail, lb: 'بريد حساب الولي', v: stu.parent_email || '-', c: '#EC4899', bg: '#FCE7F3' },
        { Icon: Link2, lb: 'رمز ربط ولي الأمر', v: stu.link_code || 'غير متوفر', c: '#065F46', bg: '#D1FAE5', isCode: true },
        { Icon: Users, lb: 'الفوج', v: stu.group_name || 'بدون مجموعة', c: '#047857', bg: '#ECFDF5' },
        { Icon: GraduationCap, lb: 'الشيخ', v: stu.teacher_name || 'غير متوفر', c: '#0D9488', bg: '#F0FDFA' },
        { Icon: Star, lb: 'مجموع النقاط', v: String(stu.total_points ?? 0), c: '#F59E0B', bg: '#FEF3C7' },
    ]
    return (
        <View style={st.card}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 14, gap: 10 }}>
                <View style={{ width: 32, height: 32, borderRadius: 10, backgroundColor: '#ECFDF5', justifyContent: 'center', alignItems: 'center' }}>
                    <User size={16} color={EMERALD_DEEP} />
                </View>
                <Text style={{ fontSize: 16, fontFamily: F.xb, color: VK_TEXT_MAIN }}>المعلومات الشخصية</Text>
            </View>
            {items.map((item, i) => (
                <View key={i} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8, borderBottomWidth: i < items.length - 1 ? 1 : 0, borderBottomColor: '#F1F5F9' }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1, gap: 10 }}>
                        <View style={{ width: 28, height: 28, borderRadius: 8, backgroundColor: item.bg, justifyContent: 'center', alignItems: 'center' }}>
                            <item.Icon size={14} color={item.c} />
                        </View>
                        <Text style={{ fontSize: 12, fontFamily: F.sb, color: VK_TEXT_SUB }}>{item.lb}</Text>
                    </View>
                    <View style={{ flex: 1.5, alignItems: 'flex-start' }}>
                        {item.isCode && item.v !== 'غير متوفر' && item.v !== '-' ? (
                            <View style={{ backgroundColor: '#D1FAE5', borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4, borderWidth: 0.5, borderColor: '#6EE7B7' }}>
                                <Text style={{ fontSize: 13, fontFamily: F.xb, color: '#064E3B', letterSpacing: 2 }}>{item.v}</Text>
                            </View>
                        ) : (
                            <Text style={{ fontSize: 13, fontFamily: F.b, color: VK_TEXT_MAIN, textAlign: 'left' }}>{item.v}</Text>
                        )}
                    </View>
                </View>
            ))}
        </View>
    )
}

/* ─── HizbMap ─── */
function HizbMap({ hifz, done }: { hifz: any[]; done: Set<number> }) {
    const cnt = done.size
    const pct = Math.round((cnt / 60) * 100)
    return (
        <View>
            <View style={st.hizbBanner}>
                <View style={{ flex: 1, alignItems: 'flex-end', marginLeft: 16 }}>
                    <Text style={{ color: '#fff', fontSize: 13, fontFamily: F.sb }}>إجمالي تقدم حفظ القرآن الكريم</Text>
                    <Text style={{ color: '#fff', fontSize: 32, fontFamily: F.xb, marginTop: 4 }}>
                        {cnt}<Text style={{ color: 'rgba(255,255,255,0.7)', fontSize: 16, fontFamily: F.b }}> / 60 حزب</Text>
                    </Text>
                </View>
                <View style={st.hizbCircle}>
                    <Text style={{ color: '#fff', fontFamily: F.xb, fontSize: 16 }}>{pct}%</Text>
                </View>
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <Text style={{ fontSize: 16, fontFamily: F.b, color: '#111' }}>خارطة الأحزاب</Text>
                <View style={{ flexDirection: 'row', gap: 12 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                        <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: '#22C55E' }} />
                        <Text style={{ fontSize: 11, fontFamily: F.r, color: '#6B7280' }}>مكتمل ({cnt})</Text>
                    </View>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                        <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: '#D1D5DB' }} />
                        <Text style={{ fontSize: 11, fontFamily: F.r, color: '#6B7280' }}>لم يكتمل ({60 - cnt})</Text>
                    </View>
                </View>
            </View>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
                {Array.from({ length: 60 }, (_, i) => i + 1).map(n => {
                    const p = getHizbProgress(n, hifz)
                    const d = done.has(n) || p.percentage === 100
                    const started = p.percentage > 0
                    return (
                        <View key={n} style={[st.hizbCard, d && { borderColor: '#DCFCE7' }]}>
                            {d && <View style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: 4, backgroundColor: '#22C55E' }} />}
                            {started && !d && (
                                <View style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 3, backgroundColor: 'rgba(16,185,129,0.1)' }}>
                                    <View style={{ height: '100%', width: `${p.percentage}%`, backgroundColor: '#10B981', borderRadius: 2 }} />
                                </View>
                            )}
                            <View style={{ padding: 8, minHeight: 60 }}>
                                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <Text style={{ fontSize: 13, fontFamily: F.b, color: d ? '#15803D' : '#1F2937' }}>الحزب {n}</Text>
                                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                                        <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: d ? '#22C55E' : started ? '#F97316' : '#D1D5DB' }} />
                                        {started && p.totalAyahs > 0 && <Text style={{ fontSize: 9, fontFamily: F.b, color: d ? '#10B981' : '#EA580C' }}>{p.memorizedAyahs}/{p.totalAyahs} آية</Text>}
                                    </View>
                                </View>
                                <Text style={{ fontSize: 9, fontFamily: F.r, color: '#9CA3AF', textAlign: 'right', marginTop: 4, lineHeight: 14 }} numberOfLines={2}>{formatHizbRange(n)}</Text>
                            </View>
                        </View>
                    )
                })}
            </View>
        </View>
    )
}

/* ─── HifzTab ─── */
function HifzTab({ data }: { data: any[] }) {
    if (!data.length) return <View style={st.empty}><Text style={st.emptyTxt}>لا يوجد سجلات حفظ</Text></View>
    const amounts = (item: any) => {
        const parts: string[] = []
        if (item.hizb) {
            const hizbStr = String(item.hizb)
            const hizbLabel = hizbStr.includes('حزب') || hizbStr.includes('الحزب') ? hizbStr : `حزب ${hizbStr}`
            const toHizbPart = item.to_hizb && item.to_hizb !== item.hizb ? ' – ' + item.to_hizb : ''
            parts.push(`${hizbLabel}${toHizbPart}`)
        }
        if (item.surah) {
            let t = item.surah
            if (item.from_ayah) t += ` (${item.from_ayah}`
            if (item.to_ayah) t += `–${item.to_ayah})`
            else if (item.from_ayah) t += ')'
            if (item.to_surah && item.to_surah !== item.surah) t += ` → ${item.to_surah}`
            parts.push(t)
        }
        if (item.pages) parts.push(`${item.pages} صفحة`)
        return parts.length ? parts : ['-']
    }
    return (
        <View style={st.card}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                <View style={{ width: 4, height: 20, borderRadius: 2, backgroundColor: '#10B981' }} />
                <Text style={{ fontSize: 16, fontFamily: F.b, color: '#111' }}>سجل الحفظ ({data.length} سجل)</Text>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={true}>
                <View style={{ minWidth: 620 }}>
                    <View style={st.tHead}>
                        <Text style={[st.th, { width: 30 }]}>#</Text>
                        <Text style={[st.th, { width: 80 }]}>التاريخ</Text>
                        <Text style={[st.th, { width: 180 }]}>المقدار المحفوظ</Text>
                        <Text style={[st.th, { width: 70 }]}>التقييم</Text>
                        <Text style={[st.th, { width: 70 }]}>الحالة</Text>
                        <Text style={[st.th, { width: 140 }]}>ملاحظات</Text>
                    </View>
                    {data.map((item, index) => {
                        let isCompleted = item.is_completed === true || item.is_completed === 1
                        let pct = 0
                        if (!isCompleted && item.hizb) {
                            const match = String(item.hizb).match(/\d+/)
                            if (match) {
                                const hizbNum = parseInt(match[0])
                                const progress = getHizbProgress(hizbNum, data)
                                if (progress.percentage >= 100 || progress.isFullyCompleted) isCompleted = true
                                else if (progress.percentage > 0) pct = progress.percentage
                            }
                        }
                        if (isCompleted) pct = 100
                        else if (pct === 0 && item.pages) { pct = Math.min(99, Math.round((item.pages / 20) * 100)); if (pct >= 100) isCompleted = true }
                        const stB = isCompleted ? { t: 'مكتمل', sub: null, bg: '#DBEAFE', c: '#2563EB' } : { t: 'جاري', sub: pct > 0 ? `${pct}%` : null, bg: '#FEF3C7', c: '#D97706' }
                        const ev = evalColor(item.evaluation || '')
                        const am = amounts(item)
                        return (
                            <View key={item.id || index} style={[st.tRow, index % 2 === 0 && { backgroundColor: '#FAFAFA' }]}>
                                <Text style={[st.tdTxt, { width: 30, fontFamily: F.sb }]}>{index + 1}</Text>
                                <Text style={[st.tdTxt, { width: 80 }]}>{fDate(item.date || item.created_at)}</Text>
                                <View style={[st.tdC, { width: 180 }]}>
                                    {am.map((a, j) => <View key={j} style={st.amBadge}><Text style={st.amTxt}>{a}</Text></View>)}
                                </View>
                                <View style={[st.tdC, { width: 70 }]}>
                                    {item.evaluation ? <View style={[st.badge, { backgroundColor: ev.bg }]}><Text style={[st.bdgTxt, { color: ev.c }]}>{evalLabel(item.evaluation)}</Text></View> : <Text style={st.tdTxt}>-</Text>}
                                </View>
                                <View style={[st.tdC, { width: 70 }]}>
                                    <View style={[st.badge, { backgroundColor: stB.bg, alignItems: 'center' }]}>
                                        <Text style={[st.bdgTxt, { color: stB.c }]}>{stB.t}</Text>
                                        {stB.sub ? <Text style={{ fontSize: 9, fontFamily: F.xb, color: stB.c }}>{stB.sub}</Text> : null}
                                    </View>
                                </View>
                                <Text style={[st.tdTxt, { width: 140, textAlign: 'right' }]}>{item.notes || '-'}</Text>
                            </View>
                        )
                    })}
                </View>
            </ScrollView>
        </View>
    )
}

/* ─── RevTab ─── */
function RevTab({ overdue, todayRev, upcoming, completed }: { overdue: any[], todayRev: any[], upcoming: any[], completed: any[] }) {
    const stats = [
        { lb: 'متأخرة', v: overdue.length, ic: '⚠️', c: '#EF4444', bg: '#FEE2E2' },
        { lb: 'اليوم', v: todayRev.length, ic: '🕐', c: '#F59E0B', bg: '#FEF3C7' },
        { lb: 'قادمة', v: upcoming.length, ic: '📅', c: '#3B82F6', bg: '#DBEAFE' },
        { lb: 'مكتملة', v: completed.length, ic: '✅', c: '#10B981', bg: '#DCFCE7' },
    ]
    const qualityLabel = (q: number | null) => { if (!q) return '-'; if (q >= 5) return 'ممتاز'; if (q >= 4) return 'جيد جداً'; if (q >= 3) return 'جيد'; if (q >= 2) return 'مقبول'; return 'ضعيف' }
    const renderRevRow = (item: any, i: number) => (
        <View key={item.id || i} style={[st.tRow, i % 2 === 0 && { backgroundColor: '#FAFAFA' }]}>
            <Text style={[st.tdTxt, { flex: 0.3, fontFamily: F.sb }]}>{String(i + 1).padStart(2, '0')}</Text>
            <Text style={[st.tdTxt, { flex: 0.9 }]}>{fDate(item.scheduled_for || item.date)}</Text>
            <View style={[st.tdC, { flex: 0.9 }]}>
                <View style={st.amBadge}><Text style={st.amTxt} numberOfLines={1}>{item.surah || '-'}</Text></View>
                {item.hizb ? <View style={st.amBadge}><Text style={st.amTxt}>حزب {item.hizb}</Text></View> : null}
            </View>
            <View style={[st.tdC, { flex: 0.8 }]}>
                {item.quality ? <Text style={{ fontSize: 10, fontFamily: F.b, color: '#F59E0B', textAlign: 'center' }}>{'★'.repeat(item.quality)} {qualityLabel(item.quality)}</Text> : <Text style={st.tdTxt}>-</Text>}
            </View>
            <Text style={[st.tdTxt, { flex: 0.9, fontFamily: F.r }]} numberOfLines={1}>{item.notes || '-'}</Text>
        </View>
    )

    const RevSection = ({ title, data, color }: { title: string, data: any[], color: string }) => {
        if (!data.length) return null
        return (
            <View style={[st.card, { marginBottom: 12 }]}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                    <View style={{ width: 4, height: 20, borderRadius: 2, backgroundColor: color }} />
                    <Text style={{ fontSize: 15, fontFamily: F.b, color: '#111' }}>{title} ({data.length})</Text>
                </View>
                <View style={st.tHead}>
                    <Text style={[st.th, { flex: 0.3 }]}>#</Text>
                    <Text style={[st.th, { flex: 0.9 }]}>التاريخ</Text>
                    <Text style={[st.th, { flex: 0.9 }]}>المقدار</Text>
                    <Text style={[st.th, { flex: 0.8 }]}>الجودة</Text>
                    <Text style={[st.th, { flex: 0.9 }]}>ملاحظات</Text>
                </View>
                {data.map(renderRevRow)}
            </View>
        )
    }

    const total = overdue.length + todayRev.length + upcoming.length + completed.length
    return (
        <View>
            <View style={{ flexDirection: 'row', gap: 8, marginBottom: 16 }}>
                {stats.map((s, i) => (
                    <View key={i} style={[st.rCard, { borderTopColor: s.c, borderTopWidth: 3 }]}>
                        <Text style={{ fontSize: 22, fontFamily: F.xb, color: s.c, textAlign: 'center' }}>{s.v}</Text>
                        <View style={{ width: 38, height: 38, borderRadius: 12, backgroundColor: s.bg, justifyContent: 'center', alignItems: 'center', marginVertical: 8 }}>
                            <Text style={{ fontSize: 18 }}>{s.ic}</Text>
                        </View>
                        <Text style={{ fontSize: 10, fontFamily: F.sb, color: VK_TEXT_SUB, textAlign: 'center' }} numberOfLines={2}>{s.lb}</Text>
                    </View>
                ))}
            </View>
            {total === 0
                ? <View style={st.empty}><Text style={{ fontSize: 32, marginBottom: 8 }}>🔄</Text><Text style={st.emptyTxt}>لا توجد مراجعات مجدولة</Text></View>
                : <>
                    <RevSection title="مراجعات متأخرة" data={overdue} color="#EF4444" />
                    <RevSection title="مراجعات اليوم" data={todayRev} color="#F59E0B" />
                    <RevSection title="مراجعات قادمة" data={upcoming} color="#3B82F6" />
                    <RevSection title="مراجعات مكتملة" data={completed} color="#10B981" />
                </>
            }
        </View>
    )
}

/* ─── AttTab ─── */
function AttTab({ data }: { data: any[] }) {
    if (!data.length) return (
        <View style={st.card}><View style={st.empty}>
            <Text style={{ fontSize: 32, marginBottom: 8 }}>📋</Text>
            <Text style={st.emptyTxt}>لا يوجد سجلات حضور</Text>
        </View></View>
    )
    const present = data.filter(a => a.status === 'present' || a.status === 'حاضر').length
    const absent = data.filter(a => a.status === 'absent' || a.status === 'غائب').length
    const rate = data.length ? Math.round(present / data.length * 100) : 0
    return (
        <View style={st.card}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                <View style={{ width: 4, height: 22, borderRadius: 2, backgroundColor: '#10B981' }} />
                <Text style={{ fontSize: 16, fontFamily: F.b, color: VK_TEXT_MAIN }}>سجل الحضور</Text>
            </View>
            <View style={{ flexDirection: 'row', gap: 10, marginBottom: 14 }}>
                <View style={{ flex: 1, backgroundColor: '#D1FAE5', borderRadius: 14, padding: 12, alignItems: 'center' }}>
                    <Text style={{ fontSize: 22, fontFamily: F.xb, color: '#059669' }}>{present}</Text>
                    <Text style={{ fontSize: 11, fontFamily: F.sb, color: '#059669', marginTop: 2 }}>حاضر</Text>
                </View>
                <View style={{ flex: 1, backgroundColor: '#FEE2E2', borderRadius: 14, padding: 12, alignItems: 'center' }}>
                    <Text style={{ fontSize: 22, fontFamily: F.xb, color: '#DC2626' }}>{absent}</Text>
                    <Text style={{ fontSize: 11, fontFamily: F.sb, color: '#DC2626', marginTop: 2 }}>غائب</Text>
                </View>
                <View style={{ flex: 1, backgroundColor: '#DBEAFE', borderRadius: 14, padding: 12, alignItems: 'center' }}>
                    <Text style={{ fontSize: 22, fontFamily: F.xb, color: '#2563EB' }}>{rate}%</Text>
                    <Text style={{ fontSize: 11, fontFamily: F.sb, color: '#2563EB', marginTop: 2 }}>نسبة الحضور</Text>
                </View>
            </View>
            <View style={st.tHead}>
                <Text style={[st.th, { flex: 0.3 }]}>#</Text>
                <Text style={[st.th, { flex: 1.2 }]}>التاريخ</Text>
                <Text style={[st.th, { flex: 0.8 }]}>الحالة</Text>
                <Text style={[st.th, { flex: 1.2 }]}>السبب</Text>
            </View>
            {data.map((item, i) => {
                const p = item.status === 'present' || item.status === 'حاضر'
                return (
                    <View key={item.id || i} style={[st.tRow, i % 2 === 0 && { backgroundColor: '#FAFAFA' }]}>
                        <Text style={[st.tdTxt, { flex: 0.3, fontFamily: F.sb }]}>{i + 1}</Text>
                        <Text style={[st.tdTxt, { flex: 1.2 }]}>{fDate(item.date)}</Text>
                        <View style={[st.tdC, { flex: 0.8 }]}>
                            <View style={[st.badge, { backgroundColor: p ? '#DCFCE7' : '#FEE2E2' }]}>
                                <Text style={[st.bdgTxt, { color: p ? '#16A34A' : '#DC2626' }]}>{p ? 'حاضر' : 'غائب'}</Text>
                            </View>
                        </View>
                        <Text style={[st.tdTxt, { flex: 1.2 }]}>{item.reason || '-'}</Text>
                    </View>
                )
            })}
        </View>
    )
}

/* ─── Styles ─── */
const st = StyleSheet.create({
    screen: { flex: 1 },
    center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    header: { paddingTop: 40, paddingBottom: 14, borderBottomLeftRadius: 28, borderBottomRightRadius: 28, shadowColor: EMERALD_DEEP, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.2, shadowRadius: 16, elevation: 10, overflow: 'hidden' },
    appbarTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginBottom: 12, zIndex: 10, paddingTop: 6 },
    menuBtn: { padding: 4 },
    schoolName: { fontFamily: 'ArefRuqaa_700Bold', fontSize: 20, color: '#FFFFFF', textAlign: 'left' },
    headerTop: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, marginBottom: 18, zIndex: 10 },
    parentInfo: { alignItems: 'flex-start' },
    parentGreeting: { fontFamily: F.sb, fontSize: 16, color: '#FFFFFF', textAlign: 'right' },
    parentName: { fontFamily: F.xb, fontSize: 16, color: '#FCD34D' },
    parentGreetingSub: { fontFamily: F.sb, fontSize: 13, color: 'rgba(255,255,255,0.85)', marginTop: 4, textAlign: 'right' },
    childScroll: { flexGrow: 0 },
    childTab: { paddingHorizontal: 16, paddingVertical: 7, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.15)', marginLeft: 6, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
    childTabActive: { backgroundColor: '#FFFFFF', borderColor: 'transparent', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 2 },
    childTabText: { fontFamily: F.sb, fontSize: 12, color: 'rgba(255,255,255,0.9)' },
    childTabTextActive: { color: EMERALD_DEEP, fontFamily: F.xb },
    emptyState: { flex: 1, padding: 20, justifyContent: 'center' },
    vkCard: { ...vkCardStyle, padding: 16 },

    // Profile Header — premium glassmorphic card matching screenshot
    profileHeader: { marginHorizontal: 20, marginTop: 16, borderRadius: 20, backgroundColor: '#FFFFFF', paddingVertical: 16, paddingHorizontal: 16, elevation: 6, shadowColor: EMERALD_DEEP, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.08, shadowRadius: 12, marginBottom: 16, borderWidth: 1, borderColor: '#F3F4F6', flexDirection: 'row', alignItems: 'center' },
    profileAvatarContainer: { alignItems: 'center', marginRight: 16 }, // Inside the card, aligned left
    profileRing: { width: 76, height: 76, borderRadius: 38, borderWidth: 2, borderColor: EMERALD_DEEP, padding: 2, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFFFFF', shadowColor: EMERALD_DEEP, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 2 },
    profileAvatar: { width: '100%', height: '100%', borderRadius: 36 },
    profileAvatarPH: { width: '100%', height: '100%', borderRadius: 36, backgroundColor: '#ECFDF5', justifyContent: 'center', alignItems: 'center' },
    profileAvatarTxt: { fontSize: 26, fontFamily: F.xb, color: EMERALD_DEEP },
    profileDetails: { alignItems: 'flex-start', flex: 1 },
    profileName: { fontSize: 18, fontFamily: F.xb, color: '#111827', textAlign: 'left', marginBottom: 6 },
    profileGroupBadge: { backgroundColor: '#F8FAFC', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 8, marginBottom: 6 },
    profileGroupTxt: { fontSize: 12, fontFamily: F.sb, color: '#475569', textAlign: 'center' },
    profileUidBadge: { backgroundColor: '#ECFDF5', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 8 },
    profileUidTxt: { fontSize: 12, fontFamily: F.xb, color: '#059669', letterSpacing: 0.5 },

    // Stats — compact vibrant tiles
    statsRow: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 16, gap: 8 },
    logoContainer: {
        width: 40, height: 40,
        justifyContent: 'center', alignItems: 'center', marginRight: 12,
    },
    logoImg: { width: 40, height: 40, borderRadius: 8 },
    logoPlaceholder: { width: 28, height: 28, justifyContent: 'center', alignItems: 'center' },
    statCard: { width: (width - 40) / 2, backgroundColor: '#fff', borderRadius: 14, padding: 12, elevation: 2, borderWidth: 0.5, borderColor: 'rgba(0,0,0,0.04)', shadowColor: EMERALD_DEEP, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 6 },

    // Tabs — modern pills
    tabBtn: { paddingHorizontal: 18, paddingVertical: 10, borderRadius: 20, backgroundColor: '#fff', borderWidth: 1, borderColor: 'rgba(0,0,0,0.06)' },
    tabBtnActive: { backgroundColor: EMERALD_DEEP, borderColor: EMERALD_DEEP, shadowColor: EMERALD_DEEP, shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.25, shadowRadius: 6, elevation: 3 },
    tabBtnTxt: { fontSize: 12, fontFamily: F.sb, color: VK_TEXT_SUB },
    tabBtnTxtActive: { color: '#fff', fontFamily: F.b },

    // Card & Table — premium
    card: { backgroundColor: '#fff', borderRadius: 18, padding: 18, marginBottom: 14, elevation: 3, borderWidth: 0.5, borderColor: 'rgba(0,0,0,0.04)', shadowColor: EMERALD_DEEP, shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.06, shadowRadius: 10 },
    tHead: { flexDirection: 'row', alignItems: 'center', backgroundColor: EMERALD_DEEP, borderRadius: 10, paddingVertical: 12, paddingHorizontal: 10, marginTop: 4, marginBottom: 4 },
    th: { fontSize: 10, fontFamily: F.b, color: '#fff', textAlign: 'center' },
    tRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 13, paddingHorizontal: 10, borderBottomWidth: 1, borderBottomColor: '#F1F5F9' },
    tdC: { alignItems: 'center', justifyContent: 'center' },
    tdTxt: { fontSize: 11, fontFamily: F.r, color: '#374151', textAlign: 'center' },
    badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 },
    bdgTxt: { fontSize: 10, fontFamily: F.b, textAlign: 'center' },
    amBadge: { backgroundColor: '#F0FDF4', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10, marginVertical: 1, borderWidth: 0.5, borderColor: '#D1FAE5' },
    amTxt: { fontSize: 10, fontFamily: F.sb, color: '#065F46', textAlign: 'center' },
    rCard: { flex: 1, backgroundColor: '#fff', borderRadius: 14, padding: 12, alignItems: 'center', elevation: 2, borderWidth: 0.5, borderColor: 'rgba(0,0,0,0.04)', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 6 },

    // Hizb Map
    hizbBanner: { flexDirection: 'row', alignItems: 'center', padding: 22, borderRadius: 18, marginBottom: 16, backgroundColor: EMERALD_DEEP, shadowColor: EMERALD_DEEP, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 10, elevation: 4 },
    hizbCircle: { width: 72, height: 72, borderRadius: 36, borderWidth: 5, borderColor: 'rgba(255,255,255,0.3)', justifyContent: 'center', alignItems: 'center' },
    hizbCard: { width: CARD_W, backgroundColor: '#fff', borderRadius: 12, overflow: 'hidden', borderWidth: 0.5, borderColor: '#E5E7EB', elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 4 },

    empty: { alignItems: 'center', paddingVertical: 44 },
    emptyTxt: { fontSize: 15, fontFamily: F.r, color: '#94A3B8', textAlign: 'center' },

    // Modal
    modalOverlay: { flex: 1, backgroundColor: 'rgba(6, 78, 59, 0.45)', justifyContent: 'center', alignItems: 'center', padding: 20 },
    modalCard: { backgroundColor: WARM_BG, borderRadius: 20, padding: 24, width: '100%', maxWidth: 400, alignItems: 'center', shadowColor: EMERALD_DEEP, shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.15, shadowRadius: 30, elevation: 10 },
    modalIconBox: { width: 64, height: 64, borderRadius: 32, backgroundColor: '#D1FAE5', justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
    modalTitle: { fontFamily: F.xb, fontSize: 22, color: EMERALD_DEEP, marginBottom: 6 },
    modalSub: { fontFamily: F.sb, fontSize: 13, color: VK_TEXT_SUB, textAlign: 'center', marginBottom: 24, lineHeight: 20 },
    modalInput: { width: '100%', height: 50, backgroundColor: '#FFFFFF', borderRadius: 12, fontSize: 16, fontFamily: F.b, color: EMERALD_DEEP, marginBottom: 24, borderWidth: 1, borderColor: '#A7F3D0', elevation: 1 },
    modalBtns: { flexDirection: 'row-reverse', width: '100%', gap: 12 },
    modalCancel: { flex: 1, height: 48, borderRadius: 14, backgroundColor: '#F3F4F6', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: 'rgba(0,0,0,0.05)' },
    modalCancelTxt: { fontFamily: F.b, fontSize: 15, color: VK_TEXT_SUB },
    modalConfirm: { flex: 1, height: 48, borderRadius: 14, justifyContent: 'center', alignItems: 'center', shadowColor: EMERALD_DEEP, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8, elevation: 3 },
    modalConfirmTxt: { fontFamily: F.b, fontSize: 15, color: '#FFFFFF' },

    // Drawer Styles
    drawer: { position: 'absolute', top: 0, bottom: 0, right: 0, width: width * 0.78, backgroundColor: WARM_BG, zIndex: 101, elevation: 20, shadowColor: '#000', shadowOffset: { width: -5, height: 0 }, shadowOpacity: 0.15, shadowRadius: 20, borderTopLeftRadius: 30, borderBottomLeftRadius: 30 },
    drawerHeader: { flexDirection: 'row-reverse', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 24, paddingTop: 56, paddingBottom: 20, borderBottomWidth: 1, borderBottomColor: 'rgba(0,0,0,0.04)', backgroundColor: '#fff', borderTopLeftRadius: 30 },
    drawerTitle: { fontSize: 22, fontFamily: F.xb, color: VK_TEXT_MAIN },
    drawerCloseBtn: { padding: 8, margin: -8, backgroundColor: '#F3F4F6', borderRadius: 20 },
    drawerScroll: { flex: 1 },
    drawerSection: { flexDirection: 'row-reverse', alignItems: 'center', gap: 16 },
    drawerIconBg: { width: 50, height: 50, borderRadius: 16, backgroundColor: '#ECFDF5', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#D1FAE5' },
    drawerSectionTitle: { fontSize: 13, fontFamily: F.sb, color: VK_TEXT_SUB, marginBottom: 4, textAlign: 'right' },
    drawerSchoolName: { fontSize: 16, fontFamily: F.b, color: VK_TEXT_MAIN, textAlign: 'right', lineHeight: 22 },
    drawerParentName: { fontSize: 18, fontFamily: F.xb, color: VK_TEXT_MAIN, textAlign: 'right' },
    drawerParentEmail: { fontSize: 13, fontFamily: F.sb, color: VK_TEXT_SUB, textAlign: 'right' },
    drawerDivider: { height: 1, backgroundColor: 'rgba(0,0,0,0.05)', marginTop: 32 },
    drawerLogoutBtn: { flexDirection: 'row-reverse', alignItems: 'center', justifyContent: 'center', gap: 12, paddingVertical: 18, marginHorizontal: 24, marginBottom: 40, backgroundColor: '#FEF2F2', borderRadius: 16, borderWidth: 1, borderColor: '#FEE2E2' },
    drawerLogoutTxt: { fontSize: 16, fontFamily: F.xb, color: '#EF4444' }
})
