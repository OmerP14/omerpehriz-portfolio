import imageManifest from "./data/work-images.json";

export type Locale = "tr" | "en";
type T<V = string> = Record<Locale, V>;

export type WorkStatus = "live" | "development" | "completed";
export type WorkTier = "web" | "software";

export interface WorkImage {
  src: string;
  w: number;
  h: number;
  mobile: boolean;
}

interface WorkEntry {
  slug: string;
  tier: WorkTier;
  year: string;
  status: WorkStatus;
  client: T;
  tech: string[];
  liveUrl?: string;
  repoUrl?: string;
  /** A sister site built on the same platform, shown as a footnote. */
  related?: { name: string; url: string };
  downloadUrl?: string;
  title: T;
  kind: T;
  summary: T;
  problem: T;
  solution: T;
  features: T<string[]>;
}

export interface Work extends Omit<WorkEntry, "client" | "title" | "kind" | "summary" | "problem" | "solution" | "features"> {
  client: string;
  /** Language of the project name, so uppercase renders İ/I correctly (brand names keep their own language). */
  titleLang: Locale;
  title: string;
  kind: string;
  summary: string;
  problem: string;
  solution: string;
  features: string[];
  images: WorkImage[];
  cover: WorkImage;
  phone?: WorkImage;
}

const entries: WorkEntry[] = [
  {
    slug: "konyap-website",
    tier: "web",
    year: "2026",
    status: "live",
    client: { tr: "Konyap Mühendislik", en: "Konyap Mühendislik" },
    tech: ["React", "Supabase", "Tailwind CSS", "Framer Motion", "Netlify"],
    liveUrl: "https://konyapmuhendislik.com",
    related: { name: "Ober Yapı", url: "https://oberyapi.com" },
    repoUrl: "https://github.com/OmerP14/Konyap-website",
    title: { tr: "Konyap Mühendislik", en: "Konyap Mühendislik" },
    kind: { tr: "Kurumsal site ve içerik paneli", en: "Corporate site and CMS" },
    summary: {
      tr: "Konya'daki bir inşaat firması için yayında olan kurumsal site. Firma projelerini ve sayfa içeriğini kendi panelinden, geliştiriciye ihtiyaç duymadan güncelliyor.",
      en: "A live corporate site for a construction company in Konya. The company updates its projects and page content from its own panel, without a developer.",
    },
    problem: {
      tr: "Firma projelerini ya da site içeriğini her güncellemek istediğinde bir geliştiriciye ihtiyaç duyuyordu; bu da her şeyi yavaşlatıyordu.",
      en: "The company needed a developer every time it wanted to update its projects or site content, which slowed everything down.",
    },
    solution: {
      tr: "Hızlı ve SEO uyumlu bir kurumsal siteyle birlikte, firmanın tüm içeriği kendisinin yönettiği yetkili bir yönetim paneli geliştirdim.",
      en: "I built a fast, SEO-friendly corporate site together with an authenticated admin panel so the company manages all of its content itself.",
    },
    features: {
      tr: ["Proje portföyü, galeri ve kat planları", "Şifre korumalı yönetim paneli", "Sürükle-bırak proje sıralama", "İletişim ve talep formları, e-posta bildirimi", "Etkileşimli proje haritası", "SEO: meta etiketleri, JSON-LD, site haritası", "Satır düzeyinde güvenlik ve girdi doğrulama"],
      en: ["Project portfolio with galleries and floor plans", "Password-protected admin panel", "Drag-and-drop project ordering", "Contact and lead forms with email notifications", "Interactive project map", "SEO: meta tags, JSON-LD, sitemap", "Row-level security and input validation"],
    },
  },
  {
    slug: "social-autopilot",
    tier: "web",
    year: "2026",
    status: "live",
    client: { tr: "Küçük işletmeler", en: "Small businesses" },
    tech: ["Python", "Claude API", "Playwright", "ffmpeg", "Telegram Bot", "Instagram API"],
    repoUrl: "https://github.com/OmerP14/social-autopilot",
    title: { tr: "Social Autopilot", en: "Social Autopilot" },
    kind: { tr: "Instagram otomasyonu", en: "Instagram automation" },
    summary: {
      tr: "İşletmelerin Instagram içeriğini planlayan, markaya uygun tasarlayan, Telegram'dan onaya sunan ve zamanında paylaşan sistem.",
      en: "A system that plans a business's Instagram content, designs it on brand, sends it for approval on Telegram and posts it on time.",
    },
    problem: {
      tr: "Küçük işletmeler her hafta paylaşım yapmaları gerektiğini biliyor ama planlamaya, tasarlamaya ve yayınlamaya kimsenin vakti yok.",
      en: "Small businesses know they should post every week, but nobody has time to plan, design and publish.",
    },
    solution: {
      tr: "Planlamadan yayına kadar tüm döngüyü birçok işletme için aynı anda yürüten bir sistem kurdum; işletme sahibine fotoğraf göndermek ve onaylamak kalıyor.",
      en: "I built a system that runs the whole loop, planning to publishing, for many businesses at once; the owner only sends photos and approves.",
    },
    features: {
      tr: ["Web araştırmalı içerik planı", "Marka renkleriyle gönderi, hikâye ve karusel tasarımı", "Müzik ritmine göre kesilen Reels", "Telegram'dan onay ve düzenleme", "Zamanlanmış otomatik paylaşım"],
      en: ["Content plans with web research", "On-brand posts, stories and carousels", "Reels cut to the beat", "Approve and edit on Telegram", "Scheduled publishing"],
    },
  },
  {
    slug: "profit-ems",
    tier: "web",
    year: "2026",
    status: "live",
    client: { tr: "Profit EMS", en: "Profit EMS" },
    tech: ["Astro", "Three.js", "Motion", "TypeScript", "Vercel"],
    liveUrl: "https://www.profitems.com",
    repoUrl: "https://github.com/OmerP14/profitems",
    title: { tr: "Profit EMS", en: "Profit EMS" },
    kind: { tr: "Stüdyo sitesi, 3D anlatım", en: "Studio website with a 3D story" },
    summary: {
      tr: "Konya'daki bir EMS antrenman stüdyosunun yayındaki sitesi: 3D anlatım, tarayıcıda çalışan asistan, yerel SEO ve tek dokunuşla WhatsApp.",
      en: "The live site of an EMS training studio in Konya: a 3D explainer, an in-browser assistant, local SEO and one-tap WhatsApp.",
    },
    problem: {
      tr: "Stüdyonun, pek bilinmeyen bir antrenman yöntemini anlatan, yerel aramalarda bulunan ve ziyaretçiyi doğrudan randevuya götüren bir siteye ihtiyacı vardı.",
      en: "The studio needed a site that explains a little-known training method, shows up in local search and sends visitors straight to booking.",
    },
    solution: {
      tr: "Mobilde hızlı açılan, yöntemi 3D anlatımla gösteren, yerel SEO'ya göre kurgulanmış ve işletmenin kod yazmadan blog içeriği yönetebildiği bir site geliştirdim.",
      en: "I built a site that loads fast on mobile, explains the method with a 3D story, is structured for local SEO and lets the business manage its blog without code.",
    },
    features: {
      tr: ["Three.js ile 3D \"EMS nasıl çalışır?\" anlatımı", "Hedef seçimine göre vücut diyagramı", "Veri göndermeyen, tarayıcıda çalışan site asistanı", "Canlı açık/kapalı durumu, tek dokunuşla WhatsApp ve arama", "Yerel SEO: JSON-LD, site haritası, sayfa başlıkları", "Sıkı güvenlik başlıkları", "KVKK uyumu: takip çerezi yok", "Markdown tabanlı blog"],
      en: ["3D \"How EMS works\" story with Three.js", "Goal picker with a body diagram", "In-browser assistant that sends no data", "Live opening status, one-tap WhatsApp and call", "Local SEO: JSON-LD, sitemap, page titles", "Strict security headers", "Privacy-first: no tracking cookies", "Markdown-based blog"],
    },
  },
  {
    slug: "special-education-saas",
    tier: "web",
    year: "2026",
    status: "live",
    client: { tr: "Özel eğitim merkezi", en: "Special education center" },
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS", "Vitest", "Vercel"],
    repoUrl: "https://github.com/OmerP14/special-education-management-system",
    title: { tr: "Özel Eğitim Yönetim Sistemi", en: "Special Education Management System" },
    kind: { tr: "Yönetim paneli", en: "Management system" },
    summary: {
      tr: "Bir özel eğitim merkezinde her gün kullanılan panel: öğrenciler, öğretmenler, ders planı, veli ödemeleri, hakedişler, raporlar ve Excel aktarımı tek yerde.",
      en: "A panel used daily at a special education center: students, teachers, lesson plans, parent payments, teacher earnings, reports and Excel import in one place.",
    },
    problem: {
      tr: "Merkez; öğrenci, veli, öğretmen, seans, ödeme ve rapor işlerini dağınık Excel dosyalarıyla yürütüyordu. Hata riski ve iş yükü yüksekti.",
      en: "The center ran students, guardians, teachers, sessions, payments and reports through scattered spreadsheets. Error risk and workload were high.",
    },
    solution: {
      tr: "Tüm bu işleri tek panelde birleştiren, yetkileri sunucuda denetleyen, çakışmaları yakalayan ve finans raporu çıkaran bir sistem geliştirdim. Merkez onu her gün kullanıyor.",
      en: "I built a system that brings all of this into one panel, enforces permissions on the server, catches conflicts and produces financial reports. The center uses it every day.",
    },
    features: {
      tr: ["Öğrenci kayıtları ve cari hesaplar", "Dört ücret modeliyle öğretmen hakedişleri", "Haftalık ders planı ve çakışma kontrolü", "Makbuz numaralı veli ödemeleri", "Finans, ders, öğretmen ve öğrenci raporları", "Önizlemeli, geri alınabilir Excel aktarımı", "Birden fazla cihazda eş zamanlı düzenleme", "Parasal verileri görmeyen personel hesabı"],
      en: ["Student records and running accounts", "Teacher earnings with four pay models", "Weekly lesson plans with conflict detection", "Parent payments with receipt numbers", "Finance, lesson, teacher and student reports", "Excel import with preview and rollback", "Concurrent editing across devices", "Staff account that never sees financial data"],
    },
  },
  {
    slug: "kariyer-radari",
    tier: "web",
    year: "2026",
    status: "live",
    client: { tr: "Kendi ürünüm", en: "My own product" },
    tech: ["React 19", "Vite", "CSS", "LocalStorage", "Vercel"],
    liveUrl: "https://kariyer-radari.vercel.app",
    repoUrl: "https://github.com/OmerP14/kariyer-radari",
    title: { tr: "Kariyer Radarı", en: "Kariyer Radarı" },
    kind: { tr: "Web uygulaması", en: "Web application" },
    summary: {
      tr: "İş başvurularını sürükle-bırak kanban panosunda takip eden web uygulaması: hatırlatmalar, istatistikler, açık/koyu tema ve mobil görünüm.",
      en: "A web app that tracks job applications on a drag-and-drop kanban board: reminders, statistics, light/dark theme and a mobile layout.",
    },
    problem: {
      tr: "Başvurular, mülakat tarihleri ve takip adımları farklı notlara ve e-postalara dağılınca hangi sürecin nerede olduğu kayboluyor.",
      en: "When applications, interview dates and follow-ups are spread across notes and emails, it is easy to lose track of where each one stands.",
    },
    solution: {
      tr: "Her başvuruyu aşamadan aşamaya taşınan bir karta çeviren, yaklaşan adımları sıralayan ve verileri yalnızca tarayıcıda saklayan hafif bir uygulama yazdım.",
      en: "I wrote a lightweight app that turns each application into a card moved from stage to stage, lists upcoming steps and keeps data only in the browser.",
    },
    features: {
      tr: ["Sürükle-bırak kanban panosu", "Sonraki adım ve tarih hatırlatmaları", "Süreç hunisi ve istatistikler", "Arama ve filtreleme", "JSON yedekleme ve geri yükleme", "Klavye ve ekran okuyucu desteği"],
      en: ["Drag-and-drop kanban board", "Next-step and date reminders", "Pipeline funnel and statistics", "Search and filters", "JSON backup and restore", "Keyboard and screen reader support"],
    },
  },
  {
    slug: "nova-voice-agent",
    tier: "software",
    year: "2026",
    status: "completed",
    client: { tr: "Açık kaynak", en: "Open source" },
    tech: ["Python", "FastAPI", "Whisper", "RAG", "Qwen2.5", "Piper", "Docker"],
    repoUrl: "https://github.com/OmerP14/voice-agent",
    title: { tr: "Nova sesli asistan", en: "Nova voice agent" },
    kind: { tr: "Yapay zekâ sesli asistan", en: "AI voice agent" },
    summary: {
      tr: "Tamamen yerelde çalışan, Türkçe ve İngilizce konuşan, cevaplarını şirket belgelerinden ve veritabanından alan sesli asistan.",
      en: "A fully local voice assistant that speaks Turkish and English and answers from company documents and a database.",
    },
    problem: {
      tr: "Hazır sesli asistanlar buluta bağımlı, şirket verisiyle güvenilir şekilde beslenmesi zor ve sık sık uydurma bilgi üretiyor.",
      en: "Off-the-shelf voice assistants depend on the cloud, are hard to ground in company data and often make things up.",
    },
    solution: {
      tr: "Cevaplarını belgelere, SQL veritabanına ve API'lere dayandıran, sayıları kodla doğrulayan açık kaynak bir asistan kurdum. Doğruluk testinde 27/27, çok turlu konuşmada 38/38 aldı.",
      en: "I built an open-source assistant that grounds answers in documents, a SQL database and APIs, and checks numbers with code. It scored 27/27 on accuracy and 38/38 on multi-turn dialogue.",
    },
    features: {
      tr: ["Türkçe/İngilizce otomatik dil algılama", "Whisper ile konuşma tanıma", "Şirket belgelerinden cevap (RAG)", "Canlı ürün veritabanı ve API'ler", "Kodla sayı doğrulama", "Söz kesmeye izin veren sesli yanıt"],
      en: ["Automatic Turkish/English detection", "Whisper speech recognition", "Answers from company documents (RAG)", "Live product database and APIs", "Number checks in code", "Spoken replies with barge-in"],
    },
  },
  {
    slug: "penguin",
    tier: "software",
    year: "2026",
    status: "live",
    client: { tr: "Açık kaynak", en: "Open source" },
    tech: ["C#", ".NET", "Windows", "macOS"],
    repoUrl: "https://github.com/OmerP14/Penguin",
    downloadUrl: "https://github.com/OmerP14/Penguin/releases/latest",
    title: { tr: "Penguin", en: "Penguin" },
    kind: { tr: "Masaüstü uygulaması", en: "Desktop app" },
    summary: {
      tr: "Masaüstünde yaşayan piksel sanatı bir penguen: dosya arar, gereksiz dosyaları temizler, program kaldırır, cihaz pillerini ve güncellemeleri gösterir.",
      en: "A pixel-art penguin that lives on your desktop: it finds files, cleans up junk, uninstalls programs and shows device batteries and updates.",
    },
    problem: {
      tr: "Temizlik, kaldırma ve güncelleme araçları ya ağır ya da kullanıcıya sormadan iş yapıyor.",
      en: "Cleanup, uninstall and update tools are either heavy or act without asking.",
    },
    solution: {
      tr: "Uykudayken 1–3 MB bellek kullanan, onay almadan hiçbir şey silmeyen, Windows ve Mac'te çalışan tek dosyalık küçük bir yardımcı yazdım.",
      en: "I wrote a single-file helper for Windows and Mac that uses 1–3 MB of memory while asleep and never deletes anything without approval.",
    },
    features: {
      tr: ["Dosya arama", "Açıklamalı temizlik", "Program kaldırma ve artık temizliği", "Cihaz pili takibi", "Windows ve program güncellemeleri", "Kendini güncelleme"],
      en: ["File search", "Explained cleanup", "Uninstall with leftover cleanup", "Device battery levels", "Windows and app updates", "Self-updating"],
    },
  },
  {
    slug: "sukran-card-game",
    tier: "software",
    year: "2026",
    status: "development",
    client: { tr: "Kendi ürünüm", en: "My own product" },
    tech: ["React Native", "Expo", "TypeScript", "Firebase", "Zustand"],
    repoUrl: "https://github.com/OmerP14/Sukran-MobileGame",
    title: { tr: "Şükran kart oyunu", en: "Şükran card game" },
    kind: { tr: "Mobil oyun", en: "Mobile game" },
    summary: {
      tr: "Geleneksel Türk kart oyunu Şükran'ın mobil versiyonu: özel kurallar, üç seviyeli bot yapay zekâsı, odalar ve hesaplar.",
      en: "A mobile take on the traditional Turkish card game Şükran: custom rules, three-level bot AI, rooms and accounts.",
    },
    problem: {
      tr: "Şükran gibi geleneksel kart oyunlarının kurallarına sadık, mobilde oynanabilen bir versiyonu yoktu.",
      en: "There was no mobile version of traditional games like Şükran that stays faithful to the rules.",
    },
    solution: {
      tr: "Kuralları, sırayı ve oyun durumunu eksiksiz uygulayan, botlara karşı oynanabilen bir mobil oyun geliştirdim.",
      en: "I built a mobile game that fully implements the rules, turn order and game state, playable against bots.",
    },
    features: {
      tr: ["TypeScript oyun motoru", "3 zorluk seviyesinde bot", "Kademeli odalar", "Zamanlı Şükran mekaniği", "Hesaplar ve arkadaş sistemi"],
      en: ["TypeScript game engine", "Bots at 3 difficulty levels", "Tiered rooms", "Timed Şükran mechanic", "Accounts and friends"],
    },
  },
  {
    slug: "myfitly",
    tier: "software",
    year: "2025",
    status: "completed",
    client: { tr: "Kendi ürünüm", en: "My own product" },
    tech: ["React Native", "Expo", "JavaScript", "Supabase"],
    repoUrl: "https://github.com/OmerP14/MyFitly",
    title: { tr: "MyFitly", en: "MyFitly" },
    kind: { tr: "Mobil uygulama", en: "Mobile app" },
    summary: {
      tr: "Antrenman planı, kalori ve beslenme takibi, vücut ölçüleri: iOS ve Android'de çalışan fitness uygulaması.",
      en: "Workout plans, calorie and nutrition tracking, body metrics: a fitness app for iOS and Android.",
    },
    problem: {
      tr: "Antrenman ve beslenme takibini tek bir mobil uygulamadan yapabilmek hedeflendi.",
      en: "The goal was to track workouts and nutrition from a single mobile app.",
    },
    solution: {
      tr: "React Native ve Expo ile antrenman kaydı, beslenme takibi ve ilerleme göstergeleri sunan bir uygulama geliştirdim.",
      en: "I built an app with React Native and Expo for workout logging, nutrition tracking and progress.",
    },
    features: {
      tr: ["Antrenman planlama ve kaydı", "Kalori ve beslenme takibi", "Vücut ölçüleri", "İlerleme göstergeleri", "iOS ve Android"],
      en: ["Workout planning and logging", "Calorie and nutrition tracking", "Body metrics", "Progress indicators", "iOS and Android"],
    },
  },
  {
    slug: "workify-ai",
    tier: "software",
    year: "2025",
    status: "completed",
    client: { tr: "Kendi ürünüm", en: "My own product" },
    tech: ["React Native", "Expo", "JavaScript", "AsyncStorage"],
    repoUrl: "https://github.com/OmerP14/workify-ai-mobile",
    title: { tr: "Workify AI", en: "Workify AI" },
    kind: { tr: "Mobil uygulama", en: "Mobile app" },
    summary: {
      tr: "Ekipler için rol tabanlı görev yönetimi: çevrimdışı çalışır, takvim ve istatistik sunar, yapay zekâ ile öneri verir.",
      en: "Role-based task management for teams: works offline, offers a calendar and stats, and gives AI suggestions.",
    },
    problem: {
      tr: "Görevleri farklı araçlarda takip etmek ve bağlantı yokken çalışmayan uygulamalar ekiplerin verimini düşürüyor.",
      en: "Tracking tasks across tools, and apps that stop without a connection, slow teams down.",
    },
    solution: {
      tr: "Görevleri, takvimi ve ekip yönetimini tek bir mobil uygulamada toplayan, çevrimdışı öncelikli bir uygulama geliştirdim.",
      en: "I built an offline-first mobile app that brings tasks, calendar and team management together.",
    },
    features: {
      tr: ["Rol tabanlı görev ve ekip yönetimi", "Çevrimdışı çalışma", "Takvim", "İstatistikler", "Yapay zekâ önerileri"],
      en: ["Role-based tasks and teams", "Works offline", "Calendar", "Statistics", "AI suggestions"],
    },
  },
  {
    slug: "flowshot",
    tier: "software",
    year: "2026",
    status: "completed",
    client: { tr: "Kendi ürünüm", en: "My own product" },
    tech: ["Python", "PySide6", "Pillow"],
    repoUrl: "https://github.com/OmerP14/flowshot-desktop",
    title: { tr: "FlowShot", en: "FlowShot" },
    kind: { tr: "Masaüstü uygulaması", en: "Desktop app" },
    summary: {
      tr: "Tıklamaları işaretli ekran görüntülerine çevirip tek tıkla adım adım kullanım kılavuzu çıkaran masaüstü uygulaması.",
      en: "A desktop app that turns clicks into marked screenshots and exports a step-by-step guide in one click.",
    },
    problem: {
      tr: "Kullanım kılavuzu hazırlamak; ekran görüntüsü alma, işaretleme ve açıklama yazma gibi uzun elle işler gerektiriyor.",
      en: "Writing a how-to guide takes a lot of manual work: screenshots, markup and descriptions.",
    },
    solution: {
      tr: "Kaydı başlatıp işi yapmanın yeterli olduğu, gerisini otomatik hazırlayan bir araç yazdım.",
      en: "I wrote a tool where you start recording and do the task; it prepares the rest.",
    },
    features: {
      tr: ["Tek tıkla kayıt", "Otomatik işaretli ekran görüntüleri", "Çoklu monitör", "Düzenlenebilir adımlar", "Tek dosya HTML çıktısı"],
      en: ["One-click recording", "Automatic marked screenshots", "Multi-monitor", "Editable steps", "Single-file HTML export"],
    },
  },
];

