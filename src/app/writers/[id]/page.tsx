// src/app/penulis/[id]/page.tsx
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { notFound } from 'next/navigation';

// Data penulis (biasanya dari database)
const dataPenulis = [
    {
        id: 1,
        nama: "Jane Austen",
        bio: "Jane Austen adalah penulis novel Inggris yang hidup pada akhir abad ke-18. Karyanya yang terkenal termasuk Pride and Prejudice, Sense and Sensibility, dan Emma. Novel-novelnya mengeksplorasi kehidupan wanita bangsawan Inggris dan kritik sosial.",
        pengikut: 10500,
        avatar: "https://randomuser.me/api/portraits/women/68.jpg",
        buku: [
            { judul: "Pride and Prejudice", tahun: 1813 },
            { judul: "Sense and Sensibility", tahun: 1811 },
            { judul: "Emma", tahun: 1815 },
        ]
    },
    {
        id: 2,
        nama: "Mark Twain",
        bio: "Mark Twain adalah penulis novel Inggris yang hidup pada akhir abad ke-18. Karyanya yang terkenal termasuk Pride and Prejudice, Sense and Sensibility, dan Emma. Novel-novelnya mengeksplorasi kehidupan wanita bangsawan Inggris dan kritik sosial.",
        pengikut: 10500,
        avatar: "https://randomuser.me/api/portraits/men/32.jpg",
        buku: [
            { judul: "Pride and Prejudice", tahun: 1813 },
            { judul: "Sense and Sensibility", tahun: 1811 },
            { judul: "Emma", tahun: 1815 },
        ]
    },
    {
        id: 3,
        nama: "J.K. Rowling",
        bio: "J.K. Rowling adalah penulis novel Inggris yang hidup pada akhir abad ke-18. Karyanya yang terkenal termasuk Pride and Prejudice, Sense and Sensibility, dan Emma. Novel-novelnya mengeksplorasi kehidupan wanita bangsawan Inggris dan kritik sosial.",
        pengikut: 10500,
        avatar: "https://randomuser.me/api/portraits/women/12.jpg",
        buku: [
            { judul: "Pride and Prejudice", tahun: 1813 },
            { judul: "Sense and Sensibility", tahun: 1811 },
            { judul: "Emma", tahun: 1815 },
        ]
    },
];

interface Props {
    params: Promise<{ id: string }>;
}

/**
 * Halaman Detail Penulis
 * Menampilkan informasi lengkap tentang seorang penulis
 */
