import React, { useState, useEffect, useCallback, useMemo } from 'react'
import {
    View, Text, StyleSheet, ScrollView, TouchableOpacity,
    TextInput, Alert, ActivityIndicator, Modal, FlatList,
    ImageBackground, Dimensions, StatusBar, Pressable
} from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import {
    Search, Calendar, Users, ChevronLeft, ChevronRight,
    CheckCircle2, Clock, XCircle, Send, Printer, ArrowRight
} from 'lucide-react-native'
import { C, F, G } from '../../lib/globalStyles'
import { supabase, safeInsert } from '../../lib/supabase'

const { width } = Dimensions.get('window')

// --- Theme Constants (matching dashboard) ---
const EMERALD_DEEP = '#064E3B'
const EMERALD = '#047857'
const LIGHT_GREEN = '#10B981'
const GOLDEN = '#F59E0B'
const WARM_BG = '#FDFAF6'
const VK_TEXT_MAIN = '#1a1a2e'
const VK_TEXT_SUB = '#64748b'
const ZELLIGE_PATTERN = "data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l15 15-15 15-15-15zM30 60l15-15-15-15-15 15zM0 30l15-15 15 15-15 15zM60 30l-15-15-15 15 15 15z' fill='%2310b981' fill-opacity='0.06' fill-rule='evenodd'/%3E%3C/svg%3E"

type AttendanceStatus = 'present' | 'late' | 'absent' | null

