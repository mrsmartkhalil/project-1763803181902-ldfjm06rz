import { getContent } from '@/lib/cms';

export default async function ServicesPage() {
  const content = await getContent();

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
            خدماتنا القانونية
          </h1>
          <p className="text-xl text-center text-primary-100">
            نقدم مجموعة شاملة من الخدمات القانونية المتخصصة
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {content.services.map((service) => (
              <div key={service.id} className="card">
                <div className="flex items-start gap-4">
                  <div className="text-6xl">{service.icon}</div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                    <p className="text-gray-700 mb-4 leading-relaxed">
                      {service.details}
                    </p>
                    <ul className="space-y-2">
                      <li className="flex items-center text-gray-600">
                        <span className="text-primary-600 ml-2">✓</span>
                        استشارات قانونية متخصصة
                      </li>
                      <li className="flex items-center text-gray-600">
                        <span className="text-primary-600 ml-2">✓</span>
                        تمثيل قضائي محترف
                      </li>
                      <li className="flex items-center text-gray-600">
                        <span className="text-primary-600 ml-2">✓</span>
                        صياغة ومراجعة العقود
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center">قضايا ناجحة</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {content.caseStudies.map((caseStudy) => (
              <div key={caseStudy.id} className="card border-t-4 border-primary-600">
                <div className="mb-4">
                  <span className="inline-block bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-semibold">
                    {caseStudy.category}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-3">{caseStudy.title}</h3>
                <p className="text-gray-600 mb-4">{caseStudy.description}</p>
                <div className="border-t pt-4 space-y-2">
                  <p className="text-gray-700">
                    <span className="font-semibold">النتيجة:</span>{' '}
                    {caseStudy.outcome}
                  </p>
                  <p className="text-gray-500 text-sm">{caseStudy.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            هل تحتاج إلى استشارة في أحد هذه المجالات؟
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            تواصل معنا الآن للحصول على استشارة مجانية
          </p>
          <a href="/contact" className="btn-primary text-lg">
            احجز موعداً الآن
          </a>
        </div>
      </section>
    </div>
  );
}
