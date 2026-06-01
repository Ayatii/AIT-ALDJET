const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
    'https://dtfuzqmvntnzgaorrbqq.supabase.co',
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR0ZnV6cW12bnRuemdhb3JyYnFxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI0MDE2NzcsImV4cCI6MjA4Nzk3NzY3N30.YiVjZCY8a5psqskUge_EIAUr6K7GY-4_4kTGzcYa6cM'
);

async function check() {
    console.log('=== فحص آخر البيانات في Supabase ===\n');

    // آخر 5 سجلات حفظ
    const { data: mem, error: memErr } = await supabase
        .from('memorization')
        .select('id, student_id, surah, type, date, created_at')
        .order('created_at', { ascending: false })
        .limit(5);
    console.log('📖 آخر 5 سجلات حفظ:', mem || memErr?.message);

    // آخر 5 مراجعات
    const { data: rev, error: revErr } = await supabase
        .from('review_sessions')
        .select('id, student_id, surah, scheduled_for, is_completed, created_at')
        .order('created_at', { ascending: false })
        .limit(5);
    console.log('\n🔄 آخر 5 مراجعات:', rev || revErr?.message);

    // آخر 5 حضور
    const { data: att, error: attErr } = await supabase
        .from('attendance')
        .select('id, student_id, date, status, created_at')
        .order('id', { ascending: false })
        .limit(5);
    console.log('\n✅ آخر 5 حضور:', att || attErr?.message);

    // إجمالي السجلات
    const { count: memCount } = await supabase.from('memorization').select('id', { count: 'exact', head: true });
    const { count: revCount } = await supabase.from('review_sessions').select('id', { count: 'exact', head: true });
    const { count: attCount } = await supabase.from('attendance').select('id', { count: 'exact', head: true });
    console.log(`\n📊 الإجمالي: حفظ=${memCount} | مراجعات=${revCount} | حضور=${attCount}`);
}

check().catch(console.error);
