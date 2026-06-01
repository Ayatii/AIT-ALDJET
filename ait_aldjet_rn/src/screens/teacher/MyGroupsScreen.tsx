import React, { useState, useEffect } from 'react'
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator, RefreshControl, ImageBackground, Image } from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { Users, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react-native'
import { C, F, G } from '../../lib/globalStyles'
import { supabase } from '../../lib/supabase'

const EMERALD_DEEP = '#064E3B'
const EMERALD = '#047857'
const LIGHT_GREEN = '#10B981'
const TEAL = '#0D9488'
const ZELLIGE_PATTERN = "data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l15 15-15 15-15-15zM30 60l15-15-15-15-15 15zM0 30l15-15 15 15-15 15zM60 30l-15-15-15 15 15 15z' fill='%2310b981' fill-opacity='0.06' fill-rule='evenodd'/%3E%3C/svg%3E"

export default function MyGroupsScreen({ navigation }: any) {
    const [groups, setGroups] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [refreshing, setRefreshing] = useState(false)

    const loadGroups = async () => {
        try {
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) return

            // Look up the teacher record by their login email
            const { data: teacherRow } = await supabase
                .from('teachers')
                .select('id')
                .eq('email', user.email)
                .single()

            if (!teacherRow) {
                console.log('No teacher record found for email:', user.email)
                setGroups([])
                return
            }

            const { data, error } = await supabase
                .from('groups')
                .select('*')
                .eq('teacher_id', teacherRow.id)
                .order('name')

            if (error) console.error('Groups error:', error)
            setGroups(data || [])
        } catch (e) { console.error(e) }
        finally { setLoading(false); setRefreshing(false) }
    }

    useEffect(() => { loadGroups() }, [])

    if (loading) return <View style={st.center}><ActivityIndicator size="large" color={C.primary} /></View>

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
                        <Text style={st.headerTitle}>أفواجي</Text>
                        <Text style={st.headerSub}>مجموعاتك الدراسية وحلقات التحفيظ</Text>
                    </View>
                </View>

                <View style={st.summaryRow}>
                    <View style={st.summaryBadge}><Text style={st.summaryBadgeTxt}>{groups.length}</Text></View>
                    <Text style={st.summaryTxt}>إجمالي الأفواج</Text>
                </View>
            </LinearGradient>

            <FlatList
                data={groups}
                keyExtractor={item => String(item.id)}
                contentContainerStyle={{ padding: 16 }}
                refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); loadGroups() }} colors={[C.primary3]} />}
                renderItem={({ item }) => (
                    <TouchableOpacity style={st.card} onPress={() => navigation.navigate('GroupStudents', { group: item })} activeOpacity={0.75}>
                        <ChevronLeft size={20} color="#CBD5E1" />
                        <View style={st.info}>
                            <Text style={st.name} numberOfLines={1}>{item.name}</Text>
                            <Text style={st.level} numberOfLines={1}>{item.subject || item.level || 'مستوى غير محدد'}</Text>
                        </View>
                        <View style={st.iconBg}>
                            <Users size={22} color={EMERALD_DEEP} />
                        </View>
                    </TouchableOpacity>
                )}
                ListEmptyComponent={
                    <View style={st.empty}>
                        <Text style={{ fontSize: 40, marginBottom: 12 }}>👥</Text>
                        <Text style={st.emptyTxt}>لا توجد أفواج مرتبطة بحسابك</Text>
                    </View>
                }
            />
        </View>
    )
}

const st = StyleSheet.create({
    center: { flex: 1, justifyContent: 'center', alignItems: 'center' },

    header: {
        paddingTop: 50, paddingBottom: 24, paddingHorizontal: 20,
        borderBottomLeftRadius: 30, borderBottomRightRadius: 30,
        elevation: 8, shadowColor: EMERALD_DEEP, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 12,
        overflow: 'hidden',
    },
    headerContent: { flexDirection: 'row', alignItems: 'center', marginBottom: 12, gap: 12 },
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
    headerTitleArea: { flex: 1, alignItems: 'flex-start' },
    headerTitle: { fontFamily: F.xb, fontSize: 22, color: '#fff', textAlign: 'left' },
    headerSub: { fontFamily: F.r, fontSize: 13, color: 'rgba(255,255,255,0.85)', marginTop: 2, textAlign: 'left' },

    summaryRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
    summaryBadge: { backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 12, paddingVertical: 2, borderRadius: 12, borderWidth: 1, borderColor: 'rgba(255,255,255,0.4)', marginRight: 8 },
    summaryBadgeTxt: { fontFamily: F.sb, fontSize: 14, color: '#fff' },
    summaryTxt: { fontFamily: F.sb, fontSize: 14, color: 'rgba(255,255,255,0.9)' },

    card: {
        backgroundColor: '#fff', borderRadius: 16, padding: 14, marginBottom: 10,
        flexDirection: 'row-reverse', alignItems: 'center',
        elevation: 2, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6,
        borderWidth: 1, borderColor: '#F1F5F9',
    },
    iconBg: { width: 46, height: 46, borderRadius: 14, backgroundColor: '#ECFDF5', justifyContent: 'center', alignItems: 'center' },
    info: { flex: 1, alignItems: 'flex-start', marginHorizontal: 14 },
    name: { fontFamily: F.b, fontSize: 16, color: C.text, textAlign: 'left' },
    level: { fontFamily: F.r, fontSize: 12, color: C.sub, marginTop: 4, textAlign: 'left' },

    empty: { alignItems: 'center', marginTop: 60, opacity: 0.6 },
    emptyTxt: { fontFamily: F.sb, fontSize: 16, color: C.sub, marginTop: 12 },
})
