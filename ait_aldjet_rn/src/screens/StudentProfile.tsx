import React, { useState, useEffect, useCallback } from 'react'
import {
    View, Text, StyleSheet, ScrollView, TouchableOpacity,
    ActivityIndicator, RefreshControl, Image, Dimensions, Alert, ImageBackground
} from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { LinearGradient } from 'expo-linear-gradient'
import { supabase, safeInsert } from '../lib/supabase'
import AddRecordModal from '../components/AddRecordModal'
import AddAttendanceModal from '../components/AddAttendanceModal'
import {
    calculateCompletedAhzab, getHizbProgress, formatHizbRange
} from '../lib/quranMapping'
import {
    User, Calendar, MapPin, Phone, Hash, Mail, Link as LinkIcon, Users, GraduationCap, Star, Info, ChevronLeft, ChevronRight, Menu, X, School
} from 'lucide-react-native'

const { width } = Dimensions.get('window')
const CARD_W = (width - 48 - 10) / 2

// --- Vibrant Islamic Green Theme (Exact Match) ---
const EMERALD_DEEP = '#064E3B'
const EMERALD = '#047857'
const TEAL = '#0D9488'
const LIGHT_GREEN = '#10B981'
const GOLDEN = '#F59E0B'
const ZELLIGE_PATTERN = "data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l15 15-15 15-15-15zM30 60l15-15-15-15-15 15zM0 30l15-15 15 15-15 15zM60 30l-15-15-15 15 15 15z' fill='%2310b981' fill-opacity='0.06' fill-rule='evenodd'/%3E%3C/svg%3E"

const WARM_BG = '#FDFAF6'

const F = {
    r: 'Cairo_400Regular',
    sb: 'Cairo_600SemiBold',
    b: 'Cairo_700Bold',
    xb: 'Cairo_800ExtraBold',
}

