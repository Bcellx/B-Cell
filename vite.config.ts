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
  serviceSchema?: {
    name: string;
    serviceType: string;
  };
  highlightsTitle?: string;
  highlights?: string[];
  faqs?: StaticRouteFaq[];
}

const STATIC_ROUTES: StaticRouteSeo[] = [
  {
    slug: 'harga',
    title: 'Harga & Estimasi Biaya Service HP Sangatta — Konter B-Cell',
    description:
      'Estimasi biaya service HP Sangatta: software mulai Rp 75rb, port cas Rp 85rb, baterai Rp 100rb & LCD Rp 150rb. Cek awal Rp 0, garansi s/d 30 hari di B-Cell!',
    canonical: 'https://servicehpsangatta.com/harga',
    heading: 'Harga & Estimasi Biaya Service HP Sangatta — Konter B-Cell',
    summary:
      'Konsultasikan estimasi biaya ganti LCD (mulai Rp 150rb Android / Rp 350rb iPhone), ganti baterai (mulai Rp 100rb), port cas (mulai Rp 85rb), perbaikan mesin IC mati total, restorasi full housing, serta layanan terima/beli HP rusak di Jl. Margo Santoso 2 RT.41, Sangatta.',
    breadcrumbName: 'Layanan & Biaya',
    highlightsTitle: 'Daftar Layanan Perbaikan & Estimasi Awal Konter B-Cell',
    highlights: [
      'Ganti Layar LCD & Touchscreen OEM/Original: mulai Rp 150.000 Android / Rp 350.000 iPhone (garansi s/d 30 hari)',
      'Ganti Baterai Health 100%: mulai Rp 100.000 Android / Rp 175.000 iPhone (garansi 30 hari)',
      'Ganti Konektor Charger Type-C/Lightning, Kamera, Speaker & Mic: mulai Rp 85.000',
      'Perbaikan Mesin IC Mati Total / Konslet: mulai Rp 300.000 (cek arus awal gratis Rp 0)',
      'Restorasi Full Housing, Ganti Frame, Bezel & Backdoor: mulai Rp 200.000 tanpa hapus data',
      'Install Ulang, Bootloop & Lupa Pola/Sandi: mulai Rp 75.000',
      'Terima / Beli HP Rusak & Minus Sangatta (bebas kunci akun, cair tunai/transfer)',
    ],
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
    highlightsTitle: 'Tahapan Status Pengerjaan Nota Servis',
    highlights: [
      'Diterima & Cek: unit masuk meja teknisi & validasi sparepart',
      'Pengerjaan: perbaikan & pemasangan komponen presisi',
      'Siap Diambil: unit selesai diperbaiki & menunggu pengambilan di Jl. Margo Santoso 2 RT.41, Sangatta Utara',
      'Lunas & Garansi: transaksi selesai dan garansi resmi toko aktif',
      'Lacak status live via tautan nota WhatsApp, scan QR struk, atau masukkan Nomor Nota & 4 digit terakhir HP (bantuan cepat WA 0822-5911-6538)',
    ],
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
    highlightsTitle: 'Ringkasan Panduan Darurat & SOP Garansi',
    highlights: [
      'Segera matikan HP setelah terkena air dan jangan dicolok ke charger agar tidak short',
      'Simpan kartu SIM & hindari memanaskan HP dengan hair dryer berlebih',
      'Kasus ringan masuk air bisa ditunggu; jika masuk area mesin/PCB butuh waktu lebih lama',
      'Simulator diagnosa interaktif: LCD, Baterai Kembung, Mati Total, Kamera & Masuk Air',
      'Kebijakan garansi resmi toko hingga 30 hari dengan nota fisik/digital',
    ],
  },
  {
    slug: 'lokasi',
    title: 'Konter HP Sangatta (Buka s/d 22.00 WITA) — Lokasi B-Cell',
    description:
      'Konter service HP Sangatta Utara (Jl. Margo Santoso 2 RT.41) & layanan Sangatta Selatan. Bisa ditunggu tiap hari 08.00–22.00 WITA, cek Rp 0! WA 0822-5911-6538.',
    canonical: 'https://servicehpsangatta.com/lokasi',
    heading: 'Lokasi Konter HP Sangatta Utara & Selatan — B-Cell',
    summary:
      'Pusat service HP Sangatta Utara di Jl. Margo Santoso 2 RT.41 yang juga melayani service HP Sangatta Selatan, Swarga Bara, Teluk Lingga, dan Singa Gembara via kunjungan langsung maupun antar-jemput. Buka setiap hari pukul 08.00–22.00 WITA, cek kerusakan awal Rp 0.',
    breadcrumbName: 'Lokasi',
    highlightsTitle: 'Akses & Jangkauan Wilayah Layanan',
    highlights: [
      'Alamat Lengkap: Jl. Margo Santoso 2 RT.41, Sangatta Utara, Kutai Timur, Kalimantan Timur 75683',
      'Jam Buka Setiap Hari (Senin – Minggu & Hari Libur): 08.00 – 22.00 WITA',
      'Area Service HP Sangatta Utara: dekat Swarga Bara, Teluk Lingga, Singa Gembara & Kanal 1–3',
      'Area Service HP Sangatta Selatan: cek stok via WA sebelum datang atau gunakan layanan antar-jemput',
      'Luar Sangatta (Bengalon, Rantau Pulung & Kutai Timur): kiriman travel atau order sparepart via Shopee boroallocell',
    ],
  },
  {
    slug: 'service-iphone-sangatta',
    title: 'Service iPhone Sangatta: LCD OLED, Baterai & IC — Konter B-Cell',
    description:
      'Service & servis iPhone Sangatta: ganti LCD iPhone Sangatta (True Tone aman), ganti baterai iPhone Sangatta, backdoor, Face ID & IC mesin. Cek awal Rp 0!',
    canonical: 'https://servicehpsangatta.com/service-iphone-sangatta',
    heading: 'Service iPhone Sangatta Express — Dikerjakan di Depan Mata',
    summary:
      'Pusat service & servis iPhone Sangatta terpercaya di Jl. Margo Santoso 2 RT.41 untuk iPhone X, XR, XS, 11, 12, 13, 13 Pro, 14, 15 hingga iPhone 16 Series: ganti LCD iPhone Sangatta (mulai Rp 350rb, True Tone terjaga), ganti baterai iPhone Sangatta health 100% (mulai Rp 175rb), ganti backdoor iPhone Sangatta, service Face ID, hingga IC mesin mati total dengan cek awal gratis Rp 0.',
    breadcrumbName: 'Service iPhone Sangatta',
    serviceSchema: {
      name: 'Service iPhone Sangatta Express — Konter B-Cell',
      serviceType: 'Service iPhone Sangatta',
    },
    highlightsTitle: 'Cakupan Service & Estimasi Awal iPhone Sangatta',
    highlights: [
      'Seri Didukung: iPhone X / XR / XS, iPhone 11, iPhone 12, iPhone 13 / 13 Pro / Pro Max, iPhone 14, iPhone 15 & iPhone 16 Series',
      'Ganti LCD iPhone Sangatta (OLED garis hijau/putih, pecah, blank, True Tone aman): mulai Rp 350.000 (±30–60 menit)',
      'Ganti Baterai iPhone Sangatta Health 100% (drop/kembung): mulai Rp 175.000 (±30 menit, garansi 30 hari)',
      'Ganti Backdoor iPhone Sangatta & Restorasi Frame Penyok: mulai Rp 350.000 tanpa menghapus data',
      'Ganti Port Cas Lightning/Type-C (mulai Rp 150.000), Kamera/Lensa (mulai Rp 200.000) & IC Mesin/Face ID (mulai Rp 450.000)',
    ],
    faqs: [
      {
        question: 'Apakah ganti LCD atau baterai iPhone di B-Cell Sangatta bisa ditunggu?',
        answer:
          'Ya, untuk ganti LCD dan baterai iPhone yang stok part-nya ready di konter Jl. Margo Santoso 2 RT.41, pengerjaan bisa ditunggu langsung di depan meja teknisi.',
      },
      {
        question: 'Apakah Face ID, True Tone, dan data foto di iPhone aman saat diservis?',
        answer:
          'Aman. Teknisi menangani fleksibel sensor Face ID dan pemindahan data True Tone dengan alat khusus serta prosedur antistatis. Untuk servis hardware seperti LCD, baterai, atau housing, data di iPhone tidak dihapus dan tidak perlu membuka PIN layar.',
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
    title: 'Ganti LCD HP Sangatta: OEM & Original (Bisa Ditunggu) — B-Cell',
    description:
      'Ganti LCD HP Sangatta mulai Rp 150rb (Android) & Rp 350rb (iPhone): atasi pecah, garis OLED & ghost touch. Pasang rapi ±30–60 menit, garansi s/d 30 hari!',
    canonical: 'https://servicehpsangatta.com/ganti-lcd-sangatta',
    heading: 'Ganti LCD HP Sangatta Bisa Ditunggu — Rapi & Bergaransi',
    summary:
      'Layanan ganti LCD HP Sangatta (OEM dan Original, mulai Rp 150rb Android & Rp 350rb iPhone) untuk iPhone, Samsung, Xiaomi/Redmi/POCO, Oppo, Vivo, Realme, dan Infinix. Pemasangan rapi anti-renggang dengan garansi hingga 30 hari.',
    breadcrumbName: 'Ganti LCD HP Sangatta',
    serviceSchema: {
      name: 'Jasa Ganti LCD & Touchscreen HP Sangatta — Konter B-Cell',
      serviceType: 'Ganti LCD HP Sangatta',
    },
    highlightsTitle: 'Pilihan Layanan & Estimasi Awal Ganti LCD HP Sangatta',
    highlights: [
      'Ganti LCD Android (Xiaomi, Oppo, Vivo, Realme, Infinix & Samsung): mulai Rp 150.000 (±30–60 menit, garansi s/d 30 hari)',
      'Ganti LCD OLED iPhone X s/d 16 Series: mulai Rp 350.000 (pemindahan data True Tone & uji Face ID)',
      'Atasi layar pecah, retak kaca, touchscreen ghost touch, garis hijau/pink OLED, tompel tinta & blank gelap',
      'SOP pemasangan rapi: pembersihan total pecahan kaca & lem lama, uji sentuhan sebelum lem permanen & seal anti-renggang',
      'Beli panel LCD saja (eceran/teknisi) atau sekalian pasang bergaransi via konter & Shopee',
    ],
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
    slug: 'ganti-baterai-sangatta',
    title: 'Ganti Baterai iPhone Sangatta & HP Android (±30 Menit) — B-Cell',
    description:
      'Jasa ganti baterai iPhone Sangatta (health 100%, atasi drop & kembung) dan HP Android Samsung, Xiaomi, Oppo, Vivo. Bisa ditunggu ±30 menit & garansi 30 hari!',
    canonical: 'https://servicehpsangatta.com/ganti-baterai-sangatta',
    heading: 'Ganti Baterai iPhone Sangatta & HP Android — Health 100%',
    summary:
      'Layanan ganti baterai iPhone Sangatta (iPhone X hingga 16 Series) dan HP Android (Samsung, Xiaomi/Redmi/POCO, Oppo, Vivo, Realme, Infinix) di Jl. Margo Santoso 2 RT.41. Atasi baterai kembung, cepat drop, dan status Service dalam ±30 menit dengan garansi 30 hari.',
    breadcrumbName: 'Ganti Baterai iPhone & HP Sangatta',
    serviceSchema: {
      name: 'Jasa Ganti Baterai iPhone Sangatta & HP Android — Konter B-Cell',
      serviceType: 'Ganti Baterai iPhone Sangatta',
    },
    highlightsTitle: 'Cakupan Ganti Baterai iPhone & Android',
    highlights: [
      'Ganti Baterai iPhone X / XR / XS / 11 / 12 / 13 / 14 / 15 / 16 Series (Health 100%)',
      'Atasi baterai kembung mendorong layar / backdoor & HP mati mendadak di 20–40%',
      'Ganti baterai HP Android: Samsung, Xiaomi/Redmi/POCO, Oppo, Vivo, Realme & Infinix',
      'Pengerjaan ±30 menit lengkap dengan perekat pull-tab baru & uji arus pengisian',
      'Cek arus awal gratis Rp 0 (pastikan bukan short mesin) & garansi toko 30 hari',
    ],
    faqs: [
      {
        question: 'Berapa lama proses ganti baterai iPhone di B-Cell Sangatta?',
        answer:
          'Jika stok baterai untuk seri iPhone Anda ready di konter Jl. Margo Santoso 2 RT.41, pengerjaan hanya sekitar 30 menit termasuk pelepasan aman, pemasangan pull-tab baru, dan uji arus pengisian.',
      },
      {
        question: 'Apakah ganti baterai menghapus data foto atau perlu membuka kunci layar?',
        answer:
          'Tidak. Penggantian baterai tidak menyentuh memori penyimpanan, sehingga foto, WhatsApp, dan aplikasi mobile banking tetap 100% aman tanpa perlu memberikan PIN atau passcode.',
      },
      {
        question: 'Bagaimana memastikan stok baterai untuk tipe HP saya ready sebelum datang?',
        answer:
          'Silakan kirim chat WhatsApp ke 0822-5911-6538 dengan menyebutkan seri iPhone atau tipe Android Anda. Kami akan langsung infokan ketersediaan stok hari ini beserta estimasi biayanya.',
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
    serviceSchema: {
      name: 'Restorasi Full Housing, Ganti Frame & Backdoor HP Sangatta — Konter B-Cell',
      serviceType: 'Restorasi HP Sangatta',
    },
    highlightsTitle: 'Layanan Restorasi Bodi & Housing HP',
    highlights: [
      'Ganti full housing, tulang frame tengah bengkok/penyok & bezel lecet parah',
      'Ganti backdoor kaca / plastik pecah & kaca pelindung lensa kamera',
      'Mesin, IMEI, sinyal, kamera, dan seluruh data asli tetap 100% utuh',
      'Melayani iPhone & berbagai seri Android populer (Samsung, Xiaomi, Oppo, Vivo, Realme, Infinix)',
      'Estimasi pengerjaan 1–3 jam (stok ready / bisa pesan PO warna & tipe tertentu)',
    ],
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
    serviceSchema: {
      name: 'Service HP Android Sangatta (Samsung, Xiaomi, Oppo, Vivo, Infinix) — Konter B-Cell',
      serviceType: 'Service HP Android Sangatta',
    },
    highlightsTitle: 'Kendala HP Android yang Paling Sering Ditangani',
    highlights: [
      'HP tidak bisa dicas, port Type-C longgar, atau fast charging tidak aktif',
      'Ganti LCD AMOLED/IPS pecah/bergaris & baterai drop atau kembung',
      'Service Android mati total, short IC Power, IC Cas & CPU reballing',
      'Bootloop mentok logo, gagal update sistem & lupa pola/FRP (wajib bukti kepemilikan)',
      'Kamera buram, speaker kresek, mic mati & penanganan HP kemasukan air',
    ],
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
    title: 'Sparepart HP Sangatta & Parts Service Lengkap — Konter B-Cell',
    description:
      'Jual sparepart HP Sangatta (eceran & teknisi): LCD, baterai, port cas, fleksibel & backdoor. Ambil di konter atau order online di Shopee boroallocell.',
    canonical: 'https://servicehpsangatta.com/sparepart-hp-sangatta',
    heading: 'Jual Sparepart HP Sangatta — Parts Service OEM & Original',
    summary:
      'Pusat penjualan sparepart HP Sangatta & parts service HP lengkap di Jl. Margo Santoso 2 RT.41: LCD OEM/Original, baterai, konektor cas, fleksibel on/off, backdoor, frame, kamera, dan speaker. Melayani eceran, teknisi, sekalian pasang di konter, serta order online melalui Shopee boroallocell.',
    breadcrumbName: 'Sparepart HP Sangatta',
    serviceSchema: {
      name: 'Penjualan Sparepart HP Sangatta & Parts Service OEM/Original — Konter B-Cell',
      serviceType: 'Sparepart HP Sangatta',
    },
    highlightsTitle: 'Kategori Sparepart & Parts Service HP Tersedia',
    highlights: [
      'Panel LCD & Touchscreen Fullset (OEM Presisi, Incell/OLED, Original)',
      'Baterai HP High-Density Pure Cell untuk iPhone & Android',
      'Board Cas (Sub-Board), Port Type-C / Lightning, Fleksibel On/Off & Mainboard',
      'Full Housing, Frame Tengah, Bezel, Backdoor & Kaca Lensa Kamera',
      'Modul Kamera, Speaker Buzzer, Earpiece, Mic, IC Mesin & Bahan Servis',
      'Bisa beli part saja (eceran/teknisi), sekalian pasang, atau order online via Shopee boroallocell',
    ],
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

const HOME_HIGHLIGHTS: string[] = [
  'Ganti LCD & Touchscreen OEM/Original iPhone & Android (±30–60 Menit)',
  'Ganti Baterai Health 100% & Port Cas Type-C/Lightning (±30–45 Menit)',
  'Service Mesin IC Mati Total, Short & Dekontaminasi HP Masuk Air',
  'Restorasi Full Housing, Ganti Frame Tengah, Bezel & Backdoor Seperti Baru',
  'Penjualan Sparepart & Parts Service HP Sangatta (Eceran, Teknisi & Shopee boroallocell)',
  'Terima / Beli HP Rusak & Minus Sangatta Langsung Cair Tunai / Transfer',
];

function renderStaticShell(opts: {
  heading: string;
  summary: string;
  highlightsTitle?: string;
  highlights?: string[];
  faqs?: StaticRouteFaq[];
}): string {
  const highlightsHtml =
    opts.highlights && opts.highlights.length > 0
      ? `<section aria-label="Ringkasan Layanan" class="space-y-2"><h2 class="text-lg font-bold text-white">${escapeHtml(
          opts.highlightsTitle || 'Layanan & Sparepart Konter B-Cell Sangatta'
        )}</h2><ul class="list-disc pl-5 space-y-1 text-sm text-zinc-300">${opts.highlights
          .map((item) => `<li>${escapeHtml(item)}</li>`)
          .join('')}</ul></section>`
      : '';

  const faqsHtml =
    opts.faqs && opts.faqs.length > 0
      ? `<section aria-label="Pertanyaan Umum" class="space-y-3"><h2 class="text-lg font-bold text-white">Pertanyaan Umum</h2>${opts.faqs
          .map(
            (faq) =>
              `<article class="space-y-1"><h3 class="text-sm font-semibold text-white">${escapeHtml(faq.question)}</h3><p class="text-xs text-zinc-400">${escapeHtml(faq.answer)}</p></article>`
          )
          .join('')}</section>`
      : '';

  return `<div id="root"><div class="min-h-screen bg-black text-zinc-100"><header class="border-b border-zinc-800 px-4 py-4"><div class="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-4"><a href="/" class="font-bold text-white">Konter B-Cell Sangatta — Service HP &amp; Sparepart</a><nav aria-label="Navigasi Utama" class="flex flex-wrap gap-4 text-xs text-zinc-300"><a href="/">Beranda</a><a href="/harga">Layanan &amp; Biaya</a><a href="/sparepart-hp-sangatta">Sparepart</a><a href="/lacak-nota">Lacak Nota</a><a href="/panduan">Panduan HP</a><a href="/lokasi">Lokasi</a></nav></div></header><main class="max-w-4xl mx-auto px-4 py-10 space-y-6"><h1 class="text-3xl font-extrabold text-white">${escapeHtml(opts.heading)}</h1><p class="text-sm text-zinc-300 leading-relaxed">${escapeHtml(opts.summary)}</p>${highlightsHtml}${faqsHtml}<section aria-label="Kontak &amp; Lokasi Konter" class="border-t border-zinc-800 pt-6 text-xs text-zinc-400 space-y-2"><p><strong class="text-white">Konter B-Cell Sangatta</strong> — Jl. Margo Santoso 2 RT.41, Sangatta, Kab. Kutai Timur, Kalimantan Timur 75683. Buka Setiap Hari (Senin – Minggu) 08.00 – 22.00 WITA.</p><div class="flex flex-wrap gap-4"><a href="https://wa.me/6282259116538" rel="noopener noreferrer" class="text-emerald-400">WhatsApp Teknisi: 0822-5911-6538</a><a href="https://shopee.co.id/boroallocell" rel="noopener noreferrer" class="text-orange-400">Toko Shopee Sparepart: shopee.co.id/boroallocell</a><a href="https://share.google/pLVQPXjPMADQlHlRQ" rel="noopener noreferrer" class="text-blue-400">Petunjuk Google Maps</a></div></section></main><footer class="border-t border-zinc-900 px-4 py-6 text-xs text-zinc-400"><div class="max-w-5xl mx-auto flex flex-wrap gap-4"><a href="/service-iphone-sangatta">Service iPhone Sangatta</a><a href="/ganti-lcd-sangatta">Ganti LCD HP Sangatta</a><a href="/ganti-baterai-sangatta">Ganti Baterai iPhone Sangatta</a><a href="/restorasi-hp-sangatta">Restorasi Full Housing &amp; Backdoor</a><a href="/service-hp-android-sangatta">Service HP Android Sangatta</a><a href="/sparepart-hp-sangatta">Sparepart HP Sangatta</a></div></footer></div></div>`;
}

function extractHomeFaqs(html: string): StaticRouteFaq[] {
  const match = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  if (!match) return [];
  try {
    const parsed = JSON.parse(match[1]);
    const faqNode = Array.isArray(parsed['@graph'])
      ? parsed['@graph'].find((n: { '@type'?: string }) => n['@type'] === 'FAQPage')
      : null;
    if (!faqNode || !Array.isArray(faqNode.mainEntity)) return [];
    return faqNode.mainEntity.map(
      (item: { name?: string; acceptedAnswer?: { text?: string } }) => ({
        question: item.name || '',
        answer: item.acceptedAnswer?.text || '',
      })
    );
  } catch {
    return [];
  }
}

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

                if (route.serviceSchema) {
                  parsed['@graph'].push({
                    '@type': 'Service',
                    '@id': `${route.canonical}#service`,
                    name: route.serviceSchema.name,
                    serviceType: route.serviceSchema.serviceType,
                    description: route.description,
                    url: route.canonical,
                    provider: {
                      '@id': 'https://servicehpsangatta.com/#store',
                    },
                    areaServed: [
                      { '@type': 'AdministrativeArea', name: 'Sangatta Utara' },
                      { '@type': 'AdministrativeArea', name: 'Sangatta Selatan' },
                      { '@type': 'AdministrativeArea', name: 'Kutai Timur' },
                    ],
                  });
                }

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

      // 1. Pre-render semantic static HTML shell inside #root for HomePage (dist/index.html)
      const homeFaqs = extractHomeFaqs(baseHtml);
      const homeHtml = baseHtml.replace(
        '<div id="root"></div>',
        renderStaticShell({
          heading: 'Service HP Sangatta Express. Dikerjakan di Depan Mata Anda.',
          summary:
            'Spesialis ganti LCD, baterai, mati total, kena air, serta penjualan sparepart & parts service HP untuk iPhone dan Android di Jl. Margo Santoso 2 RT.41, Sangatta. Pengecekan awal Rp 0 (Gratis), estimasi biaya disepakati di awal, dan bergaransi toko resmi hingga 30 hari.',
          highlights: HOME_HIGHLIGHTS,
          faqs: homeFaqs,
        })
      );
      fs.writeFileSync(indexHtmlPath, homeHtml, 'utf-8');

      // 2. Pre-render semantic static HTML shell + route-specific meta & JSON-LD for all 9 sub-pages
      for (const route of STATIC_ROUTES) {
        const escapedTitle = escapeHtml(route.title);
        const escapedDesc = escapeHtml(route.description);

        const routeHtml = customizeSchema(baseHtml, route)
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
            renderStaticShell({
              heading: route.heading,
              summary: route.summary,
              highlightsTitle: route.highlightsTitle,
              highlights: route.highlights,
              faqs: route.faqs,
            })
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
