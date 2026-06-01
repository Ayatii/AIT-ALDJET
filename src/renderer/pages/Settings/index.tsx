import { useEffect, useState } from 'react'
import { Settings as SettingsIcon, Save, Database, Download, Upload, Info, Trash2, RefreshCw, Smartphone, MapPin, Cloud } from 'lucide-react'
import { getSettings, updateSettings, exportDatabase, importDatabase, restartApp } from '../../services/database'
import Notification from '../../components/Notification'
import { useConfirm } from '../../context/ConfirmContext'

interface SettingsData {
    schoolName: string
    schoolAddress: string
    schoolPhone: string
    schoolLogo?: string
    evaluationSystem: string
    certificateRules: string
    appPassword?: string
}

export default function Settings() {
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [passwordData, setPasswordData] = useState({
        newPassword: '',
        confirmPassword: ''
    })
    const [formData, setFormData] = useState<SettingsData>({
        schoolName: '',
        schoolAddress: '',
        schoolPhone: '',
        schoolLogo: '',
        evaluationSystem: 'standard',
        certificateRules: '',
        appPassword: ''
    })
    const [notification, setNotification] = useState<{ isVisible: boolean, message: string, title?: string }>({
        isVisible: false,
        message: '',
        title: 'نجاح'
    })
    const { showConfirm } = useConfirm()

    const showNotification = (message: string, title = 'نجاح') => {
        setNotification({ isVisible: true, message, title })
        setTimeout(() => {
            setNotification(prev => ({ ...prev, isVisible: false }))
        }, 3000)
    }

    useEffect(() => {
        loadSettings()
    }, [])

    async function loadSettings() {
        try {
            const settings = await getSettings()
            setFormData({
                schoolName: settings.schoolName || '',
                schoolAddress: settings.schoolAddress || '',
                schoolPhone: settings.schoolPhone || '',
                schoolLogo: settings.schoolLogo || '',
                evaluationSystem: settings.evaluationSystem || 'standard',
                certificateRules: settings.certificateRules || '',
                appPassword: settings.appPassword || ''
            })
            setPasswordData({ newPassword: '', confirmPassword: '' })
        } catch (error) {
            console.error('Error loading settings:', error)
        } finally {
            setLoading(false)
        }
    }

    function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
        const { name, value } = e.target
        if (name === 'newPassword' || name === 'confirmPassword') {
            setPasswordData(prev => ({ ...prev, [name]: value }))
        } else {
            setFormData(prev => ({ ...prev, [name]: value }))
        }
    }

    async function handleSave() {
        if (passwordData.newPassword || passwordData.confirmPassword) {
            if (passwordData.newPassword !== passwordData.confirmPassword) {
                showNotification('كلمة المرور غير متطابقة', 'error')
                return
            }
        }

        setSaving(true)
        try {
            await updateSettings({
                schoolName: formData.schoolName,
                schoolAddress: formData.schoolAddress || undefined,
                schoolPhone: formData.schoolPhone || undefined,
                schoolLogo: formData.schoolLogo || undefined,
                evaluationSystem: formData.evaluationSystem,
                certificateRules: formData.certificateRules || undefined,
                appPassword: passwordData.newPassword ? passwordData.newPassword : formData.appPassword || undefined
            })
            setFormData(prev => ({ ...prev, appPassword: passwordData.newPassword ? passwordData.newPassword : formData.appPassword }))
            setPasswordData({ newPassword: '', confirmPassword: '' })
            showNotification('تم حفظ الإعدادات بنجاح')
        } catch (error) {
            console.error('Error saving settings:', error)
            showNotification('حدث خطأ أثناء الحفظ', 'خطأ')
        } finally {
            setSaving(false)
        }
    }

    async function handleExport() {
        try {
            const success = await exportDatabase()
            if (success) {
                showNotification('تم تصدير نسخة احتياطية من قاعدة البيانات بنجاح')
            }
        } catch (error) {
            console.error('Export error:', error)
            showNotification('حدث خطأ أثناء تصدير البيانات', 'خطأ')
        }
    }

    async function handleImport() {
        const isConfirmed = await showConfirm('تنبيه هام: استيراد قاعدة بيانات سيقوم باستبدال جميع البيانات الحالية بشكل كامل. هل تريد الاستمرار؟')
        if (isConfirmed) {
            try {
                const success = await importDatabase()
                if (success) {
                    showNotification('تم استيراد البيانات بنجاح. سيتم الآن إعادة تشغيل البرنامج لتطبيق التغييرات.')
                    setTimeout(() => restartApp(), 2000)
                }
            } catch (error) {
                console.error('Import error:', error)
                showNotification('حدث خطأ أثناء استيراد البيانات', 'خطأ')
            }
        }
    }

    async function handleManualSync() {
        setSaving(true)
        try {
            // Call the preload function we just added for syncing
            if (window.api && window.api.triggerManualSync) {
                const res = await window.api.triggerManualSync();
                if (res) {
                    showNotification('تمت المزامنة بنجاح!')
                } else {
                    showNotification('فشلت عملية المزامنة. تأكد من اتصال الإنترنت.', 'خطأ')
                }
            } else {
                showNotification('وظيفة المزامنة غير متوفرة في هذه النسخة.', 'تنبيه')
            }
        } catch (error) {
            console.error('Sync error:', error)
            showNotification('حدث خطأ أثناء مزامنة البيانات مع الخادم.', 'خطأ')
        } finally {
            setSaving(false)
        }
    }

    if (loading) {
        return <div className="fade-in"><p>جاري التحميل...</p></div>
    }

    return (
        <div className="fade-in" style={{ maxWidth: '1000px', margin: '0 auto' }}>
            <div className="page-header" style={{ marginBottom: '20px' }}>
                <div>
                    <h1 className="page-title" style={{ fontSize: '32px' }}>الإعدادات</h1>
                    <p className="page-subtitle" style={{ fontSize: '15px' }}>تخصيص المدرسة وإدارة النظام</p>
                </div>
                <button
                    className="btn btn-primary"
                    onClick={handleSave}
                    disabled={saving}
                    style={{ height: '42px', padding: '0 24px', borderRadius: '12px' }}
                >
                    <Save size={18} />
                    {saving ? 'جاري الحفظ...' : 'حفظ التغييرات'}
                </button>
            </div>

            <div className="grid grid-2" style={{ gap: '15px' }}>
                {/* App Protection Card */}
                <div className="card" style={{ padding: '20px', borderRadius: '20px', border: '1px solid #fee2e2' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                        <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(239, 68, 68, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ef4444' }}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                        </div>
                        <h3 style={{ fontSize: '16px', fontWeight: 800, margin: 0, color: '#ef4444' }}>حماية التطبيق</h3>
                    </div>

                    <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '20px' }}>يمكنك وضع كلمة مرور تطلب عند فتح التطبيق لحماية خصوصية البيانات.</p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
                        <div className="form-group" style={{ margin: 0 }}>
                            <label className="form-label" style={{ fontSize: '12px', marginBottom: '4px' }}>كلمة مرور جديدة</label>
                            <input
                                type="password"
                                name="newPassword"
                                value={passwordData.newPassword}
                                onChange={handleChange}
                                placeholder="أدخل كلمة المرور"
                                className="form-input"
                                style={{ fontSize: '14px', background: 'var(--bg-tertiary)' }}
                            />
                        </div>
                        <div className="form-group" style={{ margin: 0 }}>
                            <label className="form-label" style={{ fontSize: '12px', marginBottom: '4px' }}>تأكيد كلمة المرور</label>
                            <input
                                type="password"
                                name="confirmPassword"
                                value={passwordData.confirmPassword}
                                onChange={handleChange}
                                placeholder="أعد إدخال كلمة المرور"
                                className="form-input"
                                style={{ fontSize: '14px', background: 'var(--bg-tertiary)' }}
                            />
                        </div>

                        {formData.appPassword && (
                            <div className="form-group" style={{ margin: 0 }}>
                                <label className="form-label" style={{ fontSize: '12px', marginBottom: '4px', color: '#ef4444' }}>كلمة المرور الحالية (للتغيير)</label>
                                <input
                                    type="password"
                                    value="********"
                                    disabled
                                    className="form-input"
                                    style={{ fontSize: '14px', background: 'var(--bg-tertiary)', border: '1px solid #ef4444', color: 'var(--text-muted)' }}
                                />
                            </div>
                        )}
                    </div>

                    <div style={{ display: 'flex', gap: '10px' }}>
                        {formData.appPassword && (
                            <button
                                className="btn"
                                style={{ height: '38px', padding: '0 16px', fontSize: '13px', borderRadius: '8px', border: '1px solid #ef4444', color: '#ef4444', background: 'transparent' }}
                                onClick={async () => {
                                    const isConfirmed = await showConfirm('هل أنت متأكد من إزالة كلمة المرور؟');
                                    if (isConfirmed) {
                                        setSaving(true);
                                        try {
                                            await updateSettings({ appPassword: '' });
                                            setFormData(prev => ({ ...prev, appPassword: '' }));
                                            setPasswordData({ newPassword: '', confirmPassword: '' });
                                            showNotification('تم إزالة كلمة المرور بنجاح');
                                            loadSettings();
                                        } catch (e) {
                                            showNotification('حدث خطأ', 'خطأ');
                                        } finally {
                                            setSaving(false);
                                        }
                                    }
                                }}
                            >
                                <Trash2 size={16} style={{ marginLeft: '6px' }} />
                                إزالة
                            </button>
                        )}
                        <button
                            className="btn btn-primary"
                            style={{ height: '38px', flex: 1, fontSize: '13px', borderRadius: '8px' }}
                            onClick={handleSave}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: '6px' }}><path d="M2 18v3c0 .6.4 1 1 1h4v-3h3v-3h2l1.4-1.4a6.5 6.5 0 1 0-4-4Z"></path><circle cx="16.5" cy="7.5" r=".5"></circle></svg>
                            {formData.appPassword ? 'تحديث كلمة المرور' : 'تعيين كلمة المرور'}
                        </button>
                    </div>
                </div>

                {/* School Information Card */}
                <div className="card" style={{ padding: '20px', borderRadius: '20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                        <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(var(--primary-rgb), 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
                            <SettingsIcon size={18} />
                        </div>
                        <h3 style={{ fontSize: '16px', fontWeight: 800, margin: 0 }}>معلومات المدرسة</h3>
                    </div>

                    <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
                        <div style={{ flexShrink: 0, textAlign: 'center' }}>
                            <div
                                style={{
                                    width: '100px',
                                    height: '100px',
                                    border: '2px dashed var(--border-medium)',
                                    borderRadius: '16px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    cursor: 'pointer',
                                    overflow: 'hidden',
                                    background: 'var(--bg-secondary)',
                                    transition: 'all 0.2s'
                                }}
                                onClick={() => document.getElementById('logoInput')?.click()}
                            >
                                {formData.schoolLogo ? (
                                    <img src={formData.schoolLogo} alt="Logo" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                                ) : (
                                    <div style={{ color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                        <Upload size={20} />
                                        <span style={{ fontSize: '10px', marginTop: '4px' }}>رفع الشعار</span>
                                    </div>
                                )}
                            </div>
                            <input
                                id="logoInput"
                                type="file"
                                accept="image/*"
                                hidden
                                onChange={(e) => {
                                    const file = e.target.files?.[0]
                                    if (file) {
                                        const reader = new FileReader()
                                        reader.onloadend = () => {
                                            setFormData(prev => ({ ...prev, schoolLogo: reader.result as string }))
                                        }
                                        reader.readAsDataURL(file)
                                    }
                                }}
                            />
                            {formData.schoolLogo && (
                                <button
                                    className="btn btn-danger"
                                    style={{ padding: '2px 8px', height: '24px', fontSize: '10px', marginTop: '8px', width: '100%' }}
                                    onClick={() => setFormData(prev => ({ ...prev, schoolLogo: '' }))}
                                >
                                    حذف الشعار
                                </button>
                            )}
                        </div>

                        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <div className="form-group" style={{ margin: 0 }}>
                                <label className="form-label" style={{ fontSize: '12px', marginBottom: '4px' }}>اسم المدرسة</label>
                                <input
                                    type="text"
                                    name="schoolName"
                                    value={formData.schoolName}
                                    onChange={handleChange}
                                    className="form-input"
                                    style={{ fontSize: '15px', color: 'var(--text-primary)', background: 'var(--bg-tertiary)' }}
                                />
                            </div>
                            <div className="form-group" style={{ margin: 0 }}>
                                <label className="form-label" style={{ fontSize: '12px', marginBottom: '4px' }}>العنوان</label>
                                <div style={{ position: 'relative' }}>
                                    <MapPin size={14} style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                                    <input
                                        type="text"
                                        name="schoolAddress"
                                        value={formData.schoolAddress}
                                        onChange={handleChange}
                                        className="form-input"
                                        style={{ fontSize: '15px', color: 'var(--text-primary)', background: 'var(--bg-tertiary)', paddingRight: '40px' }}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="form-group" style={{ margin: 0 }}>
                        <label className="form-label" style={{ fontSize: '12px', marginBottom: '4px' }}>رقم الهاتف</label>
                        <div style={{ position: 'relative' }}>
                            <Smartphone size={14} style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                            <input
                                type="tel"
                                name="schoolPhone"
                                value={formData.schoolPhone}
                                onChange={handleChange}
                                className="form-input"
                                style={{ fontSize: '15px', color: 'var(--text-primary)', background: 'var(--bg-tertiary)', paddingRight: '40px' }}
                            />
                        </div>
                    </div>
                </div>

                {/* System Policies */}
                <div className="card" style={{ padding: '20px', borderRadius: '20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                        <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(25, 118, 210, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#1976d2' }}>
                            <Info size={18} />
                        </div>
                        <h3 style={{ fontSize: '16px', fontWeight: 800, margin: 0 }}>نظام التقييم والشهادات</h3>
                    </div>

                    <div className="form-group" style={{ marginBottom: '15px' }}>
                        <label className="form-label" style={{ fontSize: '12px', marginBottom: '4px' }}>نظام التقييم المعتمد</label>
                        <select
                            name="evaluationSystem"
                            value={formData.evaluationSystem}
                            onChange={handleChange}
                            className="form-input"
                            style={{
                                fontSize: '15px',
                                color: 'var(--text-primary)',
                                background: 'var(--bg-tertiary)',
                                appearance: 'none',
                                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%23757b75' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
                                backgroundRepeat: 'no-repeat',
                                backgroundPosition: 'left 12px center',
                                backgroundSize: '16px'
                            }}
                        >
                            <option value="standard" style={{ background: 'var(--bg-primary)', color: 'var(--text-primary)' }}>قياسي (ممتاز، جيد، مقبول، ضعيف)</option>
                            <option value="numeric" style={{ background: 'var(--bg-primary)', color: 'var(--text-primary)' }}>رقمي (0-100)</option>
                            <option value="letter" style={{ background: 'var(--bg-primary)', color: 'var(--text-primary)' }}>حرفي (A, B, C, D, F)</option>
                        </select>
                    </div>

                    <div className="form-group" style={{ margin: 0 }}>
                        <label className="form-label" style={{ fontSize: '12px', marginBottom: '4px' }}>شروط وقواعد الشهادات</label>
                        <textarea
                            name="certificateRules"
                            value={formData.certificateRules}
                            onChange={handleChange}
                            className="form-input"
                            rows={4}
                            style={{ fontSize: '15px', color: 'var(--text-primary)', background: 'var(--bg-tertiary)', paddingTop: '10px', lineHeight: '1.5' }}
                            placeholder="مثال: يمنح الطالب شهادة عند إتمام حفظ كل حزب..."
                        />
                    </div>
                </div>

                {/* Backup and Restore Utilities */}
                <div className="card" style={{ padding: '20px', borderRadius: '20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                        <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(56, 142, 60, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--success)' }}>
                            <Database size={18} />
                        </div>
                        <h3 style={{ fontSize: '16px', fontWeight: 800, margin: 0 }}>النسخ الاحتياطي والمزامنة</h3>
                    </div>

                    <p style={{ color: 'var(--text-muted)', marginBottom: '20px', fontSize: '13px', lineHeight: '1.6' }}>
                        إجراء نسخ احتياطي للبيانات محلياً أو رفعها ومزامنتها مع الخادم السحابي.
                    </p>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '10px', marginBottom: '10px' }}>
                        <button
                            className="btn"
                            style={{ height: '40px', fontSize: '13px', borderRadius: '10px', background: '#DBEAFE', color: '#1D4ED8', border: '1px solid #BFDBFE' }}
                            onClick={handleManualSync}
                            disabled={saving}
                        >
                            <Cloud size={16} />
                            {saving ? 'جاري المزامنة...' : 'مزامنة مع السحابة (جلب ودفع للبيانات)'}
                        </button>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                        <button
                            className="btn btn-primary"
                            style={{ height: '40px', fontSize: '13px', borderRadius: '10px' }}
                            onClick={handleExport}
                            disabled={saving}
                        >
                            <Download size={16} />
                            تصدير البيانات
                        </button>
                        <button
                            className="btn btn-secondary"
                            style={{ height: '40px', fontSize: '13px', borderRadius: '10px', border: '1px solid var(--border-medium)' }}
                            onClick={handleImport}
                            disabled={saving}
                        >
                            <Upload size={16} />
                            استيراد البيانات
                        </button>
                    </div>
                </div>
            </div>

            <Notification
                isVisible={notification.isVisible}
                message={notification.message}
                title={notification.title}
                onClose={() => setNotification(prev => ({ ...prev, isVisible: false }))}
            />
        </div>
    )
}
