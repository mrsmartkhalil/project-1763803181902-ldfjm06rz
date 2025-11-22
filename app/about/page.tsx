import { getContent } from '@/lib/cms';

export default async function AboutPage() {
  const content = await getContent();

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
            {content.about.title}
          </h1>
          <p className="text-xl text-center text-primary-100">
            محامي ومستشار قانوني معتمد في المملكة العربية السعودية
          </p>
        </div>
      </section>

      {/* Bio Section */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="bg-gradient-to-br from-primary-100 to-primary-200 rounded-2xl p-8 text-center">
                <div className="text-8xl mb-4">👨‍⚖️</div>
                <h3 className="text-2xl font-bold text-primary-900">
                  المحامي محمد الأحمد
                </h3>
                <p className="text-primary-700 mt-2">{content.about.experience}</p>
              </div>
            </div>
            <div>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                {content.about.bio}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Education & Certifications */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Education */}
            <div className="card">
              <div className="flex items-center mb-6">
                <div className="text-4xl ml-4">🎓</div>
                <h3 className="text-2xl font-bold">التعليم</h3>
              </div>
              <ul className="space-y-4">
                {content.about.education.map((edu, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-primary-600 ml-3 mt-1">•</span>
                    <span className="text-gray-700 text-lg">{edu}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Certifications */}
            <div className="card">
              <div className="flex items-center mb-6">
                <div className="text-4xl ml-4">📜</div>
                <h3 className="text-2xl font-bold">الشهادات والعضويات</h3>
              </div>
              <ul className="space-y-4">
                {content.about.certifications.map((cert, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-primary-600 ml-3 mt-1">✓</span>
                    <span className="text-gray-700 text-lg">{cert}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Areas */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center">مجالات الخبرة</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {content.services.map((service) => (
              <div
                key={service.id}
                className="text-center p-6 bg-gray-50 rounded-xl hover:bg-primary-50 transition-colors"
              >
                <div className="text-4xl mb-2">{service.icon}</div>
                <p className="font-semibold text-gray-800">{service.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">قيمنا</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl mb-4">⚖️</div>
              <h3 className="text-xl font-bold mb-2">النزاهة</h3>
              <p className="text-primary-100">
                نلتزم بأعلى معايير الأخلاق المهنية
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">🎯</div>
              <h3 className="text-xl font-bold mb-2">التميز</h3>
              <p className="text-primary-100">
                نسعى لتحقيق أفضل النتائج لعملائنا
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">🤝</div>
              <h3 className="text-xl font-bold mb-2">الثقة</h3>
              <p className="text-primary-100">
                نبني علاقات طويلة الأمد مع عملائنا
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">💼</div>
              <h3 className="text-xl font-bold mb-2">الاحترافية</h3>
              <p className="text-primary-100">
                نقدم خدمات قانونية عالية الجودة
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">هل ترغب في التعاون معنا؟</h2>
          <p className="text-xl text-gray-600 mb-8">
            نحن هنا لمساعدتك في جميع احتياجاتك القانونية
          </p>
          <a href="/contact" className="btn-primary text-lg">
            تواصل معنا
          </a>
        </div>
      </section>
    </div>
  );
}
