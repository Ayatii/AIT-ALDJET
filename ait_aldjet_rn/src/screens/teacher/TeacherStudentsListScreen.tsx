import React, { useState, useEffect } from 'react'
import {
    View, Text, StyleSheet, ScrollView, TouchableOpacity,
    TextInput, ActivityIndicator, ImageBackground, StatusBar, Image
} from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { Search, Eye, ChevronRight, ChevronLeft, User, ArrowRight } from 'lucide-react-native'
import { supabase } from '../../lib/supabase'
import { F } from '../../lib/globalStyles'
import StudentAvatar from '../../components/StudentAvatar'

// --- Theme Colors ---
const EMERALD_DEEP = '#064E3B'
const EMERALD = '#047857'
const LIGHT_GREEN = '#10B981'
const BACKGROUND = '#FDFAF6' // Warm off-white
const TEXT_MAIN = '#1a1a2e'
const TEXT_SUB = '#64748b'
const ZELLIGE_PATTERN = "data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l15 15-15 15-15-15zM30 60l15-15-15-15-15 15zM0 30l15-15 15 15-15 15zM60 30l-15-15-15 15 15 15z' fill='%2310b981' fill-opacity='0.06' fill-rule='evenodd'/%3E%3C/svg%3E"

export default function TeacherStudentsListScreen({ navigation }: any) {
    const [students, setStudents] = useState<any[]>([])
    const [filteredStudents, setFilteredStudents] = useState<any[]>([])
    const [searchQuery, setSearchQuery] = useState('')
    const [loading, setLoading] = useState(true)

    const loadStudents = async () => {
        setLoading(true)
        try {
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) return

            // 1. Get Teacher ID
            const { data: teacherRow } = await supabase
                .from('teachers')
                .select('id')
                .eq('email', user.email)
                .single()

            if (!teacherRow?.id) { setLoading(false); return }

            // 2. Get Teacher's Groups
            const { data: groups } = await supabase
                .from('groups')
                .select('id')
                .eq('teacher_id', teacherRow.id)

            const groupIds = (groups || []).map((g: any) => g.id)

            if (groupIds.length === 0) {
                setStudents([])
                setFilteredStudents([])
                setLoading(false)
                return
            }

            // 3. Get Students in those Groups
            const { data: studentGroups } = await supabase
                .from('student_groups')
                .select('student_id, group_id, groups(name), students(*)')
                .in('group_id', groupIds)

            // Deduplicate (a student might be in multiple groups, though rare)
            const uniqueStudentsMap = new Map()
            studentGroups?.forEach(sg => {
                const student = sg.students as any
                if (student && !uniqueStudentsMap.has(student.id)) {
                    student.group_name = (sg as any).groups?.name || 'بدون فوج'
                    uniqueStudentsMap.set(student.id, student)
                }
            })

            const studentList = Array.from(uniqueStudentsMap.values())

            // Sort alphabetically by first name
            studentList.sort((a, b) => (a.first_name || '').localeCompare(b.first_name || ''))

            setStudents(studentList)
            setFilteredStudents(studentList)
        } catch (error) {
            console.error("Error loading students:", error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => { loadStudents() }, [])

    // Real-time local search filter
    useEffect(() => {
        if (!searchQuery.trim()) {
            setFilteredStudents(students)
            return
        }

        const query = searchQuery.toLowerCase().trim()
        const filtered = students.filter(s => {
            const fullName = `${s.first_name || ''} ${s.last_name || ''}`.toLowerCase()
            const groupName = s.group_name?.toLowerCase() || ''
            return fullName.includes(query) || groupName.includes(query)
        })
        setFilteredStudents(filtered)
    }, [searchQuery, students])

    const getIdentifier = (s: any) => {
        return `AG-${String(s.id).padStart(4, '0')}` // Mock identifier generation resembling "AG-0010"
    }

    return (
        <ImageBackground source={{ uri: ZELLIGE_PATTERN }} style={[st.screen, { backgroundColor: BACKGROUND }]} imageStyle={{ resizeMode: 'repeat', opacity: 0.8 }}>
            <StatusBar barStyle="light-content" backgroundColor={EMERALD_DEEP} />

            {/* Header */}
            <LinearGradient colors={[EMERALD_DEEP, EMERALD]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={st.header}>
                <ImageBackground source={{ uri: ZELLIGE_PATTERN }} style={StyleSheet.absoluteFill} imageStyle={{ opacity: 0.12, resizeMode: 'repeat' }} />
                <View style={st.headerContent}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={st.backBtn}>
                        <ArrowRight size={26} color="#fff" strokeWidth={3} />
                    </TouchableOpacity>
                    <View style={st.headerTitleArea}>
                        <Text style={st.headerTitle}>قائمة الطلاب</Text>
                        <Text style={st.headerSub}>إدارة ومتابعة طلاب المدرسة القرآنية بشكل مفصل</Text>
                    </View>
                </View>

                {/* Search Bar matching Desktop UI */}
                <View style={st.searchContainer}>
                    <TextInput
                        style={st.searchInput}
                        placeholder="البحث عن طريق الاسم، اللقب، أو الفوج..."
                        placeholderTextColor="#9CA3AF"
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                        textAlign="right"
                    />
                    <Search size={20} color="#6B7280" style={{ marginLeft: 10 }} />
                </View>
            </LinearGradient>

            {/* List */}
            {loading ? (
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                    <ActivityIndicator size="large" color={EMERALD_DEEP} />
                </View>
            ) : (
                <ScrollView contentContainerStyle={st.listContent} showsVerticalScrollIndicator={false}>
                    {/* Summary row mimicking desktop */}
                    <View style={st.summaryRow}>
                        <Text style={st.summaryCountVal}>{filteredStudents.length}</Text>
                        <Text style={st.summaryCountTxt}>إجمالي الطلاب: </Text>
                    </View>

                    {filteredStudents.length === 0 ? (
                        <View style={st.emptyState}>
                            <Search size={48} color="#D1D5DB" />
                            <Text style={st.emptyText}>لا يوجد طلاب مطابقين للبحث</Text>
                        </View>
                    ) : (
                        filteredStudents.map((student, index) => (
                            <TouchableOpacity
                                key={student.id}
                                style={st.studentCard}
                                onPress={() => navigation.navigate('StudentProfile', { student, isTeacherMode: true, groupId: student.group_id })}
                                activeOpacity={0.7}
                            >
                                <View style={st.cardMain}>
                                    <View style={{ marginRight: 12 }}>
                                        <StudentAvatar student={student} size={42} />
                                    </View>
                                    <View style={st.studentInfo}>
                                        <Text style={st.studentName}>{student.first_name} {student.last_name}</Text>
                                        <Text style={st.studentId}>{getIdentifier(student)} • {student.group_name}</Text>
                                    </View>
                                    <ChevronLeft size={20} color="#CBD5E1" style={{ marginLeft: 8 }} />
                                </View>
                            </TouchableOpacity>
                        ))
                    )}
                </ScrollView>
            )}
        </ImageBackground>
    )
}

const st = StyleSheet.create({
    screen: { flex: 1 },
    header: {
        paddingTop: 50, paddingBottom: 24, paddingHorizontal: 20,
        borderBottomLeftRadius: 30, borderBottomRightRadius: 30,
        elevation: 8, shadowColor: EMERALD_DEEP, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 12,
        overflow: 'hidden',
    },
    headerContent: {
        flexDirection: 'row', alignItems: 'center', marginBottom: 20, gap: 12,
    },
    backBtn: {
        width: 44, height: 44, borderRadius: 22, backgroundColor: 'rgba(255,255,255,0.3)',
        justifyContent: 'center', alignItems: 'center',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    headerTitleArea: { flex: 1, alignItems: 'flex-start' },
    headerTitle: { fontFamily: F.xb, fontSize: 22, color: '#fff', textAlign: 'left' },
    headerSub: { fontFamily: F.r, fontSize: 13, color: 'rgba(255,255,255,0.85)', marginTop: 4, textAlign: 'left' },

    // Modern Search Bar replacing the desktop 100% width row
    searchContainer: {
        backgroundColor: '#fff', flexDirection: 'row-reverse', alignItems: 'center',
        borderRadius: 16, paddingHorizontal: 16, height: 50,
        shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 6, elevation: 3,
    },
    searchInput: { flex: 1, fontFamily: F.r, fontSize: 14, color: TEXT_MAIN, height: '100%' },

    listContent: { padding: 16, paddingBottom: 100 },

    summaryRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 16, paddingHorizontal: 4 },
    summaryCountTxt: { fontFamily: F.sb, fontSize: 14, color: TEXT_SUB },
    summaryCountVal: { fontFamily: F.xb, fontSize: 16, color: EMERALD_DEEP, marginLeft: 6, backgroundColor: '#ECFDF5', paddingHorizontal: 10, paddingVertical: 2, borderRadius: 12 },

    emptyState: { alignItems: 'center', justifyContent: 'center', marginTop: 60, opacity: 0.6 },
    emptyText: { fontFamily: F.sb, fontSize: 16, color: TEXT_SUB, marginTop: 12 },

    // Desktop-mimicking List Card
    studentCard: {
        backgroundColor: '#fff', borderRadius: 12, padding: 10, marginBottom: 8,
        borderWidth: 1, borderColor: '#F3F4F6',
        shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.04, shadowRadius: 6, elevation: 1,
    },
    cardMain: { flexDirection: 'row', alignItems: 'center' },
    studentInfo: { flex: 1, alignItems: 'flex-start', justifyContent: 'center' },
    studentName: { fontFamily: F.b, fontSize: 15, color: TEXT_MAIN, textAlign: 'left' },
    studentId: { fontFamily: F.sb, fontSize: 11, color: '#9CA3AF', marginTop: 2 },

    actions: { flexDirection: 'row', gap: 8, marginLeft: 10 },
    actionBtn: { width: 34, height: 34, borderRadius: 10, borderWidth: 1, borderColor: '#F3F4F6', justifyContent: 'center', alignItems: 'center', backgroundColor: '#F9FAFB' }
})
