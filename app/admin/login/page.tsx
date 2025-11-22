'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { validateCredentials, setAuthSession } from '@/lib/auth';

export default function AdminLoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate a small delay for better UX
    await new Promise(resolve => setTimeout(resolve, 500));

    if (validateCredentials(username, password)) {
      setAuthSession();
      router.push('/admin');
    } else {
      setError('اسم المستخدم أو كلمة المرور غير صحيحة');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-600 to-primary-800 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white rounded-2xl shadow-2xl p-8">
        <div>
          <div className="text-center text-6xl mb-4">🔐</div>
          <h2 className="text-center text-3xl font-bold text-gray-900">
            تسجيل دخول المسؤول
          </h2>
          <p className="mt-2 text-center text-gray-600">
            الوصول إلى لوحة التحكم
          </p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {error && (
            <div className="bg-red-50 border border-red-400 text-red-700 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label htmlFor="username" className="block text-gray-700 font-semibold mb-2">
                اسم المستخدم
              </label>
              <input
                id="username"
                name="username"
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="أدخل اسم المستخدم"
                disabled={isLoading}
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-gray-700 font-semibold mb-2">
                كلمة المرور
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="أدخل كلمة المرور"
                disabled={isLoading}
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={isLoading}
              className="w-full btn-primary text-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'جاري تسجيل الدخول...' : 'تسجيل الدخول'}
            </button>
          </div>

          <div className="text-center mt-4">
            <p className="text-sm text-gray-500">
              💡 بيانات الدخول الافتراضية:
            </p>
            <p className="text-sm text-gray-600 mt-1">
              المستخدم: <code className="bg-gray-100 px-2 py-1 rounded">admin</code>
            </p>
            <p className="text-sm text-gray-600">
              كلمة المرور: <code className="bg-gray-100 px-2 py-1 rounded">admin123</code>
            </p>
          </div>
        </form>

        <div className="text-center">
          <a
            href="/"
            className="text-primary-600 hover:text-primary-700 font-medium"
          >
            ← العودة للصفحة الرئيسية
          </a>
        </div>
      </div>
    </div>
  );
}
