export type PageRoute =
  | 'home'
  | 'pricing'
  | 'tracking'
  | 'guide'
  | 'location'
  | 'service-iphone'
  | 'ganti-lcd'
  | 'restorasi-hp'
  | 'service-android'
  | 'sparepart-hp';

export interface RouteSeoMeta {
  id: PageRoute;
  path: string;
  title: string;
  description: string;
  canonical: string;
}

export const SITE_URL = 'https://servicehpsangatta.com';

export const ROUTE_SEO: Record<PageRoute, RouteSeoMeta> = {
  home: {
    id: 'home',
    path: '/',
    title: 'Service HP Sangatta Express & Bergaransi — Konter B-Cell',
    description:
      'Service HP Sangatta express bisa ditunggu: ganti LCD, baterai, mati total & terima HP rusak di Jl. Margo Santoso 2 RT.41. Cek gratis! WA 0822-5911-6538.',
    canonical: `${SITE_URL}/`,
  },
  pricing: {
    id: 'pricing',
    path: '/harga',
    title: 'Layanan & Estimasi Biaya Service HP Sangatta — Konter B-Cell',
    description:
      'Estimasi biaya ganti LCD, baterai, IC mati total, restorasi frame/backdoor, dan terima HP rusak di Konter B-Cell Sangatta. Cek awal 100% GRATIS!',
    canonical: `${SITE_URL}/harga`,
  },
  tracking: {
    id: 'tracking',
    path: '/lacak-nota',
    title: 'Lacak Nota Service HP Sangatta Real-Time — Konter B-Cell',
    description:
      'Pantau status perbaikan HP Anda di Konter B-Cell Sangatta secara real-time dengan nomor nota servis. Jl. Margo Santoso 2 RT.41, Sangatta, Kutai Timur.',
    canonical: `${SITE_URL}/lacak-nota`,
  },
  guide: {
    id: 'guide',
    path: '/panduan',
    title: 'Panduan Darurat HP Masuk Air & Kebijakan Garansi — B-Cell Sangatta',
    description:
      'Langkah pertolongan pertama saat HP masuk air atau mati total, simulator diagnosa teknisi, serta SOP garansi resmi hingga 30 hari di Konter B-Cell Sangatta.',
    canonical: `${SITE_URL}/panduan`,
  },
  location: {
    id: 'location',
    path: '/lokasi',
    title: 'Lokasi Konter Service HP Sangatta (Jl. Margo Santoso 2) — B-Cell',
    description:
      'Alamat resmi Konter B-Cell Sangatta di Jl. Margo Santoso 2 RT.41, Kutai Timur. Buka setiap hari 08.00–22.00 WITA. Cek kerusakan awal Rp 0 (Gratis)!',
    canonical: `${SITE_URL}/lokasi`,
  },
  'service-iphone': {
    id: 'service-iphone',
    path: '/service-iphone-sangatta',
    title: 'Service iPhone Sangatta Express & Bergaransi — Konter B-Cell',
    description:
      'Spesialis service iPhone Sangatta: ganti LCD OLED garis hijau/putih, baterai health 100%, backdoor kaca, kamera & IC mesin. Cek gratis di Jl. Margo Santoso 2!',
    canonical: `${SITE_URL}/service-iphone-sangatta`,
  },
  'ganti-lcd': {
    id: 'ganti-lcd',
    path: '/ganti-lcd-sangatta',
    title: 'Ganti LCD HP Sangatta Bisa Ditunggu & Bergaransi — Konter B-Cell',
    description:
      'Jasa ganti LCD & touchscreen HP Sangatta untuk iPhone, Samsung, Xiaomi, Oppo, Vivo & Infinix. Atasi layar pecah, garis OLED & ghost touch. Cek awal Rp 0!',
    canonical: `${SITE_URL}/ganti-lcd-sangatta`,
  },
  'restorasi-hp': {
    id: 'restorasi-hp',
    path: '/restorasi-hp-sangatta',
    title: 'Restorasi HP Sangatta: Ganti Full Housing, Frame & Backdoor — B-Cell',
    description:
      'Layanan restorasi full housing, ganti frame tengah, bezel & backdoor HP di Sangatta agar unit lama tampil seperti baru. Mesin & data asli 100% tetap utuh!',
    canonical: `${SITE_URL}/restorasi-hp-sangatta`,
  },
  'service-android': {
    id: 'service-android',
    path: '/service-hp-android-sangatta',
    title: 'Service HP Android Sangatta: Samsung, Xiaomi, Oppo, Vivo — B-Cell',
    description:
      'Pusat service HP Android Sangatta (Samsung, Xiaomi/Redmi/POCO, Oppo, Vivo, Realme, Infinix): ganti LCD, baterai, port cas, mati total & bootloop. Cek gratis!',
    canonical: `${SITE_URL}/service-hp-android-sangatta`,
  },
  'sparepart-hp': {
    id: 'sparepart-hp',
    path: '/sparepart-hp-sangatta',
    title: 'Sparepart & Parts Service HP Sangatta — Konter B-Cell',
    description:
      'Jual sparepart & parts service HP Sangatta (eceran & teknisi): LCD, baterai, port cas, fleksibel & backdoor. Ambil di konter atau order di Shopee boroallocell.',
    canonical: `${SITE_URL}/sparepart-hp-sangatta`,
  },
};

