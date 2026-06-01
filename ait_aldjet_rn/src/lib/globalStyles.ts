import { StyleSheet, Platform } from 'react-native'

// ── Design Tokens ──────────────────────────────────────────
export const C = {
    // Primary greens
    primary: '#065F46',  // deep islamic green
    primary2: '#047857',  // medium green
    primary3: '#10B981',  // bright green
    primaryBg: '#ECFDF5',  // pale mint
    bg: '#F0FDF4',  // page background

    // Accents
    gold: '#D97706',
    goldLight: '#FEF3C7',

    // Neutrals
    white: '#FFFFFF',
    card: '#FFFFFF',
    border: '#E5E7EB',
    text: '#111827',
    sub: '#6B7280',
    faint: '#F9FAFB',

    // Status colors
    red: '#EF4444',
    redBg: '#FEE2E2',
    yellow: '#F59E0B',
    yellowBg: '#FEF3C7',
    blue: '#3B82F6',
    blueBg: '#EFF6FF',
    purple: '#8B5CF6',
    purpleBg: '#F3F0FF',
}

// ── Font aliases ───────────────────────────────────────────
export const F = {
    r: 'Cairo_400Regular',
    sb: 'Cairo_600SemiBold',
    b: 'Cairo_700Bold',
    xb: 'Cairo_800ExtraBold',
}

// ── RTL helpers ────────────────────────────────────────────
export const rtl = StyleSheet.create({
    container: { writingDirection: 'rtl', direction: 'rtl' } as any,
    text: { textAlign: 'right', writingDirection: 'rtl', fontFamily: F.r } as any,
    textSB: { textAlign: 'right', writingDirection: 'rtl', fontFamily: F.sb } as any,
    textB: { textAlign: 'right', writingDirection: 'rtl', fontFamily: F.b } as any,
    textXB: { textAlign: 'right', writingDirection: 'rtl', fontFamily: F.xb } as any,
    input: { textAlign: 'right', writingDirection: 'rtl', fontFamily: F.r } as any,
    row: { flexDirection: 'row-reverse' } as any,
})

// ── Shared component styles ────────────────────────────────
export const G = StyleSheet.create({
    // Page background
    screen: { flex: 1, backgroundColor: C.bg },

    // ── Header ────────────────────────────────────────────
    header: {
        backgroundColor: C.primary,
        paddingTop: Platform.OS === 'android' ? 48 : 56,
        paddingBottom: 18,
        paddingHorizontal: 20,
        flexDirection: 'row-reverse',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    headerTitle: {
        fontFamily: F.xb, fontSize: 20, color: C.white, textAlign: 'right',
    },
    headerSub: {
        fontFamily: F.r, fontSize: 12, color: 'rgba(255,255,255,0.75)', textAlign: 'right', marginTop: 2,
    },

    // ── White card ────────────────────────────────────────
    card: {
        backgroundColor: C.card,
        borderRadius: 16,
        padding: 16,
        marginBottom: 12,
        ...Platform.select({
            android: { elevation: 3 },
            ios: { shadowColor: '#000', shadowOpacity: 0.07, shadowRadius: 8, shadowOffset: { width: 0, height: 2 } },
        }),
    },

    // ── Stat card ─────────────────────────────────────────
    statCard: {
        backgroundColor: C.card,
        borderRadius: 14,
        padding: 14,
        alignItems: 'center',
        justifyContent: 'center',
        ...Platform.select({
            android: { elevation: 2 },
            ios: { shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6, shadowOffset: { width: 0, height: 2 } },
        }),
    },
    statValue: { fontFamily: F.xb, fontSize: 26, color: C.text, marginTop: 4 },
    statLabel: { fontFamily: F.r, fontSize: 11, color: C.sub, marginTop: 2, textAlign: 'center' },

    // ── Logout button ─────────────────────────────────────
    logoutBtn: {
        backgroundColor: C.redBg,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 10,
    },
    logoutText: { fontFamily: F.sb, fontSize: 12, color: C.red },

    // ── Avatar circle ─────────────────────────────────────
    avatar: {
        width: 44, height: 44, borderRadius: 22,
        backgroundColor: C.primaryBg,
        alignItems: 'center', justifyContent: 'center',
    },
    avatarText: { fontFamily: F.b, fontSize: 15, color: C.primary },

    // ── FAB ───────────────────────────────────────────────
    fab: {
        position: 'absolute', bottom: 24, left: 20,
        width: 52, height: 52, borderRadius: 26,
        backgroundColor: C.primary,
        alignItems: 'center', justifyContent: 'center',
        elevation: 6,
        shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 8, shadowOffset: { width: 0, height: 4 },
    },
    fabText: { color: C.white, fontSize: 26, lineHeight: 28, fontFamily: F.r },

    // ── Bottom tab bar ─────────────────────────────────────
    tabBar: {
        flexDirection: 'row-reverse',
        backgroundColor: C.white,
        borderTopWidth: 1,
        borderTopColor: C.border,
        paddingBottom: Platform.OS === 'ios' ? 20 : 8,
        paddingTop: 8,
    },
    tabItem: { flex: 1, alignItems: 'center', justifyContent: 'center' },
    tabLabel: { fontFamily: F.sb, fontSize: 10, marginTop: 2 },

    // ── Gold section divider ───────────────────────────────
    sectionTitle: {
        fontFamily: F.b, fontSize: 14, color: C.primary,
        textAlign: 'right', marginBottom: 10,
        borderRightWidth: 3, borderRightColor: C.gold,
        paddingRight: 8,
    },

    // ── Pill badge ─────────────────────────────────────────
    badge: {
        backgroundColor: C.primaryBg,
        paddingHorizontal: 8, paddingVertical: 2,
        borderRadius: 20, alignSelf: 'flex-start',
    },
    badgeText: { fontFamily: F.sb, fontSize: 11, color: C.primary },

    // ── Input ─────────────────────────────────────────────
    input: {
        backgroundColor: C.white,
        borderWidth: 1.5, borderColor: C.border,
        borderRadius: 12,
        paddingHorizontal: 14, paddingVertical: 10,
        fontFamily: F.r, fontSize: 13, color: C.text,
        textAlign: 'right',
    },
    inputFocused: { borderColor: C.primary3 },

    // ── Primary button ────────────────────────────────────
    btn: {
        backgroundColor: C.primary,
        borderRadius: 14,
        paddingVertical: 14,
        alignItems: 'center',
        marginTop: 8,
    },
    btnText: { fontFamily: F.b, fontSize: 15, color: C.white },
})

