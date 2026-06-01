import React, { useState, useEffect, useCallback } from 'react'
import {
    View, Text, StyleSheet, FlatList, TouchableOpacity,
    ActivityIndicator, RefreshControl, Platform, TextInput, ImageBackground
} from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { ChevronRight, ChevronLeft, Search, RefreshCw, User, ArrowRight } from 'lucide-react-native'
import { C, F, G } from '../../lib/globalStyles'
import { supabase } from '../../lib/supabase'

const EMERALD_DEEP = '#064E3B'
const EMERALD = '#047857'
const LIGHT_GREEN = '#10B981'
const TEAL = '#0D9488'
const ZELLIGE_PATTERN = "data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l15 15-15 15-15-15zM30 60l15-15-15-15-15 15zM0 30l15-15 15 15-15 15zM60 30l-15-15-15 15 15 15z' fill='%2310b981' fill-opacity='0.06' fill-rule='evenodd'/%3E%3C/svg%3E"
const VK_TEXT_MAIN = '#1a1a2e'
const VK_TEXT_SUB = '#64748b'
import StudentAvatar from '../../components/StudentAvatar'
import AddRecordModal from '../../components/AddRecordModal'

export default function GroupStudentsScreen({ route, navigation }: any) {
    const { group } = route.params
    const [loading, setLoading] = useState(true)
    const [refreshing, setRefreshing] = useState(false)
    const [students, setStudents] = useState<any[]>([])
    const [searchQuery, setSearchQuery] = useState('')

    const loadData = useCallback(async () => {
        try {
            setLoading(true)
            const { data: sgData } = await supabase.from('student_groups').select('student_id').eq('group_id', group.id)
            const ids = (sgData || []).map((r: any) => r.student_id)

            if (!ids.length) { setStudents([]); return }

            const { data } = await supabase.from('students').select('*').in('id', ids).order('first_name')
            setStudents(data || [])

        } catch (e) { console.error(e) }
        finally { setLoading(false); setRefreshing(false) }
    }, [group.id])

    useEffect(() => { loadData() }, [loadData])

    const filteredStudents = students.filter(s => {
        const q = searchQuery.toLowerCase()
        return (s.first_name || '').toLowerCase().includes(q) || (s.last_name || '').toLowerCase().includes(q)
    })



    return (
        <View style={G.screen}>
            {/* Premium Header */}
            <LinearGradient colors={[EMERALD_DEEP, EMERALD]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={st.header}>
                <ImageBackground source={{ uri: ZELLIGE_PATTERN }} style={StyleSheet.absoluteFill} imageStyle={{ opacity: 0.12, resizeMode: 'repeat' }} />

                <View style={st.headerContent}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={st.backBtn}>
                        <ArrowRight size={26} color="#fff" strokeWidth={3} />
                    </TouchableOpacity>
                    <View style={st.headerTitleArea}>
                        <Text style={st.headerTitle} numberOfLines={1}>{group.name}</Text>
                        <Text style={st.headerSub}>{students.length} طالباً في هذا الفوج</Text>
                    </View>
                    <TouchableOpacity onPress={loadData} style={st.syncBtn} activeOpacity={0.7}>
                        <RefreshCw size={20} color="#fff" />
                    </TouchableOpacity>
                </View>

                {/* Sub-Header Search Box */}
                <View style={st.searchContainer}>
                    <Search size={18} color={VK_TEXT_SUB} style={{ marginLeft: 10 }} />
                    <TextInput
                        style={st.searchInput}
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                        placeholder="ابحث عن طالب..."
                        placeholderTextColor={VK_TEXT_SUB}
                    />
                </View>
            </LinearGradient>

            {loading ? (
                <View style={st.center}><ActivityIndicator size="large" color={C.primary} /></View>
            ) : (
                <FlatList
                    data={filteredStudents}
                    keyExtractor={item => String(item.id)}
                    contentContainerStyle={{ padding: 12, paddingBottom: 100 }}
                    refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); loadData() }} colors={[C.primary3]} />}
                    renderItem={({ item, index }) => (
                        <TouchableOpacity
                            style={st.stuCard}
                            onPress={() => navigation.navigate('StudentProfile', { student: item, isTeacherMode: true, groupId: group.id })}
                            activeOpacity={0.7}
                        >
                            <ChevronLeft size={20} color="#CBD5E1" />
                            <View style={st.stuInfoCol}>
                                <View style={st.stuInfoTxt}>
                                    <Text style={st.stuName} numberOfLines={1}>{item.first_name} {item.last_name}</Text>
                                    <Text style={st.stuIdTxt}>قيد الدراسة • {String(index + 1).padStart(2, '0')}</Text>
                                </View>
                                <View style={st.avatarWrapper}>
                                    <StudentAvatar student={item} size={42} />
                                </View>
                            </View>
                        </TouchableOpacity>
                    )}
                    ListEmptyComponent={<View style={st.empty}><Text style={st.emptyTxt}>لا يوجد طلاب مطابقين للبحث</Text></View>}
                />
            )}
        </View>
    )
}

