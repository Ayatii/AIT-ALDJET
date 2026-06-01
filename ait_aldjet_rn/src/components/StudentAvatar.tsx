import React, { useState } from 'react'
import { View, Image, Text, StyleSheet } from 'react-native'
import { C, F } from '../lib/globalStyles'

const SUPABASE_URL = 'https://dtfuzqmvntnzgaorrbqq.supabase.co'

interface Props {
    student: { first_name?: string; last_name?: string; photo?: string }
    size?: number
}

export default function StudentAvatar({ student, size = 46 }: Props) {
    const [err, setErr] = useState(false)

    const photoUrl = student.photo && !err
        ? `${SUPABASE_URL}/storage/v1/object/public/student-photos/${student.photo}`
        : null

    const initials = `${(student.first_name || '')[0] || ''}${(student.last_name || '')[0] || ''}`

    const radius = size / 2

    if (photoUrl) {
        return (
            <Image
                source={{ uri: photoUrl }}
                style={[styles.img, { width: size, height: size, borderRadius: radius }]}
                onError={() => setErr(true)}
            />
        )
    }

    return (
        <View style={[styles.fallback, { width: size, height: size, borderRadius: radius }]}>
            <Text style={[styles.initials, { fontSize: size * 0.3 }]}>{initials}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    img: { borderWidth: 1.5, borderColor: '#C6F0DA', backgroundColor: C.primaryBg },
    fallback: { backgroundColor: C.primaryBg, justifyContent: 'center', alignItems: 'center', borderWidth: 1.5, borderColor: '#C6F0DA' },
    initials: { fontFamily: F.b, color: C.primary },
})
