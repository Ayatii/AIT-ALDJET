import React, { useState, useEffect } from 'react'
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator, RefreshControl, Alert, TextInput, Modal } from 'react-native'
import { C, F, G } from '../../lib/globalStyles'
import { supabase } from '../../lib/supabase'

export default function GroupListScreen({ navigation }: any) {
    const [groups, setGroups] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [refreshing, setRefreshing] = useState(false)
    const [showAddModal, setShowAddModal] = useState(false)
    const [newGroupName, setNewGroupName] = useState('')
    const [newGroupLevel, setNewGroupLevel] = useState('')
    const [addLoading, setAddLoading] = useState(false)

    const load = async () => {
        const { data } = await supabase.from('groups').select('*').order('name')
        setGroups(data || []); setLoading(false); setRefreshing(false)
    }

    useEffect(() => { load() }, [])

    const handleAdd = async () => {
        if (!newGroupName) return
        setAddLoading(true)
        try {
            await supabase.from('groups').insert({ name: newGroupName, level: newGroupLevel || null })
            setShowAddModal(false); setNewGroupName(''); setNewGroupLevel(''); load()
        } catch (e: any) { Alert.alert('خطأ', e.message) }
        finally { setAddLoading(false) }
    }

    if (loading) return <View style={st.center}><ActivityIndicator size="large" color={C.primary} /></View>

    return (
        <View style={G.screen}>
            {/* Header */}
            <View style={st.header}>
                <View style={st.headerBadge}><Text style={st.headerBadgeTxt}>{groups.length}</Text></View>
                <Text style={st.headerTitle}>الأفواج</Text>
            </View>

            <FlatList
                data={groups}
                keyExtractor={item => String(item.id)}
                contentContainerStyle={{ padding: 16, paddingBottom: 90 }}
                refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); load() }} colors={[C.primary3]} />}
                renderItem={({ item }) => (
                    <TouchableOpacity style={st.card} onPress={() => navigation.navigate('GroupDetails', { group: item })} activeOpacity={0.75}>
                        <View style={st.chevron}><Text style={st.chevronTxt}>›</Text></View>
                        <View style={st.info}>
                            <Text style={st.name} numberOfLines={1}>{item.name}</Text>
                            <Text style={st.level} numberOfLines={1}>{item.level || item.subject || 'لا يوجد مستوى محدد'}</Text>
                        </View>
                        <View style={st.icon}><Text style={{ fontSize: 22 }}>👥</Text></View>
                    </TouchableOpacity>
                )}
                ListEmptyComponent={<View style={st.empty}><Text style={st.emptyTxt}>لا توجد أفواج مسجلة</Text></View>}
            />

            <TouchableOpacity style={G.fab} onPress={() => setShowAddModal(true)}>
                <Text style={G.fabText}>+</Text>
            </TouchableOpacity>

            <Modal visible={showAddModal} transparent animationType="fade">
                <View style={st.modalOv}>
                    <View style={st.modalCard}>
                        <Text style={st.modalTitle}>إضافة فوج جديد</Text>
                        <TextInput style={st.input} value={newGroupName} onChangeText={setNewGroupName} placeholder="اسم الفوج *" textAlign="right" placeholderTextColor={C.sub} />
                        <TextInput style={[st.input, { marginTop: 10 }]} value={newGroupLevel} onChangeText={setNewGroupLevel} placeholder="المستوى (اختياري)" textAlign="right" placeholderTextColor={C.sub} />
                        <View style={st.modalBtns}>
                            <TouchableOpacity style={st.cancelBtn} onPress={() => setShowAddModal(false)}>
                                <Text style={{ color: C.sub, fontFamily: F.sb }}>إلغاء</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={st.confirmBtn} onPress={handleAdd} disabled={addLoading}>
                                {addLoading ? <ActivityIndicator color="#fff" size="small" /> : <Text style={{ color: C.white, fontFamily: F.b }}>إضافة</Text>}
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
    )
}

const st = StyleSheet.create({
    center: { flex: 1, justifyContent: 'center', alignItems: 'center' },

    header: {
        backgroundColor: C.primary, paddingTop: 52, paddingBottom: 18, paddingHorizontal: 20,
        flexDirection: 'row-reverse', alignItems: 'center', gap: 12,
    },
    headerTitle: { fontFamily: F.xb, fontSize: 20, color: C.white },
    headerBadge: { backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 10, paddingVertical: 2, borderRadius: 20, borderWidth: 1, borderColor: 'rgba(255,255,255,0.4)' },
    headerBadgeTxt: { fontFamily: F.sb, fontSize: 13, color: C.white },

    card: {
        backgroundColor: C.white, borderRadius: 16, padding: 14, marginBottom: 10,
        flexDirection: 'row-reverse', alignItems: 'center', gap: 12,
        elevation: 2, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6,
    },
    icon: { width: 46, height: 46, borderRadius: 13, backgroundColor: C.primaryBg, justifyContent: 'center', alignItems: 'center' },
    info: { flex: 1, alignItems: 'flex-end' },
    name: { fontFamily: F.b, fontSize: 14, color: C.text },
    level: { fontFamily: F.r, fontSize: 11, color: C.sub, marginTop: 2 },
    chevron: { paddingLeft: 2 },
    chevronTxt: { color: C.border, fontSize: 20, fontFamily: F.b },
    empty: { alignItems: 'center', marginTop: 60 },
    emptyTxt: { fontFamily: F.sb, fontSize: 15, color: C.sub },

    modalOv: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'center', paddingHorizontal: 28 },
    modalCard: { backgroundColor: C.white, borderRadius: 20, padding: 24 },
    modalTitle: { fontFamily: F.b, fontSize: 17, textAlign: 'center', color: C.text, marginBottom: 16 },
    input: { backgroundColor: C.faint, borderWidth: 1.5, borderColor: C.border, borderRadius: 12, padding: 12, fontSize: 13, fontFamily: F.r, color: C.text },
    modalBtns: { flexDirection: 'row-reverse', gap: 10, marginTop: 20 },
    cancelBtn: { flex: 1, paddingVertical: 13, borderRadius: 12, backgroundColor: C.faint, alignItems: 'center' },
    confirmBtn: { flex: 1, paddingVertical: 13, borderRadius: 12, backgroundColor: C.primary, alignItems: 'center' },
})
