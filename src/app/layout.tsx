// src/app/layout.tsx
import type { Metadata } from 'next';
import Sidebar from '@/components/Sidebar';
import './globals.css';

export const metadata: Metadata = {
  title: 'Perpustakaan Digital - SMK Telkom Malang',
  description: 'UKL Frontend - Kelas XI RPL 6',
};

/**
 * Layout utama aplikasi
 * Mengatur struktur halaman dengan Sidebar dan konten utama
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="bg-gray-100">
        {/* Container utama dengan flexbox */}
        <div className="flex min-h-screen">
          {/* Sidebar di kiri */}
          <Sidebar />

          {/* Konten utama di kanan */}
          <main className="flex-1 p-4 overflow-auto">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}