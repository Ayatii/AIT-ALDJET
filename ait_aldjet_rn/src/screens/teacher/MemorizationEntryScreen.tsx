import React, { useState, useEffect } from 'react'
import {
    View, Text, StyleSheet, ScrollView, TouchableOpacity,
    TextInput, Alert, ActivityIndicator, Modal, FlatList
} from 'react-native'
import { F } from '../../lib/globalStyles'
import { supabase } from '../../lib/supabase'
import { surahNames, hizbMapping } from '../../lib/quranMapping'

const evaluations = ['ممتاز', 'جيد جداً', 'جيد', 'متوسط', 'ضعيف']

export default function MemorizationEntryScreen() {
    const [groups, setGroups] = useState<any[]>([])
    const [students, setStudents] = useState<any[]>([])
    const [selectedGroup, setSelectedGroup] = useState<any>(null)
    const [selectedStudent, setSelectedStudent] = useState<any>(null)
    const [showGroupPicker, setShowGroupPicker] = useState(false)
    const [showStudentPicker, setShowStudentPicker] = useState(false)
    const [showSurahPicker, setShowSurahPicker] = useState(false)
    const [showToSurahPicker, setShowToSurahPicker] = useState(false)
    const [loading, setLoading] = useState(false)

    // Form fields
    const [surah, setSurah] = useState('')
    const [toSurah, setToSurah] = useState('')
    const [fromAyah, setFromAyah] = useState('')
    const [toAyah, setToAyah] = useState('')
    const [pages, setPages] = useState('')
    const [evaluation, setEvaluation] = useState('')
    const [notes, setNotes] = useState('')
    const [entryType, setEntryType] = useState<'hifz' | 'revision'>('hifz')

    useEffect(() => {
        const load = async () => {
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) return
            const { data } = await supabase.from('groups').select('*').eq('teacher_id', user.id)
            setGroups(data || [])
        }
        load()
    }, [])

    const selectGroup = async (group: any) => {
        setSelectedGroup(group)
        setShowGroupPicker(false)
        setSelectedStudent(null)
        const { data } = await supabase.from('students').select('*').eq('group_id', group.id).order('first_name')
        setStudents(data || [])
    }

    const handleSubmit = async () => {
        if (!selectedStudent || !surah) return Alert.alert('خطأ', 'اختر الطالب والسورة')
        setLoading(true)
        try {
            const { data: { user } } = await supabase.auth.getUser()
            const today = new Date().toISOString().split('T')[0]

            // Find hizb for this surah
            const surahIdx = surahNames.indexOf(surah)
            const hizb = hizbMapping.find(h => {
                const s = surahNames.indexOf(h.fromSurah)
                const e = surahNames.indexOf(h.toSurah)
                return surahIdx >= s && surahIdx <= e
            })

            await supabase.from('memorization').insert({
                student_id: selectedStudent.id,
                teacher_id: user?.id,
                surah,
                to_surah: toSurah || null,
                from_ayah: fromAyah ? parseInt(fromAyah) : null,
                to_ayah: toAyah ? parseInt(toAyah) : null,
                pages: pages ? parseFloat(pages) : null,
                evaluation,
                notes,
                date: today,
                type: entryType === 'revision' ? 'revision' : 'hifz',
                hizb: hizb ? `الحزب ${hizb.number}` : null,
                is_completed: false,
            })

            Alert.alert('✅ نجاح', 'تم تسجيل الحفظ بنجاح')
            // Reset form
            setSurah('')
            setToSurah('')
            setFromAyah('')
            setToAyah('')
            setPages('')
            setEvaluation('')
            setNotes('')
        } catch (e: any) {
            Alert.alert('خطأ', e.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>تسجيل الحفظ</Text>
            </View>

            <View style={styles.form}>
                {/* Type Toggle */}
                <View style={styles.toggleRow}>
                    <TouchableOpacity style={[styles.toggleBtn, entryType === 'revision' && styles.toggleActive]} onPress={() => setEntryType('revision')}>
                        <Text style={[styles.toggleText, entryType === 'revision' && styles.toggleTextActive]}>مراجعة</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.toggleBtn, entryType === 'hifz' && styles.toggleActive]} onPress={() => setEntryType('hifz')}>
                        <Text style={[styles.toggleText, entryType === 'hifz' && styles.toggleTextActive]}>حفظ</Text>
                    </TouchableOpacity>
                </View>

                {/* Group Picker */}
                <Text style={styles.label}>الفوج</Text>
                <TouchableOpacity style={styles.picker} onPress={() => setShowGroupPicker(true)}>
                    <Text style={selectedGroup ? styles.pickerText : styles.pickerPlaceholder}>
                        {selectedGroup?.name || 'اختر الفوج'}
                    </Text>
                </TouchableOpacity>

                {/* Student Picker */}
                <Text style={styles.label}>الطالب</Text>
                <TouchableOpacity style={styles.picker} onPress={() => selectedGroup && setShowStudentPicker(true)}>
                    <Text style={selectedStudent ? styles.pickerText : styles.pickerPlaceholder}>
                        {selectedStudent ? `${selectedStudent.first_name} ${selectedStudent.last_name}` : 'اختر الطالب'}
                    </Text>
                </TouchableOpacity>

                {/* Surah */}
                <Text style={styles.label}>من سورة</Text>
                <TouchableOpacity style={styles.picker} onPress={() => setShowSurahPicker(true)}>
                    <Text style={surah ? styles.pickerText : styles.pickerPlaceholder}>{surah || 'اختر السورة'}</Text>
                </TouchableOpacity>

                {/* To Surah */}
                <Text style={styles.label}>إلى سورة (اختياري)</Text>
                <TouchableOpacity style={styles.picker} onPress={() => setShowToSurahPicker(true)}>
                    <Text style={toSurah ? styles.pickerText : styles.pickerPlaceholder}>{toSurah || 'اختر السورة'}</Text>
                </TouchableOpacity>

                {/* Ayah range */}
                <View style={styles.row}>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.label}>إلى آية</Text>
                        <TextInput style={styles.input} value={toAyah} onChangeText={setToAyah} keyboardType="numeric" placeholder="--" textAlign="center" />
                    </View>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.label}>من آية</Text>
                        <TextInput style={styles.input} value={fromAyah} onChangeText={setFromAyah} keyboardType="numeric" placeholder="--" textAlign="center" />
                    </View>
                </View>

                {/* Pages */}
                <Text style={styles.label}>عدد الصفحات</Text>
                <TextInput style={styles.input} value={pages} onChangeText={setPages} keyboardType="numeric" placeholder="0" textAlign="right" />

                {/* Evaluation */}
                <Text style={styles.label}>التقييم</Text>
                <View style={styles.evalRow}>
                    {evaluations.map(ev => (
                        <TouchableOpacity key={ev} style={[styles.evalBtn, evaluation === ev && styles.evalActive]} onPress={() => setEvaluation(ev)}>
                            <Text style={[styles.evalText, evaluation === ev && styles.evalTextActive]}>{ev}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Notes */}
                <Text style={styles.label}>ملاحظات</Text>
                <TextInput style={[styles.input, { height: 80, textAlignVertical: 'top' }]} value={notes} onChangeText={setNotes} multiline placeholder="ملاحظات إضافية..." textAlign="right" />

                {/* Submit */}
                <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit} disabled={loading}>
                    {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.submitText}>حفظ التسجيل</Text>}
                </TouchableOpacity>
            </View>

            {/* Modals */}
            <PickerModal visible={showGroupPicker} data={groups} labelKey="name" onSelect={selectGroup} onClose={() => setShowGroupPicker(false)} title="اختر الفوج" />
            <PickerModal visible={showStudentPicker} data={students} labelKey={(s: any) => `${s.first_name} ${s.last_name}`} onSelect={(s: any) => { setSelectedStudent(s); setShowStudentPicker(false) }} onClose={() => setShowStudentPicker(false)} title="اختر الطالب" />
            <PickerModal visible={showSurahPicker} data={surahNames.map((n, i) => ({ id: i, name: n }))} labelKey="name" onSelect={(s: any) => { setSurah(s.name); setShowSurahPicker(false) }} onClose={() => setShowSurahPicker(false)} title="اختر السورة" />
            <PickerModal visible={showToSurahPicker} data={surahNames.map((n, i) => ({ id: i, name: n }))} labelKey="name" onSelect={(s: any) => { setToSurah(s.name); setShowToSurahPicker(false) }} onClose={() => setShowToSurahPicker(false)} title="إلى سورة" />

            <View style={{ height: 40 }} />
        </ScrollView>
    )
}