// تصحيح مشكلة التاريخ: منع أي تحويل زمني ينقص يوماً بسبب الـ Timezone
const fDate = (d: string | null | undefined) => {
    if (!d) return '-'
    try {
        // إذا كان التاريخ نصاً، نقطع جزء التاريخ فقط YYYY-MM-DD
        const str = String(d)
        const datePart = str.split('T')[0]

        // تحويل YYYY-MM-DD إلى DD/MM/YYYY يدوياً لضمان عدم تأثره بالمنطقة الزمنية
        const [year, month, day] = datePart.split('-')
        if (year && month && day) {
            return `${parseInt(day)}/${parseInt(month)}/${year}`
        }

        // Fallback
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

interface Student {
    id: number
    uid?: string
    first_name: string
    last_name: string
    birth_date?: string
    phone?: string
    address?: string
    guardian?: string
    photo?: string
    photo_url?: string
    parent_email?: string
    enrolled_at?: string
    total_points?: number
    link_code?: string
    group_name?: string
    teacher_name?: string
    group_id?: number
}

export default function StudentProfile({ route }: any) {
    const navigation = useNavigation()
    const studentParam = route.params.student
    const isTeacherMode = route.params.isTeacherMode || false
    const [stu, setStu] = useState<Student>(studentParam)
    const [tab, setTab] = useState(0)
    const [loading, setLoading] = useState(true)
    const [refreshing, setRefreshing] = useState(false)

    // Modal State
    const [modalVisible, setModalVisible] = useState(false)
    const [editingRecord, setEditingRecord] = useState<any>(null)
    const [attModalVisible, setAttModalVisible] = useState(false)
    const [editingAtt, setEditingAtt] = useState<any>(null)

    // Tab data
    const [hifz, setHifz] = useState<any[]>([])          // سجل الحفظ فقط (type=memorization)
    const [revSessions, setRevSessions] = useState<any[]>([]) // مراجعات من review_sessions
    const [plans, setPlans] = useState<any[]>([])
    const [attendance, setAttendance] = useState<any[]>([])
    const [doneAhzab, setDoneAhzab] = useState<Set<number>>(new Set())

    const tabs = ['المعلومات', 'خارطة الأحزاب', 'سجل الحفظ', 'متابعة المراجعة', 'سجل الحضور']

    const load = useCallback(async () => {
        try {
            const stuId = studentParam.id

            // 1. جلب بيانات الطالب الكاملة مع الفوج والشيخ
            const { data: freshStu } = await supabase
                .from('students')
                .select('*')
                .eq('id', stuId)
                .maybeSingle()

            // جلب الفوج والشيخ من student_groups
            let sgQuery = supabase
                .from('student_groups')
                .select('group_id, groups(id, name, teacher_id, teachers(name))')
                .eq('student_id', stuId)

            if (route.params?.groupId) {
                sgQuery = sgQuery.eq('group_id', route.params.groupId)
            }

            const { data: sgDataArr } = await sgQuery.limit(1)
            const sgData = sgDataArr ? sgDataArr[0] : null

            if (freshStu) {
                const groupName = (sgData as any)?.groups?.name || studentParam.group_name || 'بدون مجموعة'
                const teacherName = (sgData as any)?.groups?.teachers?.name || studentParam.teacher_name || '-'
                setStu({ ...freshStu, group_name: groupName, teacher_name: teacherName })
            }

            // 2. جلب سجل الحفظ — type=memorization أو null (السجلات القديمة بدون type)
            const { data: memData } = await supabase
                .from('memorization')
                .select('*')
                .eq('student_id', stuId)
                .or('type.is.null,type.eq.memorization,type.eq.حفظ')
                .order('id', { ascending: false })

            // 3. جلب المراجعات من review_sessions فقط (مصدر واحد نظيف)
            const { data: revData } = await supabase
                .from('review_sessions')
                .select('*')
                .eq('student_id', stuId)
                .order('scheduled_for', { ascending: false })

            // 4. الخطط
            const { data: planData } = await supabase
                .from('memorization_plans')
                .select('*')
                .eq('student_id', stuId)

            // 5. الحضور
            const { data: attData } = await supabase
                .from('attendance')
                .select('*')
                .eq('student_id', stuId)
                .order('date', { ascending: false })

            const normH = (r: any) => ({
                ...r,
                isCompleted: r.is_completed ?? false,
                toSurah: r.to_surah,
                toHizb: r.to_hizb,
                fromAyah: r.from_ayah,
                toAyah: r.to_ayah,
            })
            const normP = (p: any) => ({
                ...p,
                targetHizb: p.target_hizb,
                targetToHizb: p.target_to_hizb,
            })

            const h = (memData || []).map(normH)
            const rv = revData || []
            const np = (planData || []).map(normP)

            setHifz(h)
            setRevSessions(rv)
            setPlans(np)
            setAttendance(attData || [])

            // حساب الأحزاب المكتملة
            const base = calculateCompletedAhzab(h, np)
            const done = new Set(base)
            for (let i = 1; i <= 60; i++) {
                if (!done.has(i)) {
                    const p = getHizbProgress(i, h)
                    if (p.percentage === 100) done.add(i)
                }
            }
            setDoneAhzab(done)

        } catch (e) { console.error('StudentProfile load error:', e) }
        finally { setLoading(false); setRefreshing(false) }
    }, [studentParam.id])

    useEffect(() => { load() }, [load])

    // ✅ Supabase Realtime — تحديث تلقائي عند أي تغيير من البرنامج المكتبي
    useEffect(() => {
        const stuId = studentParam.id
        const channel = supabase.channel(`student-${stuId}`)

        channel
            .on('postgres_changes', {
                event: '*', schema: 'public', table: 'memorization',
                filter: `student_id=eq.${stuId}`
            }, () => load())
            .on('postgres_changes', {
                event: '*', schema: 'public', table: 'review_sessions',
                filter: `student_id=eq.${stuId}`
            }, () => load())
            .on('postgres_changes', {
                event: '*', schema: 'public', table: 'attendance',
                filter: `student_id=eq.${stuId}`
            }, () => load())
            .on('postgres_changes', {
                event: '*', schema: 'public', table: 'memorization_plans',
                filter: `student_id=eq.${stuId}`
            }, () => load())
            .on('postgres_changes', {
                event: '*', schema: 'public', table: 'students',
                filter: `id=eq.${stuId}`
            }, () => load())
            .subscribe()

        return () => { supabase.removeChannel(channel) }
    }, [studentParam.id, load])

    if (loading) return <View style={s.center}><ActivityIndicator size="large" color="#10B981" /></View>

    const attRate = attendance.length > 0
        ? Math.round(attendance.filter(a => a.status === 'present' || a.status === 'حاضر').length / attendance.length * 100) : 0

    // إحصائيات المراجعة
    const today = new Date().toISOString().split('T')[0]
    const overdueRev = revSessions.filter(r => {
        const d = (r.scheduled_for || r.date || '').split('T')[0]
        return d < today && !r.is_completed && !r.quality
    })
    const todayRev = revSessions.filter(r => {
        const d = (r.scheduled_for || r.date || '').split('T')[0]
        return d === today && !r.is_completed && !r.quality
    })
    const upcomingRev = revSessions.filter(r => {
        const d = (r.scheduled_for || r.date || '').split('T')[0]
        return d > today && !r.is_completed && !r.quality
    })
    const completedRev = revSessions.filter(r => r.is_completed || r.quality)

    const photoUrl = stu.photo_url || stu.photo;
    const hasValidPhoto = photoUrl && photoUrl.startsWith('http');

    return (
        <ImageBackground source={{ uri: ZELLIGE_PATTERN }} style={[s.bg, { backgroundColor: WARM_BG }]} imageStyle={{ opacity: 0.8, resizeMode: 'repeat' }}>
            {/* Fixed Header (Mirroring Parent Dashboard Appbar) */}
            <LinearGradient
                colors={[EMERALD_DEEP, EMERALD, TEAL]}
                start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
                style={s.topHeader}
            >
                <ImageBackground source={{ uri: ZELLIGE_PATTERN }} style={StyleSheet.absoluteFill} imageStyle={{ opacity: 0.12, resizeMode: 'repeat' }} />
                <View style={s.appbarTop}>
                    <TouchableOpacity style={s.backBtn} onPress={() => navigation.goBack()}>
                        <ChevronRight size={28} color="#fff" />
                    </TouchableOpacity>
                    <Text style={s.titleText}>ملف الطالب</Text>
                    <View style={{ width: 40 }} />
                </View>
            </LinearGradient>

            <ScrollView
                showsVerticalScrollIndicator={false}
                refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); load() }} colors={[EMERALD]} />}
                contentContainerStyle={{ paddingBottom: 60 }}
            >

                {/* Profile Card (exactly like Parent Dashboard) */}
                <View style={s.profileHeader}>
                    <View style={s.profileAvatarContainer}>
                        <View style={s.profileRing}>
                            {hasValidPhoto
                                ? <Image source={{ uri: photoUrl }} style={s.profileAvatar} resizeMode="cover" />
                                : <View style={s.profileAvatarPH}><Text style={s.profileAvatarTxt}>{(stu.first_name || '')[0]}{(stu.last_name || '')[0]}</Text></View>}
                        </View>
                    </View>

                    <View style={s.profileDetails}>
                        <Text style={s.profileName}>{stu.first_name} {stu.last_name}</Text>
                        <View style={s.profileGroupBadge}>
                            <Text style={s.profileGroupTxt}>{stu.group_name || 'بدون مجموعة'}</Text>
                        </View>
                    </View>
                </View>

                {/* Stats */}
                <View style={s.statsRow}>
                    <StatCard label="سجلات الحفظ" value={String(hifz.length)} icon="📖" color="#10B981" />
                    <StatCard label="المراجعات" value={String(revSessions.length)} icon="🔄" color="#6366F1" />
                    <StatCard label="نسبة الحضور" value={`${attRate}%`} icon="✅" color="#F59E0B" />
                    <StatCard label="الأحزاب المكتملة" value={`${doneAhzab.size}/60`} icon="🏆" color="#EF4444" />
                </View>

                {/* Tabs */}
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 2, marginBottom: 8 }}
                    contentContainerStyle={{ paddingHorizontal: 16, gap: 8, flexDirection: 'row' }}>
                    {tabs.map((t, i) => (
                        <TouchableOpacity key={i} onPress={() => setTab(i)} style={[s.tabBtn, tab === i && s.tabBtnActive]}>
                            <Text style={[s.tabBtnTxt, tab === i && s.tabBtnTxtActive]}>{t}</Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>

                <View style={{ paddingHorizontal: 16, marginTop: 16 }}>
                    {tab === 0 && <InfoTab stu={stu} />}
                    {tab === 1 && <HizbMap hifz={hifz} done={doneAhzab} />}
                    {tab === 2 && <HifzTab
                        data={hifz} isTeacherMode={isTeacherMode}
                        onAdd={() => { setEditingRecord({ type: 'memorization' }); setModalVisible(true) }}
                        onEdit={(r) => { setEditingRecord(r); setModalVisible(true) }}
                        onDelete={async (id) => {
                            Alert.alert('تأكيد الحدث', 'هل أنت متأكد من حذف هذا السجل؟', [
                                { text: 'إلغاء', style: 'cancel' },
                                { text: 'حذف', style: 'destructive', onPress: async () => { await supabase.from('memorization').delete().eq('id', id); load() } }
                            ])
                        }}
                    />}
                    {tab === 3 && <RevTab
                        overdue={overdueRev} todayRev={todayRev} upcoming={upcomingRev} completed={completedRev}
                        isTeacherMode={isTeacherMode}
                        onAdd={() => { setEditingRecord({ type: 'review' }); setModalVisible(true) }}
                        onEdit={(r) => { setEditingRecord(r); setModalVisible(true) }}
                        onDelete={async (id) => {
                            Alert.alert('تأكيد الحدث', 'هل أنت متأكد من حذف هذه المراجعة؟', [
                                { text: 'إلغاء', style: 'cancel' },
                                { text: 'حذف', style: 'destructive', onPress: async () => { await supabase.from('review_sessions').delete().eq('id', id); load() } }
                            ])
                        }}
                    />}
                    {tab === 4 && <AttTab
                        data={attendance} isTeacherMode={isTeacherMode}
                        onAdd={() => { setEditingAtt(null); setAttModalVisible(true) }}
                        onEdit={(r) => { setEditingAtt(r); setAttModalVisible(true) }}
                        onDelete={async (id) => {
                            Alert.alert('تأكيد الحدث', 'هل أنت متأكد من حذف سجل الحضور؟', [
                                { text: 'إلغاء', style: 'cancel' },
                                { text: 'حذف', style: 'destructive', onPress: async () => { await supabase.from('attendance').delete().eq('id', id); load() } }
                            ])
                        }}
                    />}
                </View>
                <View style={{ height: 40 }} />

                <AddRecordModal
                    visible={modalVisible}
                    student={stu}
                    existingRecord={editingRecord && editingRecord.id ? editingRecord : { ...editingRecord, type: editingRecord?.type || 'memorization' }}
                    onClose={() => { setModalVisible(false); setEditingRecord(null) }}
                    onSaved={() => { setModalVisible(false); setEditingRecord(null); load() }}
                />

                <AddAttendanceModal
                    visible={attModalVisible}
                    student={stu}
                    existingRecord={editingAtt}
                    onClose={() => { setAttModalVisible(false); setEditingAtt(null) }}
                    onSaved={() => { setAttModalVisible(false); setEditingAtt(null); load() }}
                    onSave={async (data: any) => {
                        const payload = {
                            student_id: stu.id,
                            date: data.date,
                            status: data.status,
                            reason: data.reason
                        }
                        if (data.id) {
                            const { error } = await supabase.from('attendance').update(payload).eq('id', data.id)
                            if (error) throw error
                        } else {
                            await safeInsert('attendance', payload)
                        }
                    }}
                />
            </ScrollView>
        </ImageBackground>
    )
}

/* ─── Stat Card (Match Parent) ─── */
function StatCard({ label, value, icon, color }: any) {
    const iconBgMap: Record<string, string> = { '#10B981': '#D1FAE5', '#6366F1': '#E0E7FF', '#F59E0B': '#FEF3C7', '#EF4444': '#FEE2E2' }
    const iconBg = iconBgMap[color] || '#F3F4F6'
    return (
        <View style={[s.statCard, { borderLeftColor: color, borderLeftWidth: 3 }]}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text style={{ fontSize: 22, fontFamily: F.xb, color: '#1a1a2e' }}>{value}</Text>
                <View style={{ width: 34, height: 34, borderRadius: 10, backgroundColor: iconBg, justifyContent: 'center', alignItems: 'center' }}>
                    <Text style={{ fontSize: 17 }}>{icon}</Text>
                </View>
            </View>
            <Text style={{ fontSize: 10, fontFamily: F.sb, color: '#64748b', marginTop: 4, textAlign: 'right' }}>{label}</Text>
        </View>
    )
}

/* ─── InfoTab — Premium Visual Match ─── */
function InfoTab({ stu }: { stu: Student }) {
    const items = [
        { ic: <Hash size={18} color={EMERALD_DEEP} />, lb: 'رقم التعريف', v: stu.uid || '-', isCode: false },
        { ic: <User size={18} color={EMERALD_DEEP} />, lb: 'الاسم الكامل', v: `${stu.first_name} ${stu.last_name}` },
        { ic: <Calendar size={18} color={EMERALD_DEEP} />, lb: 'تاريخ الميلاد', v: fDate(stu.birth_date) },
        { ic: <Calendar size={18} color={EMERALD_DEEP} />, lb: 'تاريخ التسجيل', v: fDate(stu.enrolled_at) },
        { ic: <MapPin size={18} color={EMERALD_DEEP} />, lb: 'العنوان', v: stu.address || '-' },
        { ic: <User size={18} color={EMERALD_DEEP} />, lb: 'اسم الوصي', v: stu.guardian && String(stu.guardian) !== '0' ? stu.guardian : '-' },
        { ic: <Phone size={18} color={EMERALD_DEEP} />, lb: 'رقم الهاتف', v: stu.phone || '-' },
        { ic: <Mail size={18} color={EMERALD_DEEP} />, lb: 'بريد الولي', v: stu.parent_email || '-' },
        { ic: <LinkIcon size={18} color={EMERALD_DEEP} />, lb: 'رمز الربط', v: stu.link_code || 'غير متوفر', isCode: true },
        { ic: <Users size={18} color={EMERALD_DEEP} />, lb: 'الفوج', v: stu.group_name || 'بدون مجموعة' },
        { ic: <GraduationCap size={18} color={EMERALD_DEEP} />, lb: 'الشيخ', v: stu.teacher_name || 'غير متوفر' },
        { ic: <Star size={18} color={EMERALD_DEEP} />, lb: 'مجموع النقاط', v: String(stu.total_points ?? 0) },
    ]
    return (
        <View style={s.card}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                <View style={{ width: 4, height: 22, borderRadius: 2, backgroundColor: EMERALD_DEEP }} />
                <Text style={{ fontSize: 16, fontFamily: F.b, color: '#1a1a2e' }}>المعلومات الشخصية</Text>
            </View>
            <View style={{ flexDirection: 'column' }}>
                {items.map((item, i) => (
                    <View key={i} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 10, borderBottomWidth: i < items.length - 1 ? 1 : 0, borderBottomColor: '#F3F4F6', gap: 16 }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1.2, gap: 10 }}>
                            <View style={{ width: 30, height: 30, borderRadius: 10, backgroundColor: '#F0FDF4', justifyContent: 'center', alignItems: 'center' }}>
                                {item.ic}
                            </View>
                            <Text style={{ fontSize: 13, fontFamily: F.sb, color: '#64748b' }} numberOfLines={1}>{item.lb}</Text>
                        </View>
                        <View style={{ flex: 1.8, alignItems: 'flex-start' }}>
                            {item.isCode && item.v !== 'غير متوفر' && item.v !== '-' ? (
                                <View style={{ backgroundColor: '#F0FDF4', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, borderWidth: 1, borderColor: '#D1FAE5' }}>
                                    <Text style={{ fontSize: 13, fontFamily: F.xb, color: '#065F46', letterSpacing: 1.5 }}>{item.v}</Text>
                                </View>
                            ) : (
                                <Text style={{ fontSize: 13, fontFamily: F.b, color: '#1a1a2e', textAlign: 'left' }} numberOfLines={1} ellipsizeMode="tail">{item.v}</Text>
                            )}
                        </View>
                    </View>
                ))}
            </View>
        </View>
    )
}

