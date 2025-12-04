// src/app/penulis/page.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';

// Data penulis contoh
const dataPenulis = [
    {
        id: 1,
        nama: "Jane Austen",
        bio: "Penulis novel Inggris terkenal dengan karya seperti Pride and Prejudice.",
        pengikut: 10500,
        avatar: "https://randomuser.me/api/portraits/women/68.jpg",
    },
    {
        id: 2,
        nama: "Mark Twain",
        bio: "Penulis Amerika terkenal dengan karya Tom Sawyer dan Huckleberry Finn.",
        pengikut: 8200,
        avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
        id: 3,
        nama: "J.K. Rowling",
        bio: "Penulis serial Harry Potter yang sangat populer di seluruh dunia.",
        pengikut: 12700,
        avatar: "https://randomuser.me/api/portraits/women/12.jpg",
    },
];

/**
 * Halaman Penulis
 * Menampilkan daftar penulis dengan fitur follow
 */
export default function HalamanPenulis() {
    // State untuk menyimpan data penulis dan status follow
    const [penulis, setPenulis] = useState(dataPenulis);
    const [mengikuti, setMengikuti] = useState<number[]>([]); // Simpan ID penulis yang diikuti

    /**
     * Fungsi untuk toggle follow/unfollow penulis
     * @param id - ID penulis
     */
    const toggleFollow = (id: number) => {
        if (mengikuti.includes(id)) {
            // Jika sudah mengikuti, hapus dari list
            setMengikuti(mengikuti.filter(item => item !== id));
        } else {
            // Jika belum mengikuti, tambahkan ke list
            setMengikuti([...mengikuti, id]);
        }
    };

    return (
        <div className="min-h-screen 
            p-4 sm:p-5 md:p-6 lg:p-7 
            bg-gray-50">

            {/* Container utama */}
            <div className="max-w-full sm:max-w-3xl md:max-w-4xl lg:max-w-6xl 
                mx-auto">

                {/* Header */}
                <div className="mb-6 sm:mb-7 md:mb-8 lg:mb-10">
                    <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl 
                        font-bold text-gray-800 
                        mb-2 sm:mb-3">
                        ✍️ Daftar Penulis
                    </h1>
                    <p className="text-gray-600 
                        text-sm sm:text-base md:text-lg lg:text-xl">
                        Temukan dan ikuti penulis favorit Anda
                    </p>
                </div>

                {/* Statistik - Grid responsif */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 
                    gap-3 sm:gap-4 md:gap-5 lg:gap-6 
                    mb-6 sm:mb-7 md:mb-8 lg:mb-10">

                    <div className="bg-white 
                        p-4 sm:p-5 md:p-6 lg:p-7 
                        rounded-lg sm:rounded-xl 
                        shadow-sm">
                        <p className="text-gray-600 
                            text-sm sm:text-base md:text-lg 
                            mb-2">
                            Total Penulis
                        </p>
                        <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl 
                            font-bold text-gray-800">
                            {penulis.length}
                        </p>
                    </div>

                    <div className="bg-white 
                        p-4 sm:p-5 md:p-6 lg:p-7 
                        rounded-lg sm:rounded-xl 
                        shadow-sm">
                        <p className="text-gray-600 
                            text-sm sm:text-base md:text-lg 
                            mb-2">
                            Sedang Diikuti
                        </p>
                        <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl 
                            font-bold text-gray-800">
                            {mengikuti.length}
                        </p>
                    </div>

                    <div className="bg-white 
                        p-4 sm:p-5 md:p-6 lg:p-7 
                        rounded-lg sm:rounded-xl 
                        shadow-sm">
                        <p className="text-gray-600 
                            text-sm sm:text-base md:text-lg 
                            mb-2">
                            Total Pengikut
                        </p>
                        <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl 
                            font-bold text-gray-800">
                            {penulis.reduce((sum, p) => sum + p.pengikut, 0).toLocaleString()}
                        </p>
                    </div>
                </div>

                {/* Daftar Penulis */}
                <div className="space-y-4 sm:space-y-5 md:space-y-6 lg:space-y-7">
                    {penulis.map((p) => {
                        const sudahIkuti = mengikuti.includes(p.id);
                        const jumlahPengikut = sudahIkuti ? p.pengikut + 1 : p.pengikut;

                        return (
                            <div key={p.id}
                                className="border rounded-lg sm:rounded-xl 
                                    p-4 sm:p-5 md:p-6 lg:p-7 
                                    bg-white 
                                    shadow-sm hover:shadow-md 
                                    transition-shadow duration-300">

                                <div className="flex flex-col sm:flex-row 
                                    items-start sm:items-center 
                                    gap-4 sm:gap-5 md:gap-6 lg:gap-7">

                                    {/* Avatar penulis - Responsif size */}
                                    <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 
                                        rounded-full overflow-hidden bg-gray-200 
                                        mx-auto sm:mx-0 
                                        flex-shrink-0">
                                        <img
                                            src={p.avatar}
                                            alt={p.nama}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>

                                    {/* Info penulis - Flex-grow */}
                                    <div className="flex-1 
                                        text-center sm:text-left 
                                        w-full">

                                        <Link href={`/writers/${p.id}`}>
                                            <h3 className="font-bold 
                                                text-lg sm:text-xl md:text-2xl lg:text-3xl 
                                                text-blue-600 hover:text-blue-800 
                                                mb-1 sm:mb-2">
                                                {p.nama}
                                            </h3>
                                        </Link>

                                        <p className="text-gray-600 
                                            text-sm sm:text-base md:text-lg 
                                            mb-2 sm:mb-3 md:mb-4">
                                            {p.bio}
                                        </p>

                                        <p className="text-gray-500 
                                            text-sm sm:text-base md:text-lg">
                                            {(jumlahPengikut / 1000).toFixed(1)}k pengikut
                                        </p>
                                    </div>

                                    {/* Tombol Follow/Unfollow - Responsif size */}
                                    <button
                                        onClick={() => toggleFollow(p.id)}
                                        className={`px-4 py-2 sm:px-5 sm:py-3 md:px-6 md:py-4 
                                            rounded-lg sm:rounded-xl 
                                            font-medium 
                                            text-sm sm:text-base md:text-lg lg:text-xl
                                            w-full sm:w-auto 
                                            mt-3 sm:mt-0 
                                            transition-colors duration-300
                                            ${sudahIkuti
                                                ? 'bg-green-100 text-green-700 border border-green-300 hover:bg-green-200'
                                                : 'bg-blue-500 text-white hover:bg-blue-600'
                                            }`}
                                    >
                                        {sudahIkuti ? '✓ Mengikuti' : '+ Ikuti'}
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>

            </div>
        </div>
    );
}