import React, { useState, useEffect, useCallback } from 'react'
import {
    View, Text, StyleSheet, ScrollView, TouchableOpacity,
    TextInput, ActivityIndicator, RefreshControl, ImageBackground,
    Dimensions, StatusBar, Animated, Pressable, Modal
} from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { Search, Plus, Calendar, Star, ChevronLeft, User, Filter, Trash2, Edit3, Quote, ArrowRight } from 'lucide-react-native'
import { C, F, G } from '../../lib/globalStyles'
import { supabase } from '../../lib/supabase'
import { calculateCompletedAhzab, getHizbProgress } from '../../lib/quranMapping'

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

export default function MemorizationRecordScreen({ navigation }: any) {
    const [loading, setLoading] = useState(true)
    const [refreshing, setRefreshing] = useState(false)
    const [records, setRecords] = useState<any[]>([])
    const [allStudentRecords, setAllStudentRecords] = useState<Map<number, any[]>>(new Map())
    const [searchQuery, setSearchQuery] = useState('')
    const [filteredRecords, setFilteredRecords] = useState<any[]>([])
    const [filterDate, setFilterDate] = useState<string | null>(null)
    const [showDatePicker, setShowDatePicker] = useState(false)
    const [customDateInput, setCustomDateInput] = useState('')

    const loadRecords = useCallback(async (selectedDate?: string | null) => {
        try {
            setLoading(true)
            const activeDate = selectedDate !== undefined ? selectedDate : filterDate
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) return

            // Get groups for this teacher
            const { data: teacherRow } = await supabase
                .from('teachers').select('id').eq('email', user.email).single()
            const teacherId = teacherRow?.id

            if (!teacherId) return

            const { data: groupData } = await supabase.from('groups').select('id').eq('teacher_id', teacherId)
            const groupIds = (groupData || []).map(g => g.id)

            if (groupIds.length === 0) {
                setRecords([])
                setFilteredRecords([])
                return
            }

            // Get students in these groups
            const { data: sgData } = await supabase.from('student_groups').select('student_id').in('group_id', groupIds)
            const studentIds = (sgData || []).map(r => r.student_id)

            if (studentIds.length === 0) {
                setRecords([])
                setFilteredRecords([])
                return
            }

            // Fetch recent memorization records with student info
            let query = supabase
                .from('memorization')
                .select('*, student:students(first_name, last_name, photo)')
                .in('student_id', studentIds)

            if (activeDate) {
                query = query.eq('date', activeDate)
            }

            const { data: recentData, error: recentErr } = await query
                .order('date', { ascending: false })
                .limit(activeDate ? 100 : 50)

            if (recentErr) throw recentErr

            // Also fetch ALL memorization records for these students to calculate their total progress
            const { data: allData, error: allErr } = await supabase
                .from('memorization')
                .select('id, student_id, surah, to_surah, from_ayah, to_ayah, hizb, to_hizb, is_completed, type')
                .in('student_id', studentIds)

            if (allErr) throw allErr

            setRecords(recentData || [])
            // Store all records in a way we can easily access by student_id
            const studentMap = new Map()
            studentIds.forEach(id => {
                studentMap.set(id, (allData || []).filter(r => r.student_id === id))
            })
            setAllStudentRecords(studentMap)
            setFilteredRecords(recentData || [])
        } catch (e) {
            console.error('Error loading records:', e)
        } finally {
            setLoading(false)
            setRefreshing(false)
        }
    }, [])

    useEffect(() => {
        loadRecords()
    }, [loadRecords])

    useEffect(() => {
        if (!searchQuery.trim()) {
            setFilteredRecords(records)
        } else {
            const q = searchQuery.toLowerCase()
            const filtered = records.filter(r => {
                const fullName = `${r.student?.first_name} ${r.student?.last_name}`.toLowerCase()
                return fullName.includes(q) || r.surah?.toLowerCase().includes(q)
            })
            setFilteredRecords(filtered)
        }
    }, [searchQuery, records])

    const formatDate = (dateStr: string) => {
        if (!dateStr) return ''
        const date = new Date(dateStr)
        const year = date.getFullYear()
        const month = String(date.getMonth() + 1).padStart(2, '0')
        const day = String(date.getDate()).padStart(2, '0')
        return `${year}/${month}/${day}`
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

    return (
        <View style={s.container}>
            <StatusBar barStyle="light-content" backgroundColor={EMERALD_DEEP} />

            {/* Header Area */}
            <LinearGradient colors={[EMERALD_DEEP, EMERALD]} style={s.header}>
                <ImageBackground source={{ uri: ZELLIGE_PATTERN }} style={StyleSheet.absoluteFill} imageStyle={{ opacity: 0.1, resizeMode: 'repeat' }} />

                <View style={s.topBar}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={s.backBtn}>
                        <ArrowRight size={26} color="#fff" strokeWidth={3} />
                    </TouchableOpacity>
                    <View style={s.headerTitleArea}>
                        <Text style={s.headerTitle}>سجل الحفظ</Text>
                        <View style={s.titleUnderline} />
                    </View>
                </View>
            </LinearGradient>

            <View style={s.content}>
                {/* Search / Filter Bar */}
                <View style={s.searchContainer}>
                    <View style={s.searchInputWrapper}>
                        <Search size={20} color={VK_TEXT_SUB} style={s.searchIcon} />
                        <TextInput
                            style={s.searchInput}
                            placeholder="بحث عن طالب..."
                            placeholderTextColor={VK_TEXT_SUB}
                            value={searchQuery}
                            onChangeText={setSearchQuery}
                            textAlign="right"
                        />
                    </View>
                    <TouchableOpacity
                        style={[s.filterBtn, filterDate ? s.filterBtnActive : null]}
                        onPress={() => setShowDatePicker(true)}
                    >
                        <Calendar size={20} color={filterDate ? '#fff' : EMERALD} />
                    </TouchableOpacity>
                </View>

                {filterDate && (
                    <View style={s.filterIndicator}>
                        <Text style={s.filterIndicatorTxt}>التاريخ: {formatDate(filterDate)}</Text>
                        <TouchableOpacity onPress={() => { setFilterDate(null); loadRecords(null); }}>
                            <Text style={s.clearFilterTxt}>إلغاء الفلتر</Text>
                        </TouchableOpacity>
                    </View>
                )}

                {loading && !refreshing ? (
                    <View style={s.loaderContainer}>
                        <ActivityIndicator size="large" color={EMERALD} />
                    </View>
                ) : (
                    <ScrollView
                        style={s.list}
                        contentContainerStyle={{ paddingBottom: 40 }}
                        showsVerticalScrollIndicator={false}
                        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); loadRecords(); }} colors={[EMERALD]} />}
                    >
                        {filteredRecords.length > 0 ? (
                            filteredRecords.map((item, idx) => (
                                <View key={item.id} style={s.recordCard}>
                                    <View style={s.recordHeader}>
                                        <View style={s.studentInfo}>
                                            <View style={s.avatarContainer}>
                                                {item.student?.photo ? (
                                                    <ImageBackground source={{ uri: item.student.photo }} style={s.avatar} imageStyle={{ borderRadius: 8 }} />
                                                ) : (
                                                    <View style={[s.avatar, s.avatarPlaceholder]}>
                                                        <User size={20} color={EMERALD} />
                                                    </View>
                                                )}
                                            </View>
                                            <View style={s.nameContainer}>
                                                <Text style={s.studentName}>{item.student?.first_name} {item.student?.last_name}</Text>
                                            </View>
                                        </View>
                                    </View>

                                    {(() => {
                                        const studentMems = allStudentRecords.get(item.student_id) || []
                                        const completedSet = calculateCompletedAhzab(studentMems as any)

                                        // Count also fully memorized through percentages
                                        for (let i = 1; i <= 60; i++) {
                                            if (!completedSet.has(i)) {
                                                const prog = getHizbProgress(i, studentMems as any)
                                                if (prog.percentage === 100) completedSet.add(i)
                                            }
                                        }

                                        const totalAhzab = completedSet.size
                                        const totalPercent = Math.round((totalAhzab / 60) * 100)

                                        // For status percentage
                                        let displayStatus = item.is_completed ? 'مكتمل' : 'جاري'
                                        let statusColor = item.is_completed ? '#059669' : '#D97706'
                                        let statusBg = item.is_completed ? '#ECFDF5' : '#FFFBEB'

                                        if (!item.is_completed && item.hizb) {
                                            const match = item.hizb.match(/\d+/)
                                            if (match) {
                                                const hNum = parseInt(match[0])
                                                const prog = getHizbProgress(hNum, studentMems as any)
                                                if (prog.percentage > 0 && prog.percentage < 100) {
                                                    displayStatus = `جاري (${prog.percentage}%)`
                                                }
                                            }
                                        }

                                        return (
                                            <View style={s.cardBody}>
                                                <View style={s.progressRow}>
                                                    <View style={s.totalProgress}>
                                                        <Text style={s.progressValue}>{totalAhzab} أحزاب ({totalPercent}%)</Text>
                                                    </View>
                                                    <View style={s.recordDateContainer}>
                                                        <Calendar size={12} color={VK_TEXT_SUB} />
                                                        <Text style={s.recordDateText}>{formatDate(item.date)}</Text>
                                                    </View>
                                                </View>

                                                <View style={s.mainInfoRow}>
                                                    <View style={s.rangeSection}>
                                                        <View style={s.compactRange}>
                                                            <View style={s.dot} />
                                                            <Text style={s.surahTextCompact}>{item.to_surah || item.surah} {item.to_ayah ? `(${item.to_ayah})` : ''}</Text>
                                                            <ArrowRight size={12} color={VK_TEXT_SUB} style={{ transform: [{ rotate: '180deg' }], marginHorizontal: 4 }} />
                                                            <Text style={s.surahTextCompact}>{item.surah} {item.from_ayah ? `(${item.from_ayah})` : ''}</Text>
                                                        </View>
                                                    </View>

                                                    <View style={s.badgesSection}>
                                                        <View style={[s.compactBadge, { backgroundColor: statusBg }]}>
                                                            <Text style={[s.compactBadgeTxt, { color: statusColor }]}>{displayStatus}</Text>
                                                        </View>

                                                        <View style={s.compactBadge}>
                                                            <Text style={s.compactBadgeTxtBold}>{item.pages && item.pages !== 0 ? item.pages : '-'} ص</Text>
                                                        </View>

                                                        <View style={[s.compactBadge, { backgroundColor: getEvalColor(item.evaluation) + '15' }]}>
                                                            <Text style={[s.compactBadgeTxt, { color: getEvalColor(item.evaluation), fontFamily: 'Cairo_700Bold' }]}>{evalLabel(item.evaluation)}</Text>
                                                        </View>
                                                    </View>
                                                </View>
                                            </View>
                                        )
                                    })()}

                                    {item.notes && (
                                        <View style={s.notesContainer}>
                                            <Quote size={12} color={VK_TEXT_SUB} style={{ opacity: 0.5 }} />
                                            <Text style={s.notesText} numberOfLines={1}>{item.notes}</Text>
                                        </View>
                                    )}
                                </View>
                            ))
                        ) : (
                            <View style={s.emptyContainer}>
                                <Text style={s.emptyText}>لا توجد سجلات مطابقة للبحث</Text>
                            </View>
                        )}
                    </ScrollView>
                )}
            </View>

            {/* Date Picker Modal */}
            <Modal visible={showDatePicker} transparent animationType="slide">
                <Pressable style={s.modalOverlay} onPress={() => setShowDatePicker(false)}>
                    <View style={s.modalCard}>
                        <Text style={s.modalTitle}>تصفية حسب التاريخ</Text>

                        <View style={s.quickDates}>
                            <TouchableOpacity
                                style={s.quickDateBtn}
                                onPress={() => {
                                    const today = new Date().toISOString().split('T')[0]
                                    setFilterDate(today)
                                    loadRecords(today)
                                    setShowDatePicker(false)
                                }}
                            >
                                <Text style={s.quickDateTxt}>اليوم</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={s.quickDateBtn}
                                onPress={() => {
                                    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0]
                                    setFilterDate(yesterday)
                                    loadRecords(yesterday)
                                    setShowDatePicker(false)
                                }}
                            >
                                <Text style={s.quickDateTxt}>أمس</Text>
                            </TouchableOpacity>
                        </View>

                        <Text style={s.inputLabel}>أو أدخل تاريخاً يدوياً (YYYY-MM-DD):</Text>
                        <TextInput
                            style={s.dateInput}
                            placeholder="2026-03-07"
                            value={customDateInput}
                            onChangeText={setCustomDateInput}
                            textAlign="center"
                        />

                        <TouchableOpacity
                            style={s.applyBtn}
                            onPress={() => {
                                if (customDateInput) {
                                    setFilterDate(customDateInput)
                                    loadRecords(customDateInput)
                                    setShowDatePicker(false)
                                }
                            }}
                        >
                            <Text style={s.applyBtnTxt}>تطبيق</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={s.closeBtn}
                            onPress={() => setShowDatePicker(false)}
                        >
                            <Text style={s.closeBtnTxt}>إغلاق</Text>
                        </TouchableOpacity>
                    </View>
                </Pressable>
            </Modal>
        </View>
    )
}

