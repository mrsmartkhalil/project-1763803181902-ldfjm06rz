import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-primary-600 mb-4">404</h1>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">الصفحة غير موجودة</h2>
        <p className="text-xl text-gray-600 mb-8">
          عذراً، الصفحة التي تبحث عنها غير متوفرة
        </p>
        <Link href="/" className="btn-primary text-lg">
          العودة للصفحة الرئيسية
        </Link>
      </div>
    </div>
  );
}
