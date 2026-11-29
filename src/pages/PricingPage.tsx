import React from 'react';
import { PriceCalculator } from '../components/PriceCalculator';
import { PricingTable } from '../components/PricingTable';
import { BuyBrokenPhoneSection } from '../components/BuyBrokenPhoneSection';
import { BookingSection } from '../components/BookingSection';
import { PageRoute, ROUTE_SEO } from '../data/seoRoutes';
import { STORE_CONFIG } from '../data/storeConfig';
import { ArrowRight, Calculator, ExternalLink, Package, ShoppingBag } from 'lucide-react';

interface PricingPageProps {
  onNavigate?: (page: PageRoute, anchor?: string) => void;
}

export const PricingPage: React.FC<PricingPageProps> = ({ onNavigate }) => {
  return (
    <div className="py-12">
      {/* Page Header */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-medium mb-4">
          <Calculator className="w-3.5 h-3.5" />
          <span>KONSULTASI ESTIMASI BIAYA SERVICE B-CELL</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
          Layanan &amp; Estimasi Biaya Service HP Sangatta
        </h1>
        <p className="text-zinc-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          Konsultasikan estimasi biaya perbaikan HP Anda langsung ke meja teknisi via WhatsApp: ganti LCD, baterai, hingga perbaikan mesin IC. Pengecekan awal di konter B-Cell 100% GRATIS dan tanpa komitmen.
        </p>
      </div>

      {/* Kalkulator Biaya Interaktif */}
      <PriceCalculator />

      {/* Tabel Transparansi Tarif */}
      <PricingTable />

      {/* Callout Penjualan Sparepart Saja (Eceran / Teknisi / Shopee) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
        <div className="rounded-3xl border border-blue-500/30 bg-gradient-to-r from-blue-950/35 via-zinc-950 to-zinc-950 p-6 sm:p-8 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/15 text-blue-300 text-xs font-mono font-semibold">
              <Package className="w-3.5 h-3.5" />
              <span>PENJUALAN SPAREPART &amp; PARTS HP</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Mau Beli Sparepart / Parts HP-nya Saja Tanpa Pasang?
            </h2>
            <p className="text-xs sm:text-sm text-zinc-300 max-w-2xl leading-relaxed">
              Kami melayani penjualan parts service HP (LCD, baterai, port cas, fleksibel, backdoor, frame, kamera, IC) untuk pengguna umum maupun rekan teknisi—ambil langsung di konter Sangatta atau order online lewat Shopee <strong className="text-orange-400">shopee.co.id/{STORE_CONFIG.shopeeHandle}</strong>.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full lg:w-auto">
            <a
              href={ROUTE_SEO['sparepart-hp'].path}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate('sparepart-hp');
                }
              }}
              className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm transition inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Buka Halaman Sparepart</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={STORE_CONFIG.shopeeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs sm:text-sm transition inline-flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Shopee ({STORE_CONFIG.shopeeHandle})</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* Layanan Terima / Beli HP Rusak & Minus Sangatta */}
      <BuyBrokenPhoneSection />

      {/* Konsultasi & Booking Langsung */}
      <BookingSection />
    </div>
  );
};
