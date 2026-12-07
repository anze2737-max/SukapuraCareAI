import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Sun,
  Moon,
  Send,
  Copy,
  Check,
  ThumbsUp,
  ThumbsDown,
  RotateCcw,
  ChevronDown,
  ChevronRight,
  Heart,
  Users,
  Home,
  GraduationCap,
  Brain,
  BookOpen,
  PhoneCall,
  Lock,
  LogOut,
  BarChart3,
  Bot,
  Palette,
  FileText,
  Image as ImageIcon,
  Plus,
  Trash2,
  Upload,
  CheckCircle2,
  Menu,
  X,
  ArrowRight,
  ShieldAlert,
  Eye,
  Server
} from 'lucide-react';

// ============================================================================
// 1. DEFAULT DATA, CONSTANTS & SAFETY CONFIGURATION
// ============================================================================

const CRISIS_KEYWORDS = [
  'bunuh diri',
  'mengakhiri hidup',
  'ingin mati',
  'pengen mati',
  'menyakiti diri',
  'melukai diri',
  'self harm',
  'sayat tangan',
  'kekerasan',
  'dipukuli',
  'dilecehkan',
  'pemerkosaan',
  'darurat',
  'overdosis'
];

const TOPIC_CATEGORIES = [
  {
    id: 'pribadi',
    label: 'Cerita Pribadi',
    desc: 'Ruang lega untuk bercerita tentang perasaan, keresahan, atau hal yang belum sempat terucap.',
    icon: Heart,
    color: '#007AFF'
  },
  {
    id: 'mental',
    label: 'Kesehatan Mental',
    desc: 'Mengelola stres sekolah, overthinking, burnout, dan menjaga keseimbangan emosi sehari-hari.',
    icon: Brain,
    color: '#5AC8FA'
  },
  {
    id: 'pendidikan',
    label: 'Pendidikan & Karier',
    desc: 'Diskusi pilihan jurusan kuliah, persiapan kerja, minat bakat, dan rencana masa depan remaja.',
    icon: GraduationCap,
    color: '#34C759'
  },
  {
    id: 'pertemanan',
    label: 'Pertemanan',
    desc: 'Menghadapi dinamika sirkel, tekanan teman sebaya, komunikasi asertif, dan batas sehat.',
    icon: Users,
    color: '#FF9500'
  },
  {
    id: 'keluarga',
    label: 'Keluarga',
    desc: 'Menjembatani perbedaan pendapat dengan orang tua dan membangun komunikasi hangat di rumah.',
    icon: Home,
    color: '#5856D6'
  },
  {
    id: 'genre',
    label: 'GenRe & TRIAD KRR',
    desc: 'Edukasi terverifikasi seputar kesehatan reproduksi remaja, pencegahan NAPZA, HIV/AIDS, dan PUP.',
    icon: BookOpen,
    color: '#007AFF'
  }
];

const INITIAL_CMS = {
  appName: 'Sukapura Care AI',
  tagline: 'Ruang aman untuk bercerita, bertumbuh, dan merencanakan masa depan.',
  heroHeadline: 'Kamu nggak harus menghadapi semuanya sendirian.',
  heroSubheadline:
    'Cerita, cari perspektif, dan temukan langkah kecil bersama SUKA â€” teman diskusi remaja Kabupaten Tasikmalaya.',
  aboutTitle: 'Apa itu Sukapura Care AI?',
  aboutDescription:
    'Sukapura Care AI adalah inisiatif digital dari Sukapura Youth Forum untuk remaja Kabupaten Tasikmalaya. Platform ini hadir sebagai pertolongan pertama emosional dan pusat literasi Generasi Berencana (GenRe) yang aman, anonim, dan mudah diakses kapan saja.',
  sukaIntroTitle: 'Kenalan sama SUKA',
  sukaIntroDesc:
    'SUKA (Sahabat Ungkap Kisah Anak Muda) dirancang untuk mendengarkan tanpa menghakimi. Bukan pengganti psikolog atau dokter, tapi teman ngobrol yang membantu kamu mengurai pikiran kusut dan menemukan informasi GenRe yang tepercaya.',
  footerText: 'Inisiasi Sukapura Youth Forum â€¢ Kabupaten Tasikmalaya, Jawa Barat'
};

