import React from 'react';
import { Hero } from '../components/Hero';
import { RepairVisualizer } from '../components/RepairVisualizer';
import { ServicesBento } from '../components/ServicesBento';
import { QualityGuarantees } from '../components/QualityGuarantees';
import { StoreLocation } from '../components/StoreLocation';
import { CustomerReviews } from '../components/CustomerReviews';
import { FaqSection } from '../components/FaqSection';
import { STORE_CONFIG, getWhatsAppLink } from '../data/storeConfig';
import { PageRoute, ROUTE_SEO } from '../data/seoRoutes';
import { ArrowRight, Banknote, ExternalLink, MessageSquare, Package, PhoneCall, ShoppingBag } from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: PageRoute, anchor?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const whatsappUrl = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=Halo%20Teknisi%20B-Cell%20Sangatta,%20saya%20mau%20tanya%20estimasi%20biaya%20perbaikan%20HP%20saya`;

  return (
    <div>
      {/* 1. HERO UTAMA: Langsung fokus ke Lokasi, Masalah HP, dan Tombol WA / Maps */}
      <Hero onNavigate={onNavigate} />

      {/* 2. BUKTI KERJA VISUAL NYATA: Slider Interaktif Sebelum vs Sesudah (iPhone 13 Pro White Line) */}
      <RepairVisualizer onNavigate={onNavigate} />

      {/* 3. MENU KERUSAKAN HP PALING SERING: Konsumen langsung mengenali masalah HP-nya */}
      <section className="relative">
        <ServicesBento onNavigate={onNavigate} />
      </section>

      {/* 3B. SHOWCASE PENJUALAN SPAREPART & PARTS SERVICE HP SANGATTA (OFFLINE KONTER + SHOPEE RESMI) */}
      <section className="py-10 bg-zinc-950/90 border-t border-zinc-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="rounded-3xl border border-blue-500/30 bg-gradient-to-br from-blue-950/35 via-zinc-950 to-zinc-950 p-6 sm:p-8 shadow-xl shadow-blue-500/5">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
              <div className="lg:col-span-7 space-y-3 text-center lg:text-left">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-300 text-xs font-mono font-semibold">
                  <Package className="w-3.5 h-3.5" />
                  <span>SPAREPART &amp; PARTS SERVICE HP SANGATTA</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  Jual Sparepart &amp; Parts Service HP — Eceran, Teknisi &amp; Online Shopee
                </h2>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                  Tersedia suku cadang OEM &amp; Original untuk iPhone &amp; Android: <strong className="text-white">beli part saja</strong> (pengguna umum / rekan teknisi konter) atau <strong className="text-white">sekalian pasang bergaransi</strong> di konter Sangatta. Untuk pengiriman luar Sangatta &amp; Kutai Timur, order praktis via Shopee resmi <strong className="text-orange-400">shopee.co.id/{STORE_CONFIG.shopeeHandle}</strong>.
                </p>

                <div className="flex flex-wrap justify-center lg:justify-start gap-2 pt-1">
                  {[
                    'LCD & Touchscreen',
                    'Baterai OEM / Ori',
                    'Board & Port Cas',
                    'Fleksibel On/Off',
                    'Frame & Backdoor',
                    'Kamera & Speaker',
                    'IC & Bahan Servis',
                  ].map((part) => (
                    <span
                      key={part}
                      className="text-[11px] px-2.5 py-1 rounded-lg bg-black/70 border border-zinc-800 text-zinc-300 font-medium"
                    >
                      {part}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-3">
                <a
                  href={ROUTE_SEO['sparepart-hp'].path}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    onNavigate('sparepart-hp');
                  }}
                  className="w-full px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm transition flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20 cursor-pointer"
                >
                  <span>Lihat Katalog Sparepart &amp; Cek Stok</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href={STORE_CONFIG.shopeeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full px-6 py-3.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs sm:text-sm transition flex items-center justify-center gap-2 shadow-lg shadow-orange-600/20"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Order Online di Shopee ({STORE_CONFIG.shopeeHandle})</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <a
                  href={getWhatsAppLink('Halo Konter B-Cell Sangatta, saya mau cek stok & harga sparepart HP. Tipe HP & part yang dicari:')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full px-6 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700/80 text-zinc-200 font-semibold text-xs sm:text-sm transition flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4 text-emerald-400" />
                  <span>Tanya Stok Parts via WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PROGRAM TERIMA / BELI HP RUSAK SANGATTA: Relevan untuk warga yang punya HP bangkai di rumah */}
      <section className="py-6 bg-zinc-950 border-y border-zinc-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="rounded-3xl border border-amber-500/30 bg-gradient-to-r from-amber-950/40 via-zinc-900/90 to-zinc-950 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl shadow-amber-500/5">
            <div className="space-y-2 text-center md:text-left">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-mono font-semibold">
                <Banknote className="w-3.5 h-3.5" />
                <span>PROGRAM BUYBACK SPAREPART SANGATTA</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Punya HP Rusak, Layar Pecah, atau Mati Total di Rumah?
              </h2>
              <p className="text-xs sm:text-sm text-zinc-300 max-w-2xl leading-relaxed">
                Daripada disimpan di lemari, <strong className="text-white">jual saja ke Konter B-Cell</strong> untuk kanibal suku cadang resmi! Kami beli Android menengah/baru &amp; iPhone. Bebas kuncian akun, COD area Sangatta, dan langsung cair tunai.
              </p>
            </div>
            <a
              href="/harga#beli-hp-rusak"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                onNavigate('pricing', '#beli-hp-rusak');
              }}
              className="shrink-0 px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs sm:text-sm transition flex items-center gap-2 shadow-lg shadow-amber-500/20 hover:scale-105 cursor-pointer"
            >
              <span>Jual HP Rusak Sekarang</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* 5. 4 SOP SERVIS JUJUR: Menghilangkan rasa takut konsumen (biaya & keamanan) */}
      <QualityGuarantees />

      {/* 6. LOKASI TOKO & PETUNJUK JL. MARGO SANTOSO 2 RT.41: Bukti fisik toko nyata */}
      <StoreLocation onNavigate={onNavigate} />

      {/* 7. ULASAN PELANGGAN SANGATTA: Social proof lokal */}
      <CustomerReviews />

      {/* 8. FAQ RINGKAS: Menjawab pertanyaan mendasar */}
      <FaqSection />

      {/* 9. BOTTOM ACTION BANNER (Pengganti form panjang, langsung aksi WA / Telepon) */}
      <section className="py-14 bg-gradient-to-b from-zinc-950 to-black border-t border-zinc-900 text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
            Butuh Service HP Express atau Cari Sparepart di Sangatta?
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400 mb-8 max-w-xl mx-auto leading-relaxed">
            Pengecekan awal servis selalu gratis Rp 0. Teknisi B-Cell siap membantu estimasi biaya perbaikan maupun cek stok parts HP (ambil di konter atau kirim via Shopee).
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition shadow-lg shadow-emerald-700/25 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Chat WhatsApp Teknisi (Fast Respon)</span>
            </a>
            <a
              href={`tel:${STORE_CONFIG.phoneRaw}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-700/80 font-medium text-sm transition cursor-pointer"
            >
              <PhoneCall className="w-4 h-4 text-blue-400" />
              <span>Telepon Langsung Konter</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
