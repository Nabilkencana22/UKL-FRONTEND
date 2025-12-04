// src/app/buku/page.tsx
'use client'; // Karena menggunakan useState

import { useState } from 'react';

// Data buku contoh
const dataBuku = [
    {
        id: 1,
        judul: "The Great Gatsby",
        penulis: "F. Scott Fitzgerald",
        totalHalaman: 180,
        halamanDibaca: 45,
        gambar: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400",
    },
    {
        id: 2,
        judul: "To Kill a Mockingbird",
        penulis: "Harper Lee",
        totalHalaman: 281,
        halamanDibaca: 140,
        gambar: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400",
    },
    {
        id: 3,
        judul: "1984",
        penulis: "George Orwell",
        totalHalaman: 328,
        halamanDibaca: 246,
        gambar: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400",
    },
];

/**
 * Komponen untuk menampilkan satu item buku
 */
function ItemBuku({ buku, tambahHalaman }: {
    buku: typeof dataBuku[0];
    tambahHalaman: (id: number) => void;
}) {
    const persentase = Math.round((buku.halamanDibaca / buku.totalHalaman) * 100);

    // Tentukan label progress berdasarkan persentase
    let labelProgress = "Awal";
    if (persentase >= 25) labelProgress = "Seperempat";
    if (persentase >= 50) labelProgress = "Setengah";
    if (persentase >= 75) labelProgress = "Tiga Perempat";
    if (persentase >= 100) labelProgress = "Selesai";

    return (
        <div className="border rounded p-4 mb-4 bg-white 
            sm:p-5 md:p-6 lg:p-7 
            sm:rounded-lg md:rounded-xl 
            sm:shadow-sm md:shadow">

            {/* Container flex responsif */}
            <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-5 md:gap-6 lg:gap-7">

                {/* Gambar buku - Responsif ukuran */}
                <div className="w-full sm:w-24 md:w-28 lg:w-32 
                    h-40 sm:h-32 md:h-36 lg:h-40 
                    bg-gray-200 rounded overflow-hidden 
                    mx-auto sm:mx-0">
                    <img
                        src={buku.gambar}
                        alt={buku.judul}
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Info buku - Lebar responsif */}
                <div className="flex-1 w-full sm:w-auto">

                    {/* Judul buku - Font size responsif */}
                    <h3 className="font-bold 
                        text-lg sm:text-xl md:text-2xl lg:text-3xl 
                        text-gray-800 
                        mb-1 sm:mb-2">
                        {buku.judul}
                    </h3>

                    {/* Penulis - Font size responsif */}
                    <p className="text-gray-600 
                        text-sm sm:text-base md:text-lg lg:text-xl 
                        mb-3 sm:mb-4 md:mb-5">
                        oleh {buku.penulis}
                    </p>

                    {/* Progress bar - Lebar responsif */}
                    <div className="mt-3 sm:mt-4 md:mt-5">
                        <div className="flex flex-col sm:flex-row justify-between 
                            text-sm sm:text-base md:text-lg 
                            mb-1 sm:mb-2">

                            <span className="mb-1 sm:mb-0">
                                {buku.halamanDibaca} / {buku.totalHalaman} halaman
                            </span>

                            <span className="font-medium 
                                text-blue-600 
                                text-sm sm:text-base md:text-lg">
                                {labelProgress}
                            </span>
                        </div>

                        {/* Progress bar - Tinggi responsif */}
                        <div className="w-full bg-gray-200 rounded-full 
                            h-2 sm:h-3 md:h-4">
                            <div
                                className="bg-blue-500 rounded-full h-full"
                                style={{ width: `${persentase}%` }}
                            />
                        </div>
                    </div>
                </div>

                {/* Tombol tambah halaman - Ukuran responsif */}
                <button
                    onClick={() => tambahHalaman(buku.id)}
                    disabled={buku.halamanDibaca >= buku.totalHalaman}
                    className="px-3 py-1 sm:px-4 sm:py-2 md:px-5 md:py-3 lg:px-6 lg:py-4
                        bg-blue-500 text-white rounded 
                        hover:bg-blue-600 disabled:opacity-50
                        text-sm sm:text-base md:text-lg lg:text-xl
                        w-full sm:w-auto mt-3 sm:mt-0"
                >
                    +1 Halaman
                </button>
            </div>
        </div>
    );
}