const INITIAL_BOT_CONFIG = {
  name: 'SUKA',
  fullName: 'Sahabat Ungkap Kisah Anak Muda',
  greeting:
    'Hai, aku SUKA! Senang kamu mampir. Di sini kamu boleh cerita tentang apa pun yang sedang kamu pikirkan. Nggak harus langsung rapi, nggak harus tahu harus mulai dari mana. Aku bisa menemani kamu memahami situasi, mencari informasi, atau sekadar mendengarkan. Mau mulai dari mana hari ini?',
  quickReplies: [
    'Aku mau cerita',
    'Lagi bingung',
    'Butuh informasi GenRe',
    'Mau konsultasi',
    'Belum tahu harus mulai dari mana'
  ],
  systemPrompt:
    'Kamu adalah SUKA (Sahabat Ungkap Kisah Anak Muda), asisten pendamping remaja dari Sukapura Youth Forum Kabupaten Tasikmalaya. Gunakan bahasa Indonesia remaja yang hangat, suportif, santai, setara, tidak menggurui, dan tidak kaku seperti robot customer service. Dilarang memakai frasa "Sebagai AI", "Saya memahami permasalahan Anda", atau panggilan "bestie/sayang". Selalu jaga keamanan remaja, dorong langkah kecil yang sehat, dan rujuk materi GenRe BKKBN/Kemendukbangga yang terverifikasi bila relevan.'
};

const INITIAL_KNOWLEDGE_BASE = [
  {
    id: 'kb-1',
    title: 'TRIAD KRR (Kesehatan Reproduksi Remaja)',
    category: 'GenRe & KRR',
    status: 'Terverifikasi',
    summary:
      'Tiga risiko utama yang perlu dihindari remaja: Seksualitas berisiko, penyalahgunaan NAPZA, serta penularan HIV dan AIDS melalui edukasi life skills dan pergaulan sehat.',
    keywords: ['triad', 'krr', 'reproduksi', 'seksualitas', 'napza', 'hiv', 'aids', 'genre']
  },
  {
    id: 'kb-2',
    title: 'Pendewasaan Usia Perkawinan (PUP)',
    category: 'GenRe & KRR',
    status: 'Terverifikasi',
    summary:
      'Program Kemendukbangga/BKKBN yang menganjurkan usia ideal menikah minimal 21 tahun bagi perempuan dan 25 tahun bagi laki-laki agar siap secara fisik, mental, ekonomi, dan pendidikan.',
    keywords: ['nikah', 'perkawinan', 'pup', 'usia ideal', 'menikah muda', 'masa depan']
  },
  {
    id: 'kb-3',
    title: 'Pertolongan Pertama Saat Overthinking & Stres',
    category: 'Kesehatan Mental',
    status: 'Terverifikasi',
    summary:
      'Teknik grounding 5-4-3-2-1 dan pernapasan kotak (box breathing 4 detik) membantu menenangkan sistem saraf saat pikiran terasa penuh sebelum mengambil keputusan.',
    keywords: ['stres', 'cemas', 'overthinking', 'panik', 'capek', 'burnout', 'tenang']
  },
  {
    id: 'kb-4',
    title: 'Komunikasi Asertif dengan Orang Tua',
    category: 'Keluarga',
    status: 'Terverifikasi',
    summary:
      'Gunakan pola "I-Message" (Aku merasa... ketika... dan aku berharap...) untuk menyampaikan pendapat tanpa memicu konflik atau terkesan melawan orang tua.',
    keywords: ['orang tua', 'ortu', 'keluarga', 'rumah', 'dimarahi', 'komunikasi']
  }
];

const FAQ_ITEMS = [
  {
    q: 'Apakah ceritaku di Sukapura Care AI aman dan rahasia?',
    a: 'Aman. Kamu tidak perlu mengisi nama asli, nomor telepon, atau alamat untuk mengobrol dengan SUKA. Percakapan berlangsung privat pada perangkatmu dan admin hanya melihat statistik jumlah topik secara umum tanpa isi curhat pribadi.'
  },
  {
    q: 'Apakah SUKA bisa menggantikan psikolog atau dokter?',
    a: 'Tidak. SUKA adalah teman diskusi interaktif untuk membantu kamu mengurai pikiran dan memberi informasi edukasi GenRe. Jika kamu membutuhkan penanganan klinis atau darurat, SUKA akan langsung mengarahkanmu ke tenaga profesional.'
  },
  {
    q: 'Apa saja topik yang bisa didiskusikan bersama SUKA?',
    a: 'Mulai dari curhat pribadi, masalah pertemanan, komunikasi dengan orang tua, kebingungan memilih jurusan kuliah/karier, mengelola stres sekolah, hingga informasi program GenRe & TRIAD KRR.'
  },
  {
    q: 'Siapa pengelola Sukapura Care AI?',
    a: 'Sukapura Care AI diinisiasi oleh Sukapura Youth Forum sebagai ruang tumbuh digital bagi remaja di Kabupaten Tasikmalaya.'
  }
];

