import React, { useState } from 'react'
import {
    View, Text, StyleSheet, TouchableOpacity, TextInput,
    Modal, ActivityIndicator, ScrollView, Switch, Alert
} from 'react-native'
import { C, F } from '../lib/globalStyles'
import { supabase, safeInsert } from '../lib/supabase'
import { surahNames, getHizbBySurah } from '../lib/quranMapping'

const EVAL_OPTIONS = [
    { key: 'excellent', label: 'ممتاز', color: '#16A34A' },
    { key: 'very_good', label: 'جيد جداً', color: '#22C55E' },
    { key: 'good', label: 'جيد', color: '#3B82F6' },
    { key: 'acceptable', label: 'مقبول', color: '#D97706' },
    { key: 'weak', label: 'ضعيف', color: '#EF4444' },
]

function SurahPickerModal({ visible, onClose, onSelect }: { visible: boolean; onClose: () => void; onSelect: (s: string) => void }) {
    const [q, setQ] = useState('')
    const filtered = surahNames.filter((s: string) => s.includes(q) || surahNames.indexOf(s) + 1 === parseInt(q))
    return (
        <Modal visible={visible} transparent animationType="slide">
            <View style={sp.ov}>
                <View style={sp.card}>
                    <Text style={sp.title}>اختر السورة</Text>
                    <TextInput
                        style={sp.search}
                        value={q} onChangeText={setQ}
                        placeholder="ابحث عن سورة..."
                        placeholderTextColor={C.sub}
                        textAlign="right"
                    />
                    <ScrollView style={{ maxHeight: 320 }}>
                        {filtered.map((item: string, index: number) => (
                            <TouchableOpacity key={index} style={sp.item} onPress={() => { onSelect(item); onClose(); setQ('') }}>
                                <Text style={sp.itemName}>{item}</Text>
                                <Text style={sp.itemNum}>{surahNames.indexOf(item) + 1}</Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                    <TouchableOpacity style={sp.cancel} onPress={() => { onClose(); setQ('') }}>
                        <Text style={{ fontFamily: F.sb, color: C.sub }}>إلغاء</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    )
}

const sp = StyleSheet.create({
    ov: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
    card: { backgroundColor: C.white, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20, paddingBottom: 30 },
    title: { fontFamily: F.b, fontSize: 15, textAlign: 'center', color: C.text, marginBottom: 12 },
    search: { backgroundColor: C.faint, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 8, fontFamily: F.r, fontSize: 13, borderWidth: 1, borderColor: C.border, marginBottom: 8, textAlign: 'right', color: C.text },
    item: { flexDirection: 'row-reverse', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: C.border },
    itemName: { fontFamily: F.sb, fontSize: 14, color: C.text },
    itemNum: { fontFamily: F.b, fontSize: 12, color: C.sub, width: 32, textAlign: 'center', backgroundColor: C.primaryBg, borderRadius: 8, paddingVertical: 2 },
    cancel: { marginTop: 14, alignItems: 'center', paddingVertical: 10 },
})

export default function AddRecordModal({ visible, student, existingRecord, onClose, onSaved }: any) {
    const [type, setType] = useState<'memorization' | 'review'>('memorization')
    const [date, setDate] = useState(new Date().toISOString().split('T')[0])
    const [surah, setSurah] = useState('')
    const [toSurah, setToSurah] = useState('')
    const [fromAyah, setFromAyah] = useState('')
    const [toAyah, setToAyah] = useState('')
    const [pages, setPages] = useState('')
    const [evaluation, setEvaluation] = useState('good')
    const [notes, setNotes] = useState('')
    const [isCompleted, setIsCompleted] = useState(false)
    const [saving, setSaving] = useState(false)
    const [pickerFor, setPickerFor] = useState<'from' | 'to' | null>(null)

    // Populate data if editing
    React.useEffect(() => {
        if (visible) {
            setSaving(false)
            if (existingRecord) {
                const isRev = existingRecord.type === 'review' || existingRecord.type === 'مراجعة' || !!existingRecord.scheduled_for || existingRecord.quality !== undefined
                setType(isRev ? 'review' : 'memorization')

                if (existingRecord.id) {
                    const d = existingRecord.date || existingRecord.scheduled_for || existingRecord.created_at
                    setDate(d ? d.split('T')[0] : new Date().toISOString().split('T')[0])
                    setSurah(existingRecord.surah || '')
                    setToSurah(existingRecord.to_surah || '')
                    setFromAyah(existingRecord.from_ayah ? String(existingRecord.from_ayah) : '')
                    setToAyah(existingRecord.to_ayah ? String(existingRecord.to_ayah) : '')
                    setPages(existingRecord.pages ? String(existingRecord.pages) : '')
                    setNotes(existingRecord.notes || '')
                    setIsCompleted(existingRecord.is_completed || false)

                    if (isRev) {
                        const qMap: any = { 5: 'excellent', 4: 'very_good', 3: 'good', 2: 'acceptable', 1: 'weak' }
                        setEvaluation(qMap[existingRecord.quality] || 'good')
                    } else {
                        const revMap: any = { 'excellent': 'excellent', 'very_good': 'very_good', 'good': 'good', 'acceptable': 'acceptable', 'weak': 'weak', 'ممتاز': 'excellent', 'جيد جداً': 'very_good', 'جيد جدا': 'very_good', 'جيد': 'good', 'مقبول': 'acceptable', 'ضعيف': 'weak' }
                        setEvaluation(revMap[existingRecord.evaluation] || existingRecord.evaluation || 'good')
                    }
                } else {
                    setDate(new Date().toISOString().split('T')[0])
                    setSurah(''); setToSurah(''); setFromAyah(''); setToAyah('')
                    setPages(''); setEvaluation('good'); setNotes(''); setIsCompleted(false)
                }
            } else {
                reset()
            }
        }
    }, [visible, existingRecord])

    const reset = () => {
        setType('memorization'); setDate(new Date().toISOString().split('T')[0])
        setSurah(''); setToSurah(''); setFromAyah(''); setToAyah('')
        setPages(''); setEvaluation('good'); setNotes(''); setIsCompleted(false)
    }

    const handleSave = async () => {
        if (!surah) { alert('الرجاء اختيار السورة'); return; }
        setSaving(true)
        try {
            const dateTs = date + 'T12:00:00'
            const stuId = student.id

            const computedHizbNum = getHizbBySurah(surah)
            const computedToHizbNum = getHizbBySurah(toSurah || surah)

            if (type === 'memorization') {
                const payload = {
                    student_id: stuId,
                    date: dateTs,
                    surah,
                    to_surah: toSurah || surah,
                    from_ayah: fromAyah ? parseInt(fromAyah) : null,
                    to_ayah: toAyah ? parseInt(toAyah) : null,
                    hizb: computedHizbNum ? `الحزب ${computedHizbNum}` : null,
                    to_hizb: computedToHizbNum ? `الحزب ${computedToHizbNum}` : null,
                    pages: pages ? parseFloat(pages) : null,
                    evaluation,
                    notes: notes || null,
                    is_completed: isCompleted,
                    type: 'memorization',
                }
                if (existingRecord?.id) {
                    const { error } = await supabase.from('memorization').update(payload).eq('id', existingRecord.id)
                    if (error) throw error
                } else {
                    await safeInsert('memorization', payload)

                    // === DESKTOP-LIKE SYNCHRONIZATION LOGIC === //

                    // 1. Auto-register attendance
                    const startDay = date + 'T00:00:00.000Z'
                    const endDay = date + 'T23:59:59.999Z'
                    const { data: extAtt } = await supabase.from('attendance')
                        .select('id, status').eq('student_id', stuId)
                        .gte('date', startDay).lte('date', endDay)
                        .maybeSingle()

                    if (extAtt) {
                        if (extAtt.status !== 'present' && extAtt.status !== 'حاضر') {
                            await supabase.from('attendance').update({ status: 'present' }).eq('id', extAtt.id)
                        }
                    } else {
                        await safeInsert('attendance', { student_id: stuId, date: dateTs, status: 'present' })
                    }

                    // 2. Goal Progress
                    const todayStr = new Date().toISOString().split('T')[0]
                    const { data: todayGoal } = await supabase.from('daily_goals')
                        .select('*').eq('student_id', stuId)
                        .gte('date', todayStr + 'T00:00:00.000Z').lte('date', todayStr + 'T23:59:59.999Z')
                        .maybeSingle()

                    if (todayGoal && !todayGoal.is_completed) {
                        let inc = 0
                        if (todayGoal.target_type === 'pages' && pages) inc = parseFloat(pages)
                        else if (todayGoal.target_type === 'verses' && toAyah && fromAyah) inc = parseInt(toAyah) - parseInt(fromAyah) + 1

                        if (inc > 0) {
                            const nAmt = (todayGoal.achieved_amount || 0) + inc
                            await supabase.from('daily_goals').update({ achieved_amount: nAmt, is_completed: nAmt >= todayGoal.target_amount }).eq('id', todayGoal.id)
                        }
                    }

                    // 3. Automated Review Session Scheduling
                    if (isCompleted) {
                        const reviewDates = [1, 3, 7, 14, 30]
                        for (const days of reviewDates) {
                            const rDate = new Date()
                            rDate.setDate(rDate.getDate() + days)
                            await safeInsert('review_sessions', {
                                student_id: stuId,
                                surah,
                                from_ayah: fromAyah ? parseInt(fromAyah) : null,
                                to_ayah: toAyah ? parseInt(toAyah) : null,
                                hizb: computedHizbNum ? `الحزب ${computedHizbNum}` : null,
                                to_hizb: computedToHizbNum ? `الحزب ${computedToHizbNum}` : null,
                                scheduled_for: rDate.toISOString().split('T')[0] + 'T12:00:00',
                                notes: `مراجعة ${reviewDates.indexOf(days) + 1}`,
                                is_completed: false
                            })
                        }
                    }

                    // 4. Achievement: First Memorization
                    const { data: achData } = await supabase.from('achievements').select('type').eq('student_id', stuId)
                    const achTypes = achData?.map(a => a.type) || []
                    if (!achTypes.includes('first_memorization')) {
                        await safeInsert('achievements', {
                            student_id: stuId, type: 'first_memorization',
                            title: 'بداية الرحلة', description: 'سجل أول حفظ في المنظومة',
                            icon: '🌟', points: 10
                        })
                        const { data: sData } = await supabase.from('students').select('total_points').eq('id', stuId).single()
                        if (sData) {
                            await supabase.from('students').update({ total_points: (sData.total_points || 0) + 10 }).eq('id', stuId)
                        }
                    }
                }
            } else {
                const qualMap: any = { excellent: 5, very_good: 4, good: 3, acceptable: 2, weak: 1 }
                const payload = {
                    student_id: stuId,
                    scheduled_for: dateTs,
                    date: dateTs,
                    surah,
                    to_surah: toSurah || surah,
                    from_ayah: fromAyah ? parseInt(fromAyah) : null,
                    to_ayah: toAyah ? parseInt(toAyah) : null,
                    hizb: computedHizbNum ? `الحزب ${computedHizbNum}` : null,
                    to_hizb: computedToHizbNum ? `الحزب ${computedToHizbNum}` : null,
                    quality: isCompleted ? (qualMap[evaluation] || 3) : null,
                    notes: notes || null,
                    is_completed: isCompleted,
                }

                if (existingRecord?.id) {
                    const { error } = await supabase.from('review_sessions').update(payload).eq('id', existingRecord.id)
                    if (error) throw error
                } else {
                    await safeInsert('review_sessions', payload)
                }

                // If review is marked complete for today, auto-register attendance as well (similar to desktop)
                if (isCompleted && !existingRecord?.id) {
                    const startDay = date + 'T00:00:00.000Z'
                    const endDay = date + 'T23:59:59.999Z'
                    const { data: extAtt } = await supabase.from('attendance')
                        .select('id, status').eq('student_id', stuId)
                        .gte('date', startDay).lte('date', endDay)
                        .maybeSingle()
                    if (!extAtt) {
                        await safeInsert('attendance', { student_id: stuId, date: dateTs, status: 'present' })
                    }
                }
            }
            onSaved()
            reset()
        } catch (e: any) { alert(e.message) }
        finally { setSaving(false) }
    }

    return (
        <Modal visible={visible} transparent animationType="slide">
            <View style={mo.ov}>
                <ScrollView contentContainerStyle={mo.scv}>
                    <View style={mo.card}>
                        <Text style={mo.title}>{existingRecord?.id ? 'تعديل السجل' : 'إضافة سجل جديد'}</Text>

                        {/* Type Toggle (Disabled when editing) */}
                        <View style={[mo.typeRow, existingRecord?.id && { opacity: 0.5 }]}>
                            <TouchableOpacity disabled={!!existingRecord?.id} style={[mo.typeBtn, type === 'review' && { backgroundColor: '#5BC0DE' }]} onPress={() => setType('review')}>
                                <Text style={[mo.typeBtnTxt, type === 'review' && { color: '#fff' }]}>مراجعة</Text>
                            </TouchableOpacity>
                            <TouchableOpacity disabled={!!existingRecord?.id} style={[mo.typeBtn, type === 'memorization' && { backgroundColor: '#6B8E23' }]} onPress={() => setType('memorization')}>
                                <Text style={[mo.typeBtnTxt, type === 'memorization' && { color: '#fff' }]}>حفظ</Text>
                            </TouchableOpacity>
                        </View>

                        <Text style={mo.label}>التاريخ</Text>
                        <TextInput style={mo.input} value={date} onChangeText={setDate} textAlign="right" />

                        <View style={mo.row}>
                            <View style={{ flex: 1 }}>
                                <Text style={mo.label}>إلى سورة</Text>
                                <TouchableOpacity style={mo.picker} onPress={() => setPickerFor('to')}>
                                    <Text style={[mo.pickerTxt, !toSurah && { color: C.sub }]}>{toSurah || '-- اختار --'}</Text>
                                </TouchableOpacity>
                            </View>
                            <View style={{ width: 8 }} />
                            <View style={{ flex: 1 }}>
                                <Text style={mo.label}>من سورة *</Text>
                                <TouchableOpacity style={mo.picker} onPress={() => setPickerFor('from')}>
                                    <Text style={[mo.pickerTxt, !surah && { color: C.sub }]}>{surah || '-- اختار --'}</Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                        <View style={mo.row}>
                            <View style={{ flex: 1 }}>
                                <Text style={mo.label}>إلى آية</Text>
                                <TextInput style={mo.input} value={toAyah} onChangeText={setToAyah} keyboardType="number-pad" textAlign="right" />
                            </View>
                            <View style={{ width: 8 }} />
                            <View style={{ flex: 1 }}>
                                <Text style={mo.label}>من آية</Text>
                                <TextInput style={mo.input} value={fromAyah} onChangeText={setFromAyah} keyboardType="number-pad" textAlign="right" />
                            </View>
                        </View>

                        {/* Pages - Only for memorization usually, but available for both */}
                        <Text style={mo.label}>عدد الصفحات</Text>
                        <TextInput style={mo.input} value={pages} onChangeText={setPages} keyboardType="numeric" textAlign="right" />

                        {/* Completion Toggle */}
                        <View style={{ flexDirection: 'row-reverse', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: C.border, marginBottom: 8 }}>
                            <Text style={{ fontFamily: F.sb, fontSize: 13, color: C.text }}>مكتمل الدارسة / المراجعة؟</Text>
                            <Switch value={isCompleted} onValueChange={setIsCompleted} trackColor={{ true: C.primary, false: C.border }} thumbColor="#fff" />
                        </View>

                        {/* Evaluation (Only show if completed) */}
                        {isCompleted && (
                            <>
                                <Text style={mo.label}>التقييم</Text>
                                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 12 }}>
                                    <View style={{ flexDirection: 'row', gap: 8 }}>
                                        {EVAL_OPTIONS.map(e => (
                                            <TouchableOpacity key={e.key}
                                                style={[mo.evalBtn, evaluation === e.key && { backgroundColor: e.color, borderColor: e.color }]}
                                                onPress={() => setEvaluation(e.key)}>
                                                <Text style={[mo.evalBtnTxt, evaluation === e.key && { color: '#fff' }]}>{e.label}</Text>
                                            </TouchableOpacity>
                                        ))}
                                    </View>
                                </ScrollView>
                            </>
                        )}

                        {/* Notes */}
                        <Text style={mo.label}>ملاحظات الأستاذ</Text>
                        <TextInput style={[mo.input, { height: 60, textAlignVertical: 'top' }]} value={notes} onChangeText={setNotes} textAlign="right" multiline />

                        <View style={mo.btns}>
                            <TouchableOpacity style={mo.cancelBtn} onPress={() => { onClose(); reset() }}>
                                <Text style={{ fontFamily: F.sb, color: C.sub }}>إلغاء</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={mo.confirmBtn} onPress={handleSave} disabled={saving}>
                                {saving ? <ActivityIndicator color="#fff" size="small" /> : <Text style={{ fontFamily: F.b, color: C.white }}>حفظ</Text>}
                            </TouchableOpacity>
                        </View>
                    </View>
                </ScrollView>
            </View>
            <SurahPickerModal visible={pickerFor !== null} onClose={() => setPickerFor(null)} onSelect={(s) => pickerFor === 'from' ? setSurah(s) : setToSurah(s)} />
        </Modal>
    )
}

const mo = StyleSheet.create({
    ov: { flex: 1, backgroundColor: 'rgba(0,0,0,0.55)' },
    scv: { flexGrow: 1, justifyContent: 'flex-end' },
    card: { backgroundColor: C.white, borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 22, paddingBottom: 36, paddingTop: 24 },
    title: { fontFamily: F.b, fontSize: 16, textAlign: 'center', color: C.text, marginBottom: 16 },
    typeRow: { flexDirection: 'row', gap: 10, marginBottom: 10 },
    typeBtn: { flex: 1, paddingVertical: 10, borderRadius: 10, backgroundColor: C.faint, alignItems: 'center' },
    typeBtnTxt: { fontFamily: F.b, color: '#333' },
    label: { fontFamily: F.sb, fontSize: 12, color: C.sub, textAlign: 'right', marginBottom: 5, marginTop: 10 },
    input: { backgroundColor: C.faint, borderWidth: 1.5, borderColor: C.border, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10, fontSize: 13, fontFamily: F.r, color: C.text, marginBottom: 2 },
    picker: { backgroundColor: C.faint, borderWidth: 1.5, borderColor: C.border, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 12, marginBottom: 2 },
    pickerTxt: { fontFamily: F.sb, fontSize: 13, color: C.text, textAlign: 'right' },
    row: { flexDirection: 'row-reverse', gap: 8 },
    evalBtn: { paddingHorizontal: 12, paddingVertical: 7, borderRadius: 20, backgroundColor: C.faint, borderWidth: 1, borderColor: C.border },
    evalBtnTxt: { fontFamily: F.sb, fontSize: 12, color: C.sub },
    btns: { flexDirection: 'row-reverse', gap: 10, marginTop: 18 },
    cancelBtn: { flex: 1, paddingVertical: 14, borderRadius: 14, backgroundColor: C.faint, alignItems: 'center' },
    confirmBtn: { flex: 1, paddingVertical: 14, borderRadius: 14, backgroundColor: C.primary, alignItems: 'center' },
})
