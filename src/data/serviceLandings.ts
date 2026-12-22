import { PageRoute } from './seoRoutes';

export type ServiceLandingKey =
  | 'service-iphone'
  | 'ganti-lcd'
  | 'ganti-baterai'
  | 'restorasi-hp'
  | 'service-android';

export interface ServiceLandingIssue {
  title: string;
  detail: string;
  duration: string;
}

export interface ServiceLandingFaq {
  question: string;
  answer: string;
}

export interface ServiceEstimateRow {
  label: string;
  estimate: string;
  duration: string;
  warranty: string;
  note: string;
}

export interface ServiceLandingContent {
  id: ServiceLandingKey;
  badge: string;
  h1: string;
  subtitle: string;
  waText: string;
  heroImage: string;
  heroImageAlt: string;
  supportedLabel: string;
  supportedModels: string[];
  issuesHeading: string;
  issues: ServiceLandingIssue[];
  estimateHeading?: string;
  estimateDisclaimer?: string;
  estimateRows?: ServiceEstimateRow[];
  highlights: { title: string; desc: string }[];
  faqs: ServiceLandingFaq[];
  relatedLinks: { page: PageRoute; label: string; desc: string }[];
}

export const SERVICE_LANDINGS: Record<ServiceLandingKey, ServiceLandingContent> = {
  'service-iphone': {
    id: 'service-iphone',
    badge: 'SPESIALIS SERVICE IPHONE SANGATTA',
    h1: 'Service iPhone Sangatta Express — Dikerjakan di Depan Mata',
    subtitle:
      'Pusat service & servis iPhone Sangatta terpercaya di Jl. Margo Santoso 2 RT.41. Tangani ganti LCD iPhone Sangatta (OLED garis hijau/putih, True Tone terjaga), ganti baterai iPhone Sangatta health 100%, ganti backdoor kaca, service Face ID, hingga mesin IC mati total dengan cek awal 100% GRATIS.',
    waText:
      'Halo Teknisi B-Cell Sangatta, saya ingin konsultasi service iPhone saya (Jl. Margo Santoso 2). Tipe iPhone & keluhan:',
    heroImage: '/images/diagnostics/diag-lcd.jpg',
    heroImageAlt: 'Service iPhone Sangatta ganti LCD OLED dan pengecekan di meja teknisi B-Cell',
    supportedLabel: 'SERI IPHONE YANG DIDUKUNG',
    supportedModels: [
      'iPhone X / XR / XS / XS Max',
      'iPhone 11 / 11 Pro / 11 Pro Max',
      'iPhone 12 / 12 Mini / 12 Pro / 12 Pro Max',
      'iPhone 13 / 13 Mini / 13 Pro / 13 Pro Max',
      'iPhone 14 / 14 Plus / 14 Pro / 14 Pro Max',
      'iPhone 15 & iPhone 16 Series',
    ],
    issuesHeading: 'Kerusakan iPhone yang Paling Sering Kami Tangani',
    issues: [
      {
        title: 'Ganti LCD iPhone Sangatta & Atasi Layar Garis Hijau / Putih',
        detail:
          'Solusi iPhone layar pecah, white screen / green line (khas iPhone 13 Pro/Pro Max), touchscreen macet, atau blank hitam dengan pilihan panel OEM & Original presisi serta pemindahan data True Tone.',
        duration: 'Bisa Ditunggu',
      },
      {
        title: 'Ganti Baterai iPhone Sangatta (Health 100%)',
        detail:
          'Mengatasi baterai iPhone cepat drop, status Service di bawah 80%, suhu panas, atau baterai kembung mendorong layar. Pemasangan rapi lengkap dengan pull-tab perekat baru.',
        duration: '±30 Menit (Bisa Ditunggu)',
      },
      {
        title: 'Ganti Backdoor iPhone Sangatta & Restorasi Housing',
        detail:
          'Perbaikan kaca belakang (backdoor) iPhone pecah atau frame penyok menjadi mulus seperti baru tanpa mengganggu mesin, Face ID, maupun data pribadi Anda.',
        duration: '1 - 3 Jam (Ready / PO)',
      },
      {
        title: 'Perbaikan Port Lightning/Type-C, Kamera & Speaker',
        detail:
          'Atasi iPhone tidak bisa dicas, kamera belakang bergetar (OIS), lensa berjamur/pecah, mic telepon kecil, atau speaker atas/bawah sember.',
        duration: 'Bisa Ditunggu',
      },
      {
        title: 'Service Mesin IC, Baseband & Service Face ID',
        detail:
          'Penanganan IC Charging (Tristar/Hydra), IC Power short, sinyal "Tiada Layanan" (Baseband), service Face ID (sensor/fleksibel yang masih memungkinkan), dan iPhone mati mendadak di bawah mikroskop digital.',
        duration: '1 - 3 Jam / Sesuai Kondisi',
      },
      {
        title: 'Penanganan iPhone Tercebur Air',
        detail:
          'Pembersihan kimiawi PCB anti-korosi. Kasus ringan bisa ditunggu; jika cairan sudah masuk ke area mesin/motherboard membutuhkan waktu lebih lama untuk pengeringan dan cek jalur.',
        duration: 'Ringan: Ditunggu · Mesin: Lebih Lama',
      },
    ],
    estimateHeading: 'Estimasi Biaya Service iPhone Sangatta (Mulai Dari)',
    estimateDisclaimer:
      'Nominal berikut adalah tarif awal sesuai tipe & pilihan grade part (OEM/Original). Cek kerusakan awal Rp 0 — biaya final selalu disepakati bersama via WhatsApp atau di meja teknisi sebelum pembongkaran.',
    estimateRows: [
      {
        label: 'Ganti Baterai iPhone (Health 100%)',
        estimate: 'Mulai Rp 175.000',
        duration: '±30 Menit',
        warranty: '30 Hari',
        note: 'Menyesuaikan seri iPhone (X–16) & pilihan kualitas OEM/Original',
      },
      {
        label: 'Ganti LCD OLED iPhone (True Tone Aman)',
        estimate: 'Mulai Rp 350.000',
        duration: '±30–60 Menit',
        warranty: 's/d 30 Hari',
        note: 'Tersedia opsi OEM presisi hingga Original/OLED dengan uji Face ID',
      },
      {
        label: 'Ganti Port Cas Lightning / Type-C Flex',
        estimate: 'Mulai Rp 150.000',
        duration: '±30–45 Menit',
        warranty: '30 Hari',
        note: 'Pembersihan debu lubang charger gratis bila hanya kotor tersumbat',
      },
      {
        label: 'Ganti Kaca Lensa / Modul Kamera iPhone',
        estimate: 'Mulai Rp 200.000',
        duration: '±30–60 Menit',
        warranty: 's/d 30 Hari',
        note: 'Atasi kamera belakang bergetar (OIS), blur, atau kaca lensa retak',
      },
      {
        label: 'Ganti Backdoor Kaca & Restorasi Housing',
        estimate: 'Mulai Rp 350.000',
        duration: '1–3 Jam (Ready / PO)',
        warranty: 'Garansi Presisi & Fungsi',
        note: 'Mesin, Face ID & seluruh data foto tetap utuh tanpa reset',
      },
      {
        label: 'Service Mesin IC, Baseband & Mati Total',
        estimate: 'Mulai Rp 450.000',
        duration: '1–3 Jam / Sesuai Kondisi',
        warranty: 's/d 30 Hari',
        note: 'Cek arus awal dengan power supply gratis Rp 0',
      },
    ],
    highlights: [
      {
        title: 'Face ID & Data Privasi 100% Aman',
        desc: 'Pengerjaan ganti LCD, baterai, maupun backdoor tidak menghapus data dan tidak perlu meminta passcode/Apple ID Anda.',
      },
      {
        title: 'Meja Teknisi Terbuka Tanpa Sekat',
        desc: 'Anda dapat menyaksikan langsung proses pembongkaran hingga pemasangan suku cadang di Jl. Margo Santoso 2 RT.41.',
      },
      {
        title: 'Cek Awal Rp 0 & Garansi s/d 30 Hari',
        desc: 'Diagnosa arus & fisik gratis di awal; biaya disepakati sebelum pengerjaan dan dilindungi nota garansi resmi toko.',
      },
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
    relatedLinks: [
      { page: 'ganti-baterai', label: 'Ganti Baterai iPhone Sangatta', desc: 'Atasi baterai iPhone drop, health <80%, atau kembung (±30 menit).' },
      { page: 'ganti-lcd', label: 'Ganti LCD HP Sangatta', desc: 'Detail layanan ganti layar OEM & Original semua merek.' },
      { page: 'restorasi-hp', label: 'Restorasi Housing & Backdoor', desc: 'Segarkan bodi & kaca belakang iPhone jadi seperti baru.' },
    ],
  },

  'ganti-baterai': {
    id: 'ganti-baterai',
    badge: 'SPESIALIS GANTI BATERAI IPHONE & HP SANGATTA',
    h1: 'Ganti Baterai iPhone Sangatta & HP Android — Health 100%',
    subtitle:
      'Baterai iPhone cepat habis, muncul peringatan Service, atau baterai Android kembung mendorong layar? Konter B-Cell (Jl. Margo Santoso 2 RT.41, Sangatta) melayani ganti baterai iPhone Sangatta & Android dalam ±30 menit dengan sel kobalt murni, uji arus cas, dan garansi toko 30 hari.',
    waText:
      'Halo Teknisi B-Cell Sangatta, saya mau tanya stok & biaya ganti baterai HP. Tipe HP & keluhannya:',
    heroImage: '/images/diagnostics/diag-battery.jpg',
    heroImageAlt: 'Ganti baterai iPhone Sangatta dan HP Android health 100 persen di Konter B-Cell',
    supportedLabel: 'SERI IPHONE & ANDROID YANG DILAYANI',
    supportedModels: [
      'iPhone X / XR / XS / 11 Series',
      'iPhone 12 / 13 / 14 / 15 / 16 Series',
      'Samsung Galaxy A, M & S Series',
      'Xiaomi, Redmi & POCO Series',
      'Oppo, Vivo, Realme & Infinix',
    ],
    issuesHeading: 'Masalah Baterai iPhone & Android yang Kami Atasi',
    issues: [
      {
        title: 'Ganti Baterai iPhone Health <80% & Status Service',
        detail:
          'Solusi iPhone boros baterai, persentase turun drastis, atau performa melambat akibat kesehatan baterai menurun. Menggunakan sel baterai high-density berkapasitas murni.',
        duration: '±30 Menit',
      },
      {
        title: 'Baterai Kembung Mendorong Layar / Backdoor',
        detail:
          'Pelepasan baterai kembung secara hati-hati tanpa merusak fleksibel LCD maupun motherboard, dilanjutkan pemasangan perekat pull-tab baru agar baterai kokoh di bodi.',
        duration: '±30 Menit',
      },
      {
        title: 'HP Mati Mendadak Padahal Persentase Masih 20–40%',
        detail:
          'Tanda kuat sel baterai sudah lemah atau drop tegangan saat beban tinggi (kamera/game). Kami ukur dulu arus mesinnya gratis Rp 0 untuk memastikan tidak ada short di PCB.',
        duration: '±30 Menit',
      },
      {
        title: 'Ganti Baterai Samsung, Xiaomi, Oppo, Vivo & Infinix',
        detail:
          'Tersedia baterai pengganti OEM & Original untuk berbagai seri Android populer agar suhu kembali adem, tahan seharian, dan tetap aman untuk fast charging.',
        duration: '±30 Menit',
      },
      {
        title: 'Uji Arus Pengisian & Pengecekan Port Cas',
        detail:
          'Setiap penggantian baterai disertai pengukuran ampere pengisian daya dan pemeriksaan konektor charger untuk memastikan pengisian cepat berjalan normal.',
        duration: 'Termasuk QC',
      },
      {
        title: 'Beli Baterai Saja (Sparepart) atau Sekalian Pasang',
        detail:
          'Ingin beli baterainya saja (eceran / rekan teknisi) atau order online via Shopee boroallocell? Kami juga melayani penjualan sparepart baterai HP Sangatta.',
        duration: 'Ready / PO Cepat',
      },
    ],
    highlights: [
      {
        title: 'Bisa Ditunggu ±30 Menit di Depan Meja Teknisi',
        desc: 'Pengerjaan langsung tanpa menginap jika stok baterai ready—aman, transparan, dan data di HP tidak tersentuh sama sekali.',
      },
      {
        title: 'Cek Arus Awal Rp 0 (Pastikan Bukan Short Mesin)',
        desc: 'Sebelum ganti baterai, teknisi mengukur konsumsi arus untuk memastikan boros daya benar dari baterai, bukan kebocoran jalur IC.',
      },
      {
        title: 'Garansi Toko Resmi 30 Hari',
        desc: 'Setiap penggantian baterai di Konter B-Cell Sangatta disertai nota garansi toko 30 hari apabila baterai drop atau bermasalah di luar pemakaian tidak wajar.',
      },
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
    relatedLinks: [
      { page: 'service-iphone', label: 'Service iPhone Sangatta', desc: 'Layanan lengkap iPhone: LCD OLED, backdoor kaca, kamera & IC.' },
      { page: 'sparepart-hp', label: 'Sparepart HP Sangatta', desc: 'Beli baterai atau parts HP saja (konter & Shopee boroallocell).' },
      { page: 'ganti-lcd', label: 'Ganti LCD HP Sangatta', desc: 'Penggantian layar pecah/bergaris untuk iPhone & Android.' },
    ],
  },

  'ganti-lcd': {
    id: 'ganti-lcd',
    badge: 'JASA GANTI LCD HP SANGATTA',
    h1: 'Ganti LCD HP Sangatta Bisa Ditunggu — Rapi & Bergaransi',
    subtitle:
      'Layar HP pecah, bergaris hijau/putih, tompel tinta hitam, blank gelap, atau ghost touch? Konter B-Cell Sangatta melayani ganti LCD OEM & Original untuk iPhone, Samsung, Xiaomi, Oppo, Vivo, Realme, dan Infinix dengan pemasangan presisi anti-renggang.',
    waText:
      'Halo Teknisi B-Cell Sangatta, saya mau tanya stok & estimasi biaya ganti LCD HP saya. Merk & tipe HP:',
    heroImage: '/images/repair/lcd-before.jpg',
    heroImageAlt: 'Ganti LCD HP Sangatta layar pecah dan garis OLED di Konter B-Cell',
    supportedLabel: 'MEREK SMARTPHONE YANG TERSEDIA',
    supportedModels: [
      'Apple iPhone (X s/d 16 Series)',
      'Samsung Galaxy A, M, S & Note Series',
      'Xiaomi / Redmi / POCO Series',
      'Oppo A, Reno & Find Series',
      'Vivo Y, V & iQOO Series',
      'Realme, Infinix & Tecno Series',
    ],
    issuesHeading: 'Masalah Layar & Touchscreen yang Kami Atasi',
    issues: [
      {
        title: 'Kaca Layar Retak Parah / Pecah Seribu',
        detail:
          'Pembersihan total serpihan kaca pada frame bezel sebelum pemasangan panel baru agar layar terpasang rata, kuat, dan tidak mudah retak kembali.',
        duration: 'Bisa Ditunggu',
      },
      {
        title: 'Layar Bergaris Hijau / Putih / Pink (OLED Line)',
        detail:
          'Solusi tuntas untuk garis vertikal pada panel AMOLED/OLED Samsung & iPhone dengan panel pengganti berkualitas warna jernih & respons sentuhan presisi.',
        duration: 'Bisa Ditunggu',
      },
      {
        title: 'Touchscreen Macet / Loncat Sendiri (Ghost Touch)',
        detail:
          'Mengatasi layar yang mengetik sendiri atau sebagian area tidak bisa disentuh agar HP kembali nyaman dipakai kerja, chat, maupun gaming.',
        duration: 'Bisa Ditunggu',
      },
      {
        title: 'Layar Blank Hitam Tapi HP Masih Bergetar / Berdering',
        detail:
          'Pengecekan gratis Rp 0 untuk memastikan apakah kendala hanya pada panel LCD/fleksibel longgar atau jalur lampu backlight di mesin.',
        duration: 'Cek Gratis · Bisa Ditunggu',
      },
    ],
    estimateHeading: 'Estimasi Biaya & Prosedur Ganti LCD HP Sangatta',
    estimateDisclaimer:
      'Tarif mulai dari di bawah mengikuti seri HP dan grade layar yang Anda pilih. Teknisi selalu membersihkan sisa lem & pecahan kaca bezel lalu menguji sentuhan bersama Anda sebelum pengeleman permanen.',
    estimateRows: [
      {
        label: 'Ganti LCD HP Android (Xiaomi, Oppo, Vivo, Realme, Infinix)',
        estimate: 'Mulai Rp 150.000',
        duration: '±30–60 Menit',
        warranty: 's/d 30 Hari',
        note: 'Pilihan OEM presisi hingga Original dengan lem seal frame rapi',
      },
      {
        label: 'Ganti LCD Samsung Galaxy (IPS / Super AMOLED)',
        estimate: 'Mulai Rp 150.000',
        duration: '±30–60 Menit',
        warranty: 's/d 30 Hari',
        note: 'Tergantung seri (A/M/S/Note) & jenis panel layar (IPS/AMOLED)',
      },
      {
        label: 'Ganti LCD OLED iPhone (X s/d 16 Series)',
        estimate: 'Mulai Rp 350.000',
        duration: '±30–60 Menit',
        warranty: 's/d 30 Hari',
        note: 'Pemindahan data True Tone, uji Face ID & sensor jarak tetap normal',
      },
      {
        label: 'Beli Panel LCD Saja (Eceran / Rekan Teknisi)',
        estimate: 'Cek Stok & Harga WA',
        duration: 'Ambil Konter / Shopee',
        warranty: 'Garansi Tes Segel Utuh',
        note: 'Tersedia di menu Sparepart HP Sangatta (konter & Shopee)',
      },
    ],
    highlights: [
      {
        title: 'Pilihan Panel OEM & Original',
        desc: 'Tersedia opsi suku cadang OEM presisi maupun Original sesuai kebutuhan dan anggaran Anda, diuji dulu sebelum dilem permanen.',
      },
      {
        title: 'Lem Seal Rapi Anti-Renggang',
        desc: 'Frame dibersihkan dari sisa lem lama dan dipasang lem sealant baru standar pabrik agar cahaya tidak bocor di pinggir layar.',
      },
      {
        title: 'Garansi Toko Resmi s/d 30 Hari',
        desc: 'Setiap penggantian LCD dilengkapi nota garansi fisik & digital di Konter B-Cell Jl. Margo Santoso 2 RT.41, Sangatta.',
      },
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
    relatedLinks: [
      { page: 'service-iphone', label: 'Service iPhone Sangatta', desc: 'Layanan spesialis layar OLED & hardware iPhone.' },
      { page: 'service-android', label: 'Service HP Android Sangatta', desc: 'Perbaikan Samsung, Xiaomi, Oppo, Vivo, Infinix & Realme.' },
      { page: 'pricing', label: 'Konsultasi Estimasi Biaya', desc: 'Cek ketersediaan stok LCD & estimasi harga via WA.' },
    ],
  },

  'restorasi-hp': {
    id: 'restorasi-hp',
    badge: 'RESTORASI FULL HOUSING SANGATTA',
    h1: 'Restorasi HP Sangatta: Ganti Frame, Bezel & Backdoor Seperti Baru',
    subtitle:
      'Mesin HP lama masih lancar tapi bodi penyok, bezel lecet parah, tombol keras, atau backdoor kaca pecah? Segarkan tampilannya di Konter B-Cell Sangatta dengan penggantian full housing presisi — mesin, IMEI & data asli 100% tetap utuh.',
    waText:
      'Halo Teknisi B-Cell Sangatta, saya tertarik layanan Restorasi Full Housing (ganti frame & backdoor). Tipe HP & warna yang diinginkan:',
    heroImage: '/images/diagnostics/diag-camera.jpg',
    heroImageAlt: 'Restorasi full housing frame dan backdoor HP di Konter B-Cell Sangatta',
    supportedLabel: 'CAKUPAN RESTORASI FISIK',
    supportedModels: [
      'Ganti Backdoor Kaca / Tutup Belakang',
      'Ganti Frame Tengah / Tulang Bezel Bengkok',
      'Ganti Kaca Lensa Kamera Belakang',
      'Ganti Tombol Power & Volume',
      'Restorasi Full Housing iPhone & Android',
      'Opsi Sekalian Ganti Baterai Baru',
    ],
    issuesHeading: 'Kapan HP Anda Cocok untuk Layanan Restorasi?',
    issues: [
      {
        title: 'Frame / Tulang HP Bengkok atau Penyok Akibat Jatuh',
        detail:
          'Frame bengkok membuat LCD baru rawan pecah lagi dan terasa renggang. Penggantian tulang tengah membuat bodi kembali lurus, kokoh, dan presisi.',
        duration: '1 - 3 Jam (Ready / PO)',
      },
      {
        title: 'Backdoor Kaca Belakang Pecah & Tajam',
        detail:
          'Kaca belakang retak bisa melukai tangan dan memudahkan debu/air masuk ke mesin. Kami ganti dengan backdoor presisi rapi & lem rapat.',
        duration: '1 - 2 Jam (Ready / PO)',
      },
      {
        title: 'Bezel Korosi, Cat Mengelupas & Ingin Tampil Segar',
        detail:
          'Pemindahan seluruh komponen internal (motherboard, kamera, speaker, baterai, antena) secara teliti ke housing baru agar HP lama kembali enak dipandang.',
        duration: '1 - 3 Jam (Ready / PO)',
      },
      {
        title: 'Paket Restorasi Bodi + Baterai Baru',
        detail:
          'Sekali bongkar bisa sekaligus ganti baterai health 100% dan pembersihan debu internal speaker/kamera sehingga HP terasa segar luar-dalam.',
        duration: '1 - 3 Jam (Ready / PO)',
      },
    ],
    highlights: [
      {
        title: 'Mesin, IMEI & Data 100% Asli',
        desc: 'Bukan unit rekondisi — seluruh mesin dan data asli Anda dipindahkan utuh ke housing baru dengan alat kalibrasi antistatis.',
      },
      {
        title: 'Stok Populer Ready & Bisa PO Warna',
        desc: 'Untuk tipe populer bisa langsung dikerjakan; untuk warna atau seri khusus dapat dipesan (PO) terlebih dahulu agar hasil pas sesuai selera.',
      },
      {
        title: 'Quality Control Menyeluruh',
        desc: 'Setelah perakitan ulang, semua fungsi (sinyal, WiFi, kamera, pengisian daya, tombol, speaker) diuji normal sebelum diserahkan.',
      },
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
    relatedLinks: [
      { page: 'service-iphone', label: 'Service iPhone Sangatta', desc: 'Ganti backdoor kaca, LCD & baterai iPhone.' },
      { page: 'ganti-lcd', label: 'Ganti LCD HP Sangatta', desc: 'Sekalian ganti layar pecah agar tampilan mulus total.' },
      { page: 'pricing', label: 'Konsultasi Estimasi Biaya', desc: 'Kirim foto unit Anda via WA untuk cek stok housing & harga.' },
    ],
  },

  'service-android': {
    id: 'service-android',
    badge: 'SPESIALIS SERVICE HP ANDROID SANGATTA',
    h1: 'Service HP Android Sangatta: Samsung, Xiaomi, Oppo, Vivo & Infinix',
    subtitle:
      'Layanan perbaikan lengkap untuk semua merek smartphone Android di Jl. Margo Santoso 2 RT.41, Sangatta. Atasi layar pecah, baterai kembung, HP tidak bisa dicas, bootloop mentok logo, lupa pola, hingga mati total dengan cek awal gratis Rp 0.',
    waText:
      'Halo Teknisi B-Cell Sangatta, saya mau konsultasi service HP Android saya. Merk, tipe & keluhannya:',
    heroImage: '/images/diagnostics/diag-matot.jpg',
    heroImageAlt: 'Service HP Android Sangatta perbaikan mesin motherboard dan komponen di B-Cell',
    supportedLabel: 'MEREK ANDROID YANG DITANGANI',
    supportedModels: [
      'Samsung Galaxy (A / M / S / Tab Series)',
      'Xiaomi / Redmi / POCO Series',
      'Oppo (A Series / Reno / Find)',
      'Vivo (Y / V / T / iQOO Series)',
      'Realme & Narzo Series',
      'Infinix, Tecno & Itel Series',
    ],
    issuesHeading: 'Kendala HP Android yang Paling Sering Kami Selesaikan',
    issues: [
      {
        title: 'HP Tidak Bisa Dicas / Port Type-C Longgar',
        detail:
          'Solusi kabel charger harus digoyang baru mengisi, fast charging tidak aktif, atau muncul peringatan kelembapan. Pembersihan debu lubang cas gratis jika hanya tersumbat.',
        duration: 'Bisa Ditunggu',
      },
      {
        title: 'Ganti LCD AMOLED/IPS & Baterai Kembung',
        detail:
          'Penggantian layar pecah/bergaris dan baterai drop/kembung untuk Samsung, Xiaomi, Oppo, Vivo, Realme, dan Infinix dengan garansi toko hingga 30 hari.',
        duration: 'Bisa Ditunggu',
      },
      {
        title: 'HP Android Mati Total / Short IC Power & Cas',
        detail:
          'Analisa arus ampere dengan power supply secara transparan (cek awal gratis Rp 0) dan perbaikan micro-soldering IC Power, IC Cas, maupun CPU reballing.',
        duration: '1 - 3 Jam / Sesuai Kondisi',
      },
      {
        title: 'Bootloop Mentok Logo, Lemot & Lupa Pola/FRP',
        detail:
          'Install ulang firmware resmi pabrik, atasi gagal update sistem, dan buka sandi/kunci layar (wajib disertai bukti kepemilikan unit pribadi).',
        duration: 'Bisa Ditunggu',
      },
      {
        title: 'HP Android Kemasukan Air / Kehujanan',
        detail:
          'Dekontaminasi cairan & pembersihan korosi PCB. Kasus ringan bisa ditunggu; jika cairan sudah masuk ke area mesin/motherboard membutuhkan waktu lebih lama.',
        duration: 'Ringan: Ditunggu · Mesin: Lebih Lama',
      },
      {
        title: 'Kamera Buram, Speaker Kresek & Mic Mati',
        detail:
          'Penggantian modul kamera, kaca lensa belakang pecah, speaker suara pecah, atau mic telepon/WhatsApp tidak terdengar lawan bicara.',
        duration: 'Bisa Ditunggu',
      },
    ],
    highlights: [
      {
        title: 'Buka Setiap Hari 08.00 – 22.00 WITA',
        desc: 'Tetap melayani di hari Minggu & malam hari untuk memudahkan pekerja shift dan warga Sangatta Utara hingga Selatan.',
      },
      {
        title: 'Diagnosa Jujur di Hadapan Anda',
        desc: 'Jika kerusakan hanya fleksibel longgar atau konektor kotor, teknisi langsung sampaikan jujur tanpa mengada-ada kerusakan.',
      },
      {
        title: 'Cek Kerusakan Awal Rp 0 (Gratis)',
        desc: 'Biaya selalu disepakati di awal sebelum eksekusi. Tidak jadi servis pun HP dirakit kembali tanpa dipungut biaya.',
      },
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
    relatedLinks: [
      { page: 'ganti-lcd', label: 'Ganti LCD HP Sangatta', desc: 'Layanan khusus layar pecah, garis & touchscreen error.' },
      { page: 'sparepart-hp', label: 'Sparepart & Parts HP Sangatta', desc: 'Beli parts servis HP (LCD, baterai, fleksibel, konektor) eceran atau sekalian pasang.' },
      { page: 'restorasi-hp', label: 'Restorasi Full Housing', desc: 'Ganti frame bengkok & backdoor pecah jadi seperti baru.' },
    ],
  },
};
