import { ProgramItem, GalleryItem, FAQItem, TestimonialItem, SPMBStep, AgendaItem } from './types';
import mplsOpeningImg from './assets/images/mpls_opening_ceremony_1796176375669.jpg';
import harlahTorchImg from './assets/images/harlah_torch_parade_1796176375872.jpg';

export const SCHOOL_NAME = "TK PAUD Bintang Sembilan";
export const SCHOOL_TAGLINE = "Membentuk Generasi Cerdas, Kreatif & Berakhlak Mulia";
export const SCHOOL_SUBTITLE = "Pendidikan Anak Usia Dini yang mengintegrasikan Kurikulum Merdeka dengan pembiasaan adab Islami dan nilai-nilai luhur Ahlussunnah wal Jama'ah An-Nahdliyah (NU).";

export const PROGRAMS: ProgramItem[] = [
  {
    id: "prog-1",
    title: "Belajar Sambil Bermain",
    description: "Metode belajar interaktif dengan alat peraga edukatif untuk melatih motorik, kognitif, dan kreativitas anak secara natural.",
    detailText: "Mengadopsi pendekatan bermain terarah (guided play) dan pembelajaran berbasis proyek sederhana. Anak-anak diajak mengeksplorasi matematika awal, pengenalan huruf, sains sederhana, dan seni kriya lewat permainan menyenangkan yang menstimulus rasa ingin tahu mereka.",
    iconName: "Sparkles"
  },
  {
    id: "prog-2",
    title: "Pembiasaan Adab & Doa Harian",
    description: "Penanaman akhlak mulia sejak dini melalui pembiasaan doa harian, hafalan surat pendek, serta cinta tanah air.",
    detailText: "Fokus pada pembentukan karakter Islami Aswaja (Ahlussunnah wal Jama'ah). Program harian meliputi shalat dhuha berjamaah, hafalan juz amma (surat-surat pendek), doa harian, pembacaan shalawat nahdliyah, serta penanaman adab kesopanan menghormati orang tua dan menyayangi sesama.",
    iconName: "HeartHandshake"
  },
  {
    id: "prog-3",
    title: "Guru Berpengalaman & Penyayang",
    description: "Dididik oleh staf pengajar lulusan S1 PAUD yang penyabar, kreatif, dan berdedikasi tinggi terhadap perkembangan anak.",
    detailText: "Semua pendidik kami memiliki kualifikasi akademik yang relevan dan rutin mengikuti pelatihan metode pengajaran anak usia dini terkini. Kami mengedepankan pendekatan kasih sayang (parenting asuh) agar anak merasa aman dan dicintai selama proses belajar.",
    iconName: "Users"
  },
  {
    id: "prog-4",
    title: "Lingkungan Aman & Nyaman",
    description: "Ruang kelas yang ber-AC, taman bermain luar ruangan yang aman, serta pemantauan area demi keamanan optimal.",
    detailText: "Fasilitas kami dirancang ramah anak dengan sudut-sudut tumpul, ruang kelas bersih dan terang, aneka permainan luar ruangan (playground) bersertifikat aman, ruang laktasi, musholla anak, serta sistem keamanan terpantau yang memastikan kenyamanan belajar setiap hari.",
    iconName: "ShieldCheck"
  }
];

export const CORE_VALUES = [
  {
    title: "Tawasuth (Moderat)",
    description: "Membentuk pribadi anak yang seimbang, toleran, dan menghargai perbedaan di lingkungannya."
  },
  {
    title: "Tawazun (Harmonis)",
    description: "Penyelarasan perkembangan fisik, mental, kecerdasan intelektual, serta kecerdasan emosional spiritual anak."
  },
  {
    title: "I'tidal (Tegak Adil)",
    description: "Menanamkan rasa kebenaran, kejujuran, disiplin, dan tanggung jawab sejak usia keemasan."
  },
  {
    title: "Tasamuh (Toleran)",
    description: "Pembelajaran bersosialisasi yang rukun, saling menghargai teman, dan tidak membeda-bedakan latar belakang."
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Upacara Pembukaan MPLS",
    category: "mpls",
    imageUrl: mplsOpeningImg
  },
  {
    id: "gal-2",
    title: "Eksplorasi Sains Air & Minyak",
    category: "kegiatan_harian",
    imageUrl: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "gal-3",
    title: "Mewarnai Bersama & Pentas Seni",
    category: "acara_tahunan",
    imageUrl: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "gal-4",
    title: "Senam Ceria Pagi Hari",
    category: "kegiatan_harian",
    imageUrl: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "gal-5",
    title: "Pawai Obor Keliling Harlah",
    category: "acara_tahunan",
    imageUrl: harlahTorchImg
  },
  {
    id: "gal-6",
    title: "Hari Pertama Masuk Kelas MPLS",
    category: "mpls",
    imageUrl: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=800"
  }
];

