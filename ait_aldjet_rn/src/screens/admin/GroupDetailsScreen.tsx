import React, { useState, useEffect } from 'react'
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native'
import { F } from '../../lib/globalStyles'
import { supabase } from '../../lib/supabase'

export default function GroupDetailsScreen({ route, navigation }: any) {
    const { group } = route.params
    const [students, setStudents] = useState<any[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        supabase.from('students').select('*').eq('group_id', group.id).order('first_name').then(({ data }) => {
            setStudents(data || [])
            setLoading(false)
        })
    }, [group.id])

    if (loading) return <View style={styles.center}><ActivityIndicator size="large" color="#10B981" /></View>

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>{group.name}</Text>
                <Text style={styles.headerSub}>{students.length} طالب • {group.level || '-'}</Text>
            </View>
            <FlatList
                data={students}
                keyExtractor={item => String(item.id)}
                contentContainerStyle={{ padding: 16 }}
                renderItem={({ item }) => (
                    <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('StudentProfile', { student: item })}>
                        <View style={styles.avatar}><Text style={styles.avatarText}>{(item.first_name || '')[0]}</Text></View>
                        <Text style={styles.name}>{item.first_name} {item.last_name}</Text>
                    </TouchableOpacity>
                )}
                ListEmptyComponent={<View style={styles.empty}><Text style={styles.emptyText}>لا يوجد طلاب في هذا الفوج</Text></View>}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F0FDF4' },
    center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    header: { paddingTop: 56, paddingBottom: 16, paddingHorizontal: 24, backgroundColor: '#fff', borderBottomLeftRadius: 24, borderBottomRightRadius: 24, elevation: 4 },
    headerTitle: { fontSize: 22, fontFamily: 'Cairo_800ExtraBold', color: '#065F46', textAlign: 'right' },
    headerSub: { fontSize: 13, color: '#6B7280', textAlign: 'right', marginTop: 2 },
    card: { backgroundColor: '#fff', borderRadius: 14, padding: 14, marginBottom: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', elevation: 1 },
    avatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#ECFDF5', justifyContent: 'center', alignItems: 'center' },
    avatarText: { fontSize: 16, fontFamily: 'Cairo_700Bold', color: '#10B981' },
    name: { fontSize: 15, fontFamily: 'Cairo_600SemiBold', color: '#111', textAlign: 'right', writingDirection: 'rtl', marginRight: 12, flex: 1 },
    empty: { alignItems: 'center', marginTop: 60 },
    emptyText: { fontSize: 15, color: '#9CA3AF' },
})
