export type WorkCategory = 'semua' | 'event' | 'teknologi' | 'kuliner';

export interface SkillItem {
  id: string;
  number: string;
  title: string;
  categoryLabel: string;
  summary: string;
  deliverables: string[];
  applicationContext: string;
}

export interface WorkItem {
  id: string;
  category: Exclude<WorkCategory, 'semua'>;
  categoryLabel: string;
  role: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  highlights: string[];
  imageUrl: string;
  imageAlt: string;
  fallbackLabel: string;
  featured?: boolean;
}

export const PROFILE = {
  name: 'Hany Mufyda Aristi',
  institution: 'Politeknik Negeri Jakarta',
  major: 'MICE (Meeting, Incentive, Convention, and Exhibition)',
  headlineRole: 'Mahasiswa MICE Politeknik Negeri Jakarta',
  heroIntro:
    'Memadukan ketepatan manajemen acara MICE, logika pemrograman terstruktur, dan komunikasi panggung yang profesional untuk menghadirkan proyek yang rapi dan berdampak.',
  portraitUrl: '/src/assets/images/hero_coquette_portrait_1795498559583.jpg',
  portraitAlt:
    'Potret Hany Mufyda Aristi mengenakan blus pink muda berpita dan kardigan biru muda di ruang kaca cerah bernuansa lembut',
  linkedinHandle: '@HanyMufydaAristi',
  linkedinUrl: 'https://www.linkedin.com/in/HanyMufydaAristi',
};

export const KEY_FACTS = [
  {
    label: 'Institusi Pendidikan',
    value: 'Politeknik Negeri Jakarta',
    sub: 'Program Studi MICE',
  },
  {
    label: 'Kompetensi Inti',
    value: '03 Pilar Keahlian',
    sub: 'Coding · Event · Public Speaking',
  },
  {
    label: 'Portofolio Karya',
    value: '03 Karya Pilihan',
    sub: 'Pameran Kopi · Aplikasi Quiz · Kue',
  },
  {
    label: 'Jejaring Profesional',
    value: '@HanyMufydaAristi',
    sub: 'Tersedia di LinkedIn',
  },
];

export const ABOUT_PARAGRAPHS = [
  'Saya Hany Mufyda Aristi, mahasiswa Program Studi MICE (Meeting, Incentive, Convention, and Exhibition) di Politeknik Negeri Jakarta. Pendidikan vokasi yang menekankan praktik langsung membentuk cara kerja saya agar selalu terstruktur, komunikatif, dan peka terhadap estetika serta pengalaman audiens.',
  'Di luar perencanaan acara dan tata kelola pameran, saya aktif mengembangkan kemampuan teknis di bidang coding untuk membangun aplikasi web interaktif serta mengasah keterampilan public speaking sebagai pembicara maupun pemandu acara. Di sisi kreatif kuliner, ketelitian dalam membuat kue turut melatih konsistensi rasa dan kelembutan tata saji visual.',
];

export const ABOUT_PRINCIPLES = [
  {
    title: 'Perencanaan Terukur',
    desc: 'Menyusun alur kerja, jadwal produksi, dan detail konsep acara secara runtut sebelum hari pelaksanaan.',
  },
  {
    title: 'Komunikasi Anggun',
    desc: 'Menjembatani kebutuhan tim, mitra, dan audiens dengan penyampaian yang hangat namun tetap tegas.',
  },
  {
    title: 'Sentuhan Detail',
    desc: 'Menjaga keharmonisan fungsi dan estetika dari konsep awal hingga hasil akhir, baik di panggung, kode, maupun dapur.',
  },
];

export const SKILLS: SkillItem[] = [
  {
    id: 'coding',
    number: '01',
    title: 'Coding',
    categoryLabel: 'Pengembangan Web & Logika Aplikasi',
    summary:
      'Membangun antarmuka web modern yang responsif di perangkat seluler maupun desktop dengan sentuhan visual yang rapi, lembut, dan mudah digunakan.',
    deliverables: [
      'Pengembangan antarmuka interaktif berbasis HTML, CSS, JavaScript, TypeScript, dan React',
      'Perancangan tata letak responsif (mobile-first) yang nyaman di berbagai ukuran layar',
      'Implementasi logika aplikasi client-side seperti sistem penilaian dan validasi kuis',
    ],
    applicationContext: 'Diaplikasikan langsung pada pembuatan Aplikasi Quiz Interaktif.',
  },
  {
    id: 'event-management',
    number: '02',
    title: 'Event Management',
    categoryLabel: 'Tata Kelola MICE & Produksi Pameran',
    summary:
      'Mengelola keseluruhan siklus acara—mulai dari perancangan konsep visual, tata letak ruang pameran, penjadwalan rundown, hingga koordinasi lapangan.',
    deliverables: [
      'Penyusunan konsep acara, alur pengunjung (crowd flow), dan dekorasi booth pameran',
      'Koordinasi lintas divisi, manajemen vendor, serta pengawasan ketepatan waktu acara',
      'Penyusunan proposal acara, anggaran produksi, dan evaluasi pasca-kegiatan',
    ],
    applicationContext: 'Diaplikasikan langsung pada penyelenggaraan Pameran Kopi.',
  },
  {
    id: 'public-speaking',
    number: '03',
    title: 'Public Speaking',
    categoryLabel: 'Komunikasi Panggung & Presentasi Acara',
    summary:
      'Menyampaikan gagasan secara terstruktur, tenang, dan memikat di hadapan audiens formal maupun komunitas dengan artikulasi bahasa yang jelas.',
    deliverables: [
      'Pemandu acara (Master of Ceremony) dan moderator diskusi pada kegiatan kampus maupun pameran',
      'Presentasi konsep acara dan pitching proposal kepada mitra serta juri',
      'Penyesuaian intonasi serta pembawaan diri sesuai karakter audiens dan suasana acara',
    ],
    applicationContext: 'Menunjang kelancaran koordinasi panggung dan presentasi proyek MICE.',
  },
];

