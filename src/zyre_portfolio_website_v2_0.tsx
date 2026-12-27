import React, {
  Component,
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Code2,
  Database,
  ExternalLink,
  FolderGit2,
  Github,
  Globe,
  Instagram,
  Layout,
  Linkedin,
  Mail,
  Menu,
  Monitor,
  RefreshCw,
  RotateCcw,
  Send,
  ShieldCheck,
  Terminal,
  Wrench,
  X,
} from "lucide-react";

// ============================================================================
// 1. KONFIGURASI TUNGGAL & KONSTANTA (PRD BAGIAN 3.2 & 6.3)
// ============================================================================

export type Language = "id" | "en";
export type ViewMode = "terminal" | "desktop";
export type ProjectCategory = "F&B" | "Service/SaaS" | "Environment/Social";
export type SkillStage = "core" | "learning";

export interface LocalizedText {
  id: string;
  en: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  description: LocalizedText;
  role: LocalizedText;
  category: ProjectCategory;
  techStack: string[];
  thumbnailUrl: string | null;
  thumbnailAlt: LocalizedText | null;
  liveUrl: string | null;
  repoUrl: string | null;
}

export interface SkillGroup {
  id: "frontend" | "backend" | "database" | "tools";
  label: LocalizedText;
  items: { name: string; stage: SkillStage }[];
}

export interface SocialLink {
  id: "github" | "linkedin" | "instagram" | "email";
  label: string;
  url: string | null;
}

/** Konfigurasi tunggal mode tampilan bawaan (PRD F-01) */
export const DEFAULT_VIEW_MODE: ViewMode = "terminal";
export const DEFAULT_LANGUAGE: Language = "id";

const STORAGE_KEY_MODE = "zyre_view_mode";
const STORAGE_KEY_LANG = "zyre_lang";
const STORAGE_KEY_COOLDOWN = "zyre_contact_last_sent";
const CONTACT_COOLDOWN_SECONDS = 30;
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const REQUEST_TIMEOUT_MS = 10_000;
const COMMAND_MAX_LENGTH = 64;

// Akses env yang aman baik di Vite build maupun preview sandbox
function getEnvVar(key: "VITE_WEB3FORMS_ACCESS_KEY" | "VITE_SITE_URL"): string {
  try {
    const metaEnv = (
      import.meta as unknown as { env?: Record<string, string | undefined> }
    ).env;
    return (metaEnv?.[key] ?? "").trim();
  } catch {
    return "";
  }
}

/** Validasi URL aman sesuai PRD Bagian 8 (hanya https:// atau mailto:) */
function isSafeUrl(url: string | null): url is string {
  if (!url) return false;
  const trimmed = url.trim();
  return trimmed.startsWith("https://") || trimmed.startsWith("mailto:");
}

// ============================================================================
// 2. SINGLE SOURCE OF TRUTH DATA PORTOFOLIO (PRD BAGIAN 6.2 & 12)
// ============================================================================

const PROFILE = {
  stageName: "Zyre",
  fullName: "Asril Ilham Nur Firmansyah",
  role: {
    id: "Siswa SMK RPL | Full-Stack Developer",
    en: "Vocational Software Engineering Student | Full-Stack Developer",
  } as LocalizedText,
  about: {
    id: "Saya adalah siswa Rekayasa Perangkat Lunak yang memiliki ketertarikan besar pada teknologi, software development, dan pemecahan masalah melalui solusi digital. Saat ini, saya terus mengembangkan kemampuan di bidang full-stack development melalui proses belajar, eksplorasi, dan berbagai proyek untuk membangun solusi yang fungsional serta memberikan manfaat nyata.",
    en: "I am a Software Engineering student with a strong passion for technology, software development, and problem-solving through digital solutions. Currently, I am continuously sharpening my full-stack development skills through learning, exploration, and building functional projects that deliver real-world value.",
  } as LocalizedText,
};

/**
 * Daftar Proyek v1 (PRD 6.2 & 12)
 * Catatan:
 * - techStack dibiarkan [] sesuai aturan PRD 0 & 6.1 sampai pemilik mengisi daftar riil.
 * - thumbnailUrl dibiarkan null sehingga merender placeholder grafis bertema terminal (aspect-video).
 * - liveUrl & repoUrl menggunakan tautan riil yang telah diberikan pemilik proyek.
 */
const PROJECTS: ProjectItem[] = [
  {
    id: "teras-nyemil-umami",
    title: "Teras Nyemil Umami",
    description: {
      id: "Website angkringan sederhana.",
      en: "A simple angkringan (traditional street food stall) website.",
    },
    role: { id: "Solo Developer", en: "Solo Developer" },
    category: "F&B",
    techStack: ["HTML", "CSS", "JavaScript", "Responsive Design"],
    thumbnailUrl: "/public/images/teras-nyemil-umami.webp",
    thumbnailAlt: {
      id: "Thumbnail untuk Teras Nyemil Umami",
      en: "Thumbnail for Teras Nyemil Umami",
    },
    liveUrl: "https://teras-nyemil-umami-gamma.vercel.app/",
    repoUrl: "https://github.com/21-it/Teras_Nyemil_Umami",
  },
  {
    id: "pesta-in",
    title: "Pesta.in",
    description: {
      id: "Website penyedia layanan jasa pembuatan undangan digital.",
      en: "A web service platform for creating digital invitations.",
    },
    role: { id: "Solo Developer", en: "Solo Developer" },
    category: "Service/SaaS",
    techStack: ["HTML", "CSS", "JavaScript", "Responsive Design"],
    thumbnailUrl: "/public/images/pesta-in.webp",
    thumbnailAlt: {
      id: "Thumbnail untuk Pesta.in",
      en: "Thumbnail for Pesta.in",
    },
    liveUrl: "https://pestain.vercel.app/",
    repoUrl: "https://github.com/21-it/pesta.in",
  },
  {
    id: "pilah-jemput-buktikan",
    title: "Pilah, Jemput, Buktikan",
    description: {
      id: "Website penyedia layanan jasa angkut sampah.",
      en: "A web service platform for waste pickup and collection.",
    },
    role: { id: "Solo Developer", en: "Solo Developer" },
    category: "Environment/Social",
    techStack: ["HTML", "CSS", "JavaScript", "Responsive Design"],
    thumbnailUrl: "/public/images/pilah-jemput-buktikan.webp",
    thumbnailAlt: {
      id: "Thumbnail untuk Pilah, Jemput, Buktikan",
      en: "Thumbnail for Pilah, Jemput, Buktikan",
    },
    liveUrl: "https://markas-project.vercel.app/",
    repoUrl: "https://github.com/21-it/silver-invention",
  },
];

const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "frontend",
    label: { id: "Frontend", en: "Frontend" },
    items: [
      { name: "HTML", stage: "core" },
      { name: "CSS", stage: "core" },
      { name: "JavaScript", stage: "core" },
      { name: "Responsive Design", stage: "core" },
    ],
  },
  {
    id: "backend",
    label: { id: "Backend & Bahasa Pemrograman", en: "Backend & Languages" },
    items: [
      { name: "PHP", stage: "learning" },
      { name: "TypeScript", stage: "learning" },
    ],
  },
  {
    id: "database",
    label: { id: "Database", en: "Database" },
    items: [
      { name: "SQL", stage: "core" },
      { name: "MariaDB", stage: "learning" },
      { name: "PostgreSQL", stage: "learning" },
    ],
  },
  {
    id: "tools",
    label: { id: "Tools & Version Control", en: "Tools & Version Control" },
    items: [
      { name: "Git", stage: "core" },
      { name: "GitHub", stage: "core" },
    ],
  },
];

const SOCIAL_LINKS: SocialLink[] = [
  { id: "github", label: "GitHub", url: "https://github.com/21-it" },
  {
    id: "linkedin",
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/asril-ilham-nur-firmansyah-4a58bb389",
  },
  {
    id: "instagram",
    label: "Instagram",
    url: "https://www.instagram.com/from.cael/",
  },
  { id: "email", label: "Email", url: "mailto:sselasa170@gmail.com" },
];

// ============================================================================
// 3. KAMUS TERJEMAHAN LENGKAP (ID / EN) — PRD F-02
// ============================================================================

