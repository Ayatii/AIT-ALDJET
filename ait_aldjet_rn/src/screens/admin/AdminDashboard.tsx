import React, { useState, useEffect } from 'react'
import { View, Text, StyleSheet, ScrollView, RefreshControl, TouchableOpacity } from 'react-native'
import { C, F, G } from '../../lib/globalStyles'
import { supabase } from '../../lib/supabase'

export default function AdminDashboard({ navigation }: any) {
    const [stats, setStats] = useState({ students: 0, groups: 0, teachers: 0, memToday: 0, attToday: 0 })
    const [refreshing, setRefreshing] = useState(false)

    const loadStats = async () => {
        try {
            const today = new Date().toISOString().split('T')[0]
            const [studRes, grpRes, tchRes, memRes, attRes] = await Promise.all([
                supabase.from('students').select('id', { count: 'exact', head: true }),
                supabase.from('groups').select('id', { count: 'exact', head: true }),
                supabase.from('teachers').select('id', { count: 'exact', head: true }),
                supabase.from('memorization').select('id', { count: 'exact', head: true }).eq('date', today),
                supabase.from('attendance').select('id', { count: 'exact', head: true }).eq('date', today),
            ])
            setStats({
                students: studRes.count || 0,
                groups: grpRes.count || 0,
                teachers: tchRes.count || 0,
                memToday: memRes.count || 0,
                attToday: attRes.count || 0,
            })
        } catch (e) { console.error(e) }
        finally { setRefreshing(false) }
    }

    useEffect(() => { loadStats() }, [])

    const handleLogout = async () => { await supabase.auth.signOut() }

    const CARDS = [
        { label: 'الطلاب', value: stats.students, icon: '👦', accent: C.primary3, screen: 'الطلاب' },
        { label: 'الأفواج', value: stats.groups, icon: '👥', accent: C.purple, screen: 'الأفواج' },
        { label: 'المشايخ', value: stats.teachers, icon: '🎓', accent: C.gold, screen: 'المشايخ' },
        { label: 'تسجيلات اليوم', value: stats.memToday, icon: '📖', accent: C.blue, screen: 'لوحة التحكم' },
        { label: 'حضور اليوم', value: stats.attToday, icon: '✅', accent: C.red, screen: 'لوحة التحكم' },
    ]

    return (
        <ScrollView style={G.screen} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); loadStats() }} colors={[C.primary3]} />}>
            {/* Header */}
            <View style={st.header}>
                <TouchableOpacity onPress={handleLogout} style={G.logoutBtn}>
                    <Text style={G.logoutText}>خروج</Text>
                </TouchableOpacity>
                <View>
                    <Text style={st.greeting}>لوحة التحكم</Text>
                    <Text style={st.name}>المشرف العام</Text>
                </View>
            </View>

            {/* Stats grid */}
            <View style={st.grid}>
                {CARDS.map((c, i) => (
                    <TouchableOpacity
                        key={i}
                        style={[st.card, { borderRightColor: c.accent, borderRightWidth: 4, width: i === 4 ? '100%' : '47%' }]}
                        onPress={() => navigation.navigate(c.screen)}
                        activeOpacity={0.7}
                    >
                        <Text style={st.cardIcon}>{c.icon}</Text>
                        <Text style={st.cardValue}>{c.value}</Text>
                        <Text style={st.cardLabel}>{c.label}</Text>
                    </TouchableOpacity>
                ))}
            </View>
        </ScrollView>
    )
}

const st = StyleSheet.create({
    header: {
        backgroundColor: C.white, paddingTop: 52, paddingBottom: 18,
        paddingHorizontal: 20, flexDirection: 'row-reverse',
        justifyContent: 'space-between', alignItems: 'center',
        borderBottomLeftRadius: 24, borderBottomRightRadius: 24, elevation: 4,
        shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8,
    },
    greeting: { fontFamily: F.r, fontSize: 12, color: C.sub, textAlign: 'right' },
    name: { fontFamily: F.xb, fontSize: 20, color: C.primary, textAlign: 'right' },
    grid: { flexDirection: 'row-reverse', flexWrap: 'wrap', padding: 16, gap: 12 },
    card: {
        backgroundColor: C.white, borderRadius: 16, padding: 16,
        alignItems: 'center', elevation: 2,
        shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6,
    },
    cardIcon: { fontSize: 26 },
    cardValue: { fontFamily: F.xb, fontSize: 28, color: C.text, marginTop: 6 },
    cardLabel: { fontFamily: F.r, fontSize: 11, color: C.sub, marginTop: 4, textAlign: 'center' },
})