/**
 * Halaman Buku Saya
 * Menampilkan daftar buku yang sedang dibaca
 */
export default function HalamanBuku() {
    // State untuk menyimpan data buku
    const [buku, setBuku] = useState(dataBuku);

    /**
     * Fungsi untuk menambah jumlah halaman yang sudah dibaca
     * @param id - ID buku yang akan ditambah halamannya
     */
    const tambahHalaman = (id: number) => {
        setBuku(buku.map(b => {
            if (b.id === id && b.halamanDibaca < b.totalHalaman) {
                return { ...b, halamanDibaca: b.halamanDibaca + 1 };
            }
            return b;
        }));
    };

    // Hitung total progress
    const totalHalaman = buku.reduce((sum, b) => sum + b.totalHalaman, 0);
    const halamanDibaca = buku.reduce((sum, b) => sum + b.halamanDibaca, 0);
    const totalProgress = Math.round((halamanDibaca / totalHalaman) * 100);

    return (
        <div className="min-h-screen 
            p-4 sm:p-6 md:p-8 lg:p-10 
            bg-gray-50">

            {/* Container utama dengan max width responsif */}
            <div className="max-w-full sm:max-w-3xl md:max-w-4xl lg:max-w-6xl 
                mx-auto">

                {/* Header */}
                <div className="mb-6 sm:mb-8 md:mb-10 lg:mb-12">
                    {/* Judul halaman - Font size responsif */}
                    <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl 
                        font-bold text-gray-800 
                        mb-2 sm:mb-3 md:mb-4">
                        📚 Buku Saya
                    </h1>

                    {/* Subtitle - Font size responsif */}
                    <p className="text-gray-600 
                        text-sm sm:text-base md:text-lg lg:text-xl">
                        Daftar buku yang sedang saya baca
                    </p>
                </div>

                {/* Statistik - Layout responsif */}
                <div className="bg-blue-50 
                    p-4 sm:p-5 md:p-6 lg:p-8 
                    rounded-lg sm:rounded-xl md:rounded-2xl 
                    mb-6 sm:mb-8 md:mb-10 lg:mb-12">

                    <div className="flex flex-col sm:flex-row 
                        justify-between items-center 
                        gap-4 sm:gap-6 md:gap-8">

                        <div className="text-center sm:text-left">
                            <p className="text-gray-600 
                                text-sm sm:text-base md:text-lg lg:text-xl 
                                mb-1 sm:mb-2">
                                Total Progress
                            </p>
                            <p className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl 
                                font-bold text-gray-800">
                                {totalProgress}%
                            </p>
                        </div>

                        <div className="text-center sm:text-right">
                            <p className="text-gray-600 
                                text-sm sm:text-base md:text-lg lg:text-xl 
                                mb-1 sm:mb-2">
                                Halaman Dibaca
                            </p>
                            <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl 
                                font-bold text-gray-800">
                                {halamanDibaca} dari {totalHalaman}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Daftar Buku - Grid layout responsif untuk banyak buku */}
                {/* Jika nanti ada lebih banyak buku, bisa pakai grid */}
                <div className="space-y-4 sm:space-y-5 md:space-y-6 lg:space-y-7">
                    {buku.map((b) => (
                        <ItemBuku
                            key={b.id}
                            buku={b}
                            tambahHalaman={tambahHalaman}
                        />
                    ))}
                </div>

                {/* Optional: Pagination untuk banyak buku */}
                {buku.length > 3 && (
                    <div className="mt-6 sm:mt-8 md:mt-10 lg:mt-12 
                        flex justify-center">

                        <div className="flex items-center gap-2 
                            text-sm sm:text-base md:text-lg">

                            <button className="px-3 py-1 sm:px-4 sm:py-2 
                                bg-gray-200 rounded hover:bg-gray-300">
                                ← Prev
                            </button>

                            <span className="px-3 py-1 sm:px-4 sm:py-2 
                                bg-blue-500 text-white rounded">
                                1
                            </span>

                            <button className="px-3 py-1 sm:px-4 sm:py-2 
                                bg-gray-200 rounded hover:bg-gray-300">
                                Next →
                            </button>
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
}