export const WORKS: WorkItem[] = [
  {
    id: 'pameran-kopi',
    category: 'event',
    categoryLabel: 'Event & Pameran',
    role: 'Konseptor & Manajemen Acara',
    title: 'Membuat Pameran Kopi',
    shortDesc:
      'Merancang dan mengeksekusi pameran kopi spesialti bernuansa hangat dan estetik dengan tata letak booth yang tertata, alur pengunjung nyaman, serta sesi seduh manual.',
    fullDesc:
      'Proyek pameran kopi ini memadukan tata kelola acara MICE dengan pengalaman visual yang memikat pengunjung. Mulai dari pemetaan zona stan seduh bernuansa pastel yang bersih, penjadwalan demonstrasi barista, hingga manajemen alur antrean agar interaksi antara peracik kopi dan pengunjung terasa akrab dan berkesan.',
    highlights: [
      'Perancangan zonasi stan pameran, dekorasi estetik, dan sirkulasi pengunjung yang nyaman',
      'Penjadwalan sesi edukasi seduh kopi (manual brew) dan pencicipan rasa',
      'Koordinasi perlengkapan teknis, tata pencahayaan stan, dan kelengkapan logistik acara',
    ],
    imageUrl: '/src/assets/images/karya_pameran_kopi_pastel_1795498560424.jpg',
    imageAlt: 'Booth pameran kopi spesialti bergaya estetik dengan warna pink muda, biru muda, dan krem',
    fallbackLabel: 'Pameran Kopi',
    featured: true,
  },
  {
    id: 'aplikasi-quiz',
    category: 'teknologi',
    categoryLabel: 'Teknologi & Coding',
    role: 'Pengembang Web & UI',
    title: 'Membuat Aplikasi Quiz',
    shortDesc:
      'Membangun aplikasi kuis interaktif berbasis web dengan palet lembut, alur soal terstruktur, perhitungan skor otomatis, serta tampilan rapi di desktop dan ponsel.',
    fullDesc:
      'Aplikasi Quiz ini dirancang sebagai media evaluasi dan interaksi audiens yang ringan, cepat, dan menyenangkan secara visual. Seluruh logika pertanyaan, indikator progres, dan rekapitulasi skor berjalan deterministik melalui pemrograman terstruktur tanpa ketergantungan pada layanan AI eksternal.',
    highlights: [
      'Antarmuka pilihan ganda bernuansa lembut yang responsif dan nyaman di layar HP',
      'Sistem pelacakan progres pertanyaan dan kalkulasi nilai akhir secara instan',
      'Struktur kode modular yang memudahkan pembaruan bank soal dan kategori kuis',
    ],
    imageUrl: '/src/assets/images/karya_aplikasi_quiz_pastel_1795498560210.jpg',
    imageAlt: 'Laptop di meja krem menampilkan antarmuka aplikasi quiz berwarna pink muda dan biru muda',
    fallbackLabel: 'Aplikasi Quiz',
  },
  {
    id: 'membuat-kue',
    category: 'kuliner',
    categoryLabel: 'Kuliner & Pastri',
    role: 'Pembuat Kue & Penata Saji',
    title: 'Membuat Kue',
    shortDesc:
      'Menghasilkan kreasi kue bergaya coquette dengan dekorasi pita dan krim warna pink muda serta biru muda yang manis, lembut, dan presisi.',
    fullDesc:
      'Membuat kue adalah ruang ekspresi ketelitian dan kelembutan estetika. Setiap tahapan—mulai dari penimbangan bahan, pengendalian tekstur bolu, teknik piping buttercream klasik, hingga hiasan pita satin—menuntut kesabaran dan kepekaan visual yang selaras dengan standar penyajian hospitality.',
    highlights: [
      'Ketepatan rasio bahan dan teknik pengolahan untuk menjaga kelembutan tekstur kue',
      'Dekorasi buttercream bernuansa pink muda dan biru muda dengan detail pita yang rapi',
      'Penataan visual (plating) di atas piring porselen yang estetik untuk momen spesial',
    ],
    imageUrl: '/src/assets/images/karya_membuat_kue_pastel_1795498561740.jpg',
    imageAlt: 'Kue bergaya coquette dengan krim pink muda, biru muda, dan aksen pita di atas cake stand putih',
    fallbackLabel: 'Kreasi Kue',
  },
];