export const getPageFromLocation = (pathname: string, hash: string): PageRoute => {
  const cleanPath = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  if (cleanPath === '/harga' || cleanPath === '/biaya' || cleanPath === '/katalog') return 'pricing';
  if (cleanPath === '/lacak-nota' || cleanPath === '/tracking') return 'tracking';
  if (cleanPath === '/panduan' || cleanPath === '/darurat' || cleanPath === '/garansi') return 'guide';
  if (cleanPath === '/lokasi' || cleanPath === '/location') return 'location';
  if (cleanPath === '/service-iphone-sangatta' || cleanPath === '/service-iphone') return 'service-iphone';
  if (cleanPath === '/ganti-lcd-sangatta' || cleanPath === '/ganti-lcd') return 'ganti-lcd';
  if (cleanPath === '/restorasi-hp-sangatta' || cleanPath === '/restorasi-hp') return 'restorasi-hp';
  if (cleanPath === '/service-hp-android-sangatta' || cleanPath === '/service-android') return 'service-android';
  if (
    cleanPath === '/sparepart-hp-sangatta' ||
    cleanPath === '/parts-hp-sangatta' ||
    cleanPath === '/sparepart' ||
    cleanPath === '/parts'
  ) {
    return 'sparepart-hp';
  }

  // Backwards compatibility for legacy hash URLs (#/harga, #/lacak-nota, dll)
  const cleanHash = hash.toLowerCase();
  if (cleanHash.startsWith('#/')) {
    if (cleanHash.includes('harga') || cleanHash.includes('calculator')) return 'pricing';
    if (cleanHash.includes('tracking') || cleanHash.includes('lacak')) return 'tracking';
    if (cleanHash.includes('guide') || cleanHash.includes('panduan') || cleanHash.includes('darurat')) return 'guide';
    if (cleanHash.includes('location') || cleanHash.includes('lokasi')) return 'location';
  }

  return 'home';
};

export const applyRouteSeoMeta = (page: PageRoute): void => {
  const meta = ROUTE_SEO[page];
  document.title = meta.title;

  const setMeta = (selector: string, attr: 'content' | 'href', value: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.setAttribute(attr, value);
    }
  };

  setMeta('meta[name="description"]', 'content', meta.description);
  setMeta('link[rel="canonical"]', 'href', meta.canonical);
  setMeta('meta[property="og:title"]', 'content', meta.title);
  setMeta('meta[property="og:description"]', 'content', meta.description);
  setMeta('meta[property="og:url"]', 'content', meta.canonical);
  setMeta('meta[name="twitter:title"]', 'content', meta.title);
  setMeta('meta[name="twitter:description"]', 'content', meta.description);
};