const UI_TEXT = {
  id: {
    docTitle: "Zyre — Asril Ilham Nur Firmansyah | Full-Stack Developer",
    skipLink: "Lewati ke konten utama",
    nav: {
      ariaLabel: "Navigasi utama",
      home: "Beranda",
      about: "Tentang",
      projects: "Proyek",
      skills: "Keahlian",
      contact: "Kontak",
      modeGroupAria: "Pilih mode tampilan",
      modeTerminal: "Terminal",
      modeDesktop: "Desktop",
      langSwitchAria: "Ganti bahasa ke Bahasa Inggris",
      menuOpenAria: "Buka menu navigasi",
      menuCloseAria: "Tutup menu navigasi",
    },
    hero: {
      status: "Terbuka untuk Magang, Freelance & Kolaborasi",
      skipTyping: "Lewati animasi",
      ctaProjects: "Lihat Proyek",
      ctaContact: "Hubungi Saya",
    },
    cli: {
      toggleOpen: "Buka Command Bar",
      toggleClose: "Sembunyikan Command Bar",
      title: "Interactive Command Bar (Terarah)",
      placeholder: "Ketik perintah (mis. help, ls ./projects, mode desktop)...",
      inputAria: "Input perintah terminal",
      runBtn: "Jalankan",
      helpIntro: "Perintah resmi yang tersedia:",
      notFoundPrefix: "command not found:",
      notFoundSuffix: "Ketik 'help' untuk daftar perintah.",
      navigating: "Menuju bagian",
      switchedMode: "Mode tampilan diubah ke",
      switchedLang: "Bahasa diubah ke",
      noSocials: "Belum ada tautan sosial aktif.",
      socialHeader: "Tautan sosial aktif:",
    },
    about: {
      heading: "Tentang Saya",
      focusTitle: "Ringkasan Fokus",
      items: [
        { label: "Identitas", value: "Asril Ilham Nur Firmansyah (Zyre)" },
        { label: "Pendidikan", value: "SMK — Rekayasa Perangkat Lunak (RPL)" },
        { label: "Fokus Pengembangan", value: "Full-Stack Web Development" },
        {
          label: "Peluang Dicari",
          value: "Magang, Proyek Freelance & Kolaborasi",
        },
      ],
    },
    projects: {
      heading: "Proyek Pilihan",
      subtitle:
        "Karya yang dibangun secara mandiri untuk menyelesaikan masalah nyata.",
      filterAria: "Filter kategori proyek",
      allLabel: "Semua",
      categories: {
        "F&B": "F&B",
        "Service/SaaS": "Service/SaaS",
        "Environment/Social": "Environment/Social",
      } as Record<ProjectCategory, string>,
      roleLabel: "Peran",
      liveDemo: "Live Demo",
      githubRepo: "GitHub",
      privateBadge: "Private / Segera hadir",
      emptyFilter: "Tidak ada proyek pada kategori ini.",
      resetFilter: "Tampilkan Semua",
      placeholderPreview: "Pratinjau visual segera tersedia",
    },
    skills: {
      heading: "Keahlian & Tech Stack",
      subtitle:
        "Teknologi inti dan bidang yang sedang saya perdalam secara aktif.",
      stages: {
        core: "Dasar Utama",
        learning: "Sedang Diperdalam",
      } as Record<SkillStage, string>,
    },
    contact: {
      heading: "Hubungi Saya",
      subtitle:
        "Punya peluang magang, proyek freelance, atau ingin berdiskusi? Kirim pesan melalui form di bawah ini.",
      socialsTitle: "Tautan Platform",
      socialsHint: "Form kontak adalah jalur utama untuk menghubungi saya.",
      form: {
        name: "Nama",
        namePlaceholder: "Nama lengkap Anda",
        email: "Email",
        emailPlaceholder: "nama@email.com",
        subject: "Subjek (Opsional)",
        subjectPlaceholder: "Misal: Tawaran Magang / Proyek Website",
        message: "Pesan",
        messagePlaceholder: "Tuliskan pesan atau detail kebutuhan Anda...",
        submit: "Kirim Pesan",
        submitting: "[..] Mengirim pesan...",
        cooldownPrefix: "Tunggu",
        cooldownSuffix: "detik sebelum mengirim lagi",
        privacyNote:
          "Pesan hanya digunakan untuk membalas pertanyaan Anda melalui Web3Forms.",
        successMsg:
          "[OK] Message sent — Terima kasih! Pesan Anda berhasil dikirim.",
        apiErrorMsg:
          "[ERR] Gagal mengirim pesan ke layanan form. Silakan coba lagi beberapa saat lagi.",
        networkErrorMsg:
          "[ERR] Koneksi terputus atau waktu habis (10 detik). Periksa jaringan Anda lalu coba lagi.",
        missingKeyMsg:
          "[WARN] Formulir kontak belum terhubung ke VITE_WEB3FORMS_ACCESS_KEY. Hubungi pemilik proyek melalui tautan sosial atau konfigurasikan environment variable.",
        retryHint:
          "Isi pesan Anda tetap tersimpan—Anda bisa langsung mencoba kirim ulang.",
      },
      validation: {
        nameRequired: "Nama wajib diisi.",
        nameLength: "Nama harus terdiri dari 2 hingga 80 karakter.",
        emailRequired: "Email wajib diisi.",
        emailInvalid: "Masukkan alamat email yang valid.",
        emailLength: "Email maksimal 120 karakter.",
        subjectLength: "Subjek maksimal 120 karakter.",
        messageRequired: "Pesan wajib diisi.",
        messageLength: "Pesan harus terdiri dari 10 hingga 1500 karakter.",
      },
    },
    notFound: {
      cmd: "cd /404",
      title: "404 — Halaman Tidak Ditemukan",
      desc: "Path yang Anda akses tidak tersedia di portofolio ini.",
      backHome: "Kembali ke Beranda",
    },
    errorBoundary: {
      title: "Terjadi Kesalahan Tampilan",
      desc: "Aplikasi mengalami kendala tak terduga. Muat ulang halaman untuk memulihkan tampilan.",
      reload: "Muat Ulang Halaman",
    },
    footer: {
      rights: "Hak cipta dilindungi.",
      note: "Portofolio Statis — Dark Mode Only.",
    },
  },
  en: {
    docTitle: "Zyre — Asril Ilham Nur Firmansyah | Full-Stack Developer",
    skipLink: "Skip to main content",
    nav: {
      ariaLabel: "Primary navigation",
      home: "Home",
      about: "About",
      projects: "Projects",
      skills: "Skills",
      contact: "Contact",
      modeGroupAria: "Choose view mode",
      modeTerminal: "Terminal",
      modeDesktop: "Desktop",
      langSwitchAria: "Switch language to Indonesian",
      menuOpenAria: "Open navigation menu",
      menuCloseAria: "Close navigation menu",
    },
    hero: {
      status: "Open for Internship, Freelance & Collaboration",
      skipTyping: "Skip animation",
      ctaProjects: "View Projects",
      ctaContact: "Contact Me",
    },
    cli: {
      toggleOpen: "Open Command Bar",
      toggleClose: "Hide Command Bar",
      title: "Interactive Command Bar (Guided)",
      placeholder:
        "Type a command (e.g., help, ls ./projects, mode desktop)...",
      inputAria: "Terminal command input",
      runBtn: "Run",
      helpIntro: "Available official commands:",
      notFoundPrefix: "command not found:",
      notFoundSuffix: "Type 'help' for available commands.",
      navigating: "Scrolling to section",
      switchedMode: "View mode switched to",
      switchedLang: "Language switched to",
      noSocials: "No active social links configured yet.",
      socialHeader: "Active social links:",
    },
    about: {
      heading: "About Me",
      focusTitle: "Focus Summary",
      items: [
        { label: "Identity", value: "Asril Ilham Nur Firmansyah (Zyre)" },
        {
          label: "Education",
          value: "Vocational High School — Software Engineering (RPL)",
        },
        { label: "Development Focus", value: "Full-Stack Web Development" },
        {
          label: "Opportunities",
          value: "Internship, Freelance & Collaboration",
        },
      ],
    },
    projects: {
      heading: "Featured Projects",
      subtitle:
        "Projects built independently to deliver practical digital solutions.",
      filterAria: "Filter projects by category",
      allLabel: "All",
      categories: {
        "F&B": "F&B",
        "Service/SaaS": "Service/SaaS",
        "Environment/Social": "Environment/Social",
      } as Record<ProjectCategory, string>,
      roleLabel: "Role",
      liveDemo: "Live Demo",
      githubRepo: "GitHub",
      privateBadge: "Private / Coming soon",
      emptyFilter: "No projects found in this category.",
      resetFilter: "Show All",
      placeholderPreview: "Visual preview coming soon",
    },
    skills: {
      heading: "Skills & Tech Stack",
      subtitle: "Core fundamentals and technologies I am actively deepening.",
      stages: {
        core: "Core Foundation",
        learning: "Actively Learning",
      } as Record<SkillStage, string>,
    },
    contact: {
      heading: "Get In Touch",
      subtitle:
        "Have an internship opportunity, freelance project, or want to connect? Send a message below.",
      socialsTitle: "Social Platforms",
      socialsHint: "The contact form is the primary way to reach me.",
      form: {
        name: "Name",
        namePlaceholder: "Your full name",
        email: "Email",
        emailPlaceholder: "name@email.com",
        subject: "Subject (Optional)",
        subjectPlaceholder: "e.g., Internship / Website Project",
        message: "Message",
        messagePlaceholder: "Write your message or project inquiry here...",
        submit: "Send Message",
        submitting: "[..] Sending message...",
        cooldownPrefix: "Please wait",
        cooldownSuffix: "seconds before sending again",
        privacyNote:
          "Your message is only used to reply to your inquiry via Web3Forms.",
        successMsg:
          "[OK] Message sent — Thank you! Your message has been delivered.",
        apiErrorMsg:
          "[ERR] Failed to submit to the form service. Please try again shortly.",
        networkErrorMsg:
          "[ERR] Connection lost or request timed out (10s). Check your network and try again.",
        missingKeyMsg:
          "[WARN] Contact form is not connected to VITE_WEB3FORMS_ACCESS_KEY yet. Please reach out via social links or configure the environment variable.",
        retryHint:
          "Your message text is preserved—you can retry sending immediately.",
      },
      validation: {
        nameRequired: "Name is required.",
        nameLength: "Name must be between 2 and 80 characters.",
        emailRequired: "Email is required.",
        emailInvalid: "Please enter a valid email address.",
        emailLength: "Email must be at most 120 characters.",
        subjectLength: "Subject must be at most 120 characters.",
        messageRequired: "Message is required.",
        messageLength: "Message must be between 10 and 1500 characters.",
      },
    },
    notFound: {
      cmd: "cd /404",
      title: "404 — Page Not Found",
      desc: "The path you requested does not exist on this portfolio.",
      backHome: "Back to Home",
    },
    errorBoundary: {
      title: "Unexpected Display Error",
      desc: "The application encountered an unexpected issue. Reload the page to recover.",
      reload: "Reload Page",
    },
    footer: {
      rights: "All rights reserved.",
      note: "Static Portfolio — Dark Mode Only.",
    },
  },
} as const;

