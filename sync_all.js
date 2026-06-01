// سكريبت لرفع جميع بيانات الحفظ + التحقق من الأسباب
const { PrismaClient } = require('./src/main/generated/prisma');
const { createClient } = require('@supabase/supabase-js');

const prisma = new PrismaClient();
const supabase = createClient(
    'https://dtfuzqmvntnzgaorrbqq.supabase.co',
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR0ZnV6cW12bnRuemdhb3JyYnFxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI0MDE2NzcsImV4cCI6MjA4Nzk3NzY3N30.YiVjZCY8a5psqskUge_EIAUr6K7GY-4_4kTGzcYa6cM'
);

const chunk = (arr, size) =>
    Array.from({ length: Math.ceil(arr.length / size) }, (v, i) =>
        arr.slice(i * size, i * size + size)
    );

const toLocalString = (d) => {
    if (!d) return null;
    const date = new Date(d);
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
};

async function syncAll() {

    if (mc === 0) {
        console.log('\n⚠️ جدول memorization لا يزال فارغاً! تحقق من صلاحيات Supabase (RLS)');
    } else {
        console.log('\n✅ تمت مزامنة جميع البيانات بنجاح!');
    }
}

syncAll()
    .catch(e => console.error('خطأ عام:', e))
    .finally(() => prisma.$disconnect());