const st = StyleSheet.create({
    center: { flex: 1, justifyContent: 'center', alignItems: 'center' },

    header: {
        paddingTop: Platform.OS === 'ios' ? 50 : 40, paddingBottom: 20, paddingHorizontal: 16,
        borderBottomLeftRadius: 24, borderBottomRightRadius: 24,
        elevation: 8, shadowColor: EMERALD_DEEP, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.15, shadowRadius: 10,
        overflow: 'hidden',
    },
    headerContent: { flexDirection: 'row', alignItems: 'center', marginBottom: 16, gap: 12 },
    backBtn: {
        width: 44, height: 44, borderRadius: 22,
        backgroundColor: 'rgba(255,255,255,0.3)',
        justifyContent: 'center', alignItems: 'center',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    headerTitleArea: { flex: 1, alignItems: 'flex-start' },
    headerTitle: { fontFamily: F.xb, fontSize: 18, color: '#fff', textAlign: 'left' },
    headerSub: { fontFamily: F.r, fontSize: 12, color: 'rgba(255,255,255,0.7)', marginTop: 2, textAlign: 'left' },
    syncBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.15)', alignItems: 'center', justifyContent: 'center' },

    searchContainer: {
        backgroundColor: '#fff', flexDirection: 'row-reverse', alignItems: 'center',
        paddingHorizontal: 12, height: 44, borderRadius: 12,
        shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 5, elevation: 2,
    },
    searchInput: { flex: 1, fontFamily: F.sb, fontSize: 14, color: VK_TEXT_MAIN, textAlign: 'right', paddingVertical: 8 },

    stuCard: {
        backgroundColor: '#fff', borderRadius: 16, padding: 12, marginBottom: 10,
        flexDirection: 'row-reverse', alignItems: 'center',
        elevation: 2, shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 8,
        borderWidth: 1, borderColor: '#F1F5F9',
    },
    stuInfoCol: { flex: 1, flexDirection: 'row-reverse', alignItems: 'center' },
    stuInfoTxt: { flex: 1, alignItems: 'flex-start', marginHorizontal: 12 },
    stuName: { fontFamily: F.b, fontSize: 15, color: VK_TEXT_MAIN, textAlign: 'left' },
    stuIdTxt: { fontFamily: F.r, fontSize: 11, color: VK_TEXT_SUB, marginTop: 4, textAlign: 'left' },
    avatarWrapper: { width: 42, height: 42, borderRadius: 21, backgroundColor: '#F8FAFC', overflow: 'hidden' },

    empty: { alignItems: 'center', marginTop: 50, opacity: 0.5 },
    emptyTxt: { fontFamily: F.sb, fontSize: 14, color: VK_TEXT_SUB },
})