// ============================================================================
// 4. HOOKS: useReducedMotion & useTypewriter (PRD F-04 & AC-05)
// ============================================================================

function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() => {
    if (typeof window === "undefined" || !window.matchMedia) return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return reduced;
}

function useTypewriter(
  text: string,
  options: { durationMs?: number; reducedMotion: boolean },
) {
  const { durationMs = 900, reducedMotion } = options;
  const [displayed, setDisplayed] = useState<string>(() =>
    reducedMotion ? text : "",
  );
  const [isDone, setIsDone] = useState<boolean>(() => reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setDisplayed(text);
      setIsDone(true);
      return;
    }

    setDisplayed("");
    setIsDone(false);

    const chars = Array.from(text);
    if (chars.length === 0) {
      setIsDone(true);
      return;
    }

    // Pastikan durasi total <= 1.5 detik sesuai PRD F-04
    const safeDuration = Math.min(durationMs, 1400);
    const stepMs = Math.max(25, Math.floor(safeDuration / chars.length));
    let index = 0;

    const timer = window.setInterval(() => {
      index += 1;
      setDisplayed(chars.slice(0, index).join(""));
      if (index >= chars.length) {
        window.clearInterval(timer);
        setIsDone(true);
      }
    }, stepMs);

    return () => window.clearInterval(timer);
  }, [text, durationMs, reducedMotion]);

  const skip = () => {
    setDisplayed(text);
    setIsDone(true);
  };

  return { displayed, isDone, skip };
}

// ============================================================================
// 5. CONTEXT PREFERENSI (MODE + BAHASA + LOCALSTORAGE + ?lang=)
// ============================================================================

interface AppPreferencesContextValue {
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  lang: Language;
  setLang: (lang: Language) => void;
  reducedMotion: boolean;
}

const AppPreferencesContext = createContext<AppPreferencesContextValue | null>(
  null,
);

function getInitialViewMode(): ViewMode {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY_MODE);
    if (saved === "terminal" || saved === "desktop") return saved;
  } catch {
    // Abaikan jika storage tidak tersedia
  }
  return DEFAULT_VIEW_MODE;
}

function getInitialLanguage(): Language {
  try {
    const params = new URLSearchParams(window.location.search);
    const queryLang = params.get("lang")?.toLowerCase();
    if (queryLang === "en" || queryLang === "id") {
      return queryLang;
    }
    const saved = window.localStorage.getItem(STORAGE_KEY_LANG);
    if (saved === "en" || saved === "id") return saved;
  } catch {
    // Abaikan jika storage/URL tidak tersedia
  }
  return DEFAULT_LANGUAGE;
}

function AppPreferencesProvider({ children }: { children: React.ReactNode }) {
  const [viewMode, setViewModeState] = useState<ViewMode>(getInitialViewMode);
  const [lang, setLangState] = useState<Language>(getInitialLanguage);
  const reducedMotion = useReducedMotion();

  const setViewMode = (mode: ViewMode) => {
    setViewModeState(mode);
    try {
      window.localStorage.setItem(STORAGE_KEY_MODE, mode);
    } catch {
      // Abaikan
    }
  };

  const setLang = (nextLang: Language) => {
    setLangState(nextLang);
    try {
      window.localStorage.setItem(STORAGE_KEY_LANG, nextLang);
    } catch {
      // Abaikan
    }
  };

  // Sinkronkan <html lang>, document.title, dan JSON-LD Person schema (PRD 9.1)
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = UI_TEXT[lang].docTitle;
  }, [lang]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_LANG, lang);
    } catch {
      // Abaikan
    }
  }, [lang]);

  useEffect(() => {
    const scriptId = "zyre-person-jsonld";
    if (document.getElementById(scriptId)) return;

    const siteUrl = getEnvVar("VITE_SITE_URL");
    const sameAs = SOCIAL_LINKS.filter(
      (item) => item.id !== "email" && isSafeUrl(item.url),
    ).map((item) => item.url as string);

    const schema = {
      "@context": "https://schema.org",
      "@type": "Person",
      name: PROFILE.fullName,
      alternateName: PROFILE.stageName,
      jobTitle: "Full-Stack Developer",
      ...(siteUrl ? { url: siteUrl } : {}),
      ...(sameAs.length > 0 ? { sameAs } : {}),
    };

    const script = document.createElement("script");
    script.id = scriptId;
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);

    return () => {
      script.remove();
    };
  }, []);

  const value = useMemo(
    () => ({ viewMode, setViewMode, lang, setLang, reducedMotion }),
    [viewMode, lang, reducedMotion],
  );

  return (
    <AppPreferencesContext.Provider value={value}>
      {children}
    </AppPreferencesContext.Provider>
  );
}

function useAppPreferences(): AppPreferencesContextValue {
  const ctx = useContext(AppPreferencesContext);
  if (!ctx) {
    throw new Error(
      "useAppPreferences must be used within AppPreferencesProvider",
    );
  }
  return ctx;
}

// ============================================================================
// 6. VALIDASI FORM & WEB3FORMS CLIENT (PRD BAGIAN 7)
// ============================================================================

interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
  botcheck: boolean;
}

type ContactFormErrors = Partial<
  Record<"name" | "email" | "subject" | "message", string>
>;

function validateContactForm(
  values: ContactFormValues,
  lang: Language,
): ContactFormErrors {
  const v = UI_TEXT[lang].contact.validation;
  const errors: ContactFormErrors = {};

  const name = values.name.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (!name) {
    errors.name = v.nameRequired;
  } else if (name.length < 2 || name.length > 80) {
    errors.name = v.nameLength;
  }

  if (!email) {
    errors.email = v.emailRequired;
  } else if (email.length > 120) {
    errors.email = v.emailLength;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = v.emailInvalid;
  }

  if (subject.length > 120) {
    errors.subject = v.subjectLength;
  }

  if (!message) {
    errors.message = v.messageRequired;
  } else if (message.length < 10 || message.length > 1500) {
    errors.message = v.messageLength;
  }

  return errors;
}

type Web3FormsResult =
  | { status: "success" }
  | { status: "missing_key" }
  | { status: "api_error" }
  | { status: "network_error" }
  | { status: "bot_blocked" };

async function submitToWeb3Forms(
  values: ContactFormValues,
): Promise<Web3FormsResult> {
  // Honeypot anti-spam: batalkan diam-diam tanpa memanggil API
  if (values.botcheck) {
    return { status: "bot_blocked" };
  }

  const accessKey = getEnvVar("VITE_WEB3FORMS_ACCESS_KEY");
  if (!accessKey) {
    return { status: "missing_key" };
  }

  const controller = new AbortController();
  const timeoutId = window.setTimeout(
    () => controller.abort(),
    REQUEST_TIMEOUT_MS,
  );

  try {
    const cleanSubject = values.subject.trim();
    const payload = {
      access_key: accessKey,
      subject: `[Zyre Portfolio] ${cleanSubject || "Pesan Baru"}`,
      from_name: "Zyre Portfolio",
      name: values.name.trim(),
      email: values.email.trim(),
      message: values.message.trim(),
      botcheck: false,
    };

    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    if (!response.ok) {
      return { status: "api_error" };
    }

    const data = (await response.json()) as { success?: boolean };
    if (data.success === true) {
      return { status: "success" };
    }
    return { status: "api_error" };
  } catch {
    return { status: "network_error" };
  } finally {
    window.clearTimeout(timeoutId);
  }
}

