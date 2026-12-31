import React from 'react';
import { ServiceTracker } from '../components/ServiceTracker';
import { BookingSection } from '../components/BookingSection';
import { FileText, CheckCircle2, Clock, Phone, ShieldCheck } from 'lucide-react';
import { STORE_CONFIG } from '../data/storeConfig';

export const TrackingPage: React.FC = () => {
  return (
    <div className="py-12">
      {/* Page Header */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center mb-8 print:hidden">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-medium mb-4">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>NOTA ONLINE RESMI · TERHUBUNG SISTEM KONTER B-CELL</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
          Lacak Status Servis &amp; Nota Digital
        </h1>
        <p className="text-zinc-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          Pantau progres pengerjaan servis HP Anda secara real-time atau verifikasi keaslian nota pembelian &amp; garansi resmi Konter B-Cell Sangatta.
        </p>
      </div>

      {/* Komponen Lacak Nota Live */}
      <ServiceTracker />

      {/* Informasi Pengambilan & Bantuan */}
      <section className="py-12 max-w-4xl mx-auto px-4 sm:px-6 print:hidden">
        <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 sm:p-8">
          <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <FileText className="w-5 h-5 text-blue-400" />
            <span>Petunjuk Pengambilan Unit &amp; Klaim Garansi</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm text-zinc-400">
            <div className="flex items-start gap-3 p-3.5 rounded-xl bg-zinc-900/60 border border-zinc-800/80">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-zinc-200 block mb-1">Tunjukkan Nota Online / Fisik</strong>
                Cukup tunjukkan halaman nota online ini, chat WhatsApp resmi, atau struk fisik saat pengambilan unit &amp; klaim garansi.
              </div>
            </div>
            <div className="flex items-start gap-3 p-3.5 rounded-xl bg-zinc-900/60 border border-zinc-800/80">
              <Clock className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-zinc-200 block mb-1">Jam Buka Pengambilan</strong>
                Buka setiap hari (Senin – Minggu) pukul 08.00 – 22.00 WITA di Jl. Margo Santoso 2 RT.41.
              </div>
            </div>
          </div>
          <div className="mt-6 pt-5 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
            <span>Nota hilang atau butuh bantuan teknis?</span>
            <a
              href={`https://wa.me/${STORE_CONFIG.whatsappNumber}?text=Halo%20B-Cell,%20saya%20ingin%20menanyakan%20status%20nota%20saya`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600/15 hover:bg-emerald-600 text-emerald-400 hover:text-white border border-emerald-500/30 transition font-semibold"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Hubungi CS Servis via WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      <div className="print:hidden">
        <BookingSection />
      </div>
    </div>
  );
};
