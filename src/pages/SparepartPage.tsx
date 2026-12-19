import React, { useState } from 'react';
import { PageRoute, ROUTE_SEO } from '../data/seoRoutes';
import { STORE_CONFIG, getWhatsAppLink } from '../data/storeConfig';
import {
  ArrowRight,
  BatteryCharging,
  Camera,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Cpu,
  ExternalLink,
  HelpCircle,
  Layers,
  MapPin,
  MessageSquare,
  Navigation,
  Package,
  Search,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Truck,
  Wrench,
  Zap,
} from 'lucide-react';

interface SparepartPageProps {
  onNavigate?: (page: PageRoute, anchor?: string) => void;
}

type PartCategoryId =
  | 'all'
  | 'lcd'
  | 'baterai'
  | 'konektor'
  | 'housing'
  | 'kamera'
  | 'ic';

interface PartCatalogItem {
  id: string;
  category: Exclude<PartCategoryId, 'all'>;
  categoryLabel: string;
  title: string;
  description: string;
  grades: string[];
  brands: string;
  availability: string;
  waHint: string;
}

const PART_CATEGORIES: { id: PartCategoryId; label: string }[] = [
  { id: 'all', label: 'Semua Parts' },
  { id: 'lcd', label: 'LCD & Layar' },
  { id: 'baterai', label: 'Baterai' },
  { id: 'konektor', label: 'Konektor & Fleksibel' },
  { id: 'housing', label: 'Frame & Backdoor' },
  { id: 'kamera', label: 'Kamera & Audio' },
  { id: 'ic', label: 'IC & Bahan Servis' },
];

const PART_CATALOG: PartCatalogItem[] = [
  {
    id: 'lcd-touchscreen',
    category: 'lcd',
    categoryLabel: 'LCD & Layar',
    title: 'Panel LCD & Touchscreen Fullset',
    description:
      'Tersedia pilihan kualitas OEM presisi, Incell, hingga OLED/AMOLED Original untuk layar pecah, bergaris, atau ghost touch. Bisa tes tampilan & sentuhan di konter sebelum transaksi.',
    grades: ['OEM Presisi', 'Incell / OLED', 'Original'],
    brands: 'iPhone, Samsung, Xiaomi/Redmi/POCO, Oppo, Vivo, Realme, Infinix',
    availability: 'Stok Populer Ready · Tipe Khusus PO Cepat',
    waHint: 'LCD / Touchscreen',
  },
  {
    id: 'baterai-hp',
    category: 'baterai',
    categoryLabel: 'Baterai',
    title: 'Baterai HP High-Density (Pure Cell)',
    description:
      'Baterai pengganti sel murni untuk HP cepat drop, persentase lompat, atau kembung. Stabil untuk pemakaian harian & aman mendukung fast charging sesuai spesifikasi unit.',
    grades: ['OEM High-Density', 'Original / Double Power'],
    brands: 'iPhone & Android (Samsung, Xiaomi, Oppo, Vivo, Realme, Infinix)',
    availability: 'Stok Populer Ready · Bisa Sekalian Pasang',
    waHint: 'Baterai HP',
  },
  {
    id: 'board-cas-fleksibel',
    category: 'konektor',
    categoryLabel: 'Konektor & Fleksibel',
    title: 'Board Cas (Sub-Board), Port Type-C & Fleksibel',
    description:
      'Suku cadang papan konektor charger Type-C/Micro/Lightning, fleksibel tombol on/off & volume, fleksibel penghubung mainboard (UI), hingga kabel antena sinyal.',
    grades: ['OEM Presisi', 'Original Copotan / Baru'],
    brands: 'Semua Merek Android & iPhone',
    availability: 'Stok Ready / PO Cepat',
    waHint: 'Konektor Cas / Fleksibel',
  },
  {
    id: 'housing-frame-backdoor',
    category: 'housing',
    categoryLabel: 'Frame & Backdoor',
    title: 'Full Housing, Frame Tengah, Bezel & Backdoor',
    description:
      'Tutup belakang (backdoor kaca/plastik), tulang tengah (middle frame), bezel, tombol luar, dan kaca pelindung lensa kamera untuk mengganti bodi HP yang retak atau penyok.',
    grades: ['OEM Rapi', 'Original Presisi'],
    brands: 'iPhone & Android Populer',
    availability: 'Warna Populer Ready · Warna Khusus PO',
    waHint: 'Backdoor / Frame / Full Housing',
  },
  {
    id: 'kamera-speaker-mic',
    category: 'kamera',
    categoryLabel: 'Kamera & Audio',
    title: 'Modul Kamera, Speaker Buzzer, Earpiece & Mic',
    description:
      'Pengganti modul kamera depan/belakang buram atau bergetar, speaker musik bawah (buzzer) kresek, earpiece telepon atas pelan, mic suara, dan motor getar/vibrator.',
    grades: ['Original Copotan Uji', 'OEM Baru'],
    brands: 'iPhone, Samsung, Xiaomi, Oppo, Vivo, Realme, Infinix',
    availability: 'Stok Ready / PO Cepat',
    waHint: 'Kamera / Speaker / Mic',
  },
  {
    id: 'ic-bahan-servis',
    category: 'ic',
    categoryLabel: 'IC & Bahan Servis',
    title: 'Komponen IC Mesin, Lem LCD & Bahan Servis',
    description:
      'Kebutuhan komponen tingkat papan mesin (IC Power, IC Cas, konektor FPC) serta kebutuhan teknisi seperti lem LCD T7000/B7000 dan perekat baterai untuk rekan teknisi lokal.',
    grades: ['Khusus Teknisi & Konter', 'Cek Kecocokan Kode IC'],
    brands: 'Multi-Merek (Sesuai Kode IC / Seri Mesin)',
    availability: 'Konfirmasi Kode Part via WA',
    waHint: 'IC / Bahan Servis HP',
  },
];