// ============================================================================
// 7. WHITELIST COMMAND BAR HELPER (PRD BAGIAN 3.2 & 8)
// ============================================================================

const QUICK_COMMANDS = [
  "help",
  "whoami",
  "cat about.txt",
  "ls ./projects",
  "./skills --list",
  "./contact.sh",
  "social",
  "mode desktop",
  "clear",
] as const;

interface CommandOutputEntry {
  id: number;
  command: string;
  lines: string[];
  tone: "default" | "accent" | "error" | "info";
}

function scrollToSection(id: string, reducedMotion: boolean) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({
    behavior: reducedMotion ? "auto" : "smooth",
    block: "start",
  });
}

// ============================================================================
// 8. GLOBAL ERROR BOUNDARY (PRD F-06)
// ============================================================================

interface ErrorBoundaryState {
  hasError: boolean;
}

class ErrorBoundary extends Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch() {
    // Error tertangkap secara aman tanpa mengekspos stack trace ke UI
  }

  render() {
    if (this.state.hasError) {
      const savedLang: Language =
        typeof window !== "undefined" &&
        window.localStorage.getItem(STORAGE_KEY_LANG) === "en"
          ? "en"
          : "id";
      const copy = UI_TEXT[savedLang].errorBoundary;

      return (
        <div className="min-h-screen bg-[#0D1117] text-[#E6EDF3] flex items-center justify-center p-6 font-mono">
          <div className="max-w-md w-full bg-[#161B22] border border-[#30363D] rounded-lg p-6 space-y-4">
            <div className="flex items-center gap-2 text-[#F85149]">
              <AlertTriangle className="w-5 h-5 shrink-0" />
              <h1 className="text-lg font-bold">{copy.title}</h1>
            </div>
            <p className="text-sm text-[#8B949E] leading-relaxed">
              {copy.desc}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 px-4 min-h-[44px] rounded-md bg-[#39D353] text-[#0D1117] font-semibold text-sm hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#39D353]"
            >
              <RefreshCw className="w-4 h-4" />
              <span>{copy.reload}</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

// ============================================================================
// 9. KOMPONEN UI & LAYOUT
// ============================================================================

function SkipLink() {
  const { lang } = useAppPreferences();
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2.5 focus:rounded-md focus:bg-[#39D353] focus:text-[#0D1117] focus:font-semibold focus:text-sm focus:outline-none focus:ring-2 focus:ring-[#E6EDF3]"
    >
      {UI_TEXT[lang].skipLink}
    </a>
  );
}

function SectionPromptHeader({
  command,
  heading,
  subtitle,
}: {
  command: string;
  heading: string;
  subtitle?: string;
}) {
  const { viewMode, reducedMotion } = useAppPreferences();
  const isTerminal = viewMode === "terminal";

  if (isTerminal) {
    return (
      <div className="mb-6">
        <div className="flex flex-wrap items-center gap-1.5 font-mono text-sm sm:text-base">
          <span className="text-[#39D353] font-semibold">zyre@portfolio</span>
          <span className="text-[#8B949E]">:</span>
          <span className="text-[#58A6FF]">~</span>
          <span className="text-[#8B949E]">$</span>
          <h2 className="text-[#E6EDF3] font-semibold inline">{command}</h2>
          <span
            aria-hidden="true"
            className={`inline-block w-2 h-4 bg-[#39D353] ml-0.5 ${
              reducedMotion ? "" : "animate-pulse"
            }`}
          />
        </div>
        {subtitle && (
          <p className="mt-2 text-sm text-[#8B949E] font-mono border-l-2 border-[#30363D] pl-3">
            # {subtitle}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="mb-8">
      <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-[#161B22] border border-[#30363D] text-xs font-mono text-[#39D353] mb-3">
        <span aria-hidden="true">$</span>
        <span>{command}</span>
      </div>
      <h2 className="text-2xl sm:text-3xl font-bold text-[#E6EDF3] tracking-tight">
        {heading}
      </h2>
      {subtitle && (
        <p className="mt-2 text-sm sm:text-base text-[#8B949E] max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}

function Navbar() {
  const { viewMode, setViewMode, lang, setLang, reducedMotion } =
    useAppPreferences();
  const [menuOpen, setMenuOpen] = useState(false);
  const isTerminal = viewMode === "terminal";
  const t = UI_TEXT[lang].nav;

  const navItems: { id: string; label: string; cliLabel: string }[] = [
    { id: "home", label: t.home, cliLabel: "./home" },
    { id: "about", label: t.about, cliLabel: "./about" },
    { id: "projects", label: t.projects, cliLabel: "./projects" },
    { id: "skills", label: t.skills, cliLabel: "./skills" },
    { id: "contact", label: t.contact, cliLabel: "./contact" },
  ];

  const handleNavClick = (id: string) => {
    setMenuOpen(false);
    scrollToSection(id, reducedMotion);
  };

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 bg-[#0D1117]/95 backdrop-blur-sm border-b border-[#30363D]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 min-h-[64px] flex items-center justify-between gap-3">
        {/* Brand */}
        <button
          type="button"
          onClick={() => handleNavClick("home")}
          className="inline-flex items-center gap-1.5 min-h-[44px] px-1 text-left rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#39D353]"
        >
          {isTerminal ? (
            <span className="font-mono font-bold text-sm sm:text-base text-[#E6EDF3]">
              <span className="text-[#39D353]">&gt;_</span> zyre@portfolio
            </span>
          ) : (
            <span className="font-sans font-extrabold text-lg sm:text-xl tracking-tight text-[#E6EDF3]">
              Zyre<span className="text-[#39D353]">.</span>
            </span>
          )}
        </button>

        {/* Desktop Nav */}
        <nav
          aria-label={t.ariaLabel}
          className="hidden md:flex items-center gap-1"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className="px-3 min-h-[44px] text-sm text-[#8B949E] hover:text-[#E6EDF3] hover:bg-[#161B22] rounded-md transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#39D353]"
            >
              {isTerminal ? item.cliLabel : item.label}
            </button>
          ))}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2">
          {/* Dual View Mode Toggle (F-01) */}
          <div
            role="group"
            aria-label={t.modeGroupAria}
            className="inline-flex items-center bg-[#161B22] border border-[#30363D] rounded-md p-0.5"
          >
            <button
              type="button"
              aria-pressed={isTerminal}
              onClick={() => setViewMode("terminal")}
              className={`inline-flex items-center justify-center gap-1.5 px-2.5 min-h-[40px] min-w-[40px] rounded text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#39D353] ${
                isTerminal
                  ? "bg-[#39D353] text-[#0D1117] font-semibold"
                  : "text-[#8B949E] hover:text-[#E6EDF3]"
              }`}
            >
              <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">{t.modeTerminal}</span>
            </button>
            <button
              type="button"
              aria-pressed={!isTerminal}
              onClick={() => setViewMode("desktop")}
              className={`inline-flex items-center justify-center gap-1.5 px-2.5 min-h-[40px] min-w-[40px] rounded text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#39D353] ${
                !isTerminal
                  ? "bg-[#39D353] text-[#0D1117] font-semibold"
                  : "text-[#8B949E] hover:text-[#E6EDF3]"
              }`}
            >
              <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">{t.modeDesktop}</span>
            </button>
          </div>

          {/* Dual Language Switcher (F-02) */}
          <button
            type="button"
            onClick={() => setLang(lang === "id" ? "en" : "id")}
            aria-label={t.langSwitchAria}
            aria-pressed={lang === "en"}
            className="inline-flex items-center justify-center gap-1.5 px-3 min-h-[44px] min-w-[44px] bg-[#161B22] border border-[#30363D] hover:border-[#8B949E] rounded-md text-xs font-mono text-[#E6EDF3] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#39D353]"
          >
            <Globe className="w-3.5 h-3.5 text-[#58A6FF]" aria-hidden="true" />
            <span
              className={
                lang === "id" ? "text-[#39D353] font-bold" : "text-[#8B949E]"
              }
            >
              ID
            </span>
            <span className="text-[#30363D]" aria-hidden="true">
              /
            </span>
            <span
              className={
                lang === "en" ? "text-[#39D353] font-bold" : "text-[#8B949E]"
              }
            >
              EN
            </span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? t.menuCloseAria : t.menuOpenAria}
            className="md:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] bg-[#161B22] border border-[#30363D] rounded-md text-[#E6EDF3] hover:border-[#8B949E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#39D353]"
          >
            {menuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <nav
          aria-label={t.ariaLabel}
          className="md:hidden bg-[#161B22] border-t border-[#30363D] px-4 py-3 space-y-1"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className="w-full text-left px-3 min-h-[44px] rounded-md text-sm text-[#E6EDF3] hover:bg-[#0D1117] flex items-center justify-between focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#39D353]"
            >
              <span>{isTerminal ? item.cliLabel : item.label}</span>
              <ArrowRight
                className="w-4 h-4 text-[#8B949E]"
                aria-hidden="true"
              />
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}

// ============================================================================
// 10. INTERACTIVE COMMAND BAR (TERARAH / WHITELIST — TERMINAL MODE ONLY)
// ============================================================================

function CommandBar() {
  const { setViewMode, lang, setLang, reducedMotion } = useAppPreferences();
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<CommandOutputEntry[]>([]);
  const [mobileOpen, setMobileOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const nextIdRef = useRef(1);
  const t = UI_TEXT[lang].cli;

  const pushOutput = (
    command: string,
    lines: string[],
    tone: CommandOutputEntry["tone"] = "default",
  ) => {
    const id = nextIdRef.current++;
    setHistory((prev) => [...prev.slice(-4), { id, command, lines, tone }]);
  };

  const executeCommand = (rawInput: string) => {
    const trimmed = rawInput.trim();
    if (!trimmed) return;

    const safeInput = trimmed.slice(0, COMMAND_MAX_LENGTH);
    const normalized = safeInput.toLowerCase();

    switch (normalized) {
      case "help":
        pushOutput(
          safeInput,
          [
            t.helpIntro,
            "help | whoami | cat about.txt | ls ./projects | ./skills --list | ./contact.sh | social | mode desktop | mode terminal | lang id | lang en | clear",
          ],
          "info",
        );
        break;
      case "whoami":
        scrollToSection("home", reducedMotion);
        pushOutput(
          safeInput,
          [
            `${PROFILE.stageName} (${PROFILE.fullName}) — ${PROFILE.role[lang]}`,
          ],
          "accent",
        );
        break;
      case "cat about.txt":
        scrollToSection("about", reducedMotion);
        pushOutput(safeInput, [`${t.navigating} #about...`], "accent");
        break;
      case "ls ./projects":
        scrollToSection("projects", reducedMotion);
        pushOutput(safeInput, [`${t.navigating} #projects...`], "accent");
        break;
      case "./skills --list":
        scrollToSection("skills", reducedMotion);
        pushOutput(safeInput, [`${t.navigating} #skills...`], "accent");
        break;
      case "./contact.sh":
        scrollToSection("contact", reducedMotion);
        pushOutput(safeInput, [`${t.navigating} #contact...`], "accent");
        break;
      case "social": {
        const activeSocials = SOCIAL_LINKS.filter((item) =>
          isSafeUrl(item.url),
        );
        if (activeSocials.length === 0) {
          pushOutput(safeInput, [t.noSocials], "default");
        } else {
          pushOutput(
            safeInput,
            [
              t.socialHeader,
              ...activeSocials.map((item) =>
                item.id === "email"
                  ? `- ${item.label}: [Form / mailto]`
                  : `- ${item.label}: ${item.url}`,
              ),
            ],
            "info",
          );
        }
        break;
      }
      case "mode desktop":
        setViewMode("desktop");
        break;
      case "mode terminal":
        setViewMode("terminal");
        pushOutput(safeInput, [`${t.switchedMode} Terminal.`], "accent");
        break;
      case "lang id":
        setLang("id");
        pushOutput(safeInput, ["Bahasa diubah ke Indonesia (ID)."], "accent");
        break;
      case "lang en":
        setLang("en");
        pushOutput(safeInput, ["Language switched to English (EN)."], "accent");
        break;
      case "clear":
        setHistory([]);
        break;
      default:
        // Dirender sebagai plain text React (zero XSS, zero eval)
        pushOutput(
          safeInput,
          [`${t.notFoundPrefix} ${safeInput}. ${t.notFoundSuffix}`],
          "error",
        );
        break;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeCommand(input);
    setInput("");
  };

  return (
    <div className="mt-8 pt-6 border-t border-[#30363D]">
      {/* Mobile Collapsible Header */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="text-xs font-mono text-[#8B949E]">{t.title}</span>
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          className="sm:hidden inline-flex items-center gap-1 px-2.5 min-h-[36px] rounded-md bg-[#0D1117] border border-[#30363D] text-xs font-mono text-[#E6EDF3]"
        >
          <span>{mobileOpen ? t.toggleClose : t.toggleOpen}</span>
          {mobileOpen ? (
            <ChevronUp className="w-3.5 h-3.5" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5" />
          )}
        </button>
      </div>

      <div className={`${mobileOpen ? "block" : "hidden"} sm:block space-y-3`}>
        {/* Quick-Command Chips */}
        <div className="flex flex-wrap gap-1.5">
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => executeCommand(cmd)}
              className="px-2.5 py-1.5 min-h-[36px] rounded-md bg-[#0D1117] border border-[#30363D] hover:border-[#39D353] text-xs font-mono text-[#E6EDF3] hover:text-[#39D353] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#39D353]"
            >
              {cmd}
            </button>
          ))}
        </div>

        {/* Output Panel (aria-live="polite") */}
        <div aria-live="polite" className="space-y-2">
          {history.length > 0 && (
            <div className="bg-[#0D1117] border border-[#30363D] rounded-md p-3 font-mono text-xs space-y-2">
              {history.map((entry) => (
                <div key={entry.id} className="space-y-1 break-words">
                  <div className="text-[#8B949E]">
                    <span className="text-[#39D353]">zyre@portfolio:~$</span>{" "}
                    {entry.command}
                  </div>
                  {entry.lines.map((line, idx) => (
                    <div
                      key={idx}
                      className={`pl-3 ${
                        entry.tone === "error"
                          ? "text-[#F85149]"
                          : entry.tone === "accent"
                            ? "text-[#39D353]"
                            : entry.tone === "info"
                              ? "text-[#58A6FF]"
                              : "text-[#E6EDF3]"
                      }`}
                    >
                      {line}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Input Line */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row gap-2"
        >
          <div
            onClick={() => inputRef.current?.focus()}
            className="flex-1 flex items-center gap-2 bg-[#0D1117] border border-[#30363D] focus-within:border-[#39D353] rounded-md px-3 min-h-[44px] cursor-text"
          >
            <span className="text-xs font-mono text-[#39D353] font-semibold shrink-0">
              zyre@portfolio:~$
            </span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              maxLength={COMMAND_MAX_LENGTH}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.placeholder}
              aria-label={t.inputAria}
              autoComplete="off"
              spellCheck={false}
              className="w-full bg-transparent text-xs sm:text-sm font-mono text-[#E6EDF3] placeholder-[#8B949E] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="px-4 min-h-[44px] rounded-md bg-[#39D353] text-[#0D1117] font-mono font-semibold text-xs sm:text-sm hover:opacity-90 transition-opacity focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#39D353]"
          >
            {t.runBtn}
          </button>
        </form>
      </div>
    </div>
  );
}

// ============================================================================
// 11. SECTIONS (HERO, ABOUT, PROJECTS, SKILLS, CONTACT)
// ============================================================================

function HeroSection() {
  const { viewMode, lang, reducedMotion } = useAppPreferences();
  const isTerminal = viewMode === "terminal";
  const t = UI_TEXT[lang].hero;

  const { displayed, isDone, skip } = useTypewriter(
    "zyre@portfolio:~$ whoami",
    {
      durationMs: 900,
      reducedMotion,
    },
  );

  return (
    <section id="home" className="scroll-mt-24">
      <div
        className={`bg-[#161B22] border border-[#30363D] ${
          isTerminal ? "rounded-md" : "rounded-lg"
        } overflow-hidden`}
      >
        {isTerminal && (
          <div className="bg-[#0D1117] border-b border-[#30363D] px-4 py-2.5 flex items-center justify-between">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="w-2.5 h-2.5 rounded-full bg-[#F85149]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#D29922]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#39D353]" />
            </div>
            <span className="text-xs font-mono text-[#8B949E]">
              zyre@portfolio — bash
            </span>
            <span className="text-xs font-mono text-[#39D353]">READ-ONLY+</span>
          </div>
        )}

        <div className="p-5 sm:p-8">
          {/* Status Indicator */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#0D1117] border border-[#30363D] text-xs font-mono text-[#39D353] mb-5">
            <span
              aria-hidden="true"
              className={`w-2 h-2 rounded-full bg-[#39D353] ${
                reducedMotion ? "" : "animate-pulse"
              }`}
            />
            <span>{t.status}</span>
          </div>

          {/* Prompt Line dengan min-height tetap (anti-CLS) */}
          <div className="min-h-[46px] flex flex-wrap items-center justify-between gap-2 bg-[#0D1117] border border-[#30363D] rounded-md px-4 py-2.5 mb-6 font-mono text-sm">
            <div className="flex items-center gap-1 break-all">
              <span className="text-[#39D353]">{displayed}</span>
              <span
                aria-hidden="true"
                className={`inline-block w-2 h-4 bg-[#39D353] ${
                  reducedMotion ? "" : "animate-pulse"
                }`}
              />
            </div>
            {!isDone && !reducedMotion && (
              <button
                type="button"
                onClick={skip}
                className="text-xs text-[#8B949E] hover:text-[#E6EDF3] underline underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#39D353]"
              >
                {t.skipTyping}
              </button>
            )}
          </div>

          {/* Tepat satu <h1> per halaman (PRD 9.1) */}
          <div className="space-y-2.5">
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#E6EDF3]">
              {isTerminal ? (
                <>
                  <span className="text-[#39D353]" aria-hidden="true">
                    &gt;{" "}
                  </span>
                  {PROFILE.stageName}
                </>
              ) : (
                <>
                  {PROFILE.stageName}
                  <span className="text-[#39D353]">.</span>
                </>
              )}
            </h1>
            <p className="text-lg sm:text-xl font-semibold text-[#58A6FF]">
              {PROFILE.fullName}
            </p>
            <p className="text-sm sm:text-base text-[#8B949E] max-w-2xl">
              {PROFILE.role[lang]}
            </p>
          </div>

          {/* Quick CTAs */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => scrollToSection("projects", reducedMotion)}
              className="inline-flex items-center justify-center gap-2 px-5 min-h-[44px] rounded-md bg-[#39D353] text-[#0D1117] font-semibold text-sm hover:opacity-90 transition-opacity focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#39D353]"
            >
              <span>{t.ctaProjects}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("contact", reducedMotion)}
              className="inline-flex items-center justify-center gap-2 px-5 min-h-[44px] rounded-md bg-[#0D1117] border border-[#30363D] hover:border-[#39D353] text-[#E6EDF3] font-medium text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#39D353]"
            >
              <Mail className="w-4 h-4 text-[#39D353]" aria-hidden="true" />
              <span>{t.ctaContact}</span>
            </button>
          </div>

          {/* Command Bar Terarah (Hanya tampil di Terminal Mode) */}
          {isTerminal && <CommandBar />}
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  const { viewMode, lang } = useAppPreferences();
  const isTerminal = viewMode === "terminal";
  const t = UI_TEXT[lang].about;

  return (
    <section id="about" className="scroll-mt-24">
      <SectionPromptHeader command="cat about.txt" heading={t.heading} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div
          className={`lg:col-span-7 bg-[#161B22] border border-[#30363D] p-5 sm:p-6 ${
            isTerminal ? "rounded-md" : "rounded-lg"
          }`}
        >
          <p className="text-sm sm:text-base text-[#E6EDF3] leading-relaxed">
            {PROFILE.about[lang]}
          </p>
        </div>

        <div
          className={`lg:col-span-5 bg-[#161B22] border border-[#30363D] p-5 sm:p-6 ${
            isTerminal ? "rounded-md" : "rounded-lg"
          }`}
        >
          <h3 className="text-sm font-semibold text-[#39D353] font-mono mb-4">
            {t.focusTitle}
          </h3>
          <dl className="space-y-3 text-sm">
            {t.items.map((item) => (
              <div
                key={item.label}
                className="border-b border-[#30363D]/60 last:border-b-0 pb-2.5 last:pb-0"
              >
                <dt className="text-xs text-[#8B949E]">{item.label}</dt>
                <dd className="text-[#E6EDF3] font-medium mt-0.5">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: ProjectItem }) {
  const { viewMode, lang } = useAppPreferences();
  const isTerminal = viewMode === "terminal";
  const t = UI_TEXT[lang].projects;

  const hasLive = isSafeUrl(project.liveUrl);
  const hasRepo = isSafeUrl(project.repoUrl);
  const hasAnyLink = hasLive || hasRepo;

  return (
    <article
      className={`bg-[#161B22] border border-[#30363D] hover:border-[#39D353]/70 transition-colors flex flex-col overflow-hidden ${
        isTerminal ? "rounded-md" : "rounded-lg"
      }`}
    >
      {/* Rasio tetap aspect-video untuk mencegah CLS (PRD 9.2) */}
      <div className="aspect-video w-full bg-[#0D1117] border-b border-[#30363D] flex flex-col justify-between p-4 relative overflow-hidden">
        {project.thumbnailUrl ? (
          <img
            src={project.thumbnailUrl}
            alt={project.thumbnailAlt?.[lang] ?? project.title}
            loading="lazy"
            className="w-full h-full object-cover"
          />
        ) : (
          <>
            <div className="flex items-center justify-between text-xs font-mono text-[#8B949E]">
              <span className="inline-flex items-center gap-1.5 text-[#39D353]">
                <FolderGit2 className="w-3.5 h-3.5" aria-hidden="true" />
                ./{project.id}
              </span>
              <span className="text-[#58A6FF]">
                {t.categories[project.category]}
              </span>
            </div>
            <div className="my-auto py-2">
              <p className="font-mono text-base font-bold text-[#E6EDF3] truncate">
                {project.title}
              </p>
              <p className="font-mono text-xs text-[#8B949E] mt-1">
                {t.placeholderPreview}
              </p>
            </div>
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-1 w-8 rounded bg-[#39D353]/70" />
              <span className="h-1 w-4 rounded bg-[#58A6FF]/50" />
              <span className="h-1 w-2 rounded bg-[#30363D]" />
            </div>
          </>
        )}
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5 text-xs">
          <span className="px-2 py-0.5 rounded bg-[#0D1117] border border-[#30363D] font-mono text-[#58A6FF]">
            {t.categories[project.category]}
          </span>
          <span className="text-[#8B949E] font-mono">
            {t.roleLabel}:{" "}
            <span className="text-[#E6EDF3]">{project.role[lang]}</span>
          </span>
        </div>

        <h3 className="text-lg font-bold text-[#E6EDF3] mb-2">
          {project.title}
        </h3>
        <p className="text-sm text-[#8B949E] leading-relaxed flex-1 mb-4">
          {project.description[lang]}
        </p>

        {/* Tech Stack (hanya render jika pemilik sudah mengisi daftar riil) */}
        {project.techStack.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 rounded bg-[#0D1117] border border-[#30363D] text-xs font-mono text-[#E6EDF3]"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        {/* Action Links — sembunyikan bila null, nol href="#" (PRD 2.3 & AC-04) */}
        <div className="pt-4 border-t border-[#30363D] flex flex-wrap items-center gap-2">
          {hasLive && (
            <a
              href={project.liveUrl as string}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 min-h-[44px] rounded-md bg-[#39D353] text-[#0D1117] font-semibold text-xs hover:opacity-90 transition-opacity focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#39D353]"
            >
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.liveDemo}</span>
            </a>
          )}
          {hasRepo && (
            <a
              href={project.repoUrl as string}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 min-h-[44px] rounded-md bg-[#0D1117] border border-[#30363D] hover:border-[#39D353] text-[#E6EDF3] font-medium text-xs transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#39D353]"
            >
              <Github className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.githubRepo}</span>
            </a>
          )}
          {!hasAnyLink && (
            <span className="inline-flex items-center px-2.5 py-1.5 rounded bg-[#0D1117] border border-[#30363D] text-xs font-mono text-[#8B949E]">
              {t.privateBadge}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

function ProjectsSection() {
  const { lang } = useAppPreferences();
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProjectCategory
  >("All");
  const t = UI_TEXT[lang].projects;

  // Aturan anti-tombol kosong (PRD F-03): hanya tampilkan kategori dengan >= 1 proyek
  const availableCategories = useMemo(() => {
    const order: ProjectCategory[] = [
      "F&B",
      "Service/SaaS",
      "Environment/Social",
    ];
    return order.filter((cat) => PROJECTS.some((p) => p.category === cat));
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const countFor = (cat: "All" | ProjectCategory) =>
    cat === "All"
      ? PROJECTS.length
      : PROJECTS.filter((p) => p.category === cat).length;

  return (
    <section id="projects" className="scroll-mt-24">
      <SectionPromptHeader
        command="ls ./projects"
        heading={t.heading}
        subtitle={t.subtitle}
      />

      {/* Filter Bar */}
      <div
        role="group"
        aria-label={t.filterAria}
        className="flex flex-wrap items-center gap-2 mb-6"
      >
        <button
          type="button"
          aria-pressed={selectedCategory === "All"}
          onClick={() => setSelectedCategory("All")}
          className={`inline-flex items-center gap-2 px-3.5 min-h-[44px] rounded-md text-xs sm:text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#39D353] ${
            selectedCategory === "All"
              ? "bg-[#39D353] text-[#0D1117] font-semibold"
              : "bg-[#161B22] border border-[#30363D] text-[#8B949E] hover:text-[#E6EDF3]"
          }`}
        >
          <span>{t.allLabel}</span>
          <span className="font-mono text-xs opacity-80">
            ({countFor("All")})
          </span>
        </button>

        {availableCategories.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              aria-pressed={active}
              onClick={() => setSelectedCategory(cat)}
              className={`inline-flex items-center gap-2 px-3.5 min-h-[44px] rounded-md text-xs sm:text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#39D353] ${
                active
                  ? "bg-[#39D353] text-[#0D1117] font-semibold"
                  : "bg-[#161B22] border border-[#30363D] text-[#8B949E] hover:text-[#E6EDF3]"
              }`}
            >
              <span>{t.categories[cat]}</span>
              <span className="font-mono text-xs opacity-80">
                ({countFor(cat)})
              </span>
            </button>
          );
        })}
      </div>

      {/* Project Grid atau Empty Filter Fallback */}
      {filteredProjects.length === 0 ? (
        <div className="bg-[#161B22] border border-[#30363D] rounded-md p-6 text-center space-y-3">
          <p className="text-sm text-[#8B949E]">{t.emptyFilter}</p>
          <button
            type="button"
            onClick={() => setSelectedCategory("All")}
            className="inline-flex items-center gap-2 px-4 min-h-[44px] rounded-md bg-[#39D353] text-[#0D1117] font-semibold text-xs"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.resetFilter}</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </section>
  );
}

const SKILL_ICONS: Record<
  SkillGroup["id"],
  React.ComponentType<{ className?: string }>
> = {
  frontend: Layout,
  backend: Code2,
  database: Database,
  tools: Wrench,
};

function SkillsSection() {
  const { viewMode, lang } = useAppPreferences();
  const isTerminal = viewMode === "terminal";
  const t = UI_TEXT[lang].skills;

  return (
    <section id="skills" className="scroll-mt-24">
      <SectionPromptHeader
        command="./skills --list"
        heading={t.heading}
        subtitle={t.subtitle}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {SKILL_GROUPS.map((group) => {
          const Icon = SKILL_ICONS[group.id];
          return (
            <div
              key={group.id}
              className={`bg-[#161B22] border border-[#30363D] p-5 ${
                isTerminal ? "rounded-md" : "rounded-lg"
              }`}
            >
              <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-[#30363D]">
                <div className="p-2 rounded-md bg-[#0D1117] border border-[#30363D] text-[#39D353]">
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="text-base font-bold text-[#E6EDF3]">
                  {group.label[lang]}
                </h3>
              </div>

              <ul className="space-y-2.5">
                {group.items.map((skill) => {
                  const isCore = skill.stage === "core";
                  return (
                    <li
                      key={skill.name}
                      className="flex items-center justify-between gap-3 bg-[#0D1117] border border-[#30363D] rounded-md px-3.5 py-2.5"
                    >
                      <span className="text-sm text-[#E6EDF3] font-medium">
                        {skill.name}
                      </span>
                      <span
                        className={`text-xs font-mono px-2 py-0.5 rounded border shrink-0 ${
                          isCore
                            ? "text-[#39D353] border-[#39D353]/40 bg-[#39D353]/10"
                            : "text-[#D29922] border-[#D29922]/40 bg-[#D29922]/10"
                        }`}
                      >
                        {t.stages[skill.stage]}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}

const SOCIAL_ICONS: Record<
  SocialLink["id"],
  React.ComponentType<{ className?: string }>
> = {
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
  email: Mail,
};

function getRemainingCooldown(): number {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_COOLDOWN);
    if (!raw) return 0;
    const elapsedSec = Math.floor((Date.now() - Number(raw)) / 1000);
    return Math.max(0, CONTACT_COOLDOWN_SECONDS - elapsedSec);
  } catch {
    return 0;
  }
}

function ContactSection() {
  const { viewMode, lang } = useAppPreferences();
  const isTerminal = viewMode === "terminal";
  const t = UI_TEXT[lang].contact;

  const [values, setValues] = useState<ContactFormValues>({
    name: "",
    email: "",
    subject: "",
    message: "",
    botcheck: false,
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitState, setSubmitState] = useState<
    | "idle"
    | "submitting"
    | "success"
    | "api_error"
    | "network_error"
    | "missing_key"
  >("idle");
  const [cooldown, setCooldown] = useState<number>(getRemainingCooldown);

  const web3KeyConfigured = Boolean(getEnvVar("VITE_WEB3FORMS_ACCESS_KEY"));
  const activeSocials = useMemo(
    () => SOCIAL_LINKS.filter((item) => isSafeUrl(item.url)),
    [],
  );

  // Timer cooldown 30 detik pasca-kirim
  useEffect(() => {
    if (cooldown <= 0) return;
    const id = window.setInterval(() => {
      setCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [cooldown]);

  const handleFieldChange = (
    field: "name" | "email" | "subject" | "message",
    nextVal: string,
  ) => {
    setValues((prev) => ({ ...prev, [field]: nextVal }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitState === "submitting" || cooldown > 0) return;

    const validationErrors = validateContactForm(values, lang);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmitState("submitting");
    const result = await submitToWeb3Forms(values);

    if (result.status === "success" || result.status === "bot_blocked") {
      setSubmitState("success");
      setValues({
        name: "",
        email: "",
        subject: "",
        message: "",
        botcheck: false,
      });
      try {
        window.localStorage.setItem(STORAGE_KEY_COOLDOWN, String(Date.now()));
      } catch {
        // Abaikan
      }
      setCooldown(CONTACT_COOLDOWN_SECONDS);
    } else if (result.status === "missing_key") {
      setSubmitState("missing_key");
    } else if (result.status === "network_error") {
      setSubmitState("network_error");
    } else {
      setSubmitState("api_error");
    }
  };

  const isDisabled = submitState === "submitting" || cooldown > 0;

  return (
    <section id="contact" className="scroll-mt-24">
      <SectionPromptHeader
        command="./contact.sh"
        heading={t.heading}
        subtitle={t.subtitle}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Form Kontak Web3Forms */}
        <div
          className={`lg:col-span-7 bg-[#161B22] border border-[#30363D] p-5 sm:p-6 ${
            isTerminal ? "rounded-md" : "rounded-lg"
          }`}
        >
          {/* Status Banner (aria-live="polite") */}
          <div aria-live="polite" className="space-y-3 mb-4">
            {!web3KeyConfigured && submitState === "idle" && (
              <div className="flex items-start gap-2.5 p-3.5 rounded-md bg-[#0D1117] border border-[#D29922]/50 text-xs font-mono text-[#D29922]">
                <AlertTriangle
                  className="w-4 h-4 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{t.form.missingKeyMsg}</span>
              </div>
            )}

            {submitState === "missing_key" && (
              <div className="flex items-start gap-2.5 p-3.5 rounded-md bg-[#0D1117] border border-[#D29922]/60 text-xs font-mono text-[#D29922]">
                <AlertTriangle
                  className="w-4 h-4 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{t.form.missingKeyMsg}</span>
              </div>
            )}

            {submitState === "success" && (
              <div className="flex items-start gap-2.5 p-3.5 rounded-md bg-[#0D1117] border border-[#39D353]/60 text-sm font-mono text-[#39D353]">
                <CheckCircle2
                  className="w-4 h-4 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{t.form.successMsg}</span>
              </div>
            )}

            {(submitState === "api_error" ||
              submitState === "network_error") && (
              <div className="flex items-start gap-2.5 p-3.5 rounded-md bg-[#0D1117] border border-[#F85149]/60 text-sm font-mono text-[#F85149]">
                <AlertCircle
                  className="w-4 h-4 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <p>
                    {submitState === "network_error"
                      ? t.form.networkErrorMsg
                      : t.form.apiErrorMsg}
                  </p>
                  <p className="text-xs text-[#8B949E]">{t.form.retryHint}</p>
                </div>
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {/* Hidden Honeypot Checkbox (botcheck) */}
            <input
              type="checkbox"
              name="botcheck"
              checked={values.botcheck}
              onChange={(e) =>
                setValues((prev) => ({ ...prev, botcheck: e.target.checked }))
              }
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium text-[#E6EDF3] mb-1.5"
                >
                  {t.form.name} <span className="text-[#F85149]">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  maxLength={80}
                  disabled={submitState === "submitting"}
                  value={values.name}
                  onChange={(e) => handleFieldChange("name", e.target.value)}
                  placeholder={t.form.namePlaceholder}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={
                    errors.name ? "contact-name-error" : undefined
                  }
                  className={`w-full px-3.5 min-h-[44px] rounded-md bg-[#0D1117] border text-sm text-[#E6EDF3] placeholder-[#8B949E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#39D353] disabled:opacity-60 ${
                    errors.name ? "border-[#F85149]" : "border-[#30363D]"
                  }`}
                />
                {errors.name && (
                  <p
                    id="contact-name-error"
                    className="text-xs text-[#F85149] mt-1"
                  >
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-medium text-[#E6EDF3] mb-1.5"
                >
                  {t.form.email} <span className="text-[#F85149]">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  maxLength={120}
                  disabled={submitState === "submitting"}
                  value={values.email}
                  onChange={(e) => handleFieldChange("email", e.target.value)}
                  placeholder={t.form.emailPlaceholder}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={
                    errors.email ? "contact-email-error" : undefined
                  }
                  className={`w-full px-3.5 min-h-[44px] rounded-md bg-[#0D1117] border text-sm text-[#E6EDF3] placeholder-[#8B949E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#39D353] disabled:opacity-60 ${
                    errors.email ? "border-[#F85149]" : "border-[#30363D]"
                  }`}
                />
                {errors.email && (
                  <p
                    id="contact-email-error"
                    className="text-xs text-[#F85149] mt-1"
                  >
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-xs font-medium text-[#E6EDF3] mb-1.5"
              >
                {t.form.subject}
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                maxLength={120}
                disabled={submitState === "submitting"}
                value={values.subject}
                onChange={(e) => handleFieldChange("subject", e.target.value)}
                placeholder={t.form.subjectPlaceholder}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={
                  errors.subject ? "contact-subject-error" : undefined
                }
                className={`w-full px-3.5 min-h-[44px] rounded-md bg-[#0D1117] border text-sm text-[#E6EDF3] placeholder-[#8B949E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#39D353] disabled:opacity-60 ${
                  errors.subject ? "border-[#F85149]" : "border-[#30363D]"
                }`}
              />
              {errors.subject && (
                <p
                  id="contact-subject-error"
                  className="text-xs text-[#F85149] mt-1"
                >
                  {errors.subject}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-medium text-[#E6EDF3] mb-1.5"
              >
                {t.form.message} <span className="text-[#F85149]">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                maxLength={1500}
                disabled={submitState === "submitting"}
                value={values.message}
                onChange={(e) => handleFieldChange("message", e.target.value)}
                placeholder={t.form.messagePlaceholder}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={
                  errors.message ? "contact-message-error" : undefined
                }
                className={`w-full px-3.5 py-2.5 rounded-md bg-[#0D1117] border text-sm text-[#E6EDF3] placeholder-[#8B949E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#39D353] resize-y disabled:opacity-60 ${
                  errors.message ? "border-[#F85149]" : "border-[#30363D]"
                }`}
              />
              {errors.message && (
                <p
                  id="contact-message-error"
                  className="text-xs text-[#F85149] mt-1"
                >
                  {errors.message}
                </p>
              )}
            </div>

            <div className="space-y-2.5 pt-1">
              <button
                type="submit"
                disabled={isDisabled}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 min-h-[44px] rounded-md bg-[#39D353] text-[#0D1117] font-semibold text-sm hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#39D353]"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>
                  {submitState === "submitting"
                    ? t.form.submitting
                    : cooldown > 0
                      ? `${t.form.cooldownPrefix} ${cooldown} ${t.form.cooldownSuffix}`
                      : t.form.submit}
                </span>
              </button>

              <p className="flex items-center gap-1.5 text-xs text-[#8B949E]">
                <ShieldCheck
                  className="w-3.5 h-3.5 text-[#39D353] shrink-0"
                  aria-hidden="true"
                />
                <span>{t.form.privacyNote}</span>
              </p>
            </div>
          </form>
        </div>

        {/* Tautan Sosial Aktif (hanya yang non-null & valid) */}
        <div
          className={`lg:col-span-5 bg-[#161B22] border border-[#30363D] p-5 sm:p-6 flex flex-col justify-between ${
            isTerminal ? "rounded-md" : "rounded-lg"
          }`}
        >
          <div>
            <h3 className="text-sm font-semibold font-mono text-[#39D353] mb-2">
              {t.socialsTitle}
            </h3>
            <p className="text-xs text-[#8B949E] mb-4">{t.socialsHint}</p>

            {activeSocials.length > 0 && (
              <ul className="space-y-2.5">
                {activeSocials.map((social) => {
                  const Icon = SOCIAL_ICONS[social.id];
                  const isMailto = social.url?.startsWith("mailto:");
                  return (
                    <li key={social.id}>
                      <a
                        href={social.url as string}
                        target={isMailto ? undefined : "_blank"}
                        rel={isMailto ? undefined : "noopener noreferrer"}
                        className="flex items-center justify-between gap-3 px-3.5 min-h-[48px] rounded-md bg-[#0D1117] border border-[#30363D] hover:border-[#39D353] text-sm text-[#E6EDF3] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#39D353]"
                      >
                        <span className="inline-flex items-center gap-2.5 font-medium">
                          <Icon
                            className="w-4 h-4 text-[#39D353]"
                            aria-hidden="true"
                          />
                          <span>{social.label}</span>
                        </span>
                        <ExternalLink
                          className="w-4 h-4 text-[#8B949E]"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// 12. HALAMAN 404 BERTEMA TERMINAL (PRD F-06 & AC-07)
// ============================================================================

function NotFoundView({ onReturnHome }: { onReturnHome: () => void }) {
  const { lang } = useAppPreferences();
  const t = UI_TEXT[lang].notFound;

  return (
    <main
      id="main-content"
      className="max-w-3xl mx-auto px-4 sm:px-6 py-20 flex items-center justify-center"
    >
      <div className="w-full bg-[#161B22] border border-[#30363D] rounded-md overflow-hidden">
        <div className="bg-[#0D1117] border-b border-[#30363D] px-4 py-2.5 font-mono text-xs text-[#8B949E]">
          zyre@portfolio:~$ {t.cmd}
        </div>
        <div className="p-6 sm:p-8 space-y-4">
          <h1 className="text-2xl sm:text-3xl font-bold font-mono text-[#F85149]">
            {t.title}
          </h1>
          <p className="text-sm sm:text-base text-[#8B949E]">{t.desc}</p>
          <button
            type="button"
            onClick={onReturnHome}
            className="inline-flex items-center gap-2 px-5 min-h-[44px] rounded-md bg-[#39D353] text-[#0D1117] font-semibold text-sm hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#39D353]"
          >
            <ArrowRight className="w-4 h-4 rotate-180" aria-hidden="true" />
            <span>{t.backHome}</span>
          </button>
        </div>
      </div>
    </main>
  );
}

function Footer() {
  const { viewMode, lang } = useAppPreferences();
  const t = UI_TEXT[lang].footer;

  return (
    <footer className="border-t border-[#30363D] bg-[#0D1117] mt-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8B949E]">
        <div className="text-center sm:text-left space-y-1">
          <p className="text-[#E6EDF3] font-medium">
            © {new Date().getFullYear()} {PROFILE.fullName} ({PROFILE.stageName}
            ). {t.rights}
          </p>
          <p>{t.note}</p>
        </div>
        <div className="flex items-center gap-2 font-mono">
          <span className="px-2.5 py-1 rounded bg-[#161B22] border border-[#30363D]">
            MODE: <span className="text-[#39D353] uppercase">{viewMode}</span>
          </span>
          <span className="px-2.5 py-1 rounded bg-[#161B22] border border-[#30363D]">
            LANG: <span className="text-[#58A6FF] uppercase">{lang}</span>
          </span>
        </div>
      </div>
    </footer>
  );
}

// ============================================================================
// 13. SHELL APLIKASI & DETEKSI ROUTE 404
// ============================================================================

function isNotFoundPath(): boolean {
  if (typeof window === "undefined") return false;
  const { protocol, pathname } = window.location;
  // Jangan memicu 404 pada lingkungan preview iframe / srcdoc
  if (protocol === "about:" || protocol === "blob:" || protocol === "data:") {
    return false;
  }
  const normalized = pathname.replace(/\/+$/, "") || "/";
  return normalized !== "/" && normalized !== "/index.html";
}

function PortfolioApp() {
  const { viewMode } = useAppPreferences();
  const [notFound, setNotFound] = useState<boolean>(isNotFoundPath);

  useEffect(() => {
    const onPopState = () => setNotFound(isNotFoundPath());
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const handleReturnHome = () => {
    try {
      window.history.pushState({}, "", "/");
    } catch {
      // Abaikan jika environment membatasi history API
    }
    setNotFound(false);
  };

  return (
    <div
      className={`min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] selection:bg-[#39D353]/30 selection:text-[#39D353] overflow-x-hidden ${
        viewMode === "terminal" ? "font-mono-zyre" : "font-sans-zyre"
      }`}
    >
      {/* Design Tokens Terkunci (PRD Bagian 4.1) */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap');

        :root {
          --bg-primary: #0D1117;
          --bg-surface: #161B22;
          --border-subtle: #30363D;
          --text-primary: #E6EDF3;
          --text-muted: #8B949E;
          --accent-primary: #39D353;
          --text-on-accent: #0D1117;
          --status-error: #F85149;
          --status-warning: #D29922;
          --status-info: #58A6FF;
          --font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace;
          --font-sans: 'Inter', system-ui, -apple-system, sans-serif;
        }

        .font-mono-zyre {
          font-family: var(--font-mono);
        }

        .font-sans-zyre {
          font-family: var(--font-sans);
        }

        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
            scroll-behavior: auto !important;
          }
        }
      `}</style>

      <SkipLink />
      <Navbar />

      {notFound ? (
        <NotFoundView onReturnHome={handleReturnHome} />
      ) : (
        <main
          id="main-content"
          className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-14 space-y-16 sm:space-y-24"
        >
          <HeroSection />
          <AboutSection />
          <ProjectsSection />
          <SkillsSection />
          <ContactSection />
        </main>
      )}

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppPreferencesProvider>
        <PortfolioApp />
      </AppPreferencesProvider>
    </ErrorBoundary>
  );
}
