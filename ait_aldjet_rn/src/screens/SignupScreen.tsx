import React, { useState, useEffect } from 'react'
import {
    View, Text, TextInput, TouchableOpacity, StyleSheet,
    KeyboardAvoidingView, Platform, Alert, ActivityIndicator,
    ImageBackground, Image, StatusBar, ScrollView
} from 'react-native'
import { subscribeSchoolInfo, SchoolInfo } from '../lib/schoolInfo'
import { LinearGradient } from 'expo-linear-gradient'
import { Mail, Lock, Eye, EyeOff, User, MapPin, Phone } from 'lucide-react-native'
import { supabase } from '../lib/supabase'
import { F } from '../lib/globalStyles'

const ZELLIGE_PATTERN = "data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l15 15-15 15-15-15zM30 60l15-15-15-15-15 15zM0 30l15-15 15 15-15 15zM60 30l-15-15-15 15 15 15z' fill='%2310b981' fill-opacity='0.06' fill-rule='evenodd'/%3E%3C/svg%3E"

export default function SignupScreen({ navigation }: any) {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [fullName, setFullName] = useState('')
    const [role, setRole] = useState('parent')
    const [loading, setLoading] = useState(false)
    const [showPass, setShowPass] = useState(false)
    const [showConfirmPass, setShowConfirmPass] = useState(false)
    const [school, setSchool] = useState<SchoolInfo | null>(null)

    useEffect(() => {
        const unsubscribe = subscribeSchoolInfo(setSchool)
        return () => { unsubscribe() }
    }, [])

    const handleSignup = async () => {
        if (!email || !password || !confirmPassword || !fullName) return Alert.alert('خطأ', 'أكمل جميع الحقول')
        if (password !== confirmPassword) return Alert.alert('خطأ', 'كلمتا المرور غير متطابقتين')
        setLoading(true)
        const { data, error } = await supabase.auth.signUp({
            email, password,
            options: { data: { full_name: fullName, role } }
        })
        setLoading(false)
        if (error) return Alert.alert('خطأ', error.message)
        Alert.alert('نجاح', 'تم إنشاء الحساب بنجاح', [{ text: 'حسناً', onPress: () => navigation.goBack() }])
    }

    const hasLogo = school?.school_logo && school.school_logo.length > 10

    return (
        <ImageBackground source={{ uri: ZELLIGE_PATTERN }} style={s.screen} imageStyle={{ resizeMode: 'repeat', opacity: 0.5 }}>
            <StatusBar barStyle="light-content" backgroundColor="#064E3B" />
            <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
                <ScrollView contentContainerStyle={s.scrollContent} keyboardShouldPersistTaps="handled">

                    {/* School Header */}
                    <LinearGradient colors={['#064E3B', '#047857', '#0D9488']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={s.schoolHeader}>
                        <ImageBackground source={{ uri: ZELLIGE_PATTERN }} style={StyleSheet.absoluteFill} imageStyle={{ opacity: 0.1, resizeMode: 'repeat' }} />

                        <View style={s.logoOuter}>
                            {hasLogo ? (
                                <Image source={{ uri: school!.school_logo }} style={s.logoImg} resizeMode="contain" />
                            ) : (
                                <Text style={{ fontSize: 28 }}>🕌</Text>
                            )}
                        </View>

                        <Text style={s.schoolName}>{school?.school_name || 'مدرسة لتحفيظ القرآن الكريم'}</Text>
                    </LinearGradient>

                    {/* Signup Card */}
                    <View style={s.card}>
                        <View style={s.cardAccent} />
                        <Text style={s.cardTitle}>إنشاء حساب</Text>
                        <Text style={s.cardSub}>سجل كولي أمر لمتابعة أبنائك</Text>

                        {/* Full Name */}

                        {/* Full Name */}
                        <View style={s.inputWrap}>
                            <View style={s.inputIconBox}>
                                <User size={16} color="#10B981" />
                            </View>
                            <TextInput style={s.input} placeholder="الاسم الكامل" placeholderTextColor="#9CA3AF" value={fullName} onChangeText={setFullName} textAlign="right" />
                        </View>

                        {/* Email */}
                        <View style={s.inputWrap}>
                            <View style={s.inputIconBox}>
                                <Mail size={16} color="#10B981" />
                            </View>
                            <TextInput style={s.input} placeholder="البريد الإلكتروني" placeholderTextColor="#9CA3AF" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" textAlign="right" />
                        </View>

                        {/* Password */}
                        <View style={s.inputWrap}>
                            <View style={s.inputIconBox}>
                                <Lock size={16} color="#10B981" />
                            </View>
                            <TextInput style={s.input} placeholder="كلمة المرور" placeholderTextColor="#9CA3AF" value={password} onChangeText={setPassword} secureTextEntry={!showPass} textAlign="right" />
                            <TouchableOpacity style={s.eyeBtn} onPress={() => setShowPass(!showPass)}>
                                {showPass ? <EyeOff size={18} color="#9CA3AF" /> : <Eye size={18} color="#9CA3AF" />}
                            </TouchableOpacity>
                        </View>

                        {/* Confirm Password */}
                        <View style={s.inputWrap}>
                            <View style={s.inputIconBox}>
                                <Lock size={16} color="#10B981" />
                            </View>
                            <TextInput style={s.input} placeholder="تأكيد كلمة المرور" placeholderTextColor="#9CA3AF" value={confirmPassword} onChangeText={setConfirmPassword} secureTextEntry={!showConfirmPass} textAlign="right" />
                            <TouchableOpacity style={s.eyeBtn} onPress={() => setShowConfirmPass(!showConfirmPass)}>
                                {showConfirmPass ? <EyeOff size={18} color="#9CA3AF" /> : <Eye size={18} color="#9CA3AF" />}
                            </TouchableOpacity>
                        </View>

                        {/* Signup Button */}
                        <TouchableOpacity onPress={handleSignup} disabled={loading} activeOpacity={0.85}>
                            <LinearGradient colors={['#064E3B', '#047857']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={s.btn}>
                                {loading ? <ActivityIndicator color="#fff" /> : <Text style={s.btnTxt}>إنشاء حساب</Text>}
                            </LinearGradient>
                        </TouchableOpacity>

                        {/* Login Link */}
                        <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginTop: 18 }}>
                            <Text style={s.linkTxt}>لديك حساب بالفعل؟ <Text style={s.linkBold}>سجل الدخول</Text></Text>
                        </TouchableOpacity>
                    </View>

                    {/* Footer with address & phone */}
                    <View style={s.footerWrap}>
                        <View style={s.footerContactsRow}>
                            {school?.school_address ? (
                                <View style={s.footerInfoRow}>
                                    <MapPin size={12} color="#9CA3AF" />
                                    <Text style={s.footerInfoTxt}>{school.school_address}</Text>
                                </View>
                            ) : null}
                            {school?.school_phone ? (
                                <View style={s.footerInfoRow}>
                                    <Phone size={12} color="#9CA3AF" />
                                    <Text style={s.footerInfoTxt}>{school.school_phone}</Text>
                                </View>
                            ) : null}
                        </View>
                        <Text style={s.footer}>فضاء الأولياء — متابعة حفظ القرآن الكريم</Text>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </ImageBackground>
    )
}

