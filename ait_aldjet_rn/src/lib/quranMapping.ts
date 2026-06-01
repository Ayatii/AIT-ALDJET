// خريطة الأحزاب الستون في القرآن الكريم
// بناءً على مصحف المدينة المنورة
// المصدر: https://equran.me/hizb.html

export interface HizbInfo {
    number: number
    fromSurah: string
    fromAyah: number
    toSurah: string
    toAyah: number
}

// قائمة أسماء السور
export const surahNames = [
    'الفاتحة', 'البقرة', 'آل عمران', 'النساء', 'المائدة', 'الأنعام', 'الأعراف', 'الأنفال',
    'التوبة', 'يونس', 'هود', 'يوسف', 'الرعد', 'إبراهيم', 'الحجر', 'النحل', 'الإسراء',
    'الكهف', 'مريم', 'طه', 'الأنبياء', 'الحج', 'المؤمنون', 'النور', 'الفرقان', 'الشعراء',
    'النمل', 'القصص', 'العنكبوت', 'الروم', 'لقمان', 'السجدة', 'الأحزاب', 'سبأ', 'فاطر',
    'يس', 'الصافات', 'ص', 'الزمر', 'غافر', 'فصلت', 'الشورى', 'الزخرف', 'الدخان', 'الجاثية',
    'الأحقاف', 'محمد', 'الفتح', 'الحجرات', 'ق', 'الذاريات', 'الطور', 'النجم', 'القمر',
    'الرحمن', 'الواقعة', 'الحديد', 'المجادلة', 'الحشر', 'الممتحنة', 'الصف', 'الجمعة',
    'المنافقون', 'التغابن', 'الطلاق', 'التحريم', 'الملك', 'القلم', 'الحاقة', 'المعارج',
    'نوح', 'الجن', 'المزمل', 'المدثر', 'القيامة', 'الإنسان', 'المرسلات', 'النبأ', 'النازعات',
    'عبس', 'التكوير', 'الانفطار', 'المطففين', 'الانشقاق', 'البروج', 'الطارق', 'الأعلى',
    'الغاشية', 'الفجر', 'البلد', 'الشمس', 'الليل', 'الضحى', 'الشرح', 'التين', 'العلق',
    'القدر', 'البينة', 'الزلزلة', 'العاديات', 'القارعة', 'التكاثر', 'العصر', 'الهمزة',
    'الفيل', 'قريش', 'الماعون', 'الكوثر', 'الكافرون', 'النصر', 'المسد', 'الإخلاص', 'الفلق', 'الناس'
]

// عدد آيات كل سورة ترتيباً من الفاتحة إلى الناس
export const surahAyahCounts = [
    7, 286, 200, 176, 120, 165, 206, 75,
    129, 109, 123, 111, 43, 52, 99, 128, 111,
    110, 98, 135, 112, 78, 118, 64, 77, 227,
    93, 88, 69, 60, 34, 30, 73, 54, 45,
    83, 182, 88, 75, 85, 54, 53, 89, 59, 37,
    35, 38, 29, 18, 45, 60, 49, 62, 55,
    78, 96, 29, 22, 24, 13, 14, 11,
    11, 18, 12, 12, 30, 52, 52, 44,
    28, 28, 20, 56, 40, 31, 50, 40, 46,
    42, 29, 19, 36, 25, 22, 17, 19,
    26, 30, 20, 15, 21, 11, 8, 8, 19,
    5, 8, 8, 11, 11, 8, 3, 9,
    5, 4, 7, 3, 6, 3, 5, 4, 5, 6
]

// قائمة الأحزاب (1-60)
export const ahzabNames = Array.from({ length: 60 }, (_, i) => `الحزب ${i + 1}`)