export default async function DetailPenulis({ params }: Props) {
    const { id } = await params;
    const penulis = dataPenulis.find(p => p.id === parseInt(id));

    // Jika penulis tidak ditemukan, tampilkan 404
    if (!penulis) {
        notFound();
    }

    return (
        <div className="min-h-screen 
            p-4 sm:p-5 md:p-6 lg:p-7 
            bg-gray-50">

            {/* Container utama */}
            <div className="max-w-full sm:max-w-3xl md:max-w-4xl lg:max-w-6xl 
                mx-auto">

                {/* Tombol kembali */}
                <div className="mb-4 sm:mb-5 md:mb-6 lg:mb-7">
                    <Link
                        href="/writers"
                        className="text-blue-600 hover:text-blue-800 
                            text-sm sm:text-base md:text-lg 
                            inline-flex items-center gap-2"
                    >
                        <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                        <span>Kembali ke Daftar Penulis</span>
                    </Link>
                </div>

                {/* Header */}
                <div className="mb-6 sm:mb-7 md:mb-8 lg:mb-10">
                    <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl 
                        font-bold text-gray-800 
                        mb-2">
                        {penulis.nama}
                    </h1>
                    <p className="text-gray-600 
                        text-sm sm:text-base md:text-lg lg:text-xl">
                        Detail Profil Penulis
                    </p>
                </div>

                {/* Konten utama */}
                <div className="bg-white 
                    rounded-lg sm:rounded-xl md:rounded-2xl 
                    shadow-sm sm:shadow-md 
                    p-4 sm:p-5 md:p-6 lg:p-7">

                    <div className="flex flex-col lg:flex-row 
                        gap-6 sm:gap-7 md:gap-8 lg:gap-10">

                        {/* Foto penulis - Responsif width */}
                        <div className="lg:w-1/3 
                            w-full">

                            {/* Avatar container */}
                            <div className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 lg:w-56 lg:h-56 
                                mx-auto 
                                rounded-full overflow-hidden 
                                bg-gray-200 
                                mb-4 sm:mb-5 md:mb-6">

                                <img
                                    src={penulis.avatar}
                                    alt={penulis.nama}
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            {/* Statistik - Responsif text size */}
                            <div className="mt-4 sm:mt-5 md:mt-6 
                                text-center">

                                <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl 
                                    font-bold text-gray-800">
                                    {(penulis.pengikut / 1000).toFixed(1)}k
                                </div>

                                <div className="text-gray-600 
                                    text-sm sm:text-base md:text-lg lg:text-xl 
                                    mt-1 sm:mt-2">
                                    Pengikut
                                </div>
                            </div>

                            {/* Additional info for mobile */}
                            <div className="mt-4 sm:mt-5 
                                p-3 sm:p-4 
                                bg-gray-50 
                                rounded-lg 
                                lg:hidden">

                                <h3 className="font-medium text-gray-700 
                                    text-sm sm:text-base md:text-lg 
                                    mb-2">
                                    Informasi Cepat
                                </h3>

                                <div className="text-xs sm:text-sm md:text-base 
                                    text-gray-600 
                                    space-y-1">

                                    <p>📚 Genre: Fiksi, Roman</p>
                                    <p>🌍 Bahasa: Inggris</p>
                                    <p>🏛️ Status: Klasik</p>
                                </div>
                            </div>
                        </div>

                        {/* Informasi penulis - Responsif width */}
                        <div className="lg:w-2/3 
                            w-full">

                            {/* Biografi */}
                            <div className="mb-6 sm:mb-7 md:mb-8 lg:mb-10">
                                <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl 
                                    font-semibold text-gray-700 
                                    mb-3 sm:mb-4 md:mb-5 lg:mb-6">
                                    📖 Biografi
                                </h2>

                                <p className="text-gray-600 
                                    text-sm sm:text-base md:text-lg lg:text-xl 
                                    leading-relaxed">
                                    {penulis.bio}
                                </p>
                            </div>

                            {/* Daftar buku */}
                            <div>
                                <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl 
                                    font-semibold text-gray-700 
                                    mb-3 sm:mb-4 md:mb-5 lg:mb-6">
                                    📚 Karya Terkenal
                                </h2>

                                <div className="space-y-2 sm:space-y-3 md:space-y-4 lg:space-y-5">
                                    {penulis.buku.map((buku, index) => (
                                        <div key={index}
                                            className="flex flex-col sm:flex-row 
                                                justify-between items-center 
                                                p-3 sm:p-4 md:p-5 
                                                bg-gray-50 
                                                rounded-lg sm:rounded-xl 
                                                hover:bg-gray-100 
                                                transition-colors duration-300">

                                            <span className="font-medium text-gray-700 
                                                text-sm sm:text-base md:text-lg lg:text-xl 
                                                mb-2 sm:mb-0 
                                                text-center sm:text-left 
                                                w-full sm:w-auto">
                                                {buku.judul}
                                            </span>

                                            <span className="text-gray-500 
                                                text-xs sm:text-sm md:text-base lg:text-lg 
                                                bg-white 
                                                px-3 py-1 
                                                rounded-full 
                                                border border-gray-200">
                                                Tahun: {buku.tahun}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Action buttons for mobile */}
                            <div className="mt-6 sm:mt-8 
                                flex flex-col sm:flex-row 
                                gap-3 sm:gap-4 
                                lg:hidden">

                                <button className="px-4 py-2 sm:px-5 sm:py-3 
                                    bg-blue-500 text-white 
                                    rounded-lg 
                                    hover:bg-blue-600 
                                    text-sm sm:text-base md:text-lg 
                                    w-full sm:w-auto">
                                    ✨ Ikuti Penulis
                                </button>

                                <button className="px-4 py-2 sm:px-5 sm:py-3 
                                    bg-gray-100 text-gray-700 
                                    rounded-lg 
                                    hover:bg-gray-200 
                                    text-sm sm:text-base md:text-lg 
                                    w-full sm:w-auto">
                                    📖 Lihat Semua Buku
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Informasi tambahan - Responsif grid */}
                    <div className="mt-8 sm:mt-10 md:mt-12 lg:mt-14 
                        pt-6 sm:pt-7 md:pt-8 lg:pt-10 
                        border-t border-gray-200">

                        <h3 className="font-medium text-gray-700 
                            text-lg sm:text-xl md:text-2xl lg:text-3xl 
                            mb-3 sm:mb-4 md:mb-5 lg:mb-6">
                            ℹ️ Informasi
                        </h3>

                        <div className="grid grid-cols-1 sm:grid-cols-2 
                            gap-4 sm:gap-5 md:gap-6 lg:gap-8 
                            text-sm sm:text-base md:text-lg text-gray-600">

                            <div className="space-y-2 sm:space-y-3">
                                <p>
                                    <strong className="text-gray-800">🌍 Bahasa:</strong> Inggris
                                </p>
                                <p>
                                    <strong className="text-gray-800">📖 Genre:</strong> Fiksi, Roman, Drama
                                </p>
                            </div>

                            <div className="space-y-2 sm:space-y-3">
                                <p>
                                    <strong className="text-gray-800">📅 Periode:</strong> Abad 18-19
                                </p>
                                <p>
                                    <strong className="text-gray-800">🏛️ Status:</strong> Klasik
                                </p>
                            </div>
                        </div>

                        {/* Additional actions for desktop */}
                        <div className="mt-6 sm:mt-8 md:mt-10 
                            hidden lg:flex 
                            gap-4">

                            <button className="px-6 py-3 
                                bg-blue-500 text-white 
                                rounded-xl 
                                hover:bg-blue-600 
                                text-lg 
                                transition-colors duration-300">
                                ✨ Ikuti Penulis
                            </button>

                            <button className="px-6 py-3 
                                bg-gray-100 text-gray-700 
                                rounded-xl 
                                hover:bg-gray-200 
                                text-lg 
                                transition-colors duration-300">
                                📖 Lihat Semua Buku
                            </button>

                            <button className="px-6 py-3 
                                bg-white border border-gray-300 text-gray-700 
                                rounded-xl 
                                hover:bg-gray-50 
                                text-lg 
                                transition-colors duration-300">
                                📧 Kirim Pesan
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}