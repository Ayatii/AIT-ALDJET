import React, { useState, useEffect, useCallback } from 'react'
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator, RefreshControl, TextInput, Platform } from 'react-native'
import { C, F, G, rtl } from '../../lib/globalStyles'
import { supabase } from '../../lib/supabase'
import StudentAvatar from '../../components/StudentAvatar'
import { useFocusEffect } from '@react-navigation/native'

export default function StudentListScreen({ navigation }: any) {
    const [students, setStudents] = useState<any[]>([])
    const [filtered, setFiltered] = useState<any[]>([])
    const [search, setSearch] = useState('')
    const [loading, setLoading] = useState(true)
    const [refreshing, setRefreshing] = useState(false)

    const load = useCallback(async (isSilent = false) => {
        if (!isSilent) setLoading(true)
        try {
            const { data } = await supabase.from('students').select('*').order('first_name')
            const list = data || []
            setStudents(list)
            setFiltered(list)
        } catch (error) {
            console.error('Error loading students:', error)
        } finally {
            setLoading(false)
            setRefreshing(false)
        }
    }, [])

    useFocusEffect(
        useCallback(() => {
            load(true)
        }, [load])
    )

    useEffect(() => {
        if (!search) { setFiltered(students); return }
        const q = search.toLowerCase()
        setFiltered(students.filter(s =>
            `${s.first_name} ${s.last_name}`.toLowerCase().includes(q) ||
            (s.uid && s.uid.toLowerCase().includes(q))
        ))
    }, [search, students])

    const handleSync = () => {
        setRefreshing(true)
        load()
    }

    if (loading) return <View style={st.center}><ActivityIndicator size="large" color={C.primary} /></View>

    return (
        <View style={G.screen}>
            {/* ── PREMIUM HEADER ── */}
            <View style={st.header}>
                <TouchableOpacity onPress={handleSync} style={st.syncBtn} activeOpacity={0.7}>
                    <Text style={{ fontSize: 20 }}>🔄</Text>
                </TouchableOpacity>

                <View style={st.headerContent}>
                    <View style={st.headerBadge}>
                        <Text style={st.headerBadgeTxt}>{students.length} طالب</Text>
                    </View>
                    <Text style={st.headerTitle}>قائمة الطلاب</Text>
                </View>
            </View>

            {/* ── PREMIUM SEARCH ── */}
            <View style={st.searchContainer}>
                <View style={[st.searchWrapper, G.card]}>
                    <Text style={st.searchIcon}>🔍</Text>
                    <TextInput
                        style={st.searchInput}
                        value={search}
                        onChangeText={setSearch}
                        placeholder="ابحث عن طريق الاسم أو المعرف..."
                        placeholderTextColor={C.sub}
                        textAlign="right"
                    />
                </View>
            </View>

            {/* ── STUDENT LIST ── */}
            <FlatList
                data={filtered}
                keyExtractor={item => String(item.id)}
                contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 8, paddingBottom: 100 }}
                showsVerticalScrollIndicator={false}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={handleSync}
                        colors={[C.primary]}
                        tintColor={C.primary}
                    />
                }
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={[st.stuCard]}
                        onPress={() => navigation.navigate('StudentProfile', { student: item })}
                        activeOpacity={0.8}
                    >
                        <View style={st.chevron}><Text style={st.chevronTxt}>›</Text></View>

                        <View style={st.stuInfo}>
                            <Text style={st.stuName} numberOfLines={1}>{item.first_name} {item.last_name}</Text>
                            <View style={st.stuMeta}>
                                <Text style={st.stuGroup} numberOfLines={1}>{item.group_name || 'بدون فوج'}</Text>
                                {item.uid && (
                                    <View style={st.uidBadge}>
                                        <Text style={st.uidTxt}>{item.uid}</Text>
                                    </View>
                                )}
                            </View>
                        </View>

                        <StudentAvatar student={item} size={48} />
                    </TouchableOpacity>
                )}
                ListEmptyComponent={
                    <View style={st.emptyState}>
                        <Text style={{ fontSize: 40, marginBottom: 12 }}>🔍</Text>
                        <Text style={st.emptyTxt}>لم يتم العثور على أي طالب</Text>
                    </View>
                }
            />

            {/* ── FLOATING ACTION BUTTON ── */}
            <TouchableOpacity
                style={[G.fab, { shadowColor: C.primary, elevation: 8 }]}
                onPress={() => navigation.navigate('StudentForm', { student: null })}
            >
                <Text style={G.fabText}>+</Text>
            </TouchableOpacity>
        </View>
    )
}

const st = StyleSheet.create({
    center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: C.bg },

    header: {
        backgroundColor: C.primary,
        paddingTop: Platform.OS === 'android' ? 48 : 56,
        paddingBottom: 24,
        paddingHorizontal: 20,
        flexDirection: 'row-reverse',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24,
    },
    headerContent: { alignItems: 'flex-end' },
    headerTitle: { fontFamily: F.xb, fontSize: 22, color: C.white, textAlign: 'right' },
    headerBadge: {
        backgroundColor: 'rgba(255,255,255,0.15)',
        paddingHorizontal: 10,
        paddingVertical: 3,
        borderRadius: 12,
        marginBottom: 4,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)'
    },
    headerBadgeTxt: { fontFamily: F.sb, fontSize: 12, color: C.white },
    syncBtn: {
        backgroundColor: 'rgba(255,255,255,0.15)',
        width: 44,
        height: 44,
        borderRadius: 14,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)'
    },

    searchContainer: {
        paddingHorizontal: 16,
        marginTop: -22,
        zIndex: 10,
    },
    searchWrapper: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        paddingHorizontal: 14,
        paddingVertical: Platform.OS === 'ios' ? 12 : 2,
        borderRadius: 16,
        marginBottom: 0,
        backgroundColor: C.white,
    },
    searchIcon: { fontSize: 18, color: C.sub, marginLeft: 10 },
    searchInput: {
        flex: 1,
        fontFamily: F.r,
        fontSize: 14,
        color: C.text,
        textAlign: 'right',
    },

    stuCard: {
        backgroundColor: C.white,
        borderRadius: 18,
        padding: 12,
        marginBottom: 10,
        flexDirection: 'row-reverse',
        alignItems: 'center',
        elevation: 2,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 2 },
    },
    stuInfo: { flex: 1, alignItems: 'flex-end', marginHorizontal: 12 },
    stuName: { fontFamily: F.b, fontSize: 15, color: C.text, marginBottom: 2 },
    stuMeta: { flexDirection: 'row-reverse', alignItems: 'center', gap: 8 },
    stuGroup: { fontFamily: F.sb, fontSize: 12, color: C.primary3 },
    uidBadge: {
        backgroundColor: C.primaryBg,
        paddingHorizontal: 6,
        paddingVertical: 1,
        borderRadius: 6,
    },
    uidTxt: { fontFamily: F.sb, fontSize: 11, color: C.primary },

    chevron: { paddingLeft: 4 },
    chevronTxt: { color: C.border, fontSize: 24, fontWeight: '700' },

    emptyState: { alignItems: 'center', marginTop: 80, paddingHorizontal: 40 },
    emptyTxt: { fontFamily: F.sb, fontSize: 15, color: C.sub, textAlign: 'center' },
})