// Generic Picker Modal
function PickerModal({ visible, data, labelKey, onSelect, onClose, title }: any) {
    const getLabel = (item: any) => typeof labelKey === 'function' ? labelKey(item) : item[labelKey]
    return (
        <Modal visible={visible} transparent animationType="slide">
            <View style={styles.modalOverlay}>
                <View style={styles.modalCard}>
                    <Text style={styles.modalTitle}>{title}</Text>
                    <FlatList
                        data={data}
                        keyExtractor={(item, i) => String(item.id ?? i)}
                        style={{ maxHeight: 400 }}
                        renderItem={({ item }) => (
                            <TouchableOpacity style={styles.modalItem} onPress={() => onSelect(item)}>
                                <Text style={styles.modalItemText}>{getLabel(item)}</Text>
                            </TouchableOpacity>
                        )}
                    />
                    <TouchableOpacity style={styles.modalClose} onPress={onClose}>
                        <Text style={styles.modalCloseText}>إلغاء</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    )
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F0FDF4' },
    header: { paddingTop: 56, paddingBottom: 16, paddingHorizontal: 24, backgroundColor: '#fff', borderBottomLeftRadius: 24, borderBottomRightRadius: 24, elevation: 4 },
    headerTitle: { fontSize: 24, fontFamily: 'Cairo_800ExtraBold', color: '#065F46', textAlign: 'right' },
    form: { padding: 16 },
    toggleRow: { flexDirection: 'row', gap: 8, marginBottom: 16 },
    toggleBtn: { flex: 1, paddingVertical: 12, borderRadius: 12, backgroundColor: '#fff', alignItems: 'center', borderWidth: 2, borderColor: '#E5E7EB' },
    toggleActive: { backgroundColor: '#10B981', borderColor: '#10B981' },
    toggleText: { fontSize: 14, fontFamily: 'Cairo_700Bold', color: '#6B7280' },
    toggleTextActive: { color: '#fff' },
    label: { fontSize: 13, fontFamily: 'Cairo_600SemiBold', color: '#374151', marginBottom: 6, marginTop: 12, textAlign: 'right' },
    picker: { backgroundColor: '#fff', borderRadius: 12, padding: 14, borderWidth: 1, borderColor: '#E5E7EB' },
    pickerText: { fontSize: 15, color: '#111', textAlign: 'right', writingDirection: 'rtl' },
    pickerPlaceholder: { fontSize: 15, color: '#9CA3AF', textAlign: 'right' },
    input: { backgroundColor: '#fff', borderRadius: 12, padding: 14, borderWidth: 1, borderColor: '#E5E7EB', fontSize: 15, color: '#111', textAlign: 'right', writingDirection: 'rtl' },
    row: { flexDirection: 'row', gap: 12 },
    evalRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    evalBtn: { paddingHorizontal: 14, paddingVertical: 10, borderRadius: 10, backgroundColor: '#fff', borderWidth: 1, borderColor: '#E5E7EB' },
    evalActive: { backgroundColor: '#10B981', borderColor: '#10B981' },
    evalText: { fontSize: 12, fontFamily: 'Cairo_600SemiBold', color: '#6B7280' },
    evalTextActive: { color: '#fff' },
    submitBtn: { backgroundColor: '#10B981', paddingVertical: 16, borderRadius: 14, alignItems: 'center', marginTop: 24, shadowColor: '#10B981', shadowOpacity: 0.3, shadowRadius: 8, elevation: 4 },
    submitText: { color: '#fff', fontSize: 16, fontFamily: 'Cairo_700Bold' },
    modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
    modalCard: { backgroundColor: '#fff', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20, maxHeight: '70%' },
    modalTitle: { fontSize: 18, fontFamily: 'Cairo_700Bold', color: '#111', writingDirection: 'rtl', textAlign: 'center', marginBottom: 12 },
    modalItem: { paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
    modalItemText: { fontSize: 15, color: '#111', textAlign: 'right', writingDirection: 'rtl' },
    modalClose: { paddingVertical: 14, alignItems: 'center', marginTop: 8 },
    modalCloseText: { fontSize: 15, color: '#EF4444', fontFamily: 'Cairo_600SemiBold' },
})
