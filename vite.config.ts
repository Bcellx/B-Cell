import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';

interface StaticRouteFaq {
  question: string;
  answer: string;
}

interface StaticRouteSeo {
  slug: string;
  title: string;
  description: string;
  canonical: string;
  heading: string;
  summary: string;
  breadcrumbName: string;
  faqs?: StaticRouteFaq[];
}

const STATIC_ROUTES: StaticRouteSeo[] = [
  {
    slug: 'harga',
    title: 'Layanan & Estimasi Biaya Service HP Sangatta — Konter B-Cell',
    description:
      'Estimasi biaya ganti LCD, baterai, IC mati total, restorasi frame/backdoor, dan terima HP rusak di Konter B-Cell Sangatta. Cek awal 100% GRATIS!',
    canonical: 'https://servicehpsangatta.com/harga',
    heading: 'Layanan & Estimasi Biaya Service HP Sangatta — Konter B-Cell',
    summary:
      'Konsultasikan estimasi biaya ganti LCD, baterai, perbaikan mesin IC mati total, restorasi full housing (frame & backdoor), serta layanan terima/beli HP rusak di Jl. Margo Santoso 2 RT.41, Sangatta.',
    breadcrumbName: 'Layanan & Biaya',
  },
  {
    slug: 'lacak-nota',
    title: 'Lacak Nota Service HP Sangatta Real-Time — Konter B-Cell',
    description:
      'Pantau status perbaikan HP Anda di Konter B-Cell Sangatta secara real-time dengan nomor nota servis. Jl. Margo Santoso 2 RT.41, Sangatta, Kutai Timur.',
    canonical: 'https://servicehpsangatta.com/lacak-nota',
    heading: 'Lacak Status Nota Service HP Sangatta — Konter B-Cell',
    summary:
      'Pantau progres servis smartphone Anda secara langsung menggunakan nomor nota servis resmi Konter B-Cell Sangatta.',
    breadcrumbName: 'Lacak Nota',
  },
  {
    slug: 'panduan',
    title: 'Panduan Darurat HP Masuk Air & Kebijakan Garansi — B-Cell Sangatta',
    description:
      'Langkah pertolongan pertama saat HP masuk air atau mati total, simulator diagnosa teknisi, serta SOP garansi resmi hingga 30 hari di Konter B-Cell Sangatta.',
    canonical: 'https://servicehpsangatta.com/panduan',
    heading: 'Panduan Darurat HP Masuk Air & Kebijakan Garansi — Konter B-Cell',
    summary:
      'Panduan pertolongan pertama saat HP tercebur air, overheat, atau mati mendadak, beserta syarat & masa berlaku garansi resmi toko hingga 30 hari.',
    breadcrumbName: 'Panduan HP',
  },
  {
    slug: 'lokasi',
    title: 'Lokasi Konter Service HP Sangatta (Jl. Margo Santoso 2) — B-Cell',
    description:
      'Alamat resmi Konter B-Cell Sangatta di Jl. Margo Santoso 2 RT.41, Kutai Timur. Buka setiap hari 08.00–22.00 WITA. Cek kerusakan awal Rp 0 (Gratis)!',
    canonical: 'https://servicehpsangatta.com/lokasi',
    heading: 'Lokasi Konter Service HP Sangatta — Jl. Margo Santoso 2 RT.41',
    summary:
      'Kunjungi Konter B-Cell Sangatta di Jl. Margo Santoso 2 RT.41, Sangatta, Kutai Timur. Buka setiap hari (Senin–Minggu) pukul 08.00–22.00 WITA.',
    breadcrumbName: 'Lokasi Toko',
  },
  {
    slug: 'service-iphone-sangatta',
    title: 'Service iPhone Sangatta Express & Bergaransi — Konter B-Cell',
    description:
      'Spesialis service iPhone Sangatta: ganti LCD OLED garis hijau/putih, baterai health 100%, backdoor kaca, kamera & IC mesin. Cek gratis di Jl. Margo Santoso 2!',
    canonical: 'https://servicehpsangatta.com/service-iphone-sangatta',
    heading: 'Service iPhone Sangatta Express — Dikerjakan di Depan Mata',
    summary:
      'Spesialis perbaikan iPhone di Sangatta untuk iPhone X hingga iPhone 16 Series: ganti LCD OLED, baterai health 100%, backdoor kaca, kamera, port cas, hingga IC mesin mati total dengan cek awal gratis Rp 0.',
    breadcrumbName: 'Service iPhone Sangatta',
    faqs: [
      {
        question: 'Apakah ganti LCD atau baterai iPhone di B-Cell Sangatta bisa ditunggu?',
        answer:
          'Ya, untuk ganti LCD dan baterai iPhone yang stok part-nya ready di konter Jl. Margo Santoso 2 RT.41, pengerjaan bisa ditunggu langsung di depan meja teknisi.',
      },
      {
        question: 'Apakah Face ID dan data foto di iPhone aman saat diservis?',
        answer:
          'Aman. Teknisi menangani fleksibel sensor Face ID dengan alat khusus dan prosedur antistatis. Untuk servis hardware seperti LCD, baterai, atau housing, data di iPhone tidak dihapus dan tidak perlu membuka PIN layar.',
      },
      {
        question: 'Berapa lama buka Konter B-Cell untuk service iPhone di Sangatta?',
        answer:
          'Konter B-Cell Sangatta buka setiap hari (Senin – Minggu & hari libur) pukul 08.00 – 22.00 WITA, sehingga memudahkan karyawan shift pagi maupun malam.',
      },
    ],
  },
  {
    slug: 'ganti-lcd-sangatta',
    title: 'Ganti LCD HP Sangatta Bisa Ditunggu & Bergaransi — Konter B-Cell',
    description:
      'Jasa ganti LCD & touchscreen HP Sangatta untuk iPhone, Samsung, Xiaomi, Oppo, Vivo & Infinix. Atasi layar pecah, garis OLED & ghost touch. Cek awal Rp 0!',
    canonical: 'https://servicehpsangatta.com/ganti-lcd-sangatta',
    heading: 'Ganti LCD HP Sangatta Bisa Ditunggu — Rapi & Bergaransi',
    summary:
      'Layanan ganti LCD & touchscreen OEM dan Original di Sangatta untuk iPhone, Samsung, Xiaomi/Redmi/POCO, Oppo, Vivo, Realme, dan Infinix. Pemasangan rapi anti-renggang dengan garansi hingga 30 hari.',
    breadcrumbName: 'Ganti LCD HP Sangatta',
    faqs: [
      {
        question: 'Berapa lama proses ganti LCD HP di Konter B-Cell Sangatta?',
        answer:
          'Jika stok LCD untuk tipe HP Anda ready di konter, pengerjaan umumnya bisa ditunggu langsung di tempat (±30–60 menit termasuk pembersihan frame, uji fungsi sentuhan, dan pengeringan lem rapi).',
      },
      {
        question: 'Apakah data di HP akan hilang saat ganti LCD?',
        answer:
          'Tidak. Penggantian layar LCD tidak menyentuh memori penyimpanan sehingga foto, chat WhatsApp, kontak, dan aplikasi mobile banking Anda 100% tetap aman.',
      },
      {
        question: 'Bagaimana kalau stok LCD tipe HP saya sedang kosong?',
        answer:
          'Silakan chat WhatsApp 0822-5911-6538 dulu sebelum datang untuk cek ketersediaan stok hari ini. Jika tipe tertentu sedang kosong, kami bisa bantu pesankan cepat agar Anda tidak bolak-balik.',
      },
    ],
  },
  {
    slug: 'restorasi-hp-sangatta',
    title: 'Restorasi HP Sangatta: Ganti Full Housing, Frame & Backdoor — B-Cell',
    description:
      'Layanan restorasi full housing, ganti frame tengah, bezel & backdoor HP di Sangatta agar unit lama tampil seperti baru. Mesin & data asli 100% tetap utuh!',
    canonical: 'https://servicehpsangatta.com/restorasi-hp-sangatta',
    heading: 'Restorasi HP Sangatta: Ganti Frame, Bezel & Backdoor Seperti Baru',
    summary:
      'Segarkan tampilan HP lama yang penyok, lecet parah, atau backdoor pecah jadi seperti baru di Konter B-Cell Sangatta. Mesin, IMEI, dan data asli 100% tetap utuh.',
    breadcrumbName: 'Restorasi HP Sangatta',
    faqs: [
      {
        question: 'Berapa lama pengerjaan restorasi full housing di B-Cell Sangatta?',
        answer:
          'Jika housing/backdoor sudah ready di konter, pengerjaan memakan waktu sekitar 1–3 jam karena teknisi memindahkan seluruh komponen internal dengan presisi. Jika warna atau tipe tertentu belum ready, bisa sistem pesan (PO) terlebih dahulu.',
      },
      {
        question: 'Apakah ganti full housing memengaruhi sinyal, kamera, atau data di HP?',
        answer:
          'Tidak. Selama komponen mesin dan fleksibel asli dalam kondisi normal, semuanya dipindahkan dengan hati-hati tanpa menghapus data, lalu dilakukan uji sinyal, WiFi, kamera, dan sensor setelah selesai.',
      },
      {
        question: 'HP merek apa saja yang bisa direstorasi housing-nya?',
        answer:
          'Kami melayani restorasi iPhone dan berbagai seri Android populer (Samsung, Xiaomi/Redmi/POCO, Oppo, Vivo, Realme, Infinix). Kirim foto unit dan tipe HP Anda via WA 0822-5911-6538 untuk cek ketersediaan housing.',
      },
    ],
  },
  {
    slug: 'service-hp-android-sangatta',
    title: 'Service HP Android Sangatta: Samsung, Xiaomi, Oppo, Vivo — B-Cell',
    description:
      'Pusat service HP Android Sangatta (Samsung, Xiaomi/Redmi/POCO, Oppo, Vivo, Realme, Infinix): ganti LCD, baterai, port cas, mati total & bootloop. Cek gratis!',
    canonical: 'https://servicehpsangatta.com/service-hp-android-sangatta',
    heading: 'Service HP Android Sangatta: Samsung, Xiaomi, Oppo, Vivo & Infinix',
    summary:
      'Pusat perbaikan HP Android di Jl. Margo Santoso 2 RT.41, Sangatta untuk Samsung, Xiaomi/Redmi/POCO, Oppo, Vivo, Realme, dan Infinix. Cek kerusakan awal gratis Rp 0.',
    breadcrumbName: 'Service HP Android Sangatta',
    faqs: [
      {
        question: 'Apakah B-Cell Sangatta melayani service Samsung, Xiaomi, Oppo, Vivo, dan Infinix?',
        answer:
          'Ya, kami menangani hampir seluruh merek smartphone Android populer mulai dari Samsung Galaxy, Xiaomi/Redmi/POCO, Oppo, Vivo/iQOO, Realme, hingga Infinix dan Tecno.',
      },
      {
        question: 'HP Android saya tiba-tiba mati total, berapa biaya pengecekannya?',
        answer:
          'Pengecekan awal dan pengukuran arus di Konter B-Cell Sangatta 100% GRATIS (Rp 0). Teknisi akan menjelaskan titik kerusakan dan estimasi biaya terlebih dahulu sebelum Anda memutuskan lanjut atau tidak.',
      },
      {
        question: 'Apakah bisa antar-jemput service HP Android area Sangatta?',
        answer:
          'Bisa! Kami melayani antar-jemput untuk area Sangatta Utara, Sangatta Selatan, Teluk Lingga, Swarga Bara, dan Singa Gembara, serta menerima kiriman travel dari Bengalon dan Rantau Pulung.',
      },
    ],
  },
  {
    slug: 'sparepart-hp-sangatta',
    title: 'Sparepart & Parts Service HP Sangatta — Konter B-Cell',
    description:
      'Jual sparepart & parts service HP Sangatta (eceran & teknisi): LCD, baterai, port cas, fleksibel & backdoor. Ambil di konter atau order di Shopee boroallocell.',
    canonical: 'https://servicehpsangatta.com/sparepart-hp-sangatta',
    heading: 'Sparepart & Parts Service HP Sangatta — Konter B-Cell',
    summary:
      'Penjualan sparepart & parts service HP lengkap di Jl. Margo Santoso 2 RT.41, Sangatta: LCD OEM/Original, baterai, konektor cas, fleksibel on/off, backdoor, frame, kamera, dan speaker. Melayani eceran, teknisi, sekalian pasang di konter, serta order online melalui Shopee boroallocell.',
    breadcrumbName: 'Sparepart',
    faqs: [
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
    ],
  },
];

