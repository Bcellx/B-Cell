import React from 'react';
import { StoreLocation } from '../components/StoreLocation';
import { CustomerReviews } from '../components/CustomerReviews';
import { BookingSection } from '../components/BookingSection';
import { MapPin, CheckCircle2, MessageSquare, ShoppingBag } from 'lucide-react';
import { STORE_CONFIG, getWhatsAppLink } from '../data/storeConfig';

export const LocationPage: React.FC = () => {
  return (
    <div className="py-12">
      {/* Page Header */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono font-medium mb-4">
          <MapPin className="w-3.5 h-3.5" />
          <span>KONTER HP SANGATTA · LOKASI RESMI B-CELL</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
          Lokasi Konter HP Sangatta Utara &amp; Selatan — B-Cell
        </h1>
        <p className="text-zinc-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          Pusat <strong className="text-zinc-200">service HP Sangatta Utara</strong> (berlokasi di Jl. Margo Santoso 2 RT.41) yang juga melayani <strong className="text-zinc-200">service HP Sangatta Selatan</strong>, Teluk Lingga, Swarga Bara, dan Singa Gembara via kunjungan langsung maupun antar-jemput. Buka setiap hari 08.00 – 22.00 WITA, cek kerusakan awal Rp 0.
        </p>
      </div>

      {/* Detail Lokasi Fisik, Peta & Jam Buka */}
      <StoreLocation />

      {/* Jangkauan Khusus Sangatta Utara & Sangatta Selatan (Local Area SEO yang benar-benar membantu pengunjung) */}
      <section className="py-12 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <div className="text-xs font-mono text-emerald-400 uppercase tracking-wider mb-2">
            JANGKAUAN WILAYAH SANGATTA &amp; KUTAI TIMUR
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Akses Layanan Service HP Sangatta Utara &amp; Sangatta Selatan
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-3xl bg-zinc-950 border border-zinc-800 p-6 sm:p-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-400 text-xs font-mono font-semibold">
              <MapPin className="w-3.5 h-3.5" />
              <span>SERVICE HP SANGATTA UTARA</span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white">
              Konter Utama di Kawasan Sangatta Utara
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              Konter B-Cell di <strong className="text-zinc-200">Jl. Margo Santoso 2 RT.41</strong> berada langsung di area Sangatta Utara—dekat dan cepat dijangkau dari <strong className="text-zinc-300">Swarga Bara, Teluk Lingga, Singa Gembara, dan Kanal 1–3</strong>.
            </p>
            <ul className="space-y-2 text-xs sm:text-sm text-zinc-300">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Datang langsung tanpa antre panjang untuk ganti LCD, baterai iPhone/Android, port cas, dan ambil sparepart.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Buka hingga pukul 22.00 WITA (ramah pekerja shift pagi, sore, maupun malam).</span>
              </li>
            </ul>
          </div>

          <div className="rounded-3xl bg-zinc-950 border border-zinc-800 p-6 sm:p-7 space-y-4 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-mono font-semibold">
                <MapPin className="w-3.5 h-3.5" />
                <span>SERVICE HP SANGATTA SELATAN</span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white">
                Praktis untuk Warga Sangatta Selatan &amp; Sekitarnya
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                Untuk warga <strong className="text-zinc-200">Sangatta Selatan</strong> (serta Bengalon &amp; Rantau Pulung), tidak perlu khawatir bolak-balik: pastikan ketersediaan stok LCD/baterai dan estimasi biaya lewat WhatsApp terlebih dahulu sebelum berangkat, atau gunakan layanan antar-jemput.
              </p>
              <ul className="space-y-2 text-xs sm:text-sm text-zinc-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Cek stok part &amp; estimasi biaya lewat WA dulu agar sekali datang langsung beres.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Beli sparepart HP saja dari luar area? Bisa order online via Shopee <strong className="text-orange-400">shopee.co.id/{STORE_CONFIG.shopeeHandle}</strong>.</span>
                </li>
              </ul>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-2">
              <a
                href={getWhatsAppLink('Halo Konter B-Cell Sangatta, saya dari area Sangatta Selatan / Utara mau tanya stok sparepart & estimasi service HP:')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[160px] py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition inline-flex items-center justify-center gap-1.5"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Cek Stok &amp; Konsultasi WA</span>
              </a>
              <a
                href={STORE_CONFIG.shopeeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-4 rounded-xl bg-orange-600/15 hover:bg-orange-600 text-orange-400 hover:text-white border border-orange-500/35 font-semibold text-xs transition inline-flex items-center justify-center gap-1.5"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Shopee ({STORE_CONFIG.shopeeHandle})</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Ulasan Pelanggan Terverifikasi */}
      <CustomerReviews />

      {/* Booking & Konsultasi */}
      <BookingSection />
    </div>
  );
};
