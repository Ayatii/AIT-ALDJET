import React, { useState, useEffect, useCallback } from 'react'
import {
    View, Text, StyleSheet, ScrollView, TouchableOpacity,
    ActivityIndicator, RefreshControl, Image
} from 'react-native'
import { C, F, G } from '../../lib/globalStyles'
import { supabase } from '../../lib/supabase'
import StudentAvatar from '../../components/StudentAvatar'
import AddRecordModal from '../../components/AddRecordModal'
import { getHizbProgress } from '../../lib/quranMapping'

const fDateStr = (d: string) => {
    if (!d) return '-'
    const p = d.split('T')[0].split('-')
    if (p.length === 3) return `${parseInt(p[2])}/${parseInt(p[1])}/${p[0]}`
    return d
}

const getDayName = (dStr: string) => {
    const days = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت']
    const d = new Date(dStr)
    return days[d.getDay()] || ''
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

const evalColor = (label: string) => {
    if (label === 'ممتاز') return { bg: '#DCFCE7', c: '#16A34A' }
    if (label === 'جيد جداً' || label === 'جيد') return { bg: '#ECFDF5', c: '#10B981' }
    if (label === 'مقبول') return { bg: '#FEF3C7', c: '#D97706' }
    if (label === 'ضعيف') return { bg: '#FEE2E2', c: '#DC2626' }
    return { bg: '#F3F4F6', c: '#6B7280' }
}

export default function TeacherStudentRecord({ route, navigation }: any) {
    const { student, groupId } = route.params
    const [loading, setLoading] = useState(true)
    const [refreshing, setRefreshing] = useState(false)
    const [groupedData, setGroupedData] = useState<any[]>([])
    const [stats, setStats] = useState({ pages: 0, attendance: 0 })
    const [modalVisible, setModalVisible] = useState(false)

    const loadData = useCallback(async () => {
        try {
            setLoading(true)
            const stuId = student.id

            const [memRes, revRes, attRes] = await Promise.all([
                supabase.from('memorization').select('*').eq('student_id', stuId).order('date', { ascending: false }),
                supabase.from('review_sessions').select('*').eq('student_id', stuId).order('scheduled_for', { ascending: false }),
                supabase.from('attendance').select('*').eq('student_id', stuId).order('date', { ascending: false })
            ])

            const memData = memRes.data || []
            const revData = revRes.data || []
            const attData = attRes.data || []

            // Group by Date YYYY-MM-DD
            const map = new Map<string, any>()

            // Process Memorization
            let totalPages = 0
            memData.forEach((m: any) => {
                const dateKey = (m.date || m.created_at).split('T')[0]
                if (!map.has(dateKey)) map.set(dateKey, { date: dateKey, records: [], attendance: null, notes: [] })
                if (m.pages) totalPages += parseFloat(m.pages)

                let isCompleted = m.is_completed === true || m.is_completed === 1
                let pct = 0
                if (!isCompleted && m.hizb) {
                    const match = String(m.hizb).match(/\d+/)
                    if (match) {
                        const hizbNum = parseInt(match[0])
                        const progress = getHizbProgress(hizbNum, memData)
                        if (progress.percentage >= 100 || progress.isFullyCompleted) {
                            isCompleted = true
                        } else if (progress.percentage > 0) {
                            pct = progress.percentage
                        }
                    }
                }
                if (isCompleted) pct = 100
                else if (pct === 0 && m.pages) {
                    pct = Math.min(99, Math.round((m.pages / 20) * 100))
                    if (pct >= 100) isCompleted = true
                }

                map.get(dateKey).records.push({
                    type: 'الحفظ',
                    from: m.surah + (m.from_ayah ? ` (${m.from_ayah})` : ''),
                    to: (m.to_surah || m.surah) + (m.to_ayah ? ` (${m.to_ayah})` : ''),
                    pages: m.pages || '-',
                    evaluation: evalLabel(m.evaluation),
                    status: isCompleted ? { t: 'مكتمل', sub: null, bg: '#DBEAFE', c: '#2563EB' } : { t: 'جاري', sub: pct > 0 ? `${pct}%` : null, bg: '#FEF3C7', c: '#D97706' },
                    colorBg: '#6B8E23', // Green for Memorization based on image
                    colorTxt: '#fff'
                })
                if (m.notes) map.get(dateKey).notes.push(m.notes)
            })

            // Process Review
            revData.forEach((r: any) => {
                const dateKey = (r.scheduled_for || r.date).split('T')[0]
                if (!map.has(dateKey)) map.set(dateKey, { date: dateKey, records: [], attendance: null, notes: [] })
                let evStr = '-'
                if (r.quality) {
                    if (r.quality >= 5) evStr = 'ممتاز'
                    else if (r.quality >= 4) evStr = 'جيد جداً'
                    else if (r.quality >= 3) evStr = 'جيد'
                    else if (r.quality >= 2) evStr = 'مقبول'
                    else evStr = 'ضعيف'
                }
                map.get(dateKey).records.push({
                    type: 'المراجعة',
                    from: r.surah + (r.from_ayah ? ` (${r.from_ayah})` : ''),
                    to: (r.to_surah || r.surah) + (r.to_ayah ? ` (${r.to_ayah})` : ''),
                    pages: '-', // reviews rarely have pages stored
                    evaluation: evStr,
                    status: { t: 'مكتمل', sub: null, bg: '#DBEAFE', c: '#2563EB' }, // Reviews are usually "completed" once logged
                    colorBg: '#5BC0DE', // Light blue for Review
                    colorTxt: '#fff'
                })
                if (r.notes) map.get(dateKey).notes.push(r.notes)
            })

            // Process Attendance
            let presentCount = 0
            attData.forEach((a: any) => {
                const dateKey = a.date.split('T')[0]
                if (!map.has(dateKey)) map.set(dateKey, { date: dateKey, records: [], attendance: null, notes: [] })
                if (a.status === 'present' || a.status === 'حاضر') {
                    map.get(dateKey).attendance = 'حاضر'
                    presentCount++
                } else if (a.status === 'late' || a.status === 'متأخر') {
                    map.get(dateKey).attendance = 'متأخر'
                    presentCount++
                } else {
                    map.get(dateKey).attendance = 'غائب'
                }
                if (a.reason) map.get(dateKey).notes.push(`غياب: ${a.reason}`)
            })

            setStats({ pages: totalPages, attendance: presentCount })

            const sortedArr = Array.from(map.values()).sort((a, b) => b.date.localeCompare(a.date))
            setGroupedData(sortedArr)
        } catch (e) { console.error(e) }
        finally { setLoading(false); setRefreshing(false) }
    }, [student.id])

    useEffect(() => { loadData() }, [loadData])

    const photoUrl = student.photo_url || student.photo

    return (
        <View style={s.container}>
            {/* Header */}
            <View style={s.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={s.btnTop} activeOpacity={0.7}>
                    <Text style={{ fontSize: 20, color: '#fff', fontFamily: F.xb }}>{'<'}</Text>
                </TouchableOpacity>
                <Text style={s.headerTitle}>سجل الطالب</Text>
                <TouchableOpacity style={s.btnTop}>
                    <Text style={{ fontSize: 20, color: '#fff' }}>{'≡'}</Text>
                </TouchableOpacity>
            </View>

            <ScrollView refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); loadData() }} colors={[C.primary]} />}>
                {/* Student Info Card */}
                <View style={s.infoCard}>
                    <Text style={s.infoName}>{student.first_name} {student.last_name}</Text>
                    <View style={s.iconUser}>
                        <Text style={{ fontSize: 18 }}>👤</Text>
                    </View>
                </View>

                <View style={s.dateRangeCard}>
                    <Text style={s.dateText}>الأربعاء 13 أفريل 2022</Text>
                    <View style={s.calIcon}><Text>📅</Text></View>
                    <Text style={s.dateText}>الأربعاء 6 أفريل 2022</Text>
                </View>

                {loading ? (
                    <View style={{ marginTop: 50 }}><ActivityIndicator size="large" color={C.primary} /></View>
                ) : groupedData.length === 0 ? (
                    <View style={s.empty}><Text style={s.emptyTxt}>لا يوجد أي سجل للطالب</Text></View>
                ) : (
                    groupedData.map((day, dIdx) => (
                        <View key={dIdx} style={s.dayCard}>
                            <View style={s.dayHeader}>
                                <Text style={s.dayHeaderTxt}>{getDayName(day.date)} {fDateStr(day.date)}</Text>
                            </View>

                            <View style={s.table}>
                                {/* Table Head */}
                                <View style={s.thRow}>
                                    <Text style={[s.thCell, { flex: 0.9 }]}>النوع</Text>
                                    <Text style={[s.thCell, { flex: 1.2 }]}>من</Text>
                                    <Text style={[s.thCell, { flex: 1.2 }]}>إلى</Text>
                                    <Text style={[s.thCell, { flex: 0.7 }]}>العلامة</Text>
                                    <Text style={[s.thCell, { flex: 0.8 }]}>الحالة</Text>
                                </View>

                                {/* Records */}
                                {day.records.length > 0 ? day.records.map((r: any, rIdx: number) => (
                                    <View key={rIdx} style={s.tdRow}>
                                        <View style={[s.typeBadge, { backgroundColor: r.colorBg }]}>
                                            <Text style={s.typeBadgeTxt}>{r.type}</Text>
                                        </View>
                                        <Text style={[s.tdCell, { flex: 1.2 }]} numberOfLines={1}>{r.from}</Text>
                                        <Text style={[s.tdCell, { flex: 1.2 }]} numberOfLines={1}>{r.to}</Text>
                                        <Text style={[s.tdCell, { flex: 0.7, fontFamily: F.b }]}>{r.evaluation}</Text>
                                        <View style={[s.tdCellC, { flex: 0.8 }]}>
                                            <View style={[s.statusBadge, { backgroundColor: r.status.bg }]}>
                                                <Text style={[s.statusTxt, { color: r.status.c }]}>{r.status.t}</Text>
                                                {r.status.sub && <Text style={{ fontSize: 9, fontFamily: F.xb, color: r.status.c }}>{r.status.sub}</Text>}
                                            </View>
                                        </View>
                                    </View>
                                )) : (
                                    <View style={[s.tdRow, { justifyContent: 'center' }]}><Text style={s.tdCell}>لا يوجد حفظ أو مراجعة في هذا اليوم</Text></View>
                                )}

                                {/* Bottom sections */}
                                <View style={s.footerRowGrp}>
                                    <Text style={s.footerLabel}>المواظبة</Text>
                                </View>
                                <View style={s.footerRowVal}>
                                    <Text style={[s.footerVal, day.attendance === 'حاضر' && { color: C.primary }, day.attendance === 'غائب' && { color: '#EF4444' }]}>{day.attendance || '-'}</Text>
                                </View>

                                <View style={s.footerRowGrp}>
                                    <Text style={s.footerLabel}>ملاحظة المعلم</Text>
                                </View>
                                <View style={s.footerRowVal}>
                                    <Text style={s.footerVal}>{day.notes.length > 0 ? day.notes.join(' | ') : 'ليس للطالب أي ملاحظة'}</Text>
                                </View>
                            </View>
                        </View>
                    ))
                )}
                <View style={{ height: 100 }} />
            </ScrollView>

            {/* Bottom Actions Bar */}
            <View style={s.bottomBar}>
                <TouchableOpacity style={s.bottomBtn}>
                    <Text style={{ fontSize: 24, color: '#fff' }}>⚙️</Text>
                </TouchableOpacity>
                <TouchableOpacity style={s.bottomBtn}>
                    <Text style={{ fontSize: 24, color: '#fff' }}>🌐</Text>
                </TouchableOpacity>
                <TouchableOpacity style={s.bottomBtnMain} onPress={() => navigation.navigate('TeacherHome')}>
                    <Text style={{ fontSize: 28, color: C.primary }}>🏠</Text>
                </TouchableOpacity>
                <TouchableOpacity style={s.bottomBtn}>
                    <Text style={{ fontSize: 24, color: '#fff' }}>💬</Text>
                </TouchableOpacity>
                <TouchableOpacity style={s.bottomBtn}>
                    <Text style={{ fontSize: 24, color: '#fff' }}>🔔</Text>
                </TouchableOpacity>
            </View>

            {/* Float Action Button to add records */}
            <TouchableOpacity style={s.fab} onPress={() => setModalVisible(true)} activeOpacity={0.8}>
                <Text style={{ fontSize: 30, color: '#fff', marginBottom: 2 }}>+</Text>
            </TouchableOpacity>

            <AddRecordModal
                visible={modalVisible}
                student={student}
                onClose={() => setModalVisible(false)}
                onSaved={() => {
                    setModalVisible(false)
                    loadData()
                }}
            />
        </View>
    )
}