// التقسيم الدقيق للأحزاب الستون
export const hizbMapping: HizbInfo[] = [
    { number: 1, fromSurah: 'الفاتحة', fromAyah: 1, toSurah: 'البقرة', toAyah: 74 },
    { number: 2, fromSurah: 'البقرة', fromAyah: 75, toSurah: 'البقرة', toAyah: 141 },
    { number: 3, fromSurah: 'البقرة', fromAyah: 142, toSurah: 'البقرة', toAyah: 202 },
    { number: 4, fromSurah: 'البقرة', fromAyah: 203, toSurah: 'البقرة', toAyah: 252 },
    { number: 5, fromSurah: 'البقرة', fromAyah: 253, toSurah: 'آل عمران', toAyah: 14 },
    { number: 6, fromSurah: 'آل عمران', fromAyah: 15, toSurah: 'آل عمران', toAyah: 92 },
    { number: 7, fromSurah: 'آل عمران', fromAyah: 93, toSurah: 'آل عمران', toAyah: 170 },
    { number: 8, fromSurah: 'آل عمران', fromAyah: 171, toSurah: 'النساء', toAyah: 23 },
    { number: 9, fromSurah: 'النساء', fromAyah: 24, toSurah: 'النساء', toAyah: 87 },
    { number: 10, fromSurah: 'النساء', fromAyah: 88, toSurah: 'النساء', toAyah: 147 },
    { number: 11, fromSurah: 'النساء', fromAyah: 148, toSurah: 'المائدة', toAyah: 26 },
    { number: 12, fromSurah: 'المائدة', fromAyah: 27, toSurah: 'المائدة', toAyah: 81 },
    { number: 13, fromSurah: 'المائدة', fromAyah: 82, toSurah: 'الأنعام', toAyah: 35 },
    { number: 14, fromSurah: 'الأنعام', fromAyah: 36, toSurah: 'الأنعام', toAyah: 110 },
    { number: 15, fromSurah: 'الأنعام', fromAyah: 111, toSurah: 'الأعراف', toAyah: 30 },
    { number: 16, fromSurah: 'الأعراف', fromAyah: 31, toSurah: 'الأعراف', toAyah: 87 },
    { number: 17, fromSurah: 'الأعراف', fromAyah: 88, toSurah: 'الأعراف', toAyah: 170 },
    { number: 18, fromSurah: 'الأعراف', fromAyah: 171, toSurah: 'الأنفال', toAyah: 40 },
    { number: 19, fromSurah: 'الأنفال', fromAyah: 41, toSurah: 'التوبة', toAyah: 33 },
    { number: 20, fromSurah: 'التوبة', fromAyah: 34, toSurah: 'التوبة', toAyah: 92 },
    { number: 21, fromSurah: 'التوبة', fromAyah: 93, toSurah: 'يونس', toAyah: 25 },
    { number: 22, fromSurah: 'يونس', fromAyah: 26, toSurah: 'هود', toAyah: 5 },
    { number: 23, fromSurah: 'هود', fromAyah: 6, toSurah: 'هود', toAyah: 83 },
    { number: 24, fromSurah: 'هود', fromAyah: 84, toSurah: 'يوسف', toAyah: 52 },
    { number: 25, fromSurah: 'يوسف', fromAyah: 53, toSurah: 'الرعد', toAyah: 18 },
    { number: 26, fromSurah: 'الرعد', fromAyah: 19, toSurah: 'إبراهيم', toAyah: 52 },
    { number: 27, fromSurah: 'الحجر', fromAyah: 1, toSurah: 'النحل', toAyah: 50 },
    { number: 28, fromSurah: 'النحل', fromAyah: 51, toSurah: 'الإسراء', toAyah: 49 },
    { number: 29, fromSurah: 'الإسراء', fromAyah: 50, toSurah: 'الكهف', toAyah: 31 },
    { number: 30, fromSurah: 'الكهف', fromAyah: 32, toSurah: 'الكهف', toAyah: 74 },
    { number: 31, fromSurah: 'الكهف', fromAyah: 75, toSurah: 'طه', toAyah: 54 },
    { number: 32, fromSurah: 'طه', fromAyah: 55, toSurah: 'الأنبياء', toAyah: 50 },
    { number: 33, fromSurah: 'الأنبياء', fromAyah: 51, toSurah: 'الحج', toAyah: 18 },
    { number: 34, fromSurah: 'الحج', fromAyah: 19, toSurah: 'المؤمنون', toAyah: 74 },
    { number: 35, fromSurah: 'المؤمنون', fromAyah: 75, toSurah: 'النور', toAyah: 35 },
    { number: 36, fromSurah: 'النور', fromAyah: 36, toSurah: 'الفرقان', toAyah: 20 },
    { number: 37, fromSurah: 'الفرقان', fromAyah: 21, toSurah: 'الشعراء', toAyah: 110 },
    { number: 38, fromSurah: 'الشعراء', fromAyah: 111, toSurah: 'النمل', toAyah: 55 },
    { number: 39, fromSurah: 'النمل', fromAyah: 56, toSurah: 'القصص', toAyah: 50 },
    { number: 40, fromSurah: 'القصص', fromAyah: 51, toSurah: 'العنكبوت', toAyah: 45 },
    { number: 41, fromSurah: 'العنكبوت', fromAyah: 46, toSurah: 'الروم', toAyah: 60 },
    { number: 42, fromSurah: 'لقمان', fromAyah: 1, toSurah: 'السجدة', toAyah: 30 },
    { number: 43, fromSurah: 'الأحزاب', fromAyah: 1, toSurah: 'الأحزاب', toAyah: 30 },
    { number: 44, fromSurah: 'الأحزاب', fromAyah: 31, toSurah: 'سبأ', toAyah: 23 },
    { number: 45, fromSurah: 'سبأ', fromAyah: 24, toSurah: 'يس', toAyah: 27 },
    { number: 46, fromSurah: 'يس', fromAyah: 28, toSurah: 'الصافات', toAyah: 144 },
    { number: 47, fromSurah: 'الصافات', fromAyah: 145, toSurah: 'الزمر', toAyah: 31 },
    { number: 48, fromSurah: 'الزمر', fromAyah: 32, toSurah: 'غافر', toAyah: 40 },
    { number: 49, fromSurah: 'غافر', fromAyah: 41, toSurah: 'فصلت', toAyah: 46 },
    { number: 50, fromSurah: 'فصلت', fromAyah: 47, toSurah: 'الشورى', toAyah: 53 },
    { number: 51, fromSurah: 'الزخرف', fromAyah: 1, toSurah: 'الدخان', toAyah: 59 },
    { number: 52, fromSurah: 'الجاثية', fromAyah: 1, toSurah: 'الأحقاف', toAyah: 35 },
    { number: 53, fromSurah: 'محمد', fromAyah: 1, toSurah: 'الفتح', toAyah: 29 },
    { number: 54, fromSurah: 'الحجرات', fromAyah: 1, toSurah: 'الذاريات', toAyah: 30 },
    { number: 55, fromSurah: 'الذاريات', fromAyah: 31, toSurah: 'الواقعة', toAyah: 74 },
    { number: 56, fromSurah: 'الجمعة', fromAyah: 1, toSurah: 'التحريم', toAyah: 12 },
    { number: 57, fromSurah: 'الملك', fromAyah: 1, toSurah: 'نوح', toAyah: 28 },
    { number: 58, fromSurah: 'الجن', fromAyah: 1, toSurah: 'المرسلات', toAyah: 50 },
    { number: 59, fromSurah: 'النبأ', fromAyah: 1, toSurah: 'الطارق', toAyah: 17 },
    { number: 60, fromSurah: 'الأعلى', fromAyah: 1, toSurah: 'الناس', toAyah: 6 }
]