const THEME_PRESETS = [
  {
    id: 'sukapura-blue',
    name: 'Sukapura Blue (Default)',
    primary: '#007AFF',
    deepNavy: '#0A2540',
    lightBlue: '#EAF4FF',
    softBlue: '#D6E9FF',
    skyBlue: '#5AC8FA',
    bgLight: '#F5F9FF',
    surfaceLight: '#FFFFFF',
    bgDark: '#071322',
    surfaceDark: '#0F223A'
  },
  {
    id: 'ocean-calm',
    name: 'Tasik Ocean Calm',
    primary: '#0284C7',
    deepNavy: '#082F49',
    lightBlue: '#E0F2FE',
    softBlue: '#BAE6FD',
    skyBlue: '#38BDF8',
    bgLight: '#F0F9FF',
    surfaceLight: '#FFFFFF',
    bgDark: '#061A29',
    surfaceDark: '#0D293E'
  },
  {
    id: 'sky-breeze',
    name: 'Galunggung Sky',
    primary: '#2563EB',
    deepNavy: '#1E1B4B',
    lightBlue: '#EFF6FF',
    softBlue: '#DBEAFE',
    skyBlue: '#60A5FA',
    bgLight: '#F8FAFC',
    surfaceLight: '#FFFFFF',
    bgDark: '#090D1F',
    surfaceDark: '#121936'
  },
  {
    id: 'emerald-hope',
    name: 'Priangan Meadow',
    primary: '#0D9488',
    deepNavy: '#042F2E',
    lightBlue: '#CCFBF1',
    softBlue: '#99F6E4',
    skyBlue: '#2DD4BF',
    bgLight: '#F2FBF9',
    surfaceLight: '#FFFFFF',
    bgDark: '#041C1B',
    surfaceDark: '#0B2E2C'
  }
];

// ============================================================================
// 2. CUSTOM VECTOR ILLUSTRATIONS (SVG LOGO & SUKA AVATAR)
// ============================================================================

function DefaultBrandLogo({ primary = '#007AFF', sky = '#5AC8FA', className = 'w-10 h-10' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="sukapuraGrad" x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={sky} />
          <stop offset="100%" stopColor={primary} />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="56" height="56" rx="18" fill="url(#sukapuraGrad)" />
      <path
        d="M20 33C20 25.8203 25.8203 20 33 20C40.1797 20 46 25.8203 46 33C46 39.2 41.65 44.38 35.82 45.69L27 49V44.4C22.85 42.26 20 37.96 20 33Z"
        fill="white"
        fillOpacity="0.95"
      />
      <path
        d="M33 27.5C31.6 25.9 29.1 26.1 28 27.8C26.9 29.5 27.5 31.8 33 35.5C38.5 31.8 39.1 29.5 38 27.8C36.9 26.1 34.4 25.9 33 27.5Z"
        fill={primary}
      />
    </svg>
  );
}

function DefaultSukaAvatar({ primary = '#007AFF', sky = '#5AC8FA', className = 'w-10 h-10' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="sukaAvatarGrad" x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={primary} />
          <stop offset="100%" stopColor={sky} />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="30" fill="url(#sukaAvatarGrad)" />
      <circle cx="32" cy="33" r="18" fill="#FFFFFF" />
      <circle cx="26" cy="31" r="2.3" fill="#0A2540" />
      <circle cx="38" cy="31" r="2.3" fill="#0A2540" />
      <path
        d="M26.5 37.5C28 39.8 30 40.7 32 40.7C34 40.7 36 39.8 37.5 37.5"
        stroke="#0A2540"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="22.5" cy="35" r="2" fill={sky} fillOpacity="0.55" />
      <circle cx="41.5" cy="35" r="2" fill={sky} fillOpacity="0.55" />
    </svg>
  );
}

// ============================================================================
// 3. STANDALONE CONVERSATIONAL ENGINE, LOCAL KNOWLEDGE BASE & SAFETY DETECTOR
// ============================================================================

