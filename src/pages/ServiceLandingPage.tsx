import React, { useState } from 'react';
import { SERVICE_LANDINGS, ServiceLandingKey } from '../data/serviceLandings';
import { PageRoute, ROUTE_SEO } from '../data/seoRoutes';
import { STORE_CONFIG, getWhatsAppLink } from '../data/storeConfig';
import { BookingSection } from '../components/BookingSection';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  HelpCircle,
  MapPin,
  MessageSquare,
  Navigation,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';

interface ServiceLandingPageProps {
  serviceKey: ServiceLandingKey;
  onNavigate?: (page: PageRoute, anchor?: string) => void;
}

export const ServiceLandingPage: React.FC<ServiceLandingPageProps> = ({
  serviceKey,
  onNavigate,
}) => {
  const data = SERVICE_LANDINGS[serviceKey];
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const handleInternalNav = (
    e: React.MouseEvent<HTMLAnchorElement>,
    page: PageRoute,
    anchor?: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    if (onNavigate) {
      e.preventDefault();
      onNavigate(page, anchor);
    }
  };

  return (
    <div className="py-10 sm:py-14">
      {/* Breadcrumb Navigation */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-zinc-500">
          <a
            href={ROUTE_SEO.home.path}
            onClick={(e) => handleInternalNav(e, 'home')}
            className="hover:text-zinc-200 transition"
          >
            Beranda
          </a>
          <ChevronRight className="w-3.5 h-3.5" />
          <a
            href={ROUTE_SEO.pricing.path}
            onClick={(e) => handleInternalNav(e, 'pricing')}
            className="hover:text-zinc-200 transition"
          >
            Layanan &amp; Biaya
          </a>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-blue-400 font-medium truncate">{data.badge}</span>
        </nav>
      </div>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-400 text-xs font-mono font-medium">
              <Smartphone className="w-3.5 h-3.5" />
              <span>{data.badge}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.15]">
              {data.h1}
            </h1>

            <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
              {data.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-zinc-400 pt-1">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-blue-400" />
                <span>Jl. Margo Santoso 2 RT.41, Sangatta</span>
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-emerald-400" />
                <span>Buka Setiap Hari 08.00 – 22.00 WITA</span>
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href={getWhatsAppLink(data.waText)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition shadow-lg shadow-emerald-600/25"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Konsultasi via WhatsApp ({STORE_CONFIG.phoneFormatted})</span>
              </a>
              <a
                href={STORE_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-700/80 font-semibold text-sm transition"
              >
                <Navigation className="w-4 h-4 text-blue-400" />
                <span>Rute Google Maps</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden border border-zinc-800 bg-zinc-950 shadow-2xl">
              <div className="aspect-4/3 relative overflow-hidden">
                <img
                  src={data.heroImage}
                  alt={data.heroImageAlt}
                  width={800}
                  height={600}
                  decoding="async"
                  fetchPriority="high"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-5">
                  <div className="text-xs text-zinc-200 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Cek Kerusakan Awal Rp 0 · Garansi Resmi Toko s/d 30 Hari</span>
                  </div>
                </div>
              </div>
              <div className="p-5 border-t border-zinc-900">
                <div className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider mb-2.5">
                  {data.supportedLabel}
                </div>
                <div className="flex flex-wrap gap-2">
                  {data.supportedModels.map((model, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300"
                    >
                      {model}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Issues / Scope Grid */}
      <section className="py-16 bg-zinc-950/80 border-y border-zinc-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="text-xs font-mono text-blue-400 uppercase tracking-wider mb-2">
              CAKUPAN PENGERJAAN TEKNISI
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
              {data.issuesHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {data.issues.map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-black border border-zinc-800 flex flex-col justify-between card-glow"
              >
                <div>
                  <h3 className="text-base font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-zinc-900 flex items-center justify-between text-[11px]">
                  <span className="text-emerald-400 font-mono flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{item.duration}</span>
                  </span>
                  <a
                    href="#booking"
                    className="text-blue-400 hover:text-blue-300 font-semibold inline-flex items-center gap-1"
                  >
                    <span>Tanya Biaya</span>
                    <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Optional Grounded Estimate Tiers (e.g. Service iPhone & Ganti LCD) */}
      {data.estimateRows && data.estimateRows.length > 0 && (
        <section className="py-12 max-w-6xl mx-auto px-4 sm:px-6">
          <div className="rounded-3xl bg-zinc-950 border border-zinc-800 p-5 sm:p-8 space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
              <div>
                <div className="text-xs font-mono text-emerald-400 uppercase tracking-wider mb-1.5">
                  TRANSPARANSI ESTIMASI AWAL
                </div>
                <h2 className="text-xl sm:text-3xl font-extrabold text-white tracking-tight">
                  {data.estimateHeading}
                </h2>
              </div>
              {data.estimateDisclaimer && (
                <p className="text-xs text-zinc-400 max-w-xl leading-relaxed">
                  {data.estimateDisclaimer}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.estimateRows.map((row, idx) => (
                <div
                  key={idx}
                  className="p-4 sm:p-5 rounded-2xl bg-black border border-zinc-800/90 flex flex-col justify-between gap-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-white leading-snug">
                        {row.label}
                      </h3>
                      <p className="text-xs text-zinc-400 mt-1 leading-relaxed">{row.note}</p>
                    </div>
                    <span className="shrink-0 text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-2.5 py-1 rounded-lg">
                      {row.estimate}
                    </span>
                  </div>
                  <div className="pt-2.5 border-t border-zinc-900 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-zinc-400">
                    <span>Durasi: {row.duration}</span>
                    <span className="text-blue-400">Garansi: {row.warranty}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Highlights / SOP */}
      <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {data.highlights.map((hl, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-2"
            >
              <div className="flex items-center gap-2 text-emerald-400">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <h2 className="text-base font-bold text-white">{hl.title}</h2>
              </div>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{hl.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Specific FAQ (All answers rendered in DOM for SEO) */}
      <section className="py-14 max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <div className="text-xs font-mono text-blue-400 uppercase tracking-wider mb-2">
            PERTANYAAN UMUM LAYANAN INI
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            FAQ {data.badge.replace('SPESIALIS ', '').replace('JASA ', '')}
          </h2>
        </div>

        <div className="space-y-3">
          {data.faqs.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl border transition ${
                  isOpen
                    ? 'bg-zinc-950 border-blue-500/40'
                    : 'bg-zinc-950/70 border-zinc-800/80 hover:border-zinc-700'
                }`}
              >
                <h3 className="m-0">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-4 px-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="flex items-center gap-3">
                      <HelpCircle className="w-4 h-4 text-blue-400 shrink-0" />
                      <span className="text-sm sm:text-base font-semibold text-white">
                        {faq.question}
                      </span>
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-zinc-400 transition-transform shrink-0 ${
                        isOpen ? 'rotate-180 text-blue-400' : ''
                      }`}
                    />
                  </button>
                </h3>
                <div
                  className={`grid transition-all duration-200 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                  aria-hidden={!isOpen}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 pb-4 pt-2 text-xs sm:text-sm text-zinc-300 leading-relaxed border-t border-zinc-900">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Related Services Internal Links */}
      <section className="py-12 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="rounded-3xl bg-zinc-950 border border-zinc-800 p-6 sm:p-8">
          <h2 className="text-lg font-bold text-white mb-4">Layanan Lainnya di Konter B-Cell Sangatta</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {data.relatedLinks.map((rel) => (
              <a
                key={rel.page}
                href={ROUTE_SEO[rel.page].path}
                onClick={(e) => handleInternalNav(e, rel.page)}
                className="p-4 rounded-2xl bg-black border border-zinc-800 hover:border-blue-500/40 transition group flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-sm font-bold text-white group-hover:text-blue-400 transition flex items-center justify-between">
                    <span>{rel.label}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-blue-400" />
                  </h3>
                  <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">{rel.desc}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <BookingSection />
    </div>
  );
};
