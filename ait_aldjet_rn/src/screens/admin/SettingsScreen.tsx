import React, { useState, useEffect } from 'react'
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert, Switch } from 'react-native'
import { F } from '../../lib/globalStyles'
import { supabase } from '../../lib/supabase'

export default function SettingsScreen() {
    const [schoolName, setSchoolName] = useState('')
    const [schoolPhone, setSchoolPhone] = useState('')
    const [schoolAddress, setSchoolAddress] = useState('')

    useEffect(() => {
        supabase.from('settings').select('*').single().then(({ data }) => {
            if (data) {
                setSchoolName(data.school_name || data.schoolName || '')
                setSchoolPhone(data.school_phone || data.schoolPhone || '')
                setSchoolAddress(data.school_address || data.schoolAddress || '')
            }
        })
    }, [])

    const handleSave = async () => {
        try {
            await supabase.from('settings').upsert({
                id: 1,
                school_name: schoolName,
                school_phone: schoolPhone,
                school_address: schoolAddress,
            })
            Alert.alert('✅ نجاح', 'تم حفظ الإعدادات')
        } catch (e: any) {
            Alert.alert('خطأ', e.message)
        }
    }

    const handleLogout = async () => {
        Alert.alert('تسجيل الخروج', 'هل أنت متأكد؟', [
            { text: 'إلغاء', style: 'cancel' },
            { text: 'خروج', style: 'destructive', onPress: () => supabase.auth.signOut() },
        ])
    }

    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>الإعدادات</Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>معلومات المدرسة</Text>

                <Text style={styles.label}>اسم المدرسة</Text>
                <TextInput style={styles.input} value={schoolName} onChangeText={setSchoolName} placeholder="المدرسة القرآنية" textAlign="right" />

                <Text style={styles.label}>رقم الهاتف</Text>
                <TextInput style={styles.input} value={schoolPhone} onChangeText={setSchoolPhone} placeholder="0123456789" textAlign="right" keyboardType="phone-pad" />

                <Text style={styles.label}>العنوان</Text>
                <TextInput style={styles.input} value={schoolAddress} onChangeText={setSchoolAddress} placeholder="العنوان" textAlign="right" />

                <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
                    <Text style={styles.saveText}>حفظ الإعدادات</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>الحساب</Text>
                <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
                    <Text style={styles.logoutText}>🚪 تسجيل الخروج</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.footer}>
                <Text style={styles.footerText}>Ait AlJet Mobile v1.0</Text>
                <Text style={styles.footerText}>React Native + Supabase</Text>
            </View>
        </ScrollView>
    )
}
const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F0FDF4' },
    header: { paddingTop: 56, paddingBottom: 16, paddingHorizontal: 24, backgroundColor: '#fff', borderBottomLeftRadius: 24, borderBottomRightRadius: 24, elevation: 4 },
    headerTitle: { fontSize: 24, fontFamily: 'Cairo_800ExtraBold', color: '#065F46', textAlign: 'right' },
    section: { margin: 16, backgroundColor: '#fff', borderRadius: 16, padding: 16, elevation: 1 },
    sectionTitle: { fontSize: 16, fontFamily: 'Cairo_700Bold', color: '#111', writingDirection: 'rtl', textAlign: 'right', marginBottom: 12 },
    label: { fontSize: 13, fontFamily: 'Cairo_600SemiBold', color: '#374151', marginBottom: 6, marginTop: 12, textAlign: 'right' },
    input: { backgroundColor: '#F9FAFB', borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 12, padding: 14, fontSize: 15, color: '#111', textAlign: 'right', writingDirection: 'rtl' },
    saveBtn: { backgroundColor: '#10B981', paddingVertical: 14, borderRadius: 12, alignItems: 'center', marginTop: 20 },
    saveText: { color: '#fff', fontSize: 15, fontFamily: 'Cairo_700Bold' },
    logoutBtn: { backgroundColor: '#FEF2F2', paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
    logoutText: { color: '#EF4444', fontSize: 15, fontFamily: 'Cairo_700Bold' },
    footer: { alignItems: 'center', paddingVertical: 24 },
    footerText: { fontSize: 12, color: '#9CA3AF' },
})