function detectCrisis(text) {
  const lower = text.toLowerCase();
  return CRISIS_KEYWORDS.some((kw) => lower.includes(kw));
}

function findBestKnowledgeMatch(userText, selectedTopic, knowledgeBase) {
  const lowerQuery = userText.toLowerCase();
  const verifiedDocs = knowledgeBase.filter((doc) => doc.status === 'Terverifikasi');

  let bestDoc = null;
  let highestScore = 0;

  for (const doc of verifiedDocs) {
    let score = 0;
    doc.keywords.forEach((kw) => {
      if (lowerQuery.includes(kw.toLowerCase())) {
        score += 3;
      }
    });
    if (lowerQuery.includes(doc.title.toLowerCase())) {
      score += 4;
    }
    if (selectedTopic && doc.category.toLowerCase().includes(selectedTopic.toLowerCase())) {
      score += 1;
    }

    if (score > highestScore) {
      highestScore = score;
      bestDoc = doc;
    }
  }

  return highestScore >= 3 ? bestDoc : null;
}

function generateSukaReply(userText, history, selectedTopic, botConfig, knowledgeBase) {
  const lower = userText.toLowerCase();
  const botName = botConfig.name || 'SUKA';
  const userTurnCount = history.filter((m) => m.sender === 'user').length;
  const matchedKB = findBestKnowledgeMatch(userText, selectedTopic, knowledgeBase);

  // 1. Greeting / Opening intents
  if (/^(hai|halo|hi|hello|p|assalamualaikum|permisi)\b/i.test(lower.trim())) {
    return (
      `Hai juga! Senang banget kamu mampir ngobrol sama ${botName} hari ini.\n\n` +
      'Nggak perlu buru-buru nyari topik yang beratâ€”cerita aja hal kecil yang lagi lewat di pikiranmu sekarang, atau pilih topik di atas kalau pengen bahas sesuatu yang spesifik.'
    );
  }

  // 2. Gratitude / Closing intents
  if (/(makasih|terima kasih|thanks|thank you|nuhun)/i.test(lower)) {
    return (
      'Sama-sama! Senang banget bisa nemenin kamu ngobrol dan mikir bareng hari ini.\n\n' +
      'Inget ya, langkah kecil tetaplah langkah maju. Kalau nanti ada hal lain yang pengen kamu ceritain atau tanyain soal GenRe, pintu obrolan ini selalu terbuka.'
    );
  }

  // 3. Quick reply & confusion intents
  if (lower.includes('belum tahu harus mulai') || lower.includes('bingung')) {
    return (
      'Nggak apa-apa banget kalau sekarang masih terasa kusut atau belum ketemu ujungnya. Kita nggak perlu buru-buru nyari solusi besar kok.\n\n' +
      'Kalau diibaratkan, sekarang pikiranmu lagi penuh sama hal yang berkaitan sama sekolah/masa depan, orang di rumah, pertemanan, atau justru lagi capek secara emosional? Pilih satu aja yang paling terasa berat hari ini.'
    );
  }

  if (lower.includes('aku mau cerita') || lower === 'mau cerita' || lower.includes('mau konsultasi')) {
    return (
      'Aku siap dengerin. Tulis aja senyamannya kamuâ€”mau panjang lebar, berantakan, atau sepotong-sepotong juga nggak masalah.\n\n' +
      'Apa kejadian atau pikiran yang paling sering muter di kepala kamu akhir-akhir ini?'
    );
  }

  // 4. Direct match with verified Knowledge Base entry (Admin CMS connected)
  if (matchedKB) {
    return (
      `Makasih udah ngangkat topik ini. Dari materi terverifikasi **${matchedKB.title}** (${matchedKB.category}), ada poin penting yang bisa jadi pegangan:\n\n` +
      `${matchedKB.summary}\n\n` +
      'Menurutmu, bagian mana dari hal ini yang paling nyambung sama situasi atau pertanyaan yang lagi kamu hadapi sekarang?'
    );
  }

  // 5. GenRe / TRIAD KRR / PUP intents
  if (
    lower.includes('genre') ||
    lower.includes('triad') ||
    lower.includes('krr') ||
    lower.includes('nikah') ||
    lower.includes('napza') ||
    selectedTopic === 'genre'
  ) {
    const genreDocs = knowledgeBase.filter(
      (d) => d.status === 'Terverifikasi' && d.category.toLowerCase().includes('genre')
    );
    const dynamicSnippet =
      genreDocs.length > 0
        ? `\n\nDari catatan terverifikasi ${botName} (${genreDocs[0].title}): ${genreDocs[0].summary}`
        : '\n\nSecara ringkas, program GenRe (Generasi Berencana) mengajak remaja merencanakan masa depan lewat pemahaman TRIAD KRR (menjauhi seksualitas berisiko, HIV/AIDS, dan NAPZA) serta Pendewasaan Usia Perkawinan (minimal 21 tahun untuk perempuan dan 25 tahun untuk laki-laki).';
    return (
      'Senang banget kamu tertarik bahas soal GenRe! Punya informasi yang tepat bikin kita lebih pede ambil keputusan buat diri sendiri.' +
      dynamicSnippet +
      '\n\nBagian mana yang lagi pengen kamu kulik lebih dalam? Misalnya soal pergaulan sehat, kesehatan reproduksi, atau rencana studi dan karier?'
    );
  }

  // 6. Family / Parents intents
  if (
    lower.includes('orang tua') ||
    lower.includes('ortu') ||
    lower.includes('keluarga') ||
    lower.includes('rumah') ||
    lower.includes('ayah') ||
    lower.includes('ibu') ||
    lower.includes('mamah') ||
    lower.includes('bapak') ||
    selectedTopic === 'keluarga'
  ) {
    return (
      'Berhadapan sama perbedaan pendapat atau ekspektasi di rumah memang sering bikin serba salah ya. Di satu sisi pengen didengar, di sisi lain takut dianggap membantah.\n\n' +
      'Biasanya situasi di rumah jadi tegang pas lagi bahas soal apa? Kalau kamu mau, kita bisa coba susun kalimat yang tenang dan asertif (pakai pola "Aku merasa... ketika...") biar maksudmu lebih gampang diterima orang tua.'
    );
  }

  // 7. Friendship & Relationship intents
  if (
    lower.includes('teman') ||
    lower.includes('sirkel') ||
    lower.includes('sahabat') ||
    lower.includes('pacar') ||
    lower.includes('gebetan') ||
    lower.includes('dibully') ||
    lower.includes('dikucilkan') ||
    selectedTopic === 'pertemanan'
  ) {
    return (
      'Dinamika pertemanan di usia remaja emang krusial banget, karena kita pengen merasa diterima tapi juga nggak mau kehilangan jati diri.\n\n' +
      'Kamu lagi ngerasa ada jarak sama teman, kena tekanan buat ngikutin sesuatu yang sebenarnya kamu nggak nyaman, atau ada konflik yang belum selesai?'
    );
  }

  // 8. Education, School & Career intents
  if (
    lower.includes('kuliah') ||
    lower.includes('jurusan') ||
    lower.includes('sekolah') ||
    lower.includes('tugas') ||
    lower.includes('nilai') ||
    lower.includes('kerja') ||
    lower.includes('masa depan') ||
    selectedTopic === 'pendidikan'
  ) {
    return (
      'Wajar banget kalau mikirin sekolah atau masa depan bikin deg-deganâ€”apalagi kalau banyak pilihan atau ekspektasi dari sekitar.\n\n' +
      'Biar nggak terasa terlalu berat, coba kita pecah pelan-pelan: sekarang kamu lagi di fase kelas berapa/kesibukan apa, dan hal apa yang paling bikin kamu ragu buat ambil langkah berikutnya?'
    );
  }

  // 9. Mental Wellbeing, Stress & Overthinking intents
  if (
    lower.includes('capek') ||
    lower.includes('stres') ||
    lower.includes('cemas') ||
    lower.includes('overthinking') ||
    lower.includes('sedih') ||
    lower.includes('nangis') ||
    lower.includes('takut') ||
    lower.includes('sendirian') ||
    selectedTopic === 'mental'
  ) {
    return (
      'Makasih udah jujur ngakuin kalau kamu lagi capek. Mengakui perasaan sendiri itu udah satu langkah berani, lho.\n\n' +
      'Sebelum kita ngobrol lebih jauh, coba tarik napas pelan 4 detik, tahan 4 detik, lalu hembuskan 4 detik. Kalau kamu harus kasih skor 1 sampai 10 buat tingkat lelahmu hari ini, ada di angka berapa, dan apa yang paling nyedot energimu?'
    );
  }

  // 10. Multi-turn empathetic follow-up responses
  if (userTurnCount >= 2) {
    return (
      'Aku tangkap maksudmu. Kadang yang bikin situasi terasa makin berat itu karena kita memendamnya sendirian sambil terus menebak-nebak kemungkinan terburuk.\n\n' +
      'Kalau kamu bisa memilih satu hal kecil yang paling realistis untuk kamu lakukan hari ini atau besok biar hatimu sedikit lebih lega, kira-kira langkah apa yang mau kamu coba?'
    );
  }

  return (
    'Aku dengerin ceritamu, dan wajar kalau situasi kayak gini bikin pikiranmu cukup penuh.\n\n' +
    'Biar aku bisa nemenin dengan lebih pas, bagian mana dari hal ini yang paling bikin kamu kepikiranâ€”apakah reaksi orang lain, keputusan yang harus kamu ambil, atau perasaanmu sendiri menghadapi ini?'
  );
}

