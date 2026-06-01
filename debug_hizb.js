const { PrismaClient } = require('./src/main/generated/prisma');
const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');

const prisma = new PrismaClient();
const supabase = createClient(
    'https://dtfuzqmvntnzgaorrbqq.supabase.co',
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR0ZnV6cW12bnRuemdhb3JyYnFxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI0MDE2NzcsImV4cCI6MjA4Nzk3NzY3N30.YiVjZCY4a5psqskUge_EIAUr6K7GY-4_4kTGzcYa6cM'
);

const surahNames = [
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
];

async function debug() {
    let out = '';
    const log = (s) => { out += s + '\n'; };

    // Desktop data
    const students = await prisma.student.findMany({
        where: { firstName: { contains: 'سيدعلي' } },
        include: { memorization: true }
    });
    const s = students[0];
    if (!s) { log('NOT FOUND'); fs.writeFileSync('debug_out.txt', out); return; }

    log('=== LOCAL DATA ===');
    log(`Student: ${s.id} ${s.firstName}`);
    s.memorization.forEach(m => {
        log(`  id:${m.id} | s:${m.surah} | ts:${m.toSurah || '-'} | h:${m.hizb || '-'} | done:${m.isCompleted} | t:${m.type || '-'}`);
    });

    // Records: surah indexes
    log('\n=== SURAH INDEX MATCHING ===');
    s.memorization.filter(m => m.type !== 'ijazah_khitmah').forEach(m => {
        const si = surahNames.indexOf(m.surah);
        const ei = m.toSurah ? surahNames.indexOf(m.toSurah) : -1;
        log(`  "${m.surah}" => idx:${si}  |  "${m.toSurah || '-'}" => idx:${ei}`);
        // Check all surahs between from and to
        if (si !== -1 && ei !== -1) {
            const start = Math.min(si, ei);
            const end = Math.max(si, ei);
            const covered = [];
            for (let i = start; i <= end; i++) covered.push(surahNames[i]);
            log(`    Covers surahs: ${covered.join(', ')}`);
        }
    });

    // Supabase data
    log('\n=== SUPABASE DATA ===');
    const { data: supaStudents, error: e1 } = await supabase.from('students').select('id, first_name, uid');
    if (e1) { log('Error: ' + JSON.stringify(e1)); }
    if (supaStudents) {
        supaStudents.forEach(st => log(`  id:${st.id} name:${st.first_name} uid:${st.uid}`));
    }

    const { data: mems, error: e2 } = await supabase.from('memorization').select('*').eq('student_id', 7);
    if (e2) { log('Mem error: ' + JSON.stringify(e2)); }
    if (mems) {
        log(`\nMemorizations for student_id=7: ${mems.length}`);
        mems.forEach(m => {
            log(`  id:${m.id} | s:${m.surah} | ts:${m.to_surah || '-'} | h:${m.hizb || '-'} | done:${m.is_completed} | t:${m.type || '-'}`);
        });
    }

    fs.writeFileSync('debug_out.txt', out, 'utf8');
    console.log('Done - check debug_out.txt');
}

debug().catch(e => { console.error(e); }).finally(() => prisma.$disconnect());
