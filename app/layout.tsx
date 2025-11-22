import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'محامي سعودي - المحامي محمد الأحمد',
  description: 'محامي ومستشار قانوني معتمد في المملكة العربية السعودية',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <Navigation />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