// ============================================================================
// 4. MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  // Navigation & Theme State
  const [activePage, setActivePage] = useState('home'); // 'home' | 'chat' | 'admin'
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Theme Customization State (Connected to Admin Appearance Editor)
  const [themeColors, setThemeColors] = useState({
    primary: '#007AFF',
    deepNavy: '#0A2540',
    lightBlue: '#EAF4FF',
    softBlue: '#D6E9FF',
    skyBlue: '#5AC8FA',
    bgLight: '#F5F9FF',
    surfaceLight: '#FFFFFF',
    bgDark: '#071322',
    surfaceDark: '#0F223A'
  });

  // CMS & Content State (Connected to Admin CMS)
  const [cms, setCms] = useState(INITIAL_CMS);

  // Chatbot Persona & Configuration State (Connected to Admin Persona Editor)
  const [botConfig, setBotConfig] = useState(INITIAL_BOT_CONFIG);

  // Knowledge Base State (Connected to Admin Media Uploader)
  const [mediaAssets, setMediaAssets] = useState({
    logoUrl: null,
    avatarUrl: null,
    library: [
      {
        id: 'default-logo',
        name: 'Sukapura_Care_Logo_Default.svg',
        size: '4.2 KB',
        type: 'Logo',
        url: null
      },
      {
        id: 'default-avatar',
        name: 'SUKA_Avatar_Default.svg',
        size: '5.1 KB',
        type: 'Avatar',
        url: null
      }
    ]
  });

  // Aggregate Analytics State (Privacy-preserving: only counts & topic distribution)
  const [analytics, setAnalytics] = useState({
    totalSessions: 428,
    totalMessages: 2940,
    safetyTriggers: 7,
    topicCounts: {
      pribadi: 118,
      mental: 96,
      pendidikan: 82,
      pertemanan: 64,
      keluarga: 41,
      genre: 27
    }
  });

  // Chat State
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [messages, setMessages] = useState([
    {
      id: 'welcome-1',
      sender: 'suka',
      text: INITIAL_BOT_CONFIG.greeting,
      timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
      feedback: null,
      isCrisis: false
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [streamingMsgId, setStreamingMsgId] = useState(null);
  const [copiedId, setCopiedId] = useState(null);
  const [toastNotice, setToastNotice] = useState(null);

  // Admin Auth State
  const [adminUser, setAdminUser] = useState(null); // { username, role }

  // Helper to show non-blocking iOS-style toast
  const triggerToast = (message) => {
    setToastNotice(message);
    setTimeout(() => {
      setToastNotice((prev) => (prev === message ? null : prev));
    }, 3200);
  };

  // Sync welcome message if admin updates greeting and user hasn't chatted yet
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id === 'welcome-1') {
        return [{ ...prev[0], text: botConfig.greeting }];
      }
      return prev;
    });
  }, [botConfig.greeting]);

  // Dynamic CSS Variables for Theme System
  const cssVariables = useMemo(() => {
    return {
      '--color-primary': themeColors.primary,
      '--color-deep-navy': themeColors.deepNavy,
      '--color-light-blue': themeColors.lightBlue,
      '--color-soft-blue': themeColors.softBlue,
      '--color-sky-blue': themeColors.skyBlue,
      '--color-bg': darkMode ? themeColors.bgDark : themeColors.bgLight,
      '--color-surface': darkMode ? themeColors.surfaceDark : themeColors.surfaceLight,
      '--color-surface-elevated': darkMode ? '#162D4C' : '#FFFFFF',
      '--color-text-primary': darkMode ? '#F2F7FF' : '#0A2540',
