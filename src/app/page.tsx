// src/app/page.tsx
/**
 * Halaman Home / Beranda
 * Menampilkan informasi tentang Perpustakaan Digital
 * DESAIN FULLY RESPONSIVE untuk semua device
 * 
 * Breakpoints yang digunakan:
 * - Mobile: < 640px (1 kolom, padding kecil)
 * - Tablet: 640px - 1024px (2-3 kolom, padding sedang)
 * - Desktop: > 1024px (3 kolom, padding besar)
 */

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Container utama dengan padding responsif */}
      <div className="px-4 py-6 sm:px-6 sm:py-8 md:px-8 md:py-10 lg:px-12 lg:py-12">

        {/* Header dengan font size responsif */}
        <div className="mb-6 sm:mb-8 md:mb-10 lg:mb-12">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
            Selamat Datang di Perpustakaan Digital
          </h1>

          {/* Optional: Subtitle untuk desktop */}
          <p className="text-gray-600 text-sm sm:text-base md:text-lg lg:text-xl hidden sm:block">
            Platform digital SMK Telkom Malang - Kelas XI RPL 6
          </p>
        </div>

        {/* Konten Utama dengan card responsif */}
        <div className="bg-white rounded-lg sm:rounded-xl md:rounded-2xl shadow-sm sm:shadow-md md:shadow-lg p-4 sm:p-6 md:p-8 lg:p-10">

          {/* Judul section dengan font size responsif */}
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold text-gray-700 mb-4 sm:mb-6 md:mb-8">
            Tentang Rekayasa Perangkat Lunak
          </h2>

          {/* Paragraf dengan spacing responsif */}
          <div className="space-y-3 sm:space-y-4 md:space-y-5 lg:space-y-6">
            <p className="text-gray-600 text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed">
              Program keahlian Rekayasa Perangkat Lunak (RPL) di SMK Telkom Malang
              mempersiapkan siswa menjadi developer yang kompeten.
            </p>

            <p className="text-gray-600 text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed">
              Siswa belajar teknologi modern seperti React, Next.js, TypeScript,
              dan pengembangan aplikasi web dan mobile.
            </p>

            <p className="text-gray-600 text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed">
              Proyek ini adalah bagian dari UKL (Uji Kenaikan Level) untuk
              menilai kemampuan frontend development.
            </p>
          </div>

          {/* Grid Fitur-fitur - Responsif Columns */}
          <div className="mt-6 sm:mt-8 md:mt-10 lg:mt-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-5 lg:gap-6">

              {/* Card 1 - Koleksi Buku */}
              <div className="p-4 sm:p-5 md:p-6 lg:p-8 bg-blue-50 rounded-lg sm:rounded-xl hover:shadow-md transition-shadow duration-300">
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                  <div className="text-2xl sm:text-3xl md:text-4xl">📚</div>
                  <div>
                    <h3 className="font-medium text-blue-700 text-base sm:text-lg md:text-xl lg:text-2xl">
                      Koleksi Buku
                    </h3>
                    <p className="text-gray-600 text-xs sm:text-sm md:text-base mt-1 sm:mt-2">
                      Ribuan buku digital tersedia
                    </p>
                  </div>
                </div>
              </div>

              {/* Card 2 - Penulis */}
              <div className="p-4 sm:p-5 md:p-6 lg:p-8 bg-green-50 rounded-lg sm:rounded-xl hover:shadow-md transition-shadow duration-300">
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                  <div className="text-2xl sm:text-3xl md:text-4xl">✍️</div>
                  <div>
                    <h3 className="font-medium text-green-700 text-base sm:text-lg md:text-xl lg:text-2xl">
                      Penulis
                    </h3>
                    <p className="text-gray-600 text-xs sm:text-sm md:text-base mt-1 sm:mt-2">
                      Terhubung dengan berbagai penulis
                    </p>
                  </div>
                </div>
              </div>

              {/* Card 3 - Progress Baca */}
              <div className="p-4 sm:p-5 md:p-6 lg:p-8 bg-purple-50 rounded-lg sm:rounded-xl hover:shadow-md transition-shadow duration-300">
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                  <div className="text-2xl sm:text-3xl md:text-4xl">📊</div>
                  <div>
                    <h3 className="font-medium text-purple-700 text-base sm:text-lg md:text-xl lg:text-2xl">
                      Progress Baca
                    </h3>
                    <p className="text-gray-600 text-xs sm:text-sm md:text-base mt-1 sm:mt-2">
                      Pantau perkembangan membaca
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Additional Responsive Section - Optional untuk tablet/desktop */}
          <div className="mt-8 sm:mt-10 md:mt-12 hidden sm:block">
            <div className="border-t border-gray-200 pt-6 sm:pt-8 md:pt-10">
              <div className="text-center">
                <p className="text-gray-500 text-sm sm:text-base md:text-lg">
                  🎯 <span className="font-medium text-gray-700">UKL Frontend Development</span>
                </p>
                <p className="text-gray-400 text-xs sm:text-sm md:text-base mt-2">
                  Dibuat dengan Next.js & Tailwind CSS
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}