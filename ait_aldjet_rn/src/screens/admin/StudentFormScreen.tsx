import React, { useState, useEffect } from 'react'
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert, ActivityIndicator, Modal, FlatList } from 'react-native'
import { F } from '../../lib/globalStyles'
import { supabase } from '../../lib/supabase'

export default function StudentFormScreen({ route, navigation }: any) {
    const editStudent = route.params?.student
    const [firstName, setFirstName] = useState(editStudent?.first_name || '')
    const [lastName, setLastName] = useState(editStudent?.last_name || '')
    const [dateOfBirth, setDateOfBirth] = useState(editStudent?.date_of_birth || '')
    const [parentPhone, setParentPhone] = useState(editStudent?.parent_phone || '')
    const [parentEmail, setParentEmail] = useState(editStudent?.parent_email || '')
    const [address, setAddress] = useState(editStudent?.address || '')
    const [groupId, setGroupId] = useState<number | null>(editStudent?.group_id || null)
    const [groups, setGroups] = useState<any[]>([])
    const [selectedGroupName, setSelectedGroupName] = useState('')
    const [showGroupPicker, setShowGroupPicker] = useState(false)
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        supabase.from('groups').select('*').order('name').then(({ data }) => {
            setGroups(data || [])
            if (editStudent?.group_id) {
                const g = (data || []).find(g => g.id === editStudent.group_id)
                if (g) setSelectedGroupName(g.name)
            }
        })
    }, [])

    // Generate a unique 6-char link code (same algorithm as desktop)
    const generateLinkCode = () => {
        const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
        let code = ''
        for (let i = 0; i < 6; i++) code += chars.charAt(Math.floor(Math.random() * chars.length))
        return code
    }

    const handleSave = async () => {
        if (!firstName || !lastName) return Alert.alert('خطأ', 'أدخل الاسم واللقب')
        setLoading(true)
        try {
            const payload: any = {
                first_name: firstName,
                last_name: lastName,
                date_of_birth: dateOfBirth || null,
                parent_phone: parentPhone || null,
                parent_email: parentEmail || null,
                address: address || null,
                group_id: groupId,
            }

            if (editStudent) {
                await supabase.from('students').update(payload).eq('id', editStudent.id)
            } else {
                // Auto-generate link_code for new students
                payload.link_code = generateLinkCode()
                await supabase.from('students').insert(payload)
            }

            Alert.alert('✅ نجاح', editStudent ? 'تم تحديث الطالب' : 'تم إضافة الطالب', [{ text: 'حسناً', onPress: () => navigation.goBack() }])
        } catch (e: any) {
            Alert.alert('خطأ', e.message)
        } finally {
            setLoading(false)
        }
    }

    const fields = [
        { label: 'الاسم', value: firstName, setter: setFirstName },
        { label: 'اللقب', value: lastName, setter: setLastName },
        { label: 'تاريخ الميلاد', value: dateOfBirth, setter: setDateOfBirth, placeholder: 'YYYY-MM-DD' },
        { label: 'هاتف ولي الأمر', value: parentPhone, setter: setParentPhone, keyboardType: 'phone-pad' as const },
        { label: 'بريد ولي الأمر', value: parentEmail, setter: setParentEmail, keyboardType: 'email-address' as const },
        { label: 'العنوان', value: address, setter: setAddress },
    ]

    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>{editStudent ? 'تعديل طالب' : 'إضافة طالب'}</Text>
            </View>

            <View style={styles.form}>
                {fields.map((f, i) => (
                    <View key={i}>
                        <Text style={styles.label}>{f.label}</Text>
                        <TextInput style={styles.input} value={f.value} onChangeText={f.setter} placeholder={f.placeholder || f.label} placeholderTextColor="#9CA3AF" textAlign="right" keyboardType={f.keyboardType || 'default'} />
                    </View>
                ))}

                <Text style={styles.label}>الفوج</Text>
                <TouchableOpacity style={styles.picker} onPress={() => setShowGroupPicker(true)}>
                    <Text style={selectedGroupName ? styles.pickerText : styles.pickerPlaceholder}>{selectedGroupName || 'اختر الفوج'}</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.saveBtn} onPress={handleSave} disabled={loading}>
                    {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.saveText}>{editStudent ? 'تحديث' : 'إضافة'}</Text>}
                </TouchableOpacity>
            </View>

            <Modal visible={showGroupPicker} transparent animationType="slide">
                <View style={styles.modalOverlay}>
                    <View style={styles.modalCard}>
                        <Text style={styles.modalTitle}>اختر الفوج</Text>
                        <FlatList data={groups} keyExtractor={i => String(i.id)} renderItem={({ item }) => (
                            <TouchableOpacity style={styles.modalItem} onPress={() => { setGroupId(item.id); setSelectedGroupName(item.name); setShowGroupPicker(false) }}>
                                <Text style={styles.modalItemText}>{item.name}</Text>
                            </TouchableOpacity>
                        )} />
                        <TouchableOpacity onPress={() => setShowGroupPicker(false)} style={styles.modalClose}><Text style={{ color: '#EF4444', fontFamily: 'Cairo_600SemiBold' }}>إلغاء</Text></TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F0FDF4' },
    header: { paddingTop: 56, paddingBottom: 16, paddingHorizontal: 24, backgroundColor: '#fff', borderBottomLeftRadius: 24, borderBottomRightRadius: 24, elevation: 4 },
    headerTitle: { fontSize: 24, fontFamily: 'Cairo_800ExtraBold', color: '#065F46', textAlign: 'right' },
    form: { padding: 16 },
    label: { fontSize: 13, fontFamily: 'Cairo_600SemiBold', color: '#374151', marginBottom: 6, marginTop: 12, textAlign: 'right' },
    input: { backgroundColor: '#fff', borderRadius: 12, padding: 14, borderWidth: 1, borderColor: '#E5E7EB', fontSize: 15, color: '#111', textAlign: 'right', writingDirection: 'rtl' },
    picker: { backgroundColor: '#fff', borderRadius: 12, padding: 14, borderWidth: 1, borderColor: '#E5E7EB' },
    pickerText: { fontSize: 15, color: '#111', textAlign: 'right', writingDirection: 'rtl' },
    pickerPlaceholder: { fontSize: 15, color: '#9CA3AF', textAlign: 'right' },
    saveBtn: { backgroundColor: '#10B981', paddingVertical: 16, borderRadius: 14, alignItems: 'center', marginTop: 24, elevation: 4 },
    saveText: { color: '#fff', fontSize: 16, fontFamily: 'Cairo_700Bold' },
    modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
    modalCard: { backgroundColor: '#fff', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20 },
    modalTitle: { fontSize: 18, fontFamily: 'Cairo_700Bold', textAlign: 'center', marginBottom: 12 },
    modalItem: { paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
    modalItemText: { fontSize: 15, color: '#111', textAlign: 'right', writingDirection: 'rtl' },
    modalClose: { paddingVertical: 14, alignItems: 'center' },
})