// الحصول على معلومات حزب معين
export function getHizbInfo(hizbNumber: number): HizbInfo | undefined {
    return hizbMapping.find(h => h.number === hizbNumber)
}

// تنسيق نطاق الحزب كنص
export function formatHizbRange(hizbNumber: number): string {
    const hizb = getHizbInfo(hizbNumber)
    if (!hizb) return ''

    if (hizb.fromSurah === hizb.toSurah) {
        return `${hizb.fromSurah} (${hizb.fromAyah} - ${hizb.toAyah})`
    }
    return `${hizb.fromSurah} (${hizb.fromAyah}) → ${hizb.toSurah} (${hizb.toAyah})`
}

// الحصول على معلومات الجزء من رقم الحزب
export function getJuzFromHizb(hizbNumber: number): number {
    return Math.ceil(hizbNumber / 2)
}

// الحصول على رقم الحزب من اسم السورة
export function getHizbBySurah(surahName: string): number | null {
    // البحث عن الحزب الذي يبدأ بهذه السورة
    const startHizb = hizbMapping.find(h => h.fromSurah === surahName)
    if (startHizb) return startHizb.number

    // إذا لم تكن السورة بداية حزب، نبحث عن الحزب الذي تنتهي به
    const endHizb = hizbMapping.find(h => h.toSurah === surahName)
    if (endHizb) return endHizb.number

    return null
}