/* ─── HizbMap ─── */
function HizbMap({ hifz, done }: { hifz: any[]; done: Set<number> }) {
    const cnt = done.size
    const pct = Math.round((cnt / 60) * 100)
    return (
        <View>
            <View style={s.hizbBanner}>
                <View style={{ flex: 1, alignItems: 'flex-end', marginLeft: 16 }}>
                    <Text style={{ color: '#fff', fontSize: 13, fontFamily: F.sb }}>إجمالي تقدم حفظ القرآن الكريم</Text>
                    <Text style={{ color: '#fff', fontSize: 32, fontFamily: F.xb, marginTop: 4 }}>
                        {cnt}<Text style={{ color: 'rgba(255,255,255,0.7)', fontSize: 16, fontFamily: F.b }}> / 60 حزب</Text>
                    </Text>
                </View>
                <View style={s.hizbCircle}>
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
                        <View key={n} style={[s.hizbCard, d && { borderColor: '#DCFCE7' }]}>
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

/* ─── HifzTab — سجل الحفظ فقط (بدون تكرار) ─── */
function HifzTab({ data, isTeacherMode, onAdd, onEdit, onDelete }: { data: any[], isTeacherMode?: boolean, onAdd?: () => void, onEdit?: (r: any) => void, onDelete?: (id: number) => void }) {
    if (!data.length && !isTeacherMode) return <View style={s.empty}><Text style={s.emptyTxt}>لا يوجد سجلات حفظ</Text></View>

    const amounts = (item: any) => {
        const parts: string[] = []
        if (item.hizb) {
            parts.push(`حزب ${item.hizb}${item.to_hizb && item.to_hizb !== item.hizb ? ' – ' + item.to_hizb : ''}`)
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
        <View style={s.card}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                    <View style={{ width: 4, height: 20, borderRadius: 2, backgroundColor: '#10B981' }} />
                    <Text style={{ fontSize: 16, fontFamily: F.b, color: '#111' }}>سجل الحفظ ({data.length} سجل)</Text>
                </View>
                {isTeacherMode && onAdd && (
                    <TouchableOpacity onPress={onAdd} style={{ backgroundColor: '#ECFDF5', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 6, borderWidth: 1, borderColor: '#A7F3D0' }}>
                        <Text style={{ fontFamily: F.b, fontSize: 12, color: '#059669' }}>+ إضافة سجل</Text>
                    </TouchableOpacity>
                )}
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={true}>
                <View style={{ minWidth: isTeacherMode ? 740 : 660 }}>
                    {/* رأس الجدول */}
                    <View style={s.tHead}>
                        <Text style={[s.th, { width: 40 }]}>#</Text>
                        <Text style={[s.th, { width: 90 }]}>التاريخ</Text>
                        <Text style={[s.th, { width: 180 }]}>المقدار المحفوظ</Text>
                        <Text style={[s.th, { width: 80 }]}>التقييم</Text>
                        <Text style={[s.th, { width: 80 }]}>الحالة</Text>
                        {isTeacherMode && <Text style={[s.th, { width: 80 }]}>⚙️</Text>}
                        <Text style={[s.th, { width: 140 }]}>الملاحظات</Text>
                    </View>
                    {!data.length && isTeacherMode && <Text style={[s.emptyTxt, { marginVertical: 20 }]}>لا توجد سجلات بعد.</Text>}
                    {data.map((item, index) => {
                        let isCompleted = item.is_completed === true || item.is_completed === 1

                        // حساب النسبة — دقيقة ومطابقة للبرنامج المكتبي (بالآيات والسور)
                        let pct = 0
                        if (!isCompleted && item.hizb) {
                            const match = String(item.hizb).match(/\d+/)
                            if (match) {
                                const hizbNum = parseInt(match[0])
                                const progress = getHizbProgress(hizbNum, data) // data يحتوي على كل سجلات الطالب

                                // إذا وصلت النسبة 100%، نعتبره مكتملاً تلقائياً
                                if (progress.percentage >= 100 || progress.isFullyCompleted) {
                                    isCompleted = true
                                } else if (progress.percentage > 0) {
                                    pct = progress.percentage
                                }
                            }
                        }

                        if (isCompleted) pct = 100
                        else if (pct === 0 && item.pages) {
                            // Fallback
                            pct = Math.min(99, Math.round((item.pages / 20) * 100))
                            if (pct >= 100) isCompleted = true
                        }

                        const stB = isCompleted
                            ? { t: 'مكتمل', sub: null, bg: '#DBEAFE', c: '#2563EB' }
                            : { t: 'جاري', sub: pct > 0 ? `${pct}%` : null, bg: '#FEF3C7', c: '#D97706' }

                        const ev = evalColor(item.evaluation || '')
                        const am = amounts(item)
                        return (
                            <View key={item.id || index} style={[s.tRow, index % 2 === 0 && { backgroundColor: '#FAFAFA' }]}>
                                <Text style={[s.tdTxt, { width: 40, fontFamily: F.sb }]}>{index + 1}</Text>
                                <Text style={[s.tdTxt, { width: 90 }]}>{fDate(item.date || item.created_at)}</Text>
                                <View style={[s.tdC, { width: 180 }]}>
                                    {am.map((a, j) => <View key={j} style={s.amBadge}><Text style={s.amTxt} numberOfLines={2}>{a}</Text></View>)}
                                </View>
                                <View style={[s.tdC, { width: 80 }]}>
                                    {item.evaluation
                                        ? <View style={[s.badge, { backgroundColor: ev.bg }]}><Text style={[s.bdgTxt, { color: ev.c }]}>{evalLabel(item.evaluation)}</Text></View>
                                        : <Text style={s.tdTxt}>-</Text>}
                                </View>
                                <View style={[s.tdC, { width: 80 }]}>
                                    <View style={[s.badge, { backgroundColor: stB.bg, alignItems: 'center' }]}>
                                        <Text style={[s.bdgTxt, { color: stB.c }]}>{stB.t}</Text>
                                        {stB.sub ? <Text style={{ fontSize: 9, fontFamily: F.xb, color: stB.c }}>{stB.sub}</Text> : null}
                                    </View>
                                </View>
                                {isTeacherMode && (
                                    <View style={[s.tdC, { width: 80, flexDirection: 'row', gap: 12 }]}>
                                        <TouchableOpacity onPress={() => onEdit && onEdit(item)}><Text style={{ fontSize: 13 }}>✏️</Text></TouchableOpacity>
                                        <TouchableOpacity onPress={() => onDelete && onDelete(item.id)}><Text style={{ fontSize: 13 }}>🗑️</Text></TouchableOpacity>
                                    </View>
                                )}
                                <View style={[s.tdC, { width: 140 }]}>
                                    <Text style={[s.tdTxt, { fontSize: 10, textAlign: 'right' }]} numberOfLines={2}>{item.notes || '-'}</Text>
                                </View>
                            </View>
                        )
                    })}
                </View>
            </ScrollView>

        </View>
    )
}

/* ─── RevTab — متابعة المراجعة من review_sessions فقط ─── */
function RevTab({ overdue, todayRev, upcoming, completed, isTeacherMode, onAdd, onEdit, onDelete }: {
    overdue: any[], todayRev: any[], upcoming: any[], completed: any[], isTeacherMode?: boolean, onAdd?: () => void, onEdit?: (r: any) => void, onDelete?: (id: number) => void
}) {
    const stats = [
        { lb: 'متأخرة', v: overdue.length, ic: '⚠️', c: '#EF4444', bg: '#FEE2E2' },
        { lb: 'اليوم', v: todayRev.length, ic: '🕐', c: '#F59E0B', bg: '#FEF3C7' },
        { lb: 'قادمة', v: upcoming.length, ic: '📅', c: '#3B82F6', bg: '#DBEAFE' },
        { lb: 'مكتملة', v: completed.length, ic: '✅', c: '#10B981', bg: '#DCFCE7' },
    ]

    const qualityLabel = (q: number | null) => {
        if (!q) return '-'
        if (q >= 5) return 'ممتاز'
        if (q >= 4) return 'جيد جداً'
        if (q >= 3) return 'جيد'
        if (q >= 2) return 'مقبول'
        return 'ضعيف'
    }

    const renderRevRow = (item: any, i: number) => (
        <View key={item.id || i} style={[s.tRow, i % 2 === 0 && { backgroundColor: '#FAFAFA' }]}>
            <Text style={[s.tdTxt, { width: 40, fontFamily: F.sb }]}>{String(i + 1).padStart(2, '0')}</Text>
            <Text style={[s.tdTxt, { width: 90 }]}>{fDate(item.scheduled_for || item.date)}</Text>
            <View style={[s.tdC, { width: 140 }]}>
                <View style={s.amBadge}><Text style={s.amTxt} numberOfLines={1}>{item.surah || '-'}</Text></View>
                {item.hizb ? <View style={s.amBadge}><Text style={s.amTxt}>حزب {item.hizb}</Text></View> : null}
            </View>
            <View style={[s.tdC, { width: 90 }]}>
                {item.quality
                    ? <Text style={{ fontSize: 10, fontFamily: F.b, color: '#F59E0B', textAlign: 'center' }}>{'★'.repeat(item.quality)} {qualityLabel(item.quality)}</Text>
                    : <Text style={s.tdTxt}>-</Text>}
            </View>
            <Text style={[s.tdTxt, { width: 120, fontFamily: F.r }]} numberOfLines={1}>{item.notes || '-'}</Text>
            {isTeacherMode && (
                <View style={[s.tdC, { width: 80, flexDirection: 'row', gap: 12 }]}>
                    <TouchableOpacity onPress={() => onEdit && onEdit(item)}><Text style={{ fontSize: 13 }}>✏️</Text></TouchableOpacity>
                    <TouchableOpacity onPress={() => onDelete && onDelete(item.id)}><Text style={{ fontSize: 13 }}>🗑️</Text></TouchableOpacity>
                </View>
            )}
        </View>
    )

    const RevSection = ({ title, data, color }: { title: string, data: any[], color: string }) => {
        if (!data.length) return null
        return (
            <View style={[s.card, { marginBottom: 12 }]}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                    <View style={{ width: 4, height: 20, borderRadius: 2, backgroundColor: color }} />
                    <Text style={{ fontSize: 15, fontFamily: F.b, color: '#111' }}>{title} ({data.length})</Text>
                </View>
                <ScrollView horizontal showsHorizontalScrollIndicator={true}>
                    <View style={{ minWidth: isTeacherMode ? 560 : 480 }}>
                        <View style={s.tHead}>
                            <Text style={[s.th, { width: 40 }]}>#</Text>
                            <Text style={[s.th, { width: 90 }]}>التاريخ</Text>
                            <Text style={[s.th, { width: 140 }]}>المقدار</Text>
                            <Text style={[s.th, { width: 90 }]}>الجودة</Text>
                            <Text style={[s.th, { width: 120 }]}>ملاحظات</Text>
                            {isTeacherMode && <Text style={[s.th, { width: 80 }]}>⚙️</Text>}
                        </View>
                        {data.map(renderRevRow)}
                    </View>
                </ScrollView>
            </View>
        )
    }

    const total = overdue.length + todayRev.length + upcoming.length + completed.length

    return (
        <View>
            {/* إحصائيات */}
            <View style={{ flexDirection: 'row', gap: 8, marginBottom: 16 }}>
                {stats.map((st, i) => (
                    <View key={i} style={[s.rCard, { borderTopColor: st.c, borderTopWidth: 3 }]}>
                        <Text style={{ fontSize: 20, fontFamily: F.xb, color: st.c, textAlign: 'center' }}>{st.v}</Text>
                        <View style={{ width: 36, height: 36, borderRadius: 10, backgroundColor: st.bg, justifyContent: 'center', alignItems: 'center', marginVertical: 6 }}>
                            <Text style={{ fontSize: 18 }}>{st.ic}</Text>
                        </View>
                        <Text style={{ fontSize: 9, fontFamily: F.sb, color: '#6B7280', textAlign: 'center' }} numberOfLines={2}>{st.lb}</Text>
                    </View>
                ))}
            </View>

            {isTeacherMode && onAdd && (
                <TouchableOpacity onPress={onAdd} style={{ backgroundColor: '#ECFDF5', paddingHorizontal: 12, paddingVertical: 10, borderRadius: 8, borderWidth: 1, borderColor: '#A7F3D0', alignItems: 'center', marginBottom: 16 }}>
                    <Text style={{ fontFamily: F.b, fontSize: 14, color: '#059669' }}>+ إضافة جلسة مراجعة</Text>
                </TouchableOpacity>
            )}

            {total === 0
                ? <View style={s.empty}><Text style={{ fontSize: 32, marginBottom: 8 }}>🔄</Text><Text style={s.emptyTxt}>لا توجد مراجعات مجدولة</Text></View>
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

/* ─── AttTab — سجل الحضور ─── */
function AttTab({ data, isTeacherMode, onAdd, onEdit, onDelete }: { data: any[], isTeacherMode?: boolean, onAdd?: () => void, onEdit?: (r: any) => void, onDelete?: (id: number) => void }) {
    if (!data.length && !isTeacherMode) return (
        <View style={s.card}>
            <View style={s.empty}>
                <Text style={{ fontSize: 32, marginBottom: 8 }}>📋</Text>
                <Text style={s.emptyTxt}>لا يوجد سجلات حضور</Text>
                <Text style={{ fontSize: 12, fontFamily: F.r, color: '#9CA3AF', marginTop: 4, textAlign: 'center' }}>يتم تسجيل الحضور من لوحة الأستاذ</Text>
            </View>
        </View>
    )

    const present = data.filter(a => a.status === 'present' || a.status === 'حاضر').length
    const absent = data.filter(a => a.status === 'absent' || a.status === 'غائب').length
    const rate = data.length ? Math.round(present / data.length * 100) : 0

    return (
        <View style={s.card}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                    <View style={{ width: 4, height: 20, borderRadius: 2, backgroundColor: '#10B981' }} />
                    <Text style={{ fontSize: 16, fontFamily: F.b, color: '#111' }}>سجل الحضور</Text>
                </View>
                {isTeacherMode && onAdd && (
                    <View style={{ flexDirection: 'row', gap: 6 }}>
                        <TouchableOpacity onPress={onAdd} style={{ backgroundColor: '#DCFCE7', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 6, borderWidth: 1, borderColor: '#86EFAC' }}>
                            <Text style={{ fontFamily: F.b, fontSize: 12, color: '#16A34A' }}>+ إضافة حضور</Text>
                        </TouchableOpacity>
                    </View>
                )}
            </View>
            {/* ملخص الحضور */}
            <View style={{ flexDirection: 'row', gap: 8, marginBottom: 12 }}>
                <View style={{ flex: 1, backgroundColor: '#DCFCE7', borderRadius: 10, padding: 10, alignItems: 'center' }}>
                    <Text style={{ fontSize: 20, fontFamily: F.xb, color: '#16A34A' }}>{present}</Text>
                    <Text style={{ fontSize: 11, fontFamily: F.sb, color: '#16A34A' }}>حاضر</Text>
                </View>
                <View style={{ flex: 1, backgroundColor: '#FEE2E2', borderRadius: 10, padding: 10, alignItems: 'center' }}>
                    <Text style={{ fontSize: 20, fontFamily: F.xb, color: '#DC2626' }}>{absent}</Text>
                    <Text style={{ fontSize: 11, fontFamily: F.sb, color: '#DC2626' }}>غائب</Text>
                </View>
                <View style={{ flex: 1, backgroundColor: '#DBEAFE', borderRadius: 10, padding: 10, alignItems: 'center' }}>
                    <Text style={{ fontSize: 20, fontFamily: F.xb, color: '#2563EB' }}>{rate}%</Text>
                    <Text style={{ fontSize: 11, fontFamily: F.sb, color: '#2563EB' }}>نسبة الحضور</Text>
                </View>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={true}>
                <View style={{ minWidth: isTeacherMode ? 460 : 380 }}>
                    <View style={s.tHead}>
                        <Text style={[s.th, { width: 40 }]}>#</Text>
                        <Text style={[s.th, { width: 100 }]}>التاريخ</Text>
                        <Text style={[s.th, { width: 80 }]}>الحالة</Text>
                        <Text style={[s.th, { width: 160 }]}>السبب</Text>
                        {isTeacherMode && <Text style={[s.th, { width: 80 }]}>⚙️</Text>}
                    </View>
                    {!data.length && isTeacherMode && <Text style={[s.emptyTxt, { marginVertical: 20 }]}>لا توجد سجلات بعد.</Text>}
                    {data.map((item, i) => {
                        const p = item.status === 'present' || item.status === 'حاضر'
                        return (
                            <View key={item.id || i} style={[s.tRow, i % 2 === 0 && { backgroundColor: '#FAFAFA' }]}>
                                <Text style={[s.tdTxt, { width: 40, fontFamily: F.sb }]}>{i + 1}</Text>
                                <Text style={[s.tdTxt, { width: 100 }]}>{fDate(item.date)}</Text>
                                <View style={[s.tdC, { width: 80 }]}>
                                    <View style={[s.badge, { backgroundColor: p ? '#DCFCE7' : '#FEE2E2' }]}>
                                        <Text style={[s.bdgTxt, { color: p ? '#16A34A' : '#DC2626' }]}>{p ? 'حاضر' : 'غائب'}</Text>
                                    </View>
                                </View>
                                <Text style={[s.tdTxt, { width: 160, textAlign: 'right' }]}>{item.reason || '-'}</Text>
                                {isTeacherMode && (
                                    <View style={[s.tdC, { width: 80, flexDirection: 'row', gap: 12 }]}>
                                        <TouchableOpacity onPress={() => onEdit && onEdit(item)}><Text style={{ fontSize: 13 }}>✏️</Text></TouchableOpacity>
                                        <TouchableOpacity onPress={() => onDelete && onDelete(item.id)}><Text style={{ fontSize: 13 }}>🗑️</Text></TouchableOpacity>
                                    </View>
                                )}
                            </View>
                        )
                    })}
                </View>
            </ScrollView>
        </View>
    )
}

/* ─── Styles ─── */
const s = StyleSheet.create({
    bg: { flex: 1 },
    center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: WARM_BG },

    // Fixed Top Header (Exact Parent Design)
    topHeader: { paddingTop: 40, paddingBottom: 16, borderBottomLeftRadius: 30, borderBottomRightRadius: 30, shadowColor: EMERALD_DEEP, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.2, shadowRadius: 16, elevation: 12, overflow: 'hidden', zIndex: 10 },
    appbarTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, height: 50 },
    backBtn: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
    titleText: { color: '#fff', fontSize: 20, fontFamily: F.xb, flex: 1, textAlign: 'center' },

    // Profile Card (Precisely Aligned)
    profileHeader: { marginHorizontal: 20, marginTop: 16, borderRadius: 20, backgroundColor: '#FFFFFF', paddingVertical: 16, paddingHorizontal: 16, elevation: 6, shadowColor: EMERALD_DEEP, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 12, marginBottom: 16, borderWidth: 1, borderColor: 'rgba(0,0,0,0.05)', flexDirection: 'row-reverse', alignItems: 'center', zIndex: 5 },
    profileAvatarContainer: { alignItems: 'center', marginRight: 16 },
    profileRing: { width: 76, height: 76, borderRadius: 38, borderWidth: 2, borderColor: EMERALD_DEEP, padding: 2, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFFFFF', shadowColor: EMERALD_DEEP, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 2 },
    profileAvatar: { width: '100%', height: '100%', borderRadius: 36 },
    profileAvatarPH: { width: '100%', height: '100%', borderRadius: 36, backgroundColor: '#ECFDF5', justifyContent: 'center', alignItems: 'center' },
    profileAvatarTxt: { fontSize: 26, fontFamily: F.xb, color: EMERALD_DEEP },
    profileDetails: { alignItems: 'flex-start', flex: 1 },
    profileName: { fontSize: 19, fontFamily: F.xb, color: '#1a1a2e', textAlign: 'left', marginBottom: 4 },
    profileGroupBadge: { backgroundColor: '#F0F9FF', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 8, marginBottom: 6 },
    profileGroupTxt: { fontSize: 12, fontFamily: F.sb, color: '#0369A1', textAlign: 'center' },
    profileUidBadge: { backgroundColor: '#ECFDF5', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 8 },
    profileUidTxt: { fontSize: 11, fontFamily: F.xb, color: '#059669', letterSpacing: 0.5 },

    // Stats
    statsRow: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 16, paddingBottom: 8, gap: 8 },
    statCard: { width: (width - 40) / 2, backgroundColor: '#fff', borderRadius: 14, padding: 12, elevation: 2, borderWidth: 0.5, borderColor: 'rgba(0,0,0,0.04)', shadowColor: EMERALD_DEEP, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 6 },

    // Tabs
    tabBtn: { paddingHorizontal: 18, paddingVertical: 10, borderRadius: 20, backgroundColor: '#fff', borderWidth: 1, borderColor: 'rgba(0,0,0,0.06)' },
    tabBtnActive: { backgroundColor: EMERALD_DEEP, borderColor: EMERALD_DEEP, shadowColor: EMERALD_DEEP, shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.25, shadowRadius: 6, elevation: 3 },
    tabBtnTxt: { fontSize: 12, fontFamily: F.sb, color: '#64748b' },
    tabBtnTxtActive: { color: '#fff', fontFamily: F.b },

    // Cards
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
    hizbBanner: { flexDirection: 'row', alignItems: 'center', padding: 20, borderRadius: 16, marginBottom: 16, backgroundColor: '#059669' },
    hizbCircle: { width: 70, height: 70, borderRadius: 35, borderWidth: 5, borderColor: 'rgba(255,255,255,0.3)', justifyContent: 'center', alignItems: 'center' },
    hizbCard: { width: CARD_W, backgroundColor: '#fff', borderRadius: 8, overflow: 'hidden', borderWidth: 1, borderColor: '#E5E7EB', elevation: 1 },
    empty: { alignItems: 'center', paddingVertical: 40 },
    emptyTxt: { fontSize: 15, fontFamily: F.r, color: '#9CA3AF', textAlign: 'center' },
})