const s = StyleSheet.create({
    container: { flex: 1, backgroundColor: WARM_BG },
    header: {
        paddingTop: 40,
        paddingBottom: 16,
        paddingHorizontal: 20,
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
        elevation: 8,
        shadowColor: EMERALD_DEEP,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 12,
    },
    topBar: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginBottom: 10,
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
    headerTitleArea: {
        alignItems: 'flex-start',
        flex: 1,
    },
    headerTitle: {
        fontFamily: 'Cairo_700Bold',
        fontSize: 20,
        color: '#fff',
        textAlign: 'left',
    },
    titleUnderline: {
        height: 3,
        width: 30,
        backgroundColor: GOLDEN,
        marginTop: 2,
        borderRadius: 2,
    },
    addBtnSmall: {
        width: 38,
        height: 38,
        borderRadius: 10,
        backgroundColor: 'rgba(255,255,255,0.15)',
        justifyContent: 'center',
        alignItems: 'center',
    },

    content: {
        flex: 1,
        paddingHorizontal: 16,
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        marginTop: 16,
        marginBottom: 16,
    },
    searchInputWrapper: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 12,
        paddingHorizontal: 12,
        height: 50,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
    },
    searchIcon: {
        marginRight: 8,
    },
    searchInput: {
        flex: 1,
        fontFamily: 'Cairo_400Regular',
        fontSize: 14,
        color: VK_TEXT_MAIN,
        height: '100%',
    },
    filterBtn: {
        width: 50,
        height: 50,
        backgroundColor: '#fff',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 4,
    },
    filterBtnActive: {
        backgroundColor: EMERALD,
    },
    filterIndicator: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#ECFDF5',
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 12,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: 'rgba(4,120,87,0.1)',
    },
    filterIndicatorTxt: {
        fontFamily: 'Cairo_600SemiBold',
        fontSize: 13,
        color: EMERALD_DEEP,
    },
    clearFilterTxt: {
        fontFamily: 'Cairo_700Bold',
        fontSize: 13,
        color: '#EF4444',
    },

    list: {
        flex: 1,
    },
    recordCard: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 12,
        marginBottom: 8,
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.04)',
        elevation: 2,
    },
    recordHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    studentInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    avatarContainer: {
        marginRight: 0,
    },
    avatar: {
        width: 38,
        height: 38,
        borderRadius: 8,
    },
    avatarPlaceholder: {
        width: 38,
        height: 38,
        borderRadius: 8,
        backgroundColor: '#ECFDF5',
        justifyContent: 'center',
        alignItems: 'center',
    },
    nameContainer: {
        alignItems: 'flex-start',
        marginRight: 12,
    },
    studentName: {
        fontFamily: 'Cairo_700Bold',
        fontSize: 15,
        color: VK_TEXT_MAIN,
    },
    recordDate: {
        fontFamily: 'Cairo_400Regular',
        fontSize: 12,
        color: VK_TEXT_SUB,
    },
    actionIcons: {
        flexDirection: 'row',
        gap: 8,
    },
    iconBtn: {
        width: 32,
        height: 32,
        borderRadius: 8,
        backgroundColor: '#F0FDF4',
        justifyContent: 'center',
        alignItems: 'center',
    },
    divider: {
        height: 1,
        backgroundColor: '#F3F4F6',
        marginVertical: 12,
    },
    recordDetails: {
        flexDirection: 'row-reverse',
        justifyContent: 'space-between',
    },
    cardBody: {
        marginTop: 4,
    },
    mainInfoRow: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 4,
    },
    rangeSection: {
        flex: 1.2,
    },
    badgesSection: {
        flex: 1,
        flexDirection: 'row-reverse',
        alignItems: 'center',
        gap: 6,
    },
    compactRange: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        backgroundColor: '#F9FAFB',
        paddingHorizontal: 6,
        paddingVertical: 4,
        borderRadius: 8,
    },
    dot: {
        width: 3,
        height: 3,
        borderRadius: 1.5,
        backgroundColor: GOLDEN,
        marginLeft: 6,
    },
    surahTextCompact: {
        fontFamily: 'Cairo_700Bold',
        fontSize: 11,
        color: EMERALD,
    },
    compactBadge: {
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 6,
        backgroundColor: '#F3F4F6',
        minWidth: 40,
        alignItems: 'center',
    },
    compactBadgeTxt: {
        fontFamily: 'Cairo_600SemiBold',
        fontSize: 10,
    },
    compactBadgeTxtBold: {
        fontFamily: 'Cairo_700Bold',
        fontSize: 11,
        color: VK_TEXT_MAIN,
    },
    surahText: {
        fontFamily: 'Cairo_700Bold',
        fontSize: 12,
        color: EMERALD,
    },
    statusBadge: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
    },
    statusTxt: {
        fontFamily: 'Cairo_700Bold',
        fontSize: 11,
    },
    evalBadge: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
    },
    evalTxt: {
        fontFamily: 'Cairo_700Bold',
        fontSize: 11,
    },
    progressRow: {
        flexDirection: 'row-reverse',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    totalProgress: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        gap: 6,
    },
    progressLabel: {
        fontFamily: 'Cairo_400Regular',
        fontSize: 11,
        color: VK_TEXT_SUB,
    },
    progressValue: {
        fontFamily: 'Cairo_700Bold',
        fontSize: 13,
        color: EMERALD,
    },
    recordDateContainer: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        gap: 4,
    },
    recordDateText: {
        fontFamily: 'Cairo_400Regular',
        fontSize: 11,
        color: VK_TEXT_SUB,
    },
    rangeContainer: {
        alignItems: 'flex-start',
    },
    pagesBadge: {
        backgroundColor: '#F3F4F6',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 6,
    },
    pagesTxt: {
        fontFamily: 'Cairo_700Bold',
        fontSize: 12,
        color: VK_TEXT_MAIN,
    },
    notesContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginTop: 12,
        backgroundColor: '#F9FAFB',
        padding: 8,
        borderRadius: 8,
    },
    notesText: {
        flex: 1,
        fontFamily: 'Cairo_400Regular',
        fontSize: 11,
        color: VK_TEXT_SUB,
        textAlign: 'right',
    },

    loaderContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingTop: 50,
    },
    emptyContainer: {
        padding: 40,
        alignItems: 'center',
    },
    emptyText: {
        fontFamily: 'Cairo_400Regular',
        color: VK_TEXT_SUB,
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
        alignItems: 'center',
    },
    modalTitle: {
        fontFamily: 'Cairo_700Bold',
        fontSize: 18,
        color: VK_TEXT_MAIN,
        marginBottom: 20,
    },
    quickDates: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 24,
    },
    quickDateBtn: {
        paddingHorizontal: 24,
        paddingVertical: 10,
        borderRadius: 12,
        backgroundColor: '#F3F4F6',
    },
    quickDateTxt: {
        fontFamily: 'Cairo_700Bold',
        fontSize: 14,
        color: VK_TEXT_MAIN,
    },
    inputLabel: {
        fontFamily: 'Cairo_600SemiBold',
        fontSize: 13,
        color: VK_TEXT_SUB,
        marginBottom: 8,
        alignSelf: 'center',
        textAlign: 'center',
        width: '100%',
    },
    dateInput: {
        width: '100%',
        backgroundColor: '#F9FAFB',
        borderRadius: 12,
        padding: 14,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        fontSize: 16,
        marginBottom: 20,
        fontFamily: 'Cairo_400Regular',
    },
    applyBtn: {
        width: '100%',
        backgroundColor: EMERALD,
        paddingVertical: 14,
        borderRadius: 12,
        alignItems: 'center',
        marginBottom: 12,
    },
    applyBtnTxt: {
        fontFamily: 'Cairo_700Bold',
        fontSize: 16,
        color: '#fff',
    },
    closeBtn: {
        paddingVertical: 10,
    },
    closeBtnTxt: {
        fontFamily: 'Cairo_600SemiBold',
        fontSize: 14,
        color: '#6B7280',
    },
})