const SPAREPART_FAQS = [
  {
    question: 'Apakah di Konter B-Cell Sangatta bisa beli sparepart / parts HP saja tanpa pasang?',
    answer:
      'Ya, bisa! Kami melayani penjualan sparepart/parts service HP (LCD, baterai, konektor cas, fleksibel, backdoor, frame, kamera, speaker, hingga IC) untuk eceran pengguna umum maupun rekan teknisi konter—bisa beli part saja atau sekalian dipasang rapi di konter.',
  },
  {
    question: 'Bagaimana cara order sparepart jika saya di luar Sangatta atau ingin kirim online?',
    answer:
      'Untuk pengiriman ke luar Sangatta (Bengalon, Rantau Pulung, Muara Wahau, seluruh Kutai Timur, maupun luar kota), Anda dapat order langsung melalui toko Shopee resmi kami di shopee.co.id/boroallocell atau konfirmasi stok terlebih dahulu via WhatsApp 0822-5911-6538.',
  },
  {
    question: 'Apakah tersedia garansi untuk pembelian sparepart HP di B-Cell Sangatta?',
    answer:
      'Ketentuan garansi dijelaskan transparan di awal: pembelian part saja berlaku garansi tes fisik/fungsi sebelum dilem dengan kondisi segel dan plastik pelindung masih utuh, sedangkan jika sekalian pasang di konter dilindungi garansi toko resmi hingga 30 hari.',
  },
];