export default function AttendanceScreen({ navigation }: any) {
    const [loading, setLoading] = useState(true)
    const [groups, setGroups] = useState<any[]>([])
    const [selectedGroup, setSelectedGroup] = useState<any>(null)
    const [students, setStudents] = useState<any[]>([])
    const [attendance, setAttendance] = useState<Record<string, AttendanceStatus>>({})
    const [searchQuery, setSearchQuery] = useState('')
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])

    const [showGroupPicker, setShowGroupPicker] = useState(false)
    const [showDatePicker, setShowDatePicker] = useState(false)
    const [saving, setSaving] = useState(false)

    // Load groups initially
    useEffect(() => {
        const loadGroups = async () => {
            try {
                const { data: { user } } = await supabase.auth.getUser()
                if (!user) return

                const { data: teacherRow } = await supabase
                    .from('teachers').select('id').eq('email', user.email).single()

                if (teacherRow) {
                    const { data } = await supabase.from('groups').select('*').eq('teacher_id', teacherRow.id)
                    const groupsWithAll = [{ id: 'all', name: 'جميع الأفواج' }, ...(data || [])]
                    setGroups(groupsWithAll)
                    setSelectedGroup(groupsWithAll[0])
                }
            } catch (e) {
                console.error('Error loading groups:', e)
            } finally {
                setLoading(false)
            }
        }
        loadGroups()
    }, [])

    // Load students and their existing attendance when group or date changes
    const loadData = useCallback(async () => {
        if (!selectedGroup) return
        setLoading(true)
        try {
            // Get student IDs belonging to selected group(s)
            let sgData;
            if (selectedGroup.id === 'all') {
                const groupIds = groups.filter(g => g.id !== 'all').map(g => g.id)
                const { data } = await supabase.from('student_groups').select('student_id, group_id').in('group_id', groupIds)
                sgData = data
            } else {
                const { data } = await supabase.from('student_groups').select('student_id, group_id').eq('group_id', selectedGroup.id)
                sgData = data
            }

            const studentIds = (sgData || []).map((r: any) => r.student_id)

            if (!studentIds.length) {
                setStudents([])
                setAttendance({})
                return
            }

            // Get student details
            const { data: studs } = await supabase
                .from('students')
                .select('*')
                .in('id', studentIds)
                .order('first_name')

            const studentList = studs || []
            // Map group name for display
            const studentListWithGroup = studentList.map(s => {
                const groupRel = sgData?.find(r => r.student_id === s.id)
                const groupInfo = groups.find(g => g.id === groupRel?.group_id)
                return { ...s, group_name: groupInfo?.name || '', group_id: groupRel?.group_id }
            })
            setStudents(studentListWithGroup)

            // Get attendance for these students on this date range
            const startDay = selectedDate + 'T00:00:00.000Z'
            const endDay = selectedDate + 'T23:59:59.999Z'

            const { data: attList } = await supabase
                .from('attendance')
                .select('student_id, status')
                .in('student_id', studentList.map(s => s.id))
                .gte('date', startDay)
                .lte('date', endDay)

            const attMap: Record<string, AttendanceStatus> = {}
            studentList.forEach(s => { attMap[String(s.id)] = null })

            attList?.forEach(r => {
                attMap[String(r.student_id)] = r.status as AttendanceStatus
            })
            setAttendance(attMap)
        } catch (e: any) {
            console.error('Error loading attendance data:', e)
            Alert.alert('خطأ في التحميل', e.message)
        } finally {
            setLoading(false)
        }
    }, [selectedGroup, selectedDate, groups])

    useEffect(() => {
        loadData()
    }, [loadData])

    const setStatus = (studentId: any, status: AttendanceStatus) => {
        setAttendance(prev => ({ ...prev, [String(studentId)]: status }))
    }

    const handleSave = async () => {
        if (!selectedGroup || students.length === 0) return
        setSaving(true)
        try {
            const { data: { user } } = await supabase.auth.getUser()

            // Prepare records to save
            const updates = []
            const studentIdsToClean = students.map(s => s.id)

            for (const s of students) {
                const status = attendance[String(s.id)]
                if (status) {
                    updates.push({
                        student_id: s.id,
                        date: selectedDate + 'T12:00:00',
                        status: status
                    })
                }
            }

            // Always clear existing records for the day to avoid duplicates
            const startDay = selectedDate + 'T00:00:00'
            const endDay = selectedDate + 'T23:59:59'

            // Delete by range
            await supabase.from('attendance')
                .delete()
                .in('student_id', studentIdsToClean)
                .gte('date', startDay)
                .lte('date', endDay)

            // Delete by exact date (fallback for DATE type)
            await supabase.from('attendance')
                .delete()
                .in('student_id', studentIdsToClean)
                .eq('date', selectedDate)

            if (updates.length > 0) {
                // Insert new records using safeInsert (calculates max(id) + 1)
                const { error: insError } = await safeInsert('attendance', updates)
                if (insError) throw insError
            }

            Alert.alert('✅ نجاح', 'تم حفظ التغييرات بنجاح')
        } catch (e: any) {
            console.error('Save error:', e)
            Alert.alert('خطأ', e.message)
        } finally {
            setSaving(false)
        }
    }

    const filteredStudents = useMemo(() => {
        if (!searchQuery) return students
        const q = searchQuery.toLowerCase()
        return students.filter(s =>
            (s.first_name || '').toLowerCase().includes(q) ||
            (s.last_name || '').toLowerCase().includes(q)
        )
    }, [students, searchQuery])

    const stats = useMemo(() => {
        const counts = { present: 0, absent: 0, late: 0 }
        Object.values(attendance).forEach(status => {
            if (status === 'present') counts.present++
            if (status === 'absent') counts.absent++
            if (status === 'late') counts.late++
        })
        return counts
    }, [attendance])

    const formatDateDisplay = (dateStr: string) => {
        const d = new Date(dateStr)
        const y = d.getFullYear()
        const m = String(d.getMonth() + 1).padStart(2, '0')
        const day = String(d.getDate()).padStart(2, '0')
        return `${y}/${m}/${day}`
    }

    return (
        <View style={s.container}>
            <StatusBar barStyle="light-content" backgroundColor={EMERALD_DEEP} />

            {/* Premium Header */}
            <LinearGradient colors={[EMERALD_DEEP, EMERALD]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={s.header}>
                <ImageBackground source={{ uri: ZELLIGE_PATTERN }} style={StyleSheet.absoluteFill} imageStyle={{ opacity: 0.1, resizeMode: 'repeat' }} />

                <View style={s.headerTopRow}>
                    <TouchableOpacity style={s.backBtn} onPress={() => navigation.goBack()}>
                        <ArrowRight size={26} color="#fff" strokeWidth={3} />
                    </TouchableOpacity>
                    <Text style={s.headerTitle}>إدارة الحضور</Text>
                </View>

                <View style={s.titleArea}>
                    <View style={s.subtitleRow}>
                        <Text style={s.headerSubtitle}>سجل الحضور اليومي • {selectedGroup?.name}</Text>
                        <TouchableOpacity style={[s.headerActionBtn, s.saveBtnCompact]} onPress={handleSave} disabled={saving}>
                            {saving ? <ActivityIndicator size="small" color="#fff" /> : (
                                <View style={s.btnInner}>
                                    <Send size={16} color="#fff" style={{ marginLeft: 4 }} />
                                    <Text style={s.saveBtnTxt}>حفظ</Text>
                                </View>
                            )}
                        </TouchableOpacity>
                    </View>
                </View>
            </LinearGradient>

            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Statistics & Filters Bar */}
                <View style={s.filterBarContainer}>
                    <View style={s.filterCard}>
                        {/* Search & Stats Row */}
                        <View style={s.filterRow}>
                            <View style={s.searchWrapper}>
                                <Search size={18} color={VK_TEXT_SUB} style={{ marginRight: 8 }} />
                                <TextInput
                                    style={s.searchInput}
                                    placeholder="بحث بالاسم أو اللقب..."
                                    value={searchQuery}
                                    onChangeText={setSearchQuery}
                                    textAlign="left"
                                />
                            </View>

                            <View style={s.miniStats}>
                                <View style={s.miniStatItem}>
                                    <Text style={[s.miniStatVal, { color: LIGHT_GREEN }]}>{stats.present}</Text>
                                    <View style={[s.miniDot, { backgroundColor: LIGHT_GREEN }]} />
                                </View>
                                <View style={s.miniStatItem}>
                                    <Text style={[s.miniStatVal, { color: '#EF4444' }]}>{stats.absent}</Text>
                                    <View style={[s.miniDot, { backgroundColor: '#EF4444' }]} />
                                </View>
                                <View style={s.miniStatItem}>
                                    <Text style={[s.miniStatVal, { color: GOLDEN }]}>{stats.late}</Text>
                                    <View style={[s.miniDot, { backgroundColor: GOLDEN }]} />
                                </View>
                            </View>
                        </View>

                        <View style={s.divider} />

                        {/* Group & Date Row */}
                        <View style={s.filterRow}>
                            <TouchableOpacity style={s.controlBtn} onPress={() => setShowGroupPicker(true)}>
                                <Users size={16} color={EMERALD} style={{ marginRight: 6 }} />
                                <Text style={s.controlBtnTxt} numberOfLines={1}>{selectedGroup?.name || 'الأفواج'}</Text>
                            </TouchableOpacity>

                            <TouchableOpacity style={s.controlBtn} onPress={() => setShowDatePicker(true)}>
                                <Calendar size={16} color={EMERALD} style={{ marginRight: 6 }} />
                                <Text style={s.controlBtnTxt}>{formatDateDisplay(selectedDate)}</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>

                {/* Students List */}
                <View style={s.listContainer}>
                    {loading ? (
                        <ActivityIndicator size="large" color={EMERALD} style={{ marginTop: 40 }} />
                    ) : (
                        filteredStudents.map((student, index) => {
                            const status = attendance[String(student.id)]
                            const rowBg = status === 'absent' ? '#FEF2F2' : status === 'late' ? '#FFFBEB' : status === 'present' ? '#F0FDF4' : '#fff'
                            const rowBorder = status === 'absent' ? 'rgba(239, 68, 68, 0.1)' : status === 'late' ? 'rgba(245, 158, 11, 0.1)' : status === 'present' ? 'rgba(16, 185, 129, 0.1)' : '#f1f5f9'

                            return (
                                <View key={student.id} style={[s.studentRow, { backgroundColor: rowBg, borderColor: rowBorder }]}>
                                    <Text style={s.studentIdx}>{String(index + 1).padStart(2, '0')}</Text>

                                    <View style={s.studentInfo}>
                                        <Text style={s.studentName} numberOfLines={2}>{student.first_name} {student.last_name}</Text>
                                        <Text style={s.studentGrpTxt}>الفوج: {student.group_name || selectedGroup?.name}</Text>
                                    </View>

                                    <View style={s.attendanceActions}>
                                        <TouchableOpacity
                                            style={[s.attBtn, status === 'present' && s.attBtnPresent]}
                                            onPress={() => setStatus(student.id, 'present')}
                                            activeOpacity={0.7}
                                        >
                                            {status === 'present' && <CheckCircle2 size={12} color="#fff" style={{ marginLeft: 3 }} />}
                                            <Text style={[s.attBtnTxt, status === 'present' && s.attBtnTxtActive]}>حاضر</Text>
                                        </TouchableOpacity>

                                        <TouchableOpacity
                                            style={[s.attBtn, status === 'late' && s.attBtnLate]}
                                            onPress={() => setStatus(student.id, 'late')}
                                            activeOpacity={0.7}
                                        >
                                            {status === 'late' && <Clock size={12} color="#fff" style={{ marginLeft: 3 }} />}
                                            <Text style={[s.attBtnTxt, status === 'late' && s.attBtnTxtActive]}>متأخر</Text>
                                        </TouchableOpacity>

                                        <TouchableOpacity
                                            style={[s.attBtn, status === 'absent' && s.attBtnAbsent]}
                                            onPress={() => setStatus(student.id, 'absent')}
                                            activeOpacity={0.7}
                                        >
                                            {status === 'absent' && <XCircle size={12} color="#fff" style={{ marginLeft: 3 }} />}
                                            <Text style={[s.attBtnTxt, status === 'absent' && s.attBtnTxtActive]}>غائب</Text>
                                        </TouchableOpacity>
                                    </View>
                                </View>
                            )
                        })
                    )}
                </View>
            </ScrollView>

            {/* Selection Modals (Group/Date) */}
            <Modal visible={showGroupPicker} transparent animationType="fade">
                <Pressable style={s.modalOverlay} onPress={() => setShowGroupPicker(false)}>
                    <View style={s.modalCard}>
                        <Text style={s.modalTitle}>اختر الفوج</Text>
                        <FlatList
                            data={groups}
                            keyExtractor={item => String(item.id)}
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    style={[s.modalItem, selectedGroup?.id === item.id && { backgroundColor: '#F0FDF4' }]}
                                    onPress={() => { setSelectedGroup(item); setShowGroupPicker(false); }}
                                >
                                    <Text style={[s.modalItemText, selectedGroup?.id === item.id && { color: EMERALD, fontFamily: 'Cairo_700Bold' }]}>{item.name}</Text>
                                </TouchableOpacity>
                            )}
                        />
                    </View>
                </Pressable>
            </Modal>

            <Modal visible={showDatePicker} transparent animationType="fade">
                <Pressable style={s.modalOverlay} onPress={() => setShowDatePicker(false)}>
                    <View style={s.modalCard}>
                        <Text style={s.modalTitle}>اختر التاريخ</Text>
                        <View style={s.quickDates}>
                            <TouchableOpacity
                                style={s.quickDateBtn}
                                onPress={() => { setSelectedDate(new Date().toISOString().split('T')[0]); setShowDatePicker(false); }}
                            >
                                <Text style={s.quickDateTxt}>اليوم</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={s.quickDateBtn}
                                onPress={() => { setSelectedDate(new Date(Date.now() - 86400000).toISOString().split('T')[0]); setShowDatePicker(false); }}
                            >
                                <Text style={s.quickDateTxt}>أمس</Text>
                            </TouchableOpacity>
                        </View>
                        <TextInput
                            style={s.dateInput}
                            placeholder="YYYY-MM-DD"
                            value={selectedDate}
                            onChangeText={setSelectedDate}
                            textAlign="center"
                        />
                        <TouchableOpacity style={s.confirmDateBtn} onPress={() => setShowDatePicker(false)}>
                            <Text style={s.confirmDateTxt}>تأكيد</Text>
                        </TouchableOpacity>
                    </View>
                </Pressable>
            </Modal>
        </View>
    )
}