// حساب الأحزاب المكتملة من سجلات الحفظ وخطط الحفظ
export function calculateCompletedAhzab(
    memorizationRecords: Array<{
        surah?: string
        hizb?: string
        toHizb?: string
        isCompleted?: boolean
        type?: string
    }>,
    memorizationPlans?: Array<{
        targetHizb?: string
        targetToHizb?: string // Adding support for plan ranges too if needed
        status?: string
    }>
): Set<number> {
    const completedAhzab = new Set<number>()

    // 1. من سجلات الحفظ المكتملة
    memorizationRecords.forEach(record => {
        if (record.isCompleted && record.hizb && record.type !== 'ijazah_khitmah') {
            const fromMatch = record.hizb.match(/\d+/)
            if (fromMatch) {
                const fromHizb = parseInt(fromMatch[0])

                if (record.toHizb) {
                    const toMatch = record.toHizb.match(/\d+/)
                    if (toMatch) {
                        const toHizb = parseInt(toMatch[0])
                        // إضافة نطاق الأحزاب
                        const start = Math.min(fromHizb, toHizb)
                        const end = Math.max(fromHizb, toHizb)
                        for (let i = start; i <= end; i++) {
                            completedAhzab.add(i)
                        }
                    } else {
                        completedAhzab.add(fromHizb)
                    }
                } else {
                    completedAhzab.add(fromHizb)
                }
            }
        }
    })

    // 2. من خطط الحفظ المكتملة (status = 'completed')
    memorizationPlans?.forEach(plan => {
        if (plan.status === 'completed' && plan.targetHizb) {
            const fromMatch = plan.targetHizb.match(/\d+/)
            if (fromMatch) {
                const fromHizb = parseInt(fromMatch[0])
                completedAhzab.add(fromHizb)
                // (Note: Adding range support for plans could be done here too if we update plans model)
            }
        }
    })

    return completedAhzab
}