export const SparepartPage: React.FC<SparepartPageProps> = ({ onNavigate }) => {
  const [activeCategory, setActiveCategory] = useState<PartCategoryId>('all');
  const [phoneModel, setPhoneModel] = useState('');
  const [selectedPartType, setSelectedPartType] = useState('LCD & Touchscreen');
  const [purchaseMode, setPurchaseMode] = useState<'part-only' | 'with-install'>('part-only');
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

  const getCategoryIcon = (category: Exclude<PartCategoryId, 'all'>) => {
    switch (category) {
      case 'lcd':
        return <Smartphone className="w-5 h-5 text-blue-400" />;
      case 'baterai':
        return <BatteryCharging className="w-5 h-5 text-emerald-400" />;
      case 'konektor':
        return <Zap className="w-5 h-5 text-amber-400" />;
      case 'housing':
        return <Layers className="w-5 h-5 text-cyan-400" />;
      case 'kamera':
        return <Camera className="w-5 h-5 text-purple-400" />;
      case 'ic':
        return <Cpu className="w-5 h-5 text-rose-400" />;
    }
  };

  const filteredParts =
    activeCategory === 'all'
      ? PART_CATALOG
      : PART_CATALOG.filter((item) => item.category === activeCategory);

  const handleQuickStockCheck = (e: React.FormEvent) => {
    e.preventDefault();
    const modelText = phoneModel.trim() || '(belum diisi, mohon dibantu cek)';
    const modeLabel =
      purchaseMode === 'part-only'
        ? 'Beli Part Saja (Eceran / Teknisi)'
        : 'Beli Part + Sekalian Pasang di Konter';
    const message = `Halo Konter B-Cell Sangatta, saya ingin cek stok & harga sparepart HP:\n• Tipe HP: ${modelText}\n• Jenis Part: ${selectedPartType}\n• Kebutuhan: ${modeLabel}\n\nApakah stoknya ready hari ini?`;
    window.open(getWhatsAppLink(message), '_blank', 'noopener,noreferrer');
  };

  const generalPartsWa = getWhatsAppLink(
    'Halo Konter B-Cell Sangatta, saya mau cek stok & harga sparepart/parts service HP. Tipe HP & part yang dicari:'
  );

  return (
    <div className="py-10 sm:py-14">
      {/* Breadcrumb */}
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
          <span className="text-blue-400 font-medium">Sparepart</span>
        </nav>
      </div>

      {/* Hero Section: Fokus Penjualan Parts & Shopee Resmi */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-400 text-xs font-mono font-medium">
              <Package className="w-3.5 h-3.5" />
              <span>JUAL SPAREPART HP SANGATTA · PARTS SERVICE</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.15]">
              Jual Sparepart HP Sangatta — Parts Service OEM &amp; Original
            </h1>

            <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
              Pusat penjualan <strong className="text-white">sparepart HP Sangatta</strong> lengkap untuk <strong className="text-white">pengguna umum (eceran)</strong> maupun{' '}
              <strong className="text-white">rekan teknisi konter</strong> di Sangatta Utara, Sangatta Selatan, &amp; Kutai Timur. Bisa ambil langsung di konter, sekalian dipasang rapi bergaransi, atau order online via toko Shopee resmi kami di{' '}
              <strong className="text-orange-400">shopee.co.id/{STORE_CONFIG.shopeeHandle}</strong>.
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
              <span className="flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5 text-orange-400" />
                <span>Kirim Luar Sangatta via Shopee</span>
              </span>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-2">
              <a
                href={generalPartsWa}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition shadow-lg shadow-emerald-600/25"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Cek Stok &amp; Harga via WA</span>
              </a>
              <a
                href={STORE_CONFIG.shopeeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-sm transition shadow-lg shadow-orange-600/20"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Toko Shopee ({STORE_CONFIG.shopeeHandle})</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href={STORE_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-700/80 font-semibold text-sm transition"
              >
                <Navigation className="w-4 h-4 text-blue-400" />
                <span>Rute Konter</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden border border-zinc-800 bg-zinc-950 shadow-2xl">
              <div className="aspect-4/3 relative overflow-hidden">
                <img
                  src="/images/diagnostics/diag-battery.jpg"
                  alt="Penjualan sparepart dan parts service HP Sangatta LCD baterai fleksibel di Konter B-Cell"
                  width={800}
                  height={600}
                  decoding="async"
                  fetchPriority="high"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent flex items-end p-5">
                  <div className="text-xs text-zinc-200 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Ready Stock &amp; PO Cepat · Eceran, Teknisi, atau Sekalian Pasang</span>
                  </div>
                </div>
              </div>
              <div className="p-5 border-t border-zinc-900 space-y-3">
                <div className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider">
                  FOKUS PENJUALAN PARTS SERVICE HP
                </div>
                <div className="flex flex-wrap gap-2">
                  {[
                    'LCD & Touchscreen',
                    'Baterai OEM / Ori',
                    'Board & Port Cas',
                    'Fleksibel On/Off',
                    'Frame & Backdoor',
                    'Kamera & Speaker',
                    'IC & Bahan Servis',
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Quick Stock Checker */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-16">
        <div className="rounded-3xl border border-blue-500/25 bg-gradient-to-br from-zinc-950 via-zinc-950 to-blue-950/25 p-6 sm:p-8 shadow-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <div className="text-xs font-mono text-blue-400 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <Search className="w-3.5 h-3.5" />
                <span>CEK STOK PARTS CEPAT</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                Cari Ketersediaan Sparepart Sesuai Tipe HP Anda
              </h2>
            </div>
            <p className="text-xs text-zinc-400 max-w-md">
              Ketik merek &amp; tipe HP agar admin langsung cek stok ready di konter Sangatta atau kirimkan link produknya di Shopee.
            </p>
          </div>

          <form onSubmit={handleQuickStockCheck} className="grid grid-cols-1 md:grid-cols-12 gap-3.5">
            <div className="md:col-span-4">
              <label htmlFor="part-phone-model" className="block text-[11px] font-mono text-zinc-400 mb-1.5">
                Merek &amp; Tipe HP
              </label>
              <input
                id="part-phone-model"
                type="text"
                value={phoneModel}
                onChange={(e) => setPhoneModel(e.target.value)}
                placeholder="Contoh: iPhone 11, Samsung A54, Redmi Note 12"
                className="w-full px-4 py-3 rounded-xl bg-black border border-zinc-800 focus:border-blue-500 focus:outline-none text-base sm:text-sm text-white placeholder:text-zinc-600"
              />
            </div>

            <div className="md:col-span-3">
              <label htmlFor="part-category-select" className="block text-[11px] font-mono text-zinc-400 mb-1.5">
                Jenis Sparepart
              </label>
              <select
                id="part-category-select"
                value={selectedPartType}
                onChange={(e) => setSelectedPartType(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-black border border-zinc-800 focus:border-blue-500 focus:outline-none text-base sm:text-sm text-white"
              >
                <option value="LCD & Touchscreen">LCD &amp; Touchscreen</option>
                <option value="Baterai HP">Baterai HP</option>
                <option value="Konektor Cas / Sub-Board">Konektor Cas / Sub-Board</option>
                <option value="Fleksibel On/Off / Mainboard">Fleksibel On/Off / Mainboard</option>
                <option value="Backdoor / Frame / Full Housing">Backdoor / Frame / Full Housing</option>
                <option value="Kamera / Speaker / Mic">Kamera / Speaker / Mic</option>
                <option value="IC / Bahan Servis HP">IC / Bahan Servis HP</option>
              </select>
            </div>

            <div className="md:col-span-3">
              <span className="block text-[11px] font-mono text-zinc-400 mb-1.5">
                Kebutuhan
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setPurchaseMode('part-only')}
                  className={`py-3 px-2.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                    purchaseMode === 'part-only'
                      ? 'bg-blue-600/20 border-blue-500/60 text-blue-300'
                      : 'bg-black border-zinc-800 text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  Part Saja
                </button>
                <button
                  type="button"
                  onClick={() => setPurchaseMode('with-install')}
                  className={`py-3 px-2.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                    purchaseMode === 'with-install'
                      ? 'bg-emerald-600/20 border-emerald-500/60 text-emerald-300'
                      : 'bg-black border-zinc-800 text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  Part + Pasang
                </button>
              </div>
            </div>

            <div className="md:col-span-2 flex items-end">
              <button
                type="submit"
                className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm transition flex items-center justify-center gap-1.5 shadow-lg shadow-emerald-600/20 cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Cek Stok WA</span>
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Parts Catalog with Category Filter */}
      <section className="py-16 bg-zinc-950/80 border-y border-zinc-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="text-xs font-mono text-blue-400 uppercase tracking-wider mb-2">
              KATALOG PARTS &amp; SUKU CADANG
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
              Kategori Sparepart Service HP Tersedia
            </h2>
            <p className="text-zinc-400 text-xs sm:text-sm mt-2.5">
              Fokus komponen inti untuk perbaikan iPhone &amp; Android. Cek ketersediaan stok harian via WA atau langsung lihat etalase Shopee kami.
            </p>
          </div>

          {/* Filter Pills: 1 baris geser horizontal di HP, wrap rapi di desktop */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:pb-0 sm:flex-wrap sm:justify-center no-scrollbar mb-8 sm:mb-10">
            {PART_CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`shrink-0 whitespace-nowrap px-4 py-2 rounded-full text-xs font-semibold transition border cursor-pointer ${
                    active
                      ? 'bg-blue-600 text-white border-blue-500 shadow-sm shadow-blue-600/25'
                      : 'bg-black text-zinc-400 border-zinc-800 hover:text-white hover:border-zinc-700'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Parts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredParts.map((item) => {
              const itemWaLink = getWhatsAppLink(
                `Halo Konter B-Cell Sangatta, saya ingin tanya stok & harga ${item.waHint} untuk tipe HP:`
              );
              return (
                <div
                  key={item.id}
                  className="p-6 rounded-2xl bg-black border border-zinc-800 flex flex-col justify-between card-glow"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                        {getCategoryIcon(item.category)}
                      </div>
                      <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-400">
                        {item.categoryLabel}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                      {item.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.grades.map((grade) => (
                        <span
                          key={grade}
                          className="text-[11px] px-2.5 py-0.5 rounded-md bg-zinc-900/90 border border-zinc-800 text-zinc-300"
                        >
                          {grade}
                        </span>
                      ))}
                    </div>

                    <p className="mt-3 text-[11px] text-zinc-500">
                      <strong className="text-zinc-400">Kompatibilitas:</strong> {item.brands}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-zinc-900 space-y-3">
                    <div className="text-[11px] text-emerald-400 font-mono flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      <span>{item.availability}</span>
                    </div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <a
                        href={itemWaLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-2 px-3 rounded-lg bg-emerald-600/15 hover:bg-emerald-600 text-emerald-400 hover:text-white border border-emerald-500/30 font-semibold transition text-center inline-flex items-center justify-center gap-1.5"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>Cek Stok WA</span>
                      </a>
                      <a
                        href={STORE_CONFIG.shopeeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="py-2 px-3 rounded-lg bg-orange-600/15 hover:bg-orange-600 text-orange-400 hover:text-white border border-orange-500/30 font-semibold transition inline-flex items-center justify-center gap-1"
                        title="Lihat etalase sparepart di Shopee boroallocell"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Shopee</span>
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2 Jalur Pembelian: Konter Sangatta vs Order Online Shopee */}
      <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="text-xs font-mono text-emerald-400 uppercase tracking-wider mb-2">
            CARA PEMBELIAN &amp; PENGIRIMAN
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Ambil Langsung di Sangatta atau Belanja Online via Shopee
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Jalur 1: Offline Konter Sangatta */}
          <div className="rounded-3xl bg-zinc-950 border border-zinc-800 p-7 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-400 text-xs font-mono font-semibold">
                <Wrench className="w-3.5 h-3.5" />
                <span>AREA SANGATTA &amp; SEKITARNYA</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Ambil di Konter / Sekalian Pasang Bergaransi
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                Cocok untuk warga Sangatta Utara, Sangatta Selatan, Teluk Lingga, Swarga Bara, Singa Gembara, dan rekan teknisi lokal. Cek fisik &amp; kecocokan soket langsung di meja kami tanpa risiko pecah di ekspedisi.
              </p>
              <ul className="space-y-2.5 text-xs sm:text-sm text-zinc-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Melayani pembelian eceran pengguna umum maupun rekan teknisi konter.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Mau langsung dipasang rapi? Bisa ditunggu dengan garansi toko s/d 30 hari.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Buka setiap hari (Senin – Minggu) pukul 08.00 – 22.00 WITA.</span>
                </li>
              </ul>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={generalPartsWa}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[170px] py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm transition inline-flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Tanya Stok via WA</span>
              </a>
              <a
                href={STORE_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-4 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700/80 text-zinc-200 font-semibold text-xs sm:text-sm transition inline-flex items-center justify-center gap-1.5"
              >
                <Navigation className="w-4 h-4 text-blue-400" />
                <span>Maps Konter</span>
              </a>
            </div>
          </div>

          {/* Jalur 2: Official Shopee Store */}
          <div className="rounded-3xl bg-gradient-to-br from-orange-950/35 via-zinc-950 to-zinc-950 border border-orange-500/35 p-7 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/15 border border-orange-500/35 text-orange-300 text-xs font-mono font-semibold">
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>TOKO SHOPEE RESMI · BOROALLOCELL</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Order Online &amp; Kirim Luar Sangatta via Shopee
              </h3>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                Berada di Bengalon, Rantau Pulung, Muara Wahau, seluruh Kutai Timur, atau luar kota? Belanja sparepart lebih praktis dan aman lewat toko resmi Shopee kami di{' '}
                <strong className="text-white">shopee.co.id/{STORE_CONFIG.shopeeHandle}</strong>.
              </p>
              <ul className="space-y-2.5 text-xs sm:text-sm text-zinc-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                  <span>Transaksi aman dengan sistem Shopee, voucher gratis ongkir, &amp; pilihan ekspedisi lengkap.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                  <span>Packing aman (bubble wrap tebal + dus pelindung) khusus komponen sensitif seperti LCD.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                  <span>Bingung cari seri part? Chat WA dulu agar kami arahkan ke link produk yang pas di Shopee.</span>
                </li>
              </ul>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={STORE_CONFIG.shopeeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 px-5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs sm:text-sm transition inline-flex items-center justify-center gap-2 shadow-lg shadow-orange-600/20"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Kunjungi shopee.co.id/{STORE_CONFIG.shopeeHandle}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Transparent Parts Guarantee Policy */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-14">
        <div className="rounded-3xl bg-zinc-950 border border-zinc-800 p-6 sm:p-8">
          <div className="flex items-center gap-2 text-emerald-400 text-xs font-mono uppercase tracking-wider mb-3">
            <ShieldCheck className="w-4 h-4" />
            <span>ATURAN GARANSI SPAREPART TRANSPARAN</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm text-zinc-400">
            <div className="p-5 rounded-2xl bg-black border border-zinc-800/80 space-y-2">
              <h3 className="text-white font-bold text-sm sm:text-base">
                1. Pembelian Part Saja (Eceran / Teknisi / Online)
              </h3>
              <p className="leading-relaxed">
                Berlaku <strong className="text-zinc-200">garansi tes fungsi sebelum pemasangan/pengeleman</strong>: pastikan segel toko utuh, plastik pelindung belum dilepas, fleksibel tidak robek/terlipat, dan fisik tidak retak. Wajib video unboxing untuk pesanan pengiriman online Shopee.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-black border border-zinc-800/80 space-y-2">
              <h3 className="text-white font-bold text-sm sm:text-base">
                2. Pembelian Part + Sekalian Pasang di Konter B-Cell
              </h3>
              <p className="leading-relaxed">
                Dilindungi <strong className="text-emerald-400">garansi resmi toko hingga 30 hari</strong> sejak unit diterima (mencakup fungsi tampilan/sentuhan/daya part, di luar kerusakan jatuh pecah atau terkena cairan). Pemasangan rapi dikerjakan langsung oleh teknisi kami.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Khusus Sparepart (All answers rendered in DOM & synced with vite.config.ts JSON-LD) */}
      <section className="py-10 max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <div className="text-xs font-mono text-blue-400 uppercase tracking-wider mb-2">
            PERTANYAAN UMUM SPAREPART
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            FAQ Penjualan Sparepart &amp; Parts HP Sangatta
          </h2>
        </div>

        <div className="space-y-3">
          {SPAREPART_FAQS.map((faq, idx) => {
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

      {/* Related Service Links */}
      <section className="py-12 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="rounded-3xl bg-zinc-950 border border-zinc-800 p-6 sm:p-8">
          <h2 className="text-lg font-bold text-white mb-4">
            Ingin Sekalian Dipasang Rapi di Konter B-Cell Sangatta?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {(
              [
                {
                  page: 'ganti-lcd',
                  label: 'Jasa Ganti LCD HP Sangatta',
                  desc: 'Pemasangan layar presisi anti-renggang bisa ditunggu dengan garansi toko s/d 30 hari.',
                },
                {
                  page: 'restorasi-hp',
                  label: 'Restorasi Full Housing & Backdoor',
                  desc: 'Ganti frame bengkok, bezel, dan backdoor pecah jadi mulus kembali tanpa hapus data.',
                },
                {
                  page: 'pricing',
                  label: 'Cek Estimasi Biaya Service',
                  desc: 'Lihat kalkulator estimasi perbaikan & konsultasi langsung dengan meja teknisi.',
                },
              ] as { page: PageRoute; label: string; desc: string }[]
            ).map((rel) => (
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
    </div>
  );
};