const s = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f9fafb' },
    header: {
        paddingTop: 45,
        paddingBottom: 16,
        paddingHorizontal: 20,
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
    },
    headerTopRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
        gap: 12,
        width: '100%',
    },
    backBtn: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(255,255,255,0.3)',
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    headerActions: {
        flexDirection: 'row-reverse',
        gap: 12,
    },
    headerActionBtn: {
        height: 44,
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        paddingHorizontal: 12,
    },
    saveBtnCompact: { backgroundColor: LIGHT_GREEN, minWidth: 70, height: 32, borderRadius: 10 },
    printBtnCompact: { backgroundColor: '#fff', borderWidth: 1, borderColor: 'rgba(0,0,0,0.05)', width: 44 },
    btnInner: { flexDirection: 'row-reverse', alignItems: 'center' },
    saveBtnTxt: { fontFamily: 'Cairo_700Bold', fontSize: 13, color: '#fff' },
    titleArea: {
        marginTop: 2,
        width: '100%',
    },
    subtitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 2,
        width: '100%',
    },
    headerTitle: {
        fontFamily: 'Cairo_800ExtraBold',
        fontSize: 20,
        color: '#fff',
    },
    headerSubtitle: {
        fontFamily: 'Cairo_400Regular',
        fontSize: 14,
        color: 'rgba(255,255,255,0.8)',
        textAlign: 'left',
        marginTop: 4,
    },

    filterBarContainer: {
        backgroundColor: '#f9fafb',
        paddingHorizontal: 16,
        paddingTop: 10,
        paddingBottom: 10,
    },
    filterCard: {
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 16,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
    },
    divider: {
        height: 1,
        backgroundColor: '#f3f4f6',
        marginVertical: 12,
    },
    controlBtn: {
        flex: 1,
        minWidth: 100,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f8fafc',
        paddingHorizontal: 10,
        paddingVertical: 10,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#e2e8f0',
    },
    controlBtnTxt: {
        fontFamily: 'Cairo_600SemiBold',
        fontSize: 12,
        color: VK_TEXT_MAIN,
        flex: 1,
        textAlign: 'left',
    },
    searchWrapper: {
        flex: 2,
        minWidth: 150,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f8fafc',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#e2e8f0',
    },
    searchInput: {
        flex: 1,
        fontFamily: 'Cairo_400Regular',
        fontSize: 13,
        color: VK_TEXT_MAIN,
        padding: 0,
        textAlign: 'left',
    },

    listContainer: {
        padding: 16,
        paddingTop: 8,
    },
    studentRow: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 12,
        marginBottom: 10,
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#f1f5f9',
    },
    studentIdx: {
        fontFamily: 'Cairo_700Bold',
        fontSize: 14,
        color: VK_TEXT_SUB,
        width: 30,
        textAlign: 'left',
    },
    filterRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    miniStats: {
        flexDirection: 'row',
        gap: 12,
        paddingRight: 4,
    },
    miniStatItem: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    miniStatVal: {
        fontFamily: 'Cairo_800ExtraBold',
        fontSize: 14,
        width: 18,
        textAlign: 'center',
    },
    miniDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        marginRight: 4,
    },
    studentInfo: {
        flex: 1.5,
        marginHorizontal: 10,
        alignItems: 'flex-start',
        justifyContent: 'center',
        textAlign: 'left',
    },
    studentName: {
        fontFamily: 'Cairo_700Bold',
        fontSize: 15,
        color: VK_TEXT_MAIN,
        textAlign: 'left',
        flexWrap: 'wrap',
    },
    studentGrpTxt: {
        fontFamily: 'Cairo_400Regular',
        fontSize: 10,
        color: EMERALD,
        marginTop: 1,
        textAlign: 'left',
    },
    attendanceActions: {
        flexDirection: 'row',
        gap: 4,
    },
    attBtn: {
        paddingHorizontal: 8,
        paddingVertical: 5,
        borderRadius: 8,
        backgroundColor: '#f8fafc',
        borderWidth: 1,
        borderColor: '#e2e8f0',
        minWidth: 55,
        alignItems: 'center',
    },
    attBtnPresent: { backgroundColor: LIGHT_GREEN, borderColor: LIGHT_GREEN },
    attBtnLate: { backgroundColor: GOLDEN, borderColor: GOLDEN },
    attBtnAbsent: { backgroundColor: '#EF4444', borderColor: '#EF4444' },
    attBtnTxt: {
        fontFamily: 'Cairo_600SemiBold',
        fontSize: 10,
        color: VK_TEXT_SUB,
    },
    attBtnTxtActive: {
        color: '#fff',
        fontFamily: 'Cairo_700Bold',
    },

    fillSlot: {
        width: 40,
    },
    // Modal Styles
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        padding: 20,
    },
    modalCard: {
        backgroundColor: '#fff',
        borderRadius: 24,
        padding: 24,
    },
    modalTitle: {
        fontFamily: 'Cairo_700Bold',
        fontSize: 18,
        color: VK_TEXT_MAIN,
        marginBottom: 20,
        textAlign: 'center',
    },
    modalItem: {
        paddingVertical: 14,
        paddingHorizontal: 16,
        borderRadius: 12,
        marginBottom: 4,
    },
    modalItemText: {
        fontFamily: 'Cairo_600SemiBold',
        fontSize: 15,
        color: VK_TEXT_MAIN,
        textAlign: 'left',
    },
    quickDates: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 20,
    },
    quickDateBtn: {
        flex: 1,
        backgroundColor: '#f1f5f9',
        paddingVertical: 12,
        borderRadius: 12,
        alignItems: 'center',
    },
    quickDateTxt: {
        fontFamily: 'Cairo_700Bold',
        fontSize: 14,
        color: VK_TEXT_MAIN,
    },
    dateInput: {
        backgroundColor: '#f8fafc',
        borderRadius: 12,
        padding: 14,
        borderWidth: 1,
        borderColor: '#e2e8f0',
        fontSize: 16,
        fontFamily: 'Cairo_600SemiBold',
        marginBottom: 20,
    },
    confirmDateBtn: {
        backgroundColor: EMERALD,
        paddingVertical: 14,
        borderRadius: 12,
        alignItems: 'center',
    },
    confirmDateTxt: {
        fontFamily: 'Cairo_700Bold',
        fontSize: 16,
        color: '#fff',
    }
})