const NAME_LANG: Record<string, Locale> = {
  "konyap-website": "tr",
  "kariyer-radari": "tr",
  "profit-ems": "en",
  "social-autopilot": "en",
  penguin: "en",
  "workify-ai": "en",
  myfitly: "en",
  flowshot: "en",
};

const manifest = imageManifest as Record<string, WorkImage[]>;

function localize(entry: WorkEntry, locale: Locale): Work {
  const images = (manifest[entry.slug] ?? []).map(({ src, w, h, mobile }) => ({ src, w, h, mobile }));
  const desktop = images.filter((i) => !i.mobile);
  const cover = desktop[0] ?? images[0];
  const phone = images.find((i) => i.mobile);
  return {
    ...entry,
    client: entry.client[locale],
    titleLang: NAME_LANG[entry.slug] ?? locale,
    title: entry.title[locale],
    kind: entry.kind[locale],
    summary: entry.summary[locale],
    problem: entry.problem[locale],
    solution: entry.solution[locale],
    features: entry.features[locale],
    images,
    cover,
    phone,
  };
}

/** Every project shown on the site has real imagery; entries without images are dropped. */
export function getWork(locale: Locale): Work[] {
  return entries.map((e) => localize(e, locale)).filter((w) => w.images.length > 0);
}

export function getWorkBySlug(locale: Locale, slug: string): Work | undefined {
  return getWork(locale).find((w) => w.slug === slug);
}

export function toLocale(value: string): Locale {
  return value === "en" ? "en" : "tr";
}
