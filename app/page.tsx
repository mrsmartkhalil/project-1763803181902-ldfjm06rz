import Link from 'next/link';
import { getContent } from '@/lib/cms';

export default async function Home() {
  const content = await getContent();

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">
              {content.hero.title}
            </h1>
            <p className="text-2xl md:text-3xl mb-6 text-primary-100">
              {content.hero.subtitle}
            </p>
            <p className="text-xl mb-8 max-w-3xl mx-auto text-primary-50">
              {content.hero.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-primary text-lg">
                احجز استشارة مجانية
              </Link>
              <Link href="/services" className="btn-secondary bg-white text-lg">
                تعرف على خدماتنا
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center">خدماتنا القانونية</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {content.services.slice(0, 6).map((service) => (
              <div key={service.id} className="card">
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <Link
                  href="/services"
                  className="text-primary-600 hover:text-primary-700 font-semibold"
                >
                  اقرأ المزيد ←
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center">لماذا تختارنا؟</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-5xl mb-4">🏆</div>
              <h3 className="text-2xl font-bold mb-3">خبرة واسعة</h3>
              <p className="text-gray-600">
                أكثر من 15 عاماً من الخبرة في مختلف المجالات القانونية
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">⚖️</div>
              <h3 className="text-2xl font-bold mb-3">احترافية عالية</h3>
              <p className="text-gray-600">
                نلتزم بأعلى معايير الاحترافية والنزاهة في تقديم خدماتنا
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">🤝</div>
              <h3 className="text-2xl font-bold mb-3">ثقة العملاء</h3>
              <p className="text-gray-600">
                سجل حافل من القضايا الناجحة ورضا العملاء
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center">آراء العملاء</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {content.testimonials.map((testimonial) => (
              <div key={testimonial.id} className="card">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-gold-500 text-2xl">
                      ⭐
                    </span>
                  ))}
                </div>
                <p className="text-gray-700 mb-4 text-lg leading-relaxed">
                  &ldquo;{testimonial.content}&rdquo;
                </p>
                <div className="border-t pt-4">
                  <p className="font-bold text-gray-900">{testimonial.name}</p>
                  <p className="text-gray-600">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">هل تحتاج إلى استشارة قانونية؟</h2>
          <p className="text-xl mb-8 text-primary-100">
            تواصل معنا اليوم واحصل على استشارة قانونية مجانية من محامي خبير
          </p>
          <Link href="/contact" className="btn-secondary text-lg">
            تواصل معنا الآن
          </Link>
        </div>
      </section>
    </div>
  );
}