// حساب نسبة الحفظ في حزب معين بناءً على عدد الآيات المحفوظة فيه
export function getHizbProgress(
    hizbNumber: number,
    memorizationRecords: Array<{
        surah?: string
        toSurah?: string
        fromAyah?: number
        toAyah?: number
        hizb?: string
        toHizb?: string
        isCompleted?: boolean
        type?: string
    }>
): { totalAyahs: number, memorizedAyahs: number, isFullyCompleted: boolean, percentage: number } {
    const info = getHizbInfo(hizbNumber)
    if (!info) return { totalAyahs: 0, memorizedAyahs: 0, isFullyCompleted: false, percentage: 0 };

    const completedAhzab = calculateCompletedAhzab(memorizationRecords, []);
    const isFullyCompleted = completedAhzab.has(hizbNumber);

    const startIndex = surahNames.indexOf(info.fromSurah);
    const endIndex = surahNames.indexOf(info.toSurah);

    if (startIndex === -1 || endIndex === -1) {
        return { totalAyahs: 0, memorizedAyahs: 0, isFullyCompleted, percentage: isFullyCompleted ? 100 : 0 };
    }

    // حساب إجمالي الآيات في الحزب
    let totalAyahsInHizb = 0;
    for (let i = startIndex; i <= endIndex; i++) {
        const surahTotalAyahs = surahAyahCounts[i] || 0;
        let startAyah = 1;
        let endAyah = surahTotalAyahs;

        if (i === startIndex) startAyah = info.fromAyah;
        if (i === endIndex) endAyah = info.toAyah;

        if (startAyah <= endAyah) {
            totalAyahsInHizb += (endAyah - startAyah + 1);
        }
    }

    if (isFullyCompleted) {
        return { totalAyahs: totalAyahsInHizb, memorizedAyahs: totalAyahsInHizb, isFullyCompleted: true, percentage: 100 };
    }

    // بناء قائمة مرجعية لجميع الآيات المحفوظة
    // الهيكل: { سور_اندكس: مجموعة_بالآيات_المحفوظة }
    const memorizedAyahsMap = new Map<number, Set<number>>();

    memorizationRecords.forEach(record => {
        if (!record.surah || record.type === 'ijazah_khitmah') return;

        const sIdx = surahNames.indexOf(record.surah);
        const eIdx = record.toSurah ? surahNames.indexOf(record.toSurah) : sIdx;

        if (sIdx === -1) return;

        const startIdx = Math.min(sIdx, eIdx);
        const endIdx = Math.max(sIdx, eIdx);

        let startSurahFromAyah = record.fromAyah || 1;
        let endSurahToAyah = record.toAyah || (surahAyahCounts[endIdx] || 0);

        if (sIdx > eIdx) {
            startSurahFromAyah = record.toAyah || 1;
            endSurahToAyah = record.fromAyah || (surahAyahCounts[startIdx] || 0);
        }

        for (let i = startIdx; i <= endIdx; i++) {
            if (!memorizedAyahsMap.has(i)) memorizedAyahsMap.set(i, new Set());
            const surahSet = memorizedAyahsMap.get(i)!;
            const totalAyahs = surahAyahCounts[i] || 0;

            let startA = 1;
            let endA = totalAyahs;

            if (i === startIdx) startA = startSurahFromAyah;
            if (i === endIdx) endA = endSurahToAyah;

            const safeStart = Math.min(startA, endA);
            const safeEnd = Math.max(startA, endA);

            for (let a = safeStart; a <= safeEnd; a++) {
                surahSet.add(a);
            }
        }
    });

    // حساب الآيات المحفوظة داخل نطاق الحزب
    let memorizedInHizb = 0;

    for (let i = startIndex; i <= endIndex; i++) {
        let startAyah = 1;
        let endAyah = surahAyahCounts[i] || 0;

        if (i === startIndex) startAyah = info.fromAyah;
        if (i === endIndex) endAyah = info.toAyah;

        if (!memorizedAyahsMap.has(i)) continue;
        const memorizedSurahAyahs = memorizedAyahsMap.get(i)!;

        for (let a = startAyah; a <= endAyah; a++) {
            if (memorizedSurahAyahs.has(a)) {
                memorizedInHizb++;
            }
        }
    }

    let percentage = 0;
    if (totalAyahsInHizb > 0) {
        percentage = Math.round((memorizedInHizb / totalAyahsInHizb) * 100);
        // التعامل مع حالات نسبة زائدة إذا سجل المعلم آيات إضافية
        if (percentage > 100) percentage = 100;
    }

    return {
        totalAyahs: totalAyahsInHizb,
        memorizedAyahs: Math.min(memorizedInHizb, totalAyahsInHizb), // Cap at total so we don't return 110/100
        isFullyCompleted: percentage === 100,
        percentage
    };
}
