-- تحديث قاعدة بيانات Supabase بالجداول المفقودة

-- 1. جلسات المراجعة
CREATE TABLE IF NOT EXISTS public.review_sessions (
    id SERIAL PRIMARY KEY,
    date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    scheduled_for TIMESTAMP WITH TIME ZONE NOT NULL,
    surah TEXT NOT NULL,
    to_surah TEXT,
    from_ayah INTEGER,
    to_ayah INTEGER,
    hizb TEXT,
    to_hizb TEXT,
    quality INTEGER,
    notes TEXT,
    is_completed BOOLEAN DEFAULT FALSE,
    student_id INTEGER REFERENCES public.students(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. خطط الحفظ
CREATE TABLE IF NOT EXISTS public.memorization_plans (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    target_surah TEXT,
    target_from_ayah INTEGER,
    target_to_ayah INTEGER,
    target_hizb TEXT,
    target_pages INTEGER,
    start_date TIMESTAMP WITH TIME ZONE NOT NULL,
    deadline TIMESTAMP WITH TIME ZONE NOT NULL,
    status TEXT DEFAULT 'pending',
    progress INTEGER DEFAULT 0,
    notes TEXT,
    student_id INTEGER REFERENCES public.students(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    target_to_hizb TEXT,
    target_to_surah TEXT
);

-- 3. الأهداف اليومية
CREATE TABLE IF NOT EXISTS public.daily_goals (
    id SERIAL PRIMARY KEY,
    date TIMESTAMP WITH TIME ZONE NOT NULL,
    target_type TEXT DEFAULT 'pages',
    target_amount INTEGER NOT NULL,
    achieved_amount INTEGER DEFAULT 0,
    is_completed BOOLEAN DEFAULT FALSE,
    student_id INTEGER REFERENCES public.students(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(student_id, date)
);

-- 4. الإنجازات
CREATE TABLE IF NOT EXISTS public.achievements (
    id SERIAL PRIMARY KEY,
    type TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    icon TEXT,
    points INTEGER DEFAULT 0,
    earned_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    student_id INTEGER REFERENCES public.students(id) ON DELETE CASCADE
);

-- 5. سجلات التلاوة
CREATE TABLE IF NOT EXISTS public.recitation_logs (
    id SERIAL PRIMARY KEY,
    date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    duration INTEGER NOT NULL,
    surah TEXT NOT NULL,
    to_surah TEXT,
    from_ayah INTEGER,
    to_ayah INTEGER,
    evaluation TEXT,
    notes TEXT,
    student_id INTEGER REFERENCES public.students(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 6. أخطاء التلاوة
CREATE TABLE IF NOT EXISTS public.recitation_errors (
    id SERIAL PRIMARY KEY,
    surah TEXT NOT NULL,
    ayah INTEGER NOT NULL,
    error_type TEXT NOT NULL,
    description TEXT,
    is_resolved BOOLEAN DEFAULT FALSE,
    recitation_id INTEGER REFERENCES public.recitation_logs(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 7. المستندات
CREATE TABLE IF NOT EXISTS public.student_documents (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    file_path TEXT NOT NULL,
    file_type TEXT NOT NULL,
    student_id INTEGER REFERENCES public.students(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 8. إعدادات المدرسة
CREATE TABLE IF NOT EXISTS public.school_settings (
    id SERIAL PRIMARY KEY,
    school_name TEXT DEFAULT 'المدرسة القرآنية',
    school_address TEXT,
    school_phone TEXT,
    evaluation_system TEXT DEFAULT 'standard',
    certificate_rules TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    school_logo TEXT
);

-- 9. فعاليات التقويم
CREATE TABLE IF NOT EXISTS public.calendar_events (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    start_date TIMESTAMP WITH TIME ZONE NOT NULL,
    end_date TIMESTAMP WITH TIME ZONE,
    type TEXT DEFAULT 'event',
    color TEXT,
    is_important BOOLEAN DEFAULT FALSE,
    is_completed BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
