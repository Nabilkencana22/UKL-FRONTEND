// src/components/Sidebar.tsx
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Home, Book, Users } from 'lucide-react';

/**
 * Sidebar Responsif dengan toggle untuk mobile
 * Breakpoints: 
 * - Mobile: < 768px (sidebar tersembunyi, muncul tombol menu)
 * - Tablet: 768px - 1024px (sidebar muncul)
 * - Desktop: > 1024px (sidebar penuh)
 */
const Sidebar = () => {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    // Deteksi ukuran layar
    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };

        checkMobile(); // Cek saat pertama kali load
        window.addEventListener('resize', checkMobile);

        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    // Tutup sidebar saat pindah halaman di mobile
    useEffect(() => {
        if (isMobile && isOpen) {
            setIsOpen(false);
        }
    }, [pathname, isMobile]);

    const menuItems = [
        { label: 'Beranda', href: '/', icon: <Home size={20} /> },
        { label: 'Buku Saya', href: '/reading', icon: <Book size={20} /> },
        { label: 'Penulis', href: '/writers', icon: <Users size={20} /> },
    ];

    return (
        <>
            {/* Mobile Menu Button - Hanya muncul di mobile */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-blue-600 text-white rounded-lg shadow-lg"
                aria-label="Toggle menu"
            >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Sidebar */}
            <aside
                className={`
          fixed lg:static z-40
          w-64 lg:w-56 xl:w-64
          bg-gray-800 text-white
          h-screen lg:h-auto
          transition-all duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          ${isMobile ? 'pt-16' : ''}
        `}
            >
                <div className="p-4 h-full flex flex-col">
                    {/* Logo */}
                    <div className="mb-6 lg:mb-8">
                        <h1 className="text-xl lg:text-2xl font-bold">
                            📚 Perpustakaan Digital
                        </h1>
                        <p className="text-gray-400 text-sm mt-1">SMK Telkom Malang</p>
                    </div>

                    {/* Menu Navigasi */}
                    <nav className="flex-1">
                        <ul className="space-y-2">
                            {menuItems.map((item) => {
                                const isActive = pathname === item.href;

                                return (
                                    <li key={item.label}>
                                        <Link
                                            href={item.href}
                                            className={`
                        flex items-center gap-3 p-3 rounded-lg
                        transition-colors duration-200
                        ${isActive
                                                    ? 'bg-blue-600 text-white'
                                                    : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                                                }
                      `}
                                        >
                                            {item.icon}
                                            <span className="font-medium">{item.label}</span>
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </nav>

                    {/* Footer Sidebar */}
                    <div className="mt-auto pt-4 border-t border-gray-700">
                        <p className="text-sm text-gray-400">Kelas XI RPL 6</p>
                        <p className="text-xs text-gray-500 mt-1">UKL Frontend</p>

                    </div>
                </div>
            </aside>

            {/* Overlay untuk mobile */}
            {isOpen && isMobile && (
                <div
                    className="fixed inset-0 bg-black/50 z-30 lg:hidden"
                    onClick={() => setIsOpen(false)}
                />
            )}
        </>
    );
};

export default Sidebar;