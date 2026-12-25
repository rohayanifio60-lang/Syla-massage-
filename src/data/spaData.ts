import type {
  ArrivalPreference,
  JakartaRegion,
  MassageService,
  RegionalArticle,
  VenueType,
} from '../types/spa';

export const BRAND_NAME = 'Syla Massage Home Spa';
export const BRAND_SHORT = 'Syla Massage';
export const WHATSAPP_DISPLAY = '081401610376';
export const WHATSAPP_E164 = '6281401610376';
export const SERVICE_HOURS_LABEL = 'Buka Setiap Hari · 24 Jam';

export const HERO_IMAGE_URL = './src/assets/images/syla_hero_spa_1798233368790.jpg';

export const JAKARTA_REGIONS: JakartaRegion[] = [
  'Jakarta Pusat',
  'Jakarta Selatan',
  'Jakarta Timur',
  'Jakarta Utara',
  'Jakarta Barat',
];

export const VENUE_TYPES: VenueType[] = ['Rumah', 'Apartemen', 'Hotel'];

export const ARRIVAL_OPTIONS: ArrivalPreference[] = [
  'Secepatnya',
  'Malam Ini',
  'Besok',
  'Jadwal Khusus',
];

export const MASSAGE_SERVICES: MassageService[] = [
  {
    id: 'body-massage',
    code: '01',
    name: 'Body Massage',
    shortLabel: 'Body Massage',
    summary:
      'Pijat relaksasi seluruh tubuh dengan tekanan terukur untuk meredakan pegal, ketegangan otot, dan rasa lelah setelah beraktivitas.',
    description:
      'Body Massage dari Syla Massage Home Spa memadukan teknik pijat tradisional Indonesia dengan aromaterapi lembut yang menenangkan sistem saraf. Terapis menyesuaikan intensitas tekanan dari lembut hingga sedang agar sirkulasi tubuh kembali lancar tanpa rasa nyeri berlebih.',
    benefits: [
      'Membantu mengurangi rasa kaku di area leher, bahu, punggung, dan kaki',
      'Meningkatkan kualitas istirahat malam agar tubuh terasa lebih segar',
      'Menggunakan minyak aromaterapi hangat yang nyaman dan tidak lengket di kulit',
    ],
    sessionFlow: [
      'Konsultasi singkat fokus area pegal dan preferensi tekanan pijat',
      'Pijat relaksasi menyeluruh dari punggung, tangan, kaki, hingga bahu dan kepala',
      'Pendinginan lembut menggunakan handuk bersih dan aromaterapi penutup',
    ],
    bestFor: 'Pekerja kantoran, pelancong hotel, maupun istirahat rutin di rumah.',
    imageUrl: './src/assets/images/service_body_massage_1798233368939.jpg',
    imageAlt: 'Minyak aromaterapi hijau, batu basalt hangat, handuk putih, dan bunga kamboja untuk layanan Body Massage',
  },
  {
    id: 'body-massage-scrub',
    code: '02',
    name: 'Body Massage Scrub',
    shortLabel: 'Massage Scrub',
    summary:
      'Perpaduan pijat relaksasi tubuh dan lulur herbal alami untuk mengangkat sel kulit mati sekaligus menyegarkan tampilan kulit.',
    description:
      'Dirancang untuk mengembalikan vitalitas tubuh dan kebersihan kulit secara menyeluruh. Sesi dimulai dengan pijat relaksasi agar otot mengendur, kemudian dilanjutkan aplikasi scrub herbal bertekstur halus yang membantu kulit terasa lebih lembut, bersih, dan harum alami.',
    benefits: [
      'Mengangkat kotoran dan sel kulit mati dengan butiran scrub lembut yang ramah kulit',
      'Membantu kulit terasa lebih halus, lembap, dan tampak segar merata',
      'Menghadirkan pengalaman spa menyeluruh langsung di kenyamanan rumah Anda',
    ],
    sessionFlow: [
      'Sesi pemanasan otot dengan Body Massage aromaterapi menyeluruh',
      'Aplikasi dan pemijatan lembut lulur herbal di seluruh permukaan tubuh',
      'Pembersihan akhir hingga kulit terasa bersih, halus, dan tenang',
    ],
    bestFor: 'Perawatan akhir pekan, persiapan acara penting, atau relaksasi mendalam.',
    imageUrl: './src/assets/images/service_body_scrub_1798233370305.jpg',
    imageAlt: 'Mangkuk keramik berisi lulur herbal alami dengan serai segar dan handuk putih untuk layanan Body Massage Scrub',
  },
  {
    id: 'massage-vitality',
    code: '03',
    name: 'Massage Vitality',
    shortLabel: 'Vitality',
    summary:
      'Terapi pijat kebugaran dengan fokus titik refleksi dan otot inti guna memulihkan stamina, energi, serta kelenturan tubuh.',
    description:
      'Massage Vitality dirancang khusus bagi Anda yang membutuhkan pemulihan energi setelah jadwal padat, perjalanan jauh, atau aktivitas fisik tinggi. Teknik tekanan terarah pada titik-titik kelelahan dipadukan dengan peregangan ringan untuk mengembalikan kebugaran tubuh secara optimal.',
    benefits: [
      'Membantu memulihkan tenaga dan kesegaran tubuh yang terkuras aktivitas',
      'Fokus pada titik ketegangan utama di pinggang, punggung bawah, dan tungkai',
      'Mendukung rasa rileks sekaligus meningkatkan fokus untuk aktivitas esok hari',
    ],
    sessionFlow: [
      'Peregangan ringan dan pemetaan area tubuh yang paling terasa lelah',
      'Pijat terarah dengan ritme bertenaga namun tetap aman dan nyaman',
      'Penutup relaksasi pernapasan dan pemijatan ringan area kepala serta leher',
    ],
    bestFor: 'Eksekutif sibuk, aktivitas olahraga tinggi, dan pemulihan stamina 24 jam.',
    imageUrl: './src/assets/images/service_vitality_massage_1798233371176.jpg',
    imageAlt: 'Kompres herbal hangat, teh pandan mengepul, batu sungai, dan minyak esensial untuk Massage Vitality',
  },
  {
    id: 'massage-body-to-body',
    code: '04',
    name: 'Massage Body to Body',
    shortLabel: 'Body to Body',
    summary:
      'Layanan relaksasi privat dengan sentuhan hangat menyeluruh dan suasana tenang untuk kenyamanan istirahat maksimal di lokasi Anda.',
    description:
      'Massage Body to Body menghadirkan pengalaman relaksasi eksklusif dan tenang langsung di privasi rumah, apartemen, atau kamar hotel Anda di seluruh wilayah Jakarta. Menggunakan minyak hangat berkualitas dengan ritme pijat yang mengalir lembut, sesi ini difokuskan pada ketenangan pikiran dan pelepasan stres.',
    benefits: [
      'Privasi penuh karena seluruh sesi berlangsung nyaman di ruangan pilihan Anda',
      'Ritme relaksasi halus dengan minyak hangat untuk melepaskan kepenatan mental',
      'Tersedia pemesanan fleksibel 24 jam langsung bersama admin resmi via WhatsApp',
    ],
    sessionFlow: [
      'Penyiapan perlengkapan higienis dan aromaterapi sesuai preferensi ruangan',
      'Sesi relaksasi mengalir menyeluruh dengan minyak hangat beraroma lembut',
      'Waktu istirahat tenang agar efek relaksasi bertahan lebih lama',
    ],
    bestFor: 'Tamu hotel, penghuni apartemen, dan pencari ketenangan privat di malam hari.',
    imageUrl: './src/assets/images/service_body_to_body_1798233370829.jpg',
    imageAlt: 'Ruang spa privat berlighting hangat dengan tempat tidur linen putih dan bunga melati untuk Massage Body to Body',
  },
];

export const REGIONAL_ARTICLES: RegionalArticle[] = [
  {
    id: 'massage-jakarta-pusat',
    region: 'Jakarta Pusat',
    shortRegion: 'Pusat',
    title: 'Massage Jakarta Pusat 24 Jam Terpercaya untuk Rumah, Hotel & Apartemen',
    excerpt:
      'Solusi relaksasi cepat dan higienis di jantung ibu kota. Melayani Menteng, Sudirman, Thamrin, Kemayoran, Tanah Abang, dan sekitarnya selama 24 jam penuh.',
    readTime: '3 menit baca',
    publishedLabel: 'Panduan Wilayah',
    subDistricts: ['Menteng', 'Sudirman', 'Thamrin', 'Kemayoran', 'Tanah Abang', 'Senen', 'Cempaka Putih', 'Cikini'],
    paragraphs: [
      'Aktivitas bisnis, rapat maraton, dan padatnya mobilitas di Jakarta Pusat sering kali meninggalkan rasa pegal yang menumpuk hingga larut malam. Syla Massage Home Spa hadir sebagai layanan massage panggilan Jakarta Pusat 24 jam yang memudahkan Anda menikmati relaksasi berkualitas tanpa harus kembali bermacet-macetan di jalan.',
      'Terapis profesional kami siap menjangkau hunian pribadi di Menteng dan Cempaka Putih, apartemen di kawasan Kemayoran dan Senen, hingga kamar hotel di sepanjang koridor Sudirman, Thamrin, dan Tanah Abang. Setiap perlengkapan dibawa dalam kondisi bersih dan rapi agar pengalaman spa Anda terasa aman serta higienis.',
      'Anda dapat memilih layanan Body Massage untuk meredakan pegal harian, Body Massage Scrub untuk menyegarkan kulit, Massage Vitality untuk memulihkan stamina, maupun Massage Body to Body untuk kenyamanan relaksasi privat. Informasi ketersediaan terapis dan detail pemesanan dapat ditanyakan langsung melalui WhatsApp resmi 081401610376.',
    ],
    localTip:
      'Untuk pemesanan di area hotel Sudirman atau Thamrin pada jam pulang kerja, cantumkan nama hotel dan perkiraan waktu istirahat agar terapis dapat segera disesuaikan.',
    recommendedServices: ['body-massage', 'massage-vitality', 'massage-body-to-body'],
    coverAccent: 'from-[#14533D] to-[#1D6B50]',
    heroImageUrl: './src/assets/images/syla_hero_spa_1798233368790.jpg',
  },
  {
    id: 'massage-jakarta-selatan',
    region: 'Jakarta Selatan',
    shortRegion: 'Selatan',
    title: 'Home Spa & Massage Jakarta Selatan 24 Jam dengan Terapis Profesional',
    excerpt:
      'Nikmati suasana home spa tenang di Kemang, Pondok Indah, Senopati, Kuningan, Tebet, hingga Kebayoran Baru tanpa keluar rumah.',
    readTime: '3 menit baca',
    publishedLabel: 'Panduan Wilayah',
    subDistricts: ['Kemang', 'Senopati', 'Pondok Indah', 'Kuningan', 'Tebet', 'Kebayoran Baru', 'SCBD', 'Cilandak'],
    paragraphs: [
      'Kawasan Jakarta Selatan dikenal dengan gaya hidup dinamis, baik di pusat perkantoran SCBD dan Kuningan maupun lingkungan hunian nyaman di Kemang, Pondok Indah, dan Cilandak. Ketika tubuh mulai lelah, layanan massage Jakarta Selatan 24 jam dari Syla Massage Home Spa menjadi pilihan praktis untuk mengembalikan keseimbangan tubuh.',
      'Seluruh sesi pijat dilakukan oleh terapis terlatih yang mengutamakan kesopanan, kebersihan, dan kenyamanan privasi Anda. Anda tidak perlu mencari tempat parkir atau menunggu antrean spa di akhir pekan karena ruang istirahat di rumah atau apartemen Anda dapat langsung berubah menjadi tempat relaksasi yang tenang.',
      'Pilihan perawatan lengkap mulai dari Body Massage, Body Massage Scrub, Massage Vitality, hingga Massage Body to Body tersedia siang dan malam. Hubungi langsung nomor WhatsApp 081401610376 untuk konsultasi kebutuhan layanan dan jadwal kedatangan terapis di wilayah Jakarta Selatan.',
    ],
    localTip:
      'Sesi sore menjelang malam di area Tebet, Kemang, atau Kuningan sangat diminati untuk melepas ketegangan setelah jadwal padat di kawasan perkantoran.',
    recommendedServices: ['body-massage-scrub', 'body-massage', 'massage-body-to-body'],
    coverAccent: 'from-[#1A4D3E] to-[#2B6E59]',
    heroImageUrl: './src/assets/images/service_body_scrub_1798233370305.jpg',
  },
  {
    id: 'massage-jakarta-timur',
    region: 'Jakarta Timur',
    shortRegion: 'Timur',
    title: 'Layanan Massage Jakarta Timur 24 Jam Nyaman Langsung ke Lokasi Anda',
    excerpt:
      'Terapis berpengalaman siap datang ke Rawamangun, Duren Sawit, Jatinegara, Pulogadung, Cakung, hingga Cibubur sepanjang hari dan malam.',
    readTime: '3 menit baca',
    publishedLabel: 'Panduan Wilayah',
    subDistricts: ['Rawamangun', 'Duren Sawit', 'Jatinegara', 'Pulogadung', 'Cakung', 'Cibubur', 'Matraman', 'Kramat Jati'],
    paragraphs: [
      'Jarak perjalanan yang panjang dan padatnya lalu lintas di jalur Jakarta Timur sering membuat tubuh cepat lelah saat tiba di rumah. Syla Massage Home Spa menyediakan layanan massage Jakarta Timur 24 jam terpercaya sehingga Anda maupun keluarga dapat beristirahat lebih nyaman tanpa perlu bepergian lagi.',
      'Cakupan layanan kami meliputi kawasan perumahan Rawamangun, Duren Sawit, dan Cibubur hingga area apartemen dan hotel di sekitar Jatinegara, Pulogadung, Matraman, serta Kramat Jati. Setiap terapis membawa perlengkapan aromaterapi standar spa yang bersih dan siap digunakan.',
      'Baik Anda menginginkan relaksasi otot ringan melalui Body Massage, pemulihan tenaga dengan Massage Vitality, maupun perawatan lulur lewat Body Massage Scrub, seluruh pemesanan dilakukan praktis lewat WhatsApp 081401610376 tanpa proses yang rumit.',
    ],
    localTip:
      'Sediakan ruangan dengan sirkulasi udara sejuk dan pencahayaan lembut sebelum terapis tiba agar efek relaksasi dapat terasa maksimal sejak menit pertama.',
    recommendedServices: ['body-massage', 'body-massage-scrub', 'massage-vitality'],
    coverAccent: 'from-[#15483A] to-[#246350]',
    heroImageUrl: './src/assets/images/service_body_massage_1798233368939.jpg',
  },
  {
    id: 'massage-jakarta-utara',
    region: 'Jakarta Utara',
    shortRegion: 'Utara',
    title: 'Massage & Home Spa Jakarta Utara 24 Jam untuk Hunian & Hotel Pesisir',
    excerpt:
      'Layanan pijat panggilan profesional melayani PIK, Kelapa Gading, Sunter, Pluit, Ancol, dan Tanjung Priok dengan respon cepat 24 jam.',
    readTime: '3 menit baca',
    publishedLabel: 'Panduan Wilayah',
    subDistricts: ['Kelapa Gading', 'PIK', 'Pluit', 'Sunter', 'Ancol', 'Tanjung Priok', 'Pantai Mutiara', 'Pademangan'],
    paragraphs: [
      'Baik Anda tinggal di kawasan hunian Kelapa Gading, Pluit, dan Pantai Indah Kapuk (PIK), maupun sedang menginap di hotel sekitar Ancol dan Sunter, kebutuhan akan istirahat berkualitas tidak selalu menunggu jam operasional spa pusat perbelanjaan. Syla Massage Home Spa hadir melayani massage Jakarta Utara 24 jam penuh.',
      'Terapis profesional kami memahami pentingnya standar kebersihan, ketepatan waktu, dan sikap pelayanan yang ramah. Seluruh layanan dijalankan secara privat agar Anda bisa benar-benar rileks setelah seharian beraktivitas atau bepergian di kawasan utara ibu kota.',
      'Pilih layanan favorit Anda seperti Massage Vitality untuk kebugaran tubuh, Body Massage untuk mengurangi ketegangan otot, atau Massage Body to Body untuk pengalaman relaksasi eksklusif. Langsung kirim pesan WhatsApp ke 081401610376 untuk booking terapis sesuai lokasi Anda di Jakarta Utara.',
    ],
    localTip:
      'Untuk kawasan PIK dan Kelapa Gading, sampaikan informasi akses klaster atau tower apartemen melalui WhatsApp agar kedatangan terapis berjalan lebih lancar.',
    recommendedServices: ['massage-vitality', 'massage-body-to-body', 'body-massage'],
    coverAccent: 'from-[#104538] to-[#1E6050]',
    heroImageUrl: './src/assets/images/service_vitality_massage_1798233371176.jpg',
  },
  {
    id: 'massage-jakarta-barat',
    region: 'Jakarta Barat',
    shortRegion: 'Barat',
    title: 'Home Spa Jakarta Barat 24 Jam Privat, Higienis & Terapis Profesional',
    excerpt:
      'Hadirkan kenyamanan spa berstandar tinggi ke Puri Indah, Kebon Jeruk, Tanjung Duren, Grogol, Slipi, hingga Kalideres kapan pun dibutuhkan.',
    readTime: '3 menit baca',
    publishedLabel: 'Panduan Wilayah',
    subDistricts: ['Puri Indah', 'Kebon Jeruk', 'Tanjung Duren', 'Grogol', 'Slipi', 'Kalideres', 'Cengkareng', 'Palmerah'],
    paragraphs: [
      'Menghabiskan waktu berjam-jam di jalan atau bekerja lembur di kawasan Jakarta Barat kerap membuat bahu terasa kaku dan kualitas tidur terganggu. Dengan layanan massage Jakarta Barat 24 jam dari Syla Massage Home Spa, Anda dapat menikmati pijat relaksasi profesional kapan saja langsung di tempat istirahat Anda.',
      'Kami melayani berbagai kawasan strategis mulai dari Puri Indah, Kebon Jeruk, Tanjung Duren, Grogol, Slipi, Palmerah, hingga Cengkareng dan Kalideres. Setiap terapis telah melalui seleksi dan pelatihan untuk memastikan sentuhan pijat terasa nyaman, proporsional, dan menjaga etika profesional.',
      'Tersedia empat layanan unggulan: Body Massage, Body Massage Scrub, Massage Vitality, dan Massage Body to Body. Untuk mengetahui informasi lengkap layanan serta ketersediaan terapis saat ini, cukup hubungi WhatsApp resmi kami di 081401610376.',
    ],
    localTip:
      'Waktu malam di atas jam delapan cocok untuk memilih sesi relaksasi yang dipadukan aromaterapi hangat agar tubuh lebih siap memasuki waktu tidur nyenyak.',
    recommendedServices: ['body-massage', 'massage-body-to-body', 'body-massage-scrub'],
    coverAccent: 'from-[#164A3B] to-[#286855]',
    heroImageUrl: './src/assets/images/service_body_to_body_1798233370829.jpg',
  },
];

export const TRUST_PILLARS = [
  {
    index: '01',
    title: 'Layanan Aktif 24 Jam',
    description: 'Siap menerima pemesanan pagi, siang, sore, hingga larut malam di seluruh wilayah DKI Jakarta.',
  },
  {
    index: '02',
    title: 'Terapis Profesional & Rapi',
    description: 'Terlatih menguasai teknik pijat relaksasi, lulur herbal, dan pemulihan kebugaran dengan standar pelayanan sopan.',
  },
  {
    index: '03',
    title: 'Langsung ke Lokasi Anda',
    description: 'Melayani kunjungan ke rumah pribadi, apartemen, maupun hotel di Jakarta Pusat, Selatan, Timur, Utara, dan Barat.',
  },
  {
    index: '04',
    title: 'Booking Cepat via WhatsApp',
    description: 'Konsultasi layanan dan konfirmasi jadwal terapis langsung bersama admin resmi tanpa perantara.',
  },
];

export const BOOKING_STEPS = [
  {
    step: '01',
    title: 'Pilih Layanan & Wilayah',
    description: 'Tentukan jenis pijat favorit Anda serta lokasi Jakarta Pusat, Selatan, Timur, Utara, atau Barat.',
  },
  {
    step: '02',
    title: 'Kirim Pesan WhatsApp',
    description: 'Tekan tombol WhatsApp resmi untuk terhubung langsung ke admin Syla Massage Home Spa (081401610376).',
  },
  {
    step: '03',
    title: 'Terapis Menuju Lokasi',
    description: 'Setelah jadwal dikonfirmasi, terapis profesional segera datang membawa perlengkapan spa yang higienis.',
  },
];