const s = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F3F4F6' },
    header: { backgroundColor: '#32B59D', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 45, paddingBottom: 15, paddingHorizontal: 20, borderBottomLeftRadius: 16, borderBottomRightRadius: 16 },
    headerTitle: { fontFamily: F.xb, color: '#fff', fontSize: 18 },
    btnTop: { backgroundColor: 'rgba(255,255,255,0.2)', width: 40, height: 40, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },

    infoCard: { backgroundColor: '#fff', marginHorizontal: 16, marginTop: 16, borderRadius: 12, borderWidth: 1, borderColor: '#32B59D', padding: 12, flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
    infoName: { fontFamily: F.xb, fontSize: 16, color: '#32B59D', marginRight: 10 },
    iconUser: { width: 30, height: 30, borderRadius: 15, backgroundColor: '#E6E6E6', justifyContent: 'center', alignItems: 'center' },

    dateRangeCard: { backgroundColor: '#fff', marginHorizontal: 16, marginTop: 10, borderRadius: 12, borderWidth: 1, borderColor: '#32B59D', padding: 10, flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center' },
    dateText: { fontFamily: F.b, fontSize: 12, color: '#32B59D' },
    calIcon: { marginHorizontal: 10 },

    dayCard: { backgroundColor: '#fff', marginHorizontal: 16, marginTop: 16, borderRadius: 12, overflow: 'hidden', borderWidth: 1, borderColor: '#E5E7EB', elevation: 2 },
    dayHeader: { backgroundColor: '#32B59D', paddingVertical: 10, alignItems: 'center' },
    dayHeaderTxt: { fontFamily: F.b, color: '#fff', fontSize: 13 },

    table: { width: '100%' },
    thRow: { flexDirection: 'row-reverse', backgroundColor: '#F3F4F6', borderBottomWidth: 1, borderBottomColor: '#E5E7EB' },
    thCell: { paddingVertical: 10, textAlign: 'center', fontFamily: F.b, fontSize: 11, color: '#4B5563' },
    tdRow: { flexDirection: 'row-reverse', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#F3F4F6', minHeight: 46 },
    tdCell: { textAlign: 'center', fontFamily: F.sb, fontSize: 11, color: '#111', paddingHorizontal: 2 },
    tdCellC: { alignItems: 'center', justifyContent: 'center', paddingHorizontal: 2 },
    typeBadge: { flex: 0.9, height: '100%', justifyContent: 'center', alignItems: 'center' },
    typeBadgeTxt: { fontFamily: F.xb, fontSize: 11, color: '#fff' },
    statusBadge: { paddingHorizontal: 6, paddingVertical: 4, borderRadius: 8, alignItems: 'center' },
    statusTxt: { fontSize: 10, fontFamily: F.b, textAlign: 'center' },

    footerRowGrp: { backgroundColor: '#E5E7EB', alignItems: 'center', paddingVertical: 8 },
    footerLabel: { fontFamily: F.b, fontSize: 11, color: '#4B5563' },
    footerRowVal: { alignItems: 'center', paddingVertical: 10 },
    footerVal: { fontFamily: F.sb, fontSize: 13, color: '#111' },

    bottomBar: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 70, backgroundColor: '#32B59D', borderTopLeftRadius: 20, borderTopRightRadius: 20, flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', paddingHorizontal: 10 },
    bottomBtn: { alignItems: 'center', justifyContent: 'center', padding: 10 },
    bottomBtnMain: { backgroundColor: '#fff', width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', bottom: 15, elevation: 4 },

    fab: { position: 'absolute', bottom: 90, right: 20, width: 60, height: 60, borderRadius: 30, backgroundColor: C.primary, alignItems: 'center', justifyContent: 'center', elevation: 6, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 5, shadowOffset: { width: 0, height: 2 } },

    empty: { marginTop: 40, alignItems: 'center' },
    emptyTxt: { fontFamily: F.b, fontSize: 14, color: '#6B7280' }
})
