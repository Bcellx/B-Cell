import React from 'react';
import { REVIEWS_DATA } from '../data/faqs';
import { STORE_CONFIG } from '../data/storeConfig';
import { Star, CheckCircle2, Quote, ExternalLink, MapPin } from 'lucide-react';

export const CustomerReviews: React.FC = () => {
  return (
    <section id="reviews" className="py-14 md:py-20 max-w-6xl mx-auto px-4 sm:px-6">
      <div className="text-center max-w-2xl mx-auto mb-10 md:mb-14">
        <div className="text-xs font-mono font-medium text-blue-400 uppercase tracking-wider mb-2">
          ULASAN PELANGGAN SANGATTA
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
          Pengalaman Nyata Pelanggan B-Cell Sangatta
        </h2>
        <p className="text-zinc-400 text-sm mt-3 leading-relaxed">
          Cerita langsung dari pemilik iPhone &amp; Android di Sangatta yang telah membuktikan transparansi diagnosa, kecepatan pengerjaan, dan kejujuran teknisi kami.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {REVIEWS_DATA.map((rev) => (
          <div
            key={rev.id}
            className="p-5 sm:p-7 bg-zinc-950 border border-zinc-800 rounded-3xl flex flex-col justify-between card-glow relative"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-1" aria-label={`Rating ${rev.rating} dari 5 bintang`}>
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-[11px] text-zinc-500 font-mono">{rev.date}</span>
              </div>

              <Quote className="w-6 h-6 text-zinc-700 mb-2" />

              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed italic">
                &ldquo;{rev.comment}&rdquo;
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-zinc-900">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xs font-bold text-white">{rev.customerName}</h3>
                  <p className="text-[11px] text-zinc-400 mt-0.5">{rev.device}</p>
                </div>
                {rev.verified && (
                  <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Google Maps</span>
                  </span>
                )}
              </div>
              {rev.repairType && (
                <div className="text-[10px] text-blue-400 mt-2 font-mono">
                  {rev.repairType}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Direct Google Maps Reviews Verification Banner (E-E-A-T & Local Trust) */}
      <div className="mt-10 p-6 sm:p-7 rounded-3xl bg-zinc-950 border border-zinc-800 flex flex-col md:flex-row items-center justify-between gap-5">
        <div className="flex items-start gap-3.5 text-center md:text-left">
          <div className="w-11 h-11 rounded-2xl bg-amber-500/10 border border-amber-500/25 flex items-center justify-center text-amber-400 shrink-0 hidden sm:flex">
            <MapPin className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-white">
              Cek Ulasan &amp; Rating Asli B-Cell Service HP &amp; iPhone di Google Maps
            </h3>
            <p className="text-xs text-zinc-400 mt-1 leading-relaxed max-w-xl">
              Kutipan di atas diambil langsung dari ulasan pelanggan asli di Google Maps. Lihat seluruh rating &amp; ulasan terbaru kami, atau bagikan pengalaman servis Anda.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-2.5 shrink-0 w-full md:w-auto">
          <a
            href={STORE_CONFIG.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition shadow-md shadow-blue-600/20"
          >
            <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
            <span>Lihat Ulasan Google Maps</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};