const s = StyleSheet.create({
    screen: { flex: 1, backgroundColor: '#FDFAF6' },
    scrollContent: { paddingBottom: 20 },

    schoolHeader: {
        alignItems: 'center', paddingTop: 60, paddingBottom: 30, paddingHorizontal: 20,
        borderBottomLeftRadius: 28, borderBottomRightRadius: 28, overflow: 'hidden',
        shadowColor: '#064E3B', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.2, shadowRadius: 14, elevation: 10,
    },
    logoOuter: {
        width: 80, height: 80,
        justifyContent: 'center', alignItems: 'center', marginBottom: 12,
    },
    logoImg: { width: 80, height: 80, borderRadius: 12 },
    schoolName: { fontFamily: 'ArefRuqaa_400Regular', fontSize: 18, color: '#FFFFFF', textAlign: 'center', marginBottom: 8, lineHeight: 28 },
    schoolInfoRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 5, marginTop: 3 },
    schoolInfoTxt: { fontFamily: F.sb, fontSize: 12, color: 'rgba(255,255,255,0.9)', textAlign: 'center' },

    card: {
        marginHorizontal: 20, marginTop: -14, backgroundColor: '#FFFFFF', borderRadius: 22,
        padding: 22, paddingTop: 26, elevation: 8, overflow: 'hidden',
        shadowColor: '#064E3B', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.1, shadowRadius: 18,
        borderWidth: 1, borderColor: 'rgba(0,0,0,0.03)',
    },
    cardAccent: { position: 'absolute', top: 0, left: 0, right: 0, height: 3, backgroundColor: '#10B981' },
    cardTitle: { fontFamily: F.xb, fontSize: 20, color: '#064E3B', textAlign: 'center', marginBottom: 4 },
    cardSub: { fontFamily: F.r, fontSize: 12, color: '#6B7280', textAlign: 'center', marginBottom: 20 },

    roleContainer: {
        flexDirection: 'row', justifyContent: 'space-between', width: '100%', marginBottom: 14,
        backgroundColor: '#F3F4F6', borderRadius: 12, padding: 3,
    },
    roleBtn: { flex: 1, paddingVertical: 9, alignItems: 'center', borderRadius: 9 },
    roleBtnActive: {
        backgroundColor: '#064E3B', elevation: 3,
        shadowColor: '#064E3B', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.2, shadowRadius: 4,
    },
    roleTxt: { fontSize: 12, fontFamily: F.b, color: '#6B7280' },
    roleTxtActive: { color: '#fff' },

    inputWrap: {
        flexDirection: 'row', alignItems: 'center', backgroundColor: '#FAFBFC',
        borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 12, marginBottom: 12, overflow: 'hidden',
    },
    inputIconBox: {
        width: 42, height: 46, justifyContent: 'center', alignItems: 'center',
        backgroundColor: '#ECFDF5', borderRightWidth: 1, borderRightColor: '#E5E7EB',
    },
    input: {
        flex: 1, paddingHorizontal: 14, paddingVertical: 12, fontSize: 14, fontFamily: F.r,
        color: '#111', textAlign: 'right', writingDirection: 'rtl',
    },
    eyeBtn: { padding: 12 },

    btn: {
        width: '100%', paddingVertical: 14, borderRadius: 12, alignItems: 'center',
        marginTop: 6, elevation: 4,
        shadowColor: '#064E3B', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8,
    },
    btnTxt: { color: '#fff', fontSize: 15, fontFamily: F.b },

    linkTxt: { color: '#6B7280', fontSize: 13, fontFamily: F.r, textAlign: 'center' },
    linkBold: { color: '#10B981', fontFamily: F.b },

    footerWrap: { alignItems: 'center', marginTop: 20, marginBottom: 12, gap: 6 },
    footerContactsRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 16 },
    footerInfoRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 5 },
    footerInfoTxt: { fontFamily: F.r, fontSize: 12, color: '#6B7280', textAlign: 'center' },
    footer: { fontFamily: F.r, fontSize: 11, color: '#9CA3AF', textAlign: 'center', marginTop: 4 },
})