export const SPMB_STEPS: SPMBStep[] = [
  {
    step: 1,
    title: "Pengisian Formulir",
    description: "Mengisi formulir pendaftaran secara online di situs ini atau datang langsung ke sekretariat TK Bintang Sembilan."
  },
  {
    step: 2,
    title: "Verifikasi Berkas",
    description: "Melengkapi dokumen pendukung: fotokopi Akta Kelahiran anak, Kartu Keluarga, pas foto 3x4 (2 lembar), dan fotokopi KTP orang tua."
  },
  {
    step: 3,
    title: "Observasi & Wawancara",
    description: "Pertemuan ramah-tamah guru dengan calon siswa untuk observasi tumbuh kembang awal, serta wawancara singkat dengan orang tua."
  },
  {
    step: 4,
    title: "Pengumuman & Daftar Ulang",
    description: "Pengumuman hasil observasi dikirim via WhatsApp/Email, dilanjutkan proses administrasi daftar ulang dan pengukuran seragam."
  }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "test-1",
    name: "Ibu Siti Aminah, S.Pd.",
    role: "Wali Murid Ananda Fatih (TK B)",
    text: "Alhamdulillah, perkembangan anak saya luar biasa sejak sekolah di sini. Di rumah, dia jadi rajin shalat, suka bershalawat sendiri, dan adab bicaranya sangat santun. Guru-gurunya sangat telaten dan penuh kasih sayang.",
    rating: 5,
    avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120"
  },
  {
    id: "test-2",
    name: "Bapak H. Ahmad Fauzi",
    role: "Wali Murid Ananda Aisyah (TK A)",
    text: "Kami sangat terkesan dengan penggabungan kurikulum bermain nasional dan nilai-nilai keagamaan Ahlussunnah wal Jama'ah. Anak kami tidak hanya aktif secara motorik tapi juga sudah hafal 10 surat pendek di semester pertama.",
    rating: 5,
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120"
  },
  {
    id: "test-3",
    name: "Ibu Lailatul Fitriyah",
    role: "Orang Tua Alumnus (Lulus 2025)",
    text: "TK Bintang Sembilan adalah pilihan terbaik. Saat anak saya masuk SD, dia sudah sangat mandiri, siap beradaptasi secara sosial, dan memiliki fondasi karakter moral Islami yang kuat. Terima kasih banyak para ustadzah!",
    rating: 5,
    avatarUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=120"
  }
];

export const FAQS: FAQItem[] = [
  {
    id: "faq-1",
    question: "Berapa usia minimal anak untuk mendaftar di TK/PAUD Bintang Sembilan?",
    answer: "Untuk tingkat PAUD (Kelompok Bermain/KB) minimal berusia 3 tahun. Sedangkan untuk TK Kelompok A berusia minimal 4 tahun, dan TK Kelompok B berusia minimal 5 tahun terhitung per Juli tahun ajaran berjalan."
  },
  {
    id: "faq-2",
    question: "Bagaimana pembagian hari dan jam operasional kegiatan belajar mengajar?",
    answer: "Pembelajaran berlangsung dari hari Senin sampai Jumat. Untuk PAUD/KB pukul 07.30 - 10.00 WIB. Untuk TK Kelompok A & B pukul 07.30 - 11.30 WIB. Hari Sabtu digunakan untuk ekstrakurikuler pilihan dan pembinaan khusus."
  },
  {
    id: "faq-3",
    question: "Apakah anak diajarkan membaca dan menulis (Calistung)?",
    answer: "Ya, namun disesuaikan dengan tahap tumbuh kembang anak. Calistung diajarkan secara integratif melalui permainan balok huruf, kartu bergambar, bernyanyi, dan motorik halus (mewarnai/menulis pasir), bukan dengan metode dril yang membebani mental anak."
  },
  {
    id: "faq-4",
    question: "Apa saja kegiatan keagamaan Aswaja/NU yang dibiasakan kepada siswa?",
    answer: "Kegiatan rutin kami meliputi shalat dhuha berjamaah di musholla sekolah, pembacaan shalawat nahdliyah dan thibil qulub, pengenalan kisah keteladanan para Nabi dan Wali Songo, serta pembiasaan bersalaman takzim kepada bapak/ibu guru."
  },
  {
    id: "faq-5",
    question: "Bagaimana rincian biaya pendaftaran dan apakah bisa diangsur?",
    answer: "Biaya pendaftaran awal meliputi uang pangkal/yayasan, seragam (4 set), modul pembelajaran 1 tahun, dan asuransi sekolah. Rincian biaya transparan kami jelaskan di bagian SPMB sekolah. Kami juga menyediakan kebijakan subsidi silang dan opsi angsuran bagi keluarga yang berhak."
  }
];

export const AGENDA_KEGIATAN: AgendaItem[] = [
  {
    id: "ag-1",
    title: "Peringatan Hari Lahir (Harlah) NU Ke-103",
    date: "31 Januari 2026",
    time: "08.00 - 11.00 WIB",
    location: "Aula Serbaguna Yayasan Bintang Sembilan"
  },
  {
    id: "ag-2",
    title: "Manasik Haji Cilik Se-Kabupaten",
    date: "14 Februari 2026",
    time: "07.30 - selesai",
    location: "Alun-Alun Kota"
  },
  {
    id: "ag-3",
    title: "Panggung Gembira Akhir Tahun & Khatmil Qur'an",
    date: "18 Juni 2026",
    time: "08.00 - selesai",
    location: "Halaman Utama TK Bintang Sembilan"
  }
];
