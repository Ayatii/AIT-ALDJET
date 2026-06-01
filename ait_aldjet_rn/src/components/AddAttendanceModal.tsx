import React, { useState } from 'react'
import {
    View, Text, StyleSheet, TouchableOpacity, TextInput,
    Modal, ActivityIndicator, ScrollView
} from 'react-native'
import { C, F } from '../lib/globalStyles'

export default function AddAttendanceModal({ visible, student, existingRecord, onClose, onSaved, onSave }: any) {
    const [date, setDate] = useState(new Date().toISOString().split('T')[0])
    const [status, setStatus] = useState<'present' | 'absent'>('present')
    const [reason, setReason] = useState('')
    const [saving, setSaving] = useState(false)

    React.useEffect(() => {
        if (visible) {
            if (existingRecord) {
                const d = existingRecord.date
                setDate(d ? d.split('T')[0] : new Date().toISOString().split('T')[0])
                const s = existingRecord.status
                setStatus((s === 'present' || s === 'حاضر') ? 'present' : 'absent')
                setReason(existingRecord.reason || '')
            } else {
                reset()
            }
        }
    }, [visible, existingRecord])

    const reset = () => {
        setDate(new Date().toISOString().split('T')[0])
        setStatus('present')
        setReason('')
    }

    const handleSave = async () => {
        setSaving(true)
        try {
            await onSave({
                id: existingRecord?.id,
                date: date + 'T12:00:00',
                status,
                reason: status === 'absent' ? reason : null
            })
            if (onSaved) onSaved()
            reset()
        } catch (e: any) {
            alert(e.message)
        } finally {
            setSaving(false)
        }
    }

    return (
        <Modal visible={visible} transparent animationType="slide">
            <View style={mo.ov}>
                <ScrollView contentContainerStyle={mo.scv}>
                    <View style={mo.card}>
                        <Text style={mo.title}>{existingRecord ? 'تعديل سجل الحضور' : 'إضافة سجل حضور'}</Text>

                        <Text style={mo.label}>التاريخ</Text>
                        <TextInput style={mo.input} value={date} onChangeText={setDate} textAlign="right" />

                        <View style={mo.typeRow}>
                            <TouchableOpacity style={[mo.typeBtn, status === 'absent' && { backgroundColor: '#EF4444' }]} onPress={() => setStatus('absent')}>
                                <Text style={[mo.typeBtnTxt, status === 'absent' && { color: '#fff' }]}>غائب</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={[mo.typeBtn, status === 'present' && { backgroundColor: '#10B981' }]} onPress={() => setStatus('present')}>
                                <Text style={[mo.typeBtnTxt, status === 'present' && { color: '#fff' }]}>حاضر</Text>
                            </TouchableOpacity>
                        </View>

                        {status === 'absent' && (
                            <>
                                <Text style={mo.label}>سبب الغياب</Text>
                                <TextInput
                                    style={[mo.input, { height: 60, textAlignVertical: 'top' }]}
                                    value={reason} onChangeText={setReason}
                                    textAlign="right" multiline
                                    placeholder="اكتب سبب الغياب هنا..."
                                />
                            </>
                        )}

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
        </Modal>
    )
}

const mo = StyleSheet.create({
    ov: { flex: 1, backgroundColor: 'rgba(0,0,0,0.55)' },
    scv: { flexGrow: 1, justifyContent: 'flex-end' },
    card: { backgroundColor: C.white, borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 22, paddingBottom: 36, paddingTop: 24 },
    title: { fontFamily: F.b, fontSize: 16, textAlign: 'center', color: C.text, marginBottom: 16 },
    typeRow: { flexDirection: 'row', gap: 10, marginBottom: 10, marginTop: 10 },
    typeBtn: { flex: 1, paddingVertical: 10, borderRadius: 10, backgroundColor: C.faint, alignItems: 'center' },
    typeBtnTxt: { fontFamily: F.b, color: '#333' },
    label: { fontFamily: F.sb, fontSize: 12, color: C.sub, textAlign: 'right', marginBottom: 5, marginTop: 10 },
    input: { backgroundColor: C.faint, borderWidth: 1.5, borderColor: C.border, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10, fontSize: 13, fontFamily: F.r, color: C.text, marginBottom: 2 },
    btns: { flexDirection: 'row-reverse', gap: 10, marginTop: 18 },
    cancelBtn: { flex: 1, paddingVertical: 14, borderRadius: 14, backgroundColor: C.faint, alignItems: 'center' },
    confirmBtn: { flex: 1, paddingVertical: 14, borderRadius: 14, backgroundColor: C.primary, alignItems: 'center' },
})