const escapeHtml = (value: string) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');

function seoStaticRoutesPlugin(): Plugin {
  let outDir = 'dist';

  return {
    name: 'seo-static-routes',
    configResolved(config) {
      outDir = config.build.outDir;
    },
    closeBundle() {
      const distPath = path.resolve(import.meta.dirname, outDir);
      const indexHtmlPath = path.join(distPath, 'index.html');
      if (!fs.existsSync(indexHtmlPath)) return;

      const baseHtml = fs.readFileSync(indexHtmlPath, 'utf-8');

      // Customize JSON-LD per static route (remove HomePage FAQPage, add BreadcrumbList + route-specific FAQPage)
      const customizeSchema = (html: string, route: StaticRouteSeo) =>
        html.replace(
          /<script type="application\/ld\+json">([\s\S]*?)<\/script>/,
          (match, jsonStr) => {
            try {
              const parsed = JSON.parse(jsonStr);
              if (Array.isArray(parsed['@graph'])) {
                parsed['@graph'] = parsed['@graph'].filter(
                  (node: { '@type'?: string }) => node['@type'] !== 'FAQPage'
                );

                parsed['@graph'].push({
                  '@type': 'BreadcrumbList',
                  itemListElement: [
                    {
                      '@type': 'ListItem',
                      position: 1,
                      name: 'Beranda',
                      item: 'https://servicehpsangatta.com/',
                    },
                    {
                      '@type': 'ListItem',
                      position: 2,
                      name: route.breadcrumbName,
                      item: route.canonical,
                    },
                  ],
                });

                if (route.faqs && route.faqs.length > 0) {
                  parsed['@graph'].push({
                    '@type': 'FAQPage',
                    '@id': `${route.canonical}#faq`,
                    mainEntity: route.faqs.map((faq) => ({
                      '@type': 'Question',
                      name: faq.question,
                      acceptedAnswer: {
                        '@type': 'Answer',
                        text: faq.answer,
                      },
                    })),
                  });
                }
              }
              return `<script type="application/ld+json">\n${JSON.stringify(parsed, null, 2)}\n    </script>`;
            } catch {
              return match;
            }
          }
        );

      for (const route of STATIC_ROUTES) {
        const escapedTitle = escapeHtml(route.title);
        const escapedDesc = escapeHtml(route.description);

        let routeHtml = customizeSchema(baseHtml, route)
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapedTitle}</title>`)
          .replace(
            /<meta name="description" content="[^"]*"\s*\/>/,
            `<meta name="description" content="${escapedDesc}" />`
          )
          .replace(
            /<link rel="canonical" href="[^"]*"\s*\/>/,
            `<link rel="canonical" href="${route.canonical}" />`
          )
          .replace(
            /<meta property="og:title" content="[^"]*"\s*\/>/,
            `<meta property="og:title" content="${escapedTitle}" />`
          )
          .replace(
            /<meta property="og:description" content="[^"]*"\s*\/>/,
            `<meta property="og:description" content="${escapedDesc}" />`
          )
          .replace(
            /<meta property="og:url" content="[^"]*"\s*\/>/,
            `<meta property="og:url" content="${route.canonical}" />`
          )
          .replace(
            /<meta name="twitter:title" content="[^"]*"\s*\/>/,
            `<meta name="twitter:title" content="${escapedTitle}" />`
          )
          .replace(
            /<meta name="twitter:description" content="[^"]*"\s*\/>/,
            `<meta name="twitter:description" content="${escapedDesc}" />`
          )
          .replace(
            '<div id="root"></div>',
            `<div id="root"></div>\n    <noscript><main><h1>${escapeHtml(route.heading)}</h1><p>${escapeHtml(route.summary)}</p></main></noscript>`
          );

        const targetDir = path.join(distPath, route.slug);
        fs.mkdirSync(targetDir, { recursive: true });
        fs.writeFileSync(path.join(targetDir, 'index.html'), routeHtml, 'utf-8');
      }
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), seoStaticRoutesPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
