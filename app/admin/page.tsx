'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { SiteContent } from '@/lib/types';
import { isAuthenticated, clearAuthSession } from '@/lib/auth';

export default function AdminPage() {
  const [content, setContent] = useState<SiteContent | null>(null);
  const [activeTab, setActiveTab] = useState<'hero' | 'about' | 'services' | 'testimonials' | 'contact'>('hero');
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Check authentication
    if (!isAuthenticated()) {
      router.push('/admin/login');
      return;
    }
    setIsCheckingAuth(false);
    fetchContent();
  }, [router]);

  const fetchContent = async () => {
    try {
      const response = await fetch('/api/content');
      const data = await response.json();
      setContent(data);
    } catch (error) {
      console.error('Error fetching content:', error);
    }
  };

  const handleSave = async () => {
    if (!content) return;

    setIsSaving(true);
    setSaveStatus('idle');

    try {
      const response = await fetch('/api/admin', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(content),
      });

      if (response.ok) {
        setSaveStatus('success');
        setTimeout(() => setSaveStatus('idle'), 3000);
      } else {
        setSaveStatus('error');
      }
    } catch (error) {
      console.error('Error saving content:', error);
      setSaveStatus('error');
    } finally {
      setIsSaving(false);
    }
  };

  const handleLogout = () => {
    clearAuthSession();
    router.push('/admin/login');
  };

  if (isCheckingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-2xl">جاري التحقق من الصلاحيات...</div>
      </div>
    );
  }

  if (!content) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-2xl">جاري التحميل...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">لوحة تحكم المحتوى</h1>
              <p className="text-gray-600 mt-2">إدارة محتوى الموقع الإلكتروني</p>
            </div>
            <div className="flex gap-4 items-center">
              {saveStatus === 'success' && (
                <div className="text-green-600 font-semibold">✓ تم الحفظ بنجاح</div>
              )}
              {saveStatus === 'error' && (
                <div className="text-red-600 font-semibold">✗ خطأ في الحفظ</div>
              )}
              <button
                onClick={handleSave}
                disabled={isSaving}
                className="btn-primary disabled:opacity-50"
              >
                {isSaving ? 'جاري الحفظ...' : 'حفظ التغييرات'}
              </button>
              <button
                onClick={handleLogout}
                className="btn-secondary"
                title="تسجيل الخروج"
              >
                🚪 تسجيل الخروج
              </button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-lg mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-reverse space-x-8 px-6">
              {[
                { id: 'hero', label: 'الصفحة الرئيسية' },
                { id: 'about', label: 'عن المحامي' },
                { id: 'services', label: 'الخدمات' },
                { id: 'testimonials', label: 'آراء العملاء' },
                { id: 'contact', label: 'معلومات التواصل' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`py-4 px-2 border-b-2 font-medium text-lg ${
                    activeTab === tab.id
                      ? 'border-primary-600 text-primary-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === 'hero' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold mb-4">محتوى الصفحة الرئيسية</h2>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">العنوان الرئيسي</label>
                  <input
                    type="text"
                    value={content.hero.title}
                    onChange={(e) => setContent({
                      ...content,
                      hero: { ...content.hero, title: e.target.value }
                    })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">العنوان الفرعي</label>
                  <input
                    type="text"
                    value={content.hero.subtitle}
                    onChange={(e) => setContent({
                      ...content,
                      hero: { ...content.hero, subtitle: e.target.value }
                    })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">الوصف</label>
                  <textarea
                    value={content.hero.description}
                    onChange={(e) => setContent({
                      ...content,
                      hero: { ...content.hero, description: e.target.value }
                    })}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                  />
                </div>
              </div>
            )}

            {activeTab === 'about' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold mb-4">معلومات المحامي</h2>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">السيرة الذاتية</label>
                  <textarea
                    value={content.about.bio}
                    onChange={(e) => setContent({
                      ...content,
                      about: { ...content.about, bio: e.target.value }
                    })}
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">الخبرة</label>
                  <input
                    type="text"
                    value={content.about.experience}
                    onChange={(e) => setContent({
                      ...content,
                      about: { ...content.about, experience: e.target.value }
                    })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                  />
                </div>
              </div>
            )}

            {activeTab === 'services' && (
              <div className="space-y-8">
                <h2 className="text-2xl font-bold mb-4">الخدمات القانونية</h2>

                {content.services.map((service, index) => (
                  <div key={service.id} className="border-b pb-6 mb-6">
                    <h3 className="text-xl font-bold mb-4">خدمة {index + 1}</h3>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-gray-700 font-semibold mb-2">العنوان</label>
                        <input
                          type="text"
                          value={service.title}
                          onChange={(e) => {
                            const newServices = [...content.services];
                            newServices[index] = { ...service, title: e.target.value };
                            setContent({ ...content, services: newServices });
                          }}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        />
                      </div>

                      <div>
                        <label className="block text-gray-700 font-semibold mb-2">الوصف</label>
                        <input
                          type="text"
                          value={service.description}
                          onChange={(e) => {
                            const newServices = [...content.services];
                            newServices[index] = { ...service, description: e.target.value };
                            setContent({ ...content, services: newServices });
                          }}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        />
                      </div>

                      <div>
                        <label className="block text-gray-700 font-semibold mb-2">التفاصيل</label>
                        <textarea
                          value={service.details}
                          onChange={(e) => {
                            const newServices = [...content.services];
                            newServices[index] = { ...service, details: e.target.value };
                            setContent({ ...content, services: newServices });
                          }}
                          rows={3}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'testimonials' && (
              <div className="space-y-8">
                <h2 className="text-2xl font-bold mb-4">آراء العملاء</h2>

                {content.testimonials.map((testimonial, index) => (
                  <div key={testimonial.id} className="border-b pb-6 mb-6">
                    <h3 className="text-xl font-bold mb-4">رأي {index + 1}</h3>

                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="block text-gray-700 font-semibold mb-2">الاسم</label>
                        <input
                          type="text"
                          value={testimonial.name}
                          onChange={(e) => {
                            const newTestimonials = [...content.testimonials];
                            newTestimonials[index] = { ...testimonial, name: e.target.value };
                            setContent({ ...content, testimonials: newTestimonials });
                          }}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        />
                      </div>

                      <div>
                        <label className="block text-gray-700 font-semibold mb-2">الصفة</label>
                        <input
                          type="text"
                          value={testimonial.role}
                          onChange={(e) => {
                            const newTestimonials = [...content.testimonials];
                            newTestimonials[index] = { ...testimonial, role: e.target.value };
                            setContent({ ...content, testimonials: newTestimonials });
                          }}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">المحتوى</label>
                      <textarea
                        value={testimonial.content}
                        onChange={(e) => {
                          const newTestimonials = [...content.testimonials];
                          newTestimonials[index] = { ...testimonial, content: e.target.value };
                          setContent({ ...content, testimonials: newTestimonials });
                        }}
                        rows={3}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'contact' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold mb-4">معلومات التواصل</h2>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">رقم الهاتف</label>
                  <input
                    type="text"
                    value={content.contact.phone}
                    onChange={(e) => setContent({
                      ...content,
                      contact: { ...content.contact, phone: e.target.value }
                    })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">البريد الإلكتروني</label>
                  <input
                    type="email"
                    value={content.contact.email}
                    onChange={(e) => setContent({
                      ...content,
                      contact: { ...content.contact, email: e.target.value }
                    })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">العنوان</label>
                  <textarea
                    value={content.contact.address}
                    onChange={(e) => setContent({
                      ...content,
                      contact: { ...content.contact, address: e.target.value }
                    })}
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">ساعات العمل</label>
                  <input
                    type="text"
                    value={content.contact.workingHours}
                    onChange={(e) => setContent({
                      ...content,
                      contact: { ...content.contact, workingHours: e.target.value }
                    })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
