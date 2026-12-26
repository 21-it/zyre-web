import React, { useState, useEffect, useRef } from "react";
import {
  Terminal,
  Monitor,
  Globe,
  Code2,
  Database,
  Wrench,
  Layout,
  ExternalLink,
  Github,
  Linkedin,
  Instagram,
  Mail,
  Send,
  CheckCircle2,
  Copy,
  Check,
  Menu,
  X,
  ChevronRight,
  Sparkles,
  User,
  Briefcase,
  GraduationCap,
  Target,
  FolderGit2,
  ArrowRight,
  Info,
} from "lucide-react";

// ============================================================================
// DATA & TRANSLATIONS (ID & EN)
// ============================================================================

const TRANSLATIONS = {
  id: {
    nav: {
      home: "Beranda",
      about: "Tentang",
      projects: "Proyek",
      skills: "Keahlian",
      contact: "Kontak",
      terminalMode: "Terminal",
      desktopMode: "Desktop",
    },
    hero: {
      cmd: "whoami",
      role: "Siswa SMK RPL | Full-Stack Developer",
      status: "Tersedia untuk Magang, Freelance & Kolaborasi",
      ctaProjects: "Lihat Proyek",
      ctaContact: "Hubungi Saya",
      cliHint:
        "Ketik perintah (misal: help, about, projects, mode desktop, lang en)...",
      cliWelcome: 'ZyreOS v1.0.0 — Ketik "help" untuk melihat daftar perintah.',
    },
    about: {
      sectionTitle: "Tentang Saya",
      cmd: "cat about.txt",
      bio: "Saya adalah siswa Rekayasa Perangkat Lunak yang memiliki ketertarikan besar pada teknologi, software development, dan pemecahan masalah melalui solusi digital. Saat ini, saya terus mengembangkan kemampuan di bidang full-stack development melalui proses belajar, eksplorasi, dan berbagai proyek untuk membangun solusi yang fungsional serta memberikan manfaat nyata.",
      profileTitle: "Ringkasan Profil",
      labels: {
        name: "Nama Lengkap",
        alias: "Nama Panggung",
        education: "Pendidikan",
        focus: "Fokus Utama",
        goal: "Tujuan",
      },
      values: {
        education: "SMK — Rekayasa Perangkat Lunak (RPL)",
        focus: "Full-Stack Development",
        goal: "Magang, Freelance & Kolaborasi",
      },
    },
    projects: {
      sectionTitle: "Proyek Pilihan",
      cmd: "ls -la ./projects",
      subtitle:
        "Karya yang dibangun secara mandiri untuk memecahkan masalah nyata.",
      roleLabel: "Peran",
      demoBtn: "Live Demo",
      repoBtn: "GitHub Repo",
      categories: {
        All: "Semua",
        "F&B": "F&B",
        "Service/SaaS": "Service/SaaS",
        "Environment/Social": "Environment/Social",
      },
      modal: {
        demoTitle: "Pratinjau Live Demo",
        repoTitle: "Repositori GitHub",
        demoDesc:
          "Tautan demo langsung sedang dalam tahap deployment. Anda dapat mengganti URL placeholder ini dengan tautan Vercel/Netlify proyek Anda.",
        repoDesc:
          "Tautan repositori GitHub siap dihubungkan. Ganti URL placeholder pada data proyek dengan link repositori asli Anda.",
        close: "Tutup",
      },
    },
    skills: {
      sectionTitle: "Keahlian & Tech Stack",
      cmd: "./skills --list",
      subtitle:
        "Teknologi yang sedang saya pelajari dan terapkan dalam berbagai proyek.",
      levelBadge: "Pemula / Beginner",
      categories: {
        frontend: "Frontend",
        backend: "Backend & Bahasa Pemrograman",
        database: "Database",
        tools: "Tools & Version Control",
      },
    },
    contact: {
      sectionTitle: "Hubungi Saya",
      cmd: "./contact.sh",
      subtitle:
        "Tertarik untuk berkolaborasi, menawarkan magang, atau membuat proyek bersama? Kirim pesan di bawah ini.",
      form: {
        name: "Nama Lengkap",
        namePlaceholder: "Masukkan nama Anda",
        email: "Alamat Email",
        emailPlaceholder: "nama@email.com",
        subject: "Subjek",
        subjectPlaceholder: "Misal: Tawaran Magang / Proyek Freelance",
        message: "Pesan",
        messagePlaceholder: "Tulis pesan atau detail proyek Anda di sini...",
        submit: "Kirim Pesan",
        sendingTerminal: "[...] Menjalankan contact.sh...",
        sendingDesktop: "Mengirim pesan...",
        successTerminal:
          "[OK] Message sent — Terima kasih! Pesan Anda telah diterima.",
        successDesktopTitle: "Pesan Berhasil Terkirim!",
        successDesktopDesc:
          "Terima kasih telah menghubungi saya. Saya akan membalas pesan Anda secepatnya.",
        sendAnother: "Kirim Pesan Lain",
      },
      errors: {
        required: "Bidang ini wajib diisi.",
        invalidEmail: "Format email tidak valid.",
      },
      socialsTitle: "Tautan Platform",
      copyEmail: "Salin Email",
      copied: "Tersalin!",
    },
    footer: {
      rights: "Hak cipta dilindungi.",
      builtWith: "Dibangun dengan semangat belajar & kode bersih.",
    },
  },
  en: {
    nav: {
      home: "Home",
      about: "About",
      projects: "Projects",
      skills: "Skills",
      contact: "Contact",
      terminalMode: "Terminal",
      desktopMode: "Desktop",
    },
    hero: {
      cmd: "whoami",
      role: "SMK Software Engineering Student | Full-Stack Developer",
      status: "Available for Internship, Freelance & Collaboration",
      ctaProjects: "View Projects",
      ctaContact: "Contact Me",
      cliHint:
        "Type a command (e.g., help, about, projects, mode desktop, lang id)...",
      cliWelcome: 'ZyreOS v1.0.0 — Type "help" to see available commands.',
    },
    about: {
      sectionTitle: "About Me",
      cmd: "cat about.txt",
      bio: "I am a Software Engineering student with a strong passion for technology, software development, and problem-solving through digital solutions. Currently, I am continuously sharpening my full-stack development skills through learning, exploration, and building functional projects that deliver real-world value.",
      profileTitle: "Profile Summary",
      labels: {
        name: "Full Name",
        alias: "Stage Name",
        education: "Education",
        focus: "Primary Focus",
        goal: "Goal",
      },
      values: {
        education: "SMK — Software Engineering (RPL)",
        focus: "Full-Stack Development",
        goal: "Internship, Freelance & Collaboration",
      },
    },
    projects: {
      sectionTitle: "Featured Projects",
      cmd: "ls -la ./projects",
      subtitle: "Projects built independently to solve real-world problems.",
      roleLabel: "Role",
      demoBtn: "Live Demo",
      repoBtn: "GitHub Repo",
      categories: {
        All: "All",
        "F&B": "F&B",
        "Service/SaaS": "Service/SaaS",
        "Environment/Social": "Environment/Social",
      },
      modal: {
        demoTitle: "Live Demo Preview",
        repoTitle: "GitHub Repository",
        demoDesc:
          "This live demo link is ready to be connected. Replace this placeholder URL with your deployed Vercel or Netlify link.",
        repoDesc:
          "This GitHub repository link is ready to be connected. Replace this placeholder URL with your actual repository URL.",
        close: "Close",
      },
    },
    skills: {
      sectionTitle: "Skills & Tech Stack",
      cmd: "./skills --list",
      subtitle:
        "Technologies I am actively learning and applying across projects.",
      levelBadge: "Beginner",
      categories: {
        frontend: "Frontend",
        backend: "Backend & Languages",
        database: "Database",
        tools: "Tools & Version Control",
      },
    },
    contact: {
      sectionTitle: "Get In Touch",
      cmd: "./contact.sh",
      subtitle:
        "Interested in collaborating, offering an internship, or building a project together? Send me a message below.",
      form: {
        name: "Full Name",
        namePlaceholder: "Enter your name",
        email: "Email Address",
        emailPlaceholder: "name@email.com",
        subject: "Subject",
        subjectPlaceholder: "e.g., Internship Opportunity / Freelance Project",
        message: "Message",
        messagePlaceholder: "Write your message or project details here...",
        submit: "Send Message",
        sendingTerminal: "[...] Executing contact.sh...",
        sendingDesktop: "Sending message...",
        successTerminal:
          "[OK] Message sent — Thank you! Your message has been received.",
        successDesktopTitle: "Message Sent Successfully!",
        successDesktopDesc:
          "Thank you for reaching out. I will get back to you as soon as possible.",
        sendAnother: "Send Another Message",
      },
      errors: {
        required: "This field is required.",
        invalidEmail: "Please enter a valid email address.",
      },
      socialsTitle: "Platform Links",
      copyEmail: "Copy Email",
      copied: "Copied!",
    },
    footer: {
      rights: "All rights reserved.",
      builtWith: "Built with curiosity & clean code.",
    },
  },
};

const PROJECTS_DATA = [
  {
    id: "teras-nyemil-umami",
    title: "Teras Nyemil Umami",
    category: "F&B",
    role: "Solo Developer",
    description: {
      id: "Website angkringan sederhana.",
      en: "A simple traditional angkringan street-food website.",
    },
    techStack: ["HTML", "CSS", "JavaScript", "Responsive Design"],
    demoUrl: "https://teras-nyemil-umami-gamma.vercel.app/",
    repoUrl: "https://github.com/21-it/Teras_Nyemil_Umami",
  },
  {
    id: "pesta-in",
    title: "Pesta.in",
    category: "Service/SaaS",
    role: "Solo Developer",
    description: {
      id: "Website penyedia layanan jasa pembuatan undangan digital.",
      en: "A digital invitation creation service website.",
    },
    techStack: ["HTML", "CSS", "JavaScript", "PHP", "MariaDB"],
    demoUrl: "https://pestain.vercel.app/",
    repoUrl: "https://github.com/21-it/pesta.in",
  },
  {
    id: "pilah-jemput-buktikan",
    title: "Pilah, Jemput, Buktikan",
    category: "Environment/Social",
    role: "Solo Developer",
    description: {
      id: "Website penyedia layanan jasa angkut sampah.",
      en: "A waste pickup and environmental service website.",
    },
    techStack: ["TypeScript", "HTML", "CSS", "PostgreSQL"],
    demoUrl: "https://markas-project.vercel.app/",
    repoUrl: "https://github.com/21-it/silver-invention",
  },
];

const SKILLS_DATA = [
  {
    key: "frontend",
    icon: Layout,
    items: ["HTML", "CSS", "JavaScript", "Responsive Design"],
  },
  {
    key: "backend",
    icon: Code2,
    items: ["PHP", "TypeScript"],
  },
  {
    key: "database",
    icon: Database,
    items: ["SQL", "MariaDB", "PostgreSQL"],
  },
  {
    key: "tools",
    icon: Wrench,
    items: ["Git", "GitHub"],
  },
];

const SOCIAL_LINKS = [
  {
    name: "GitHub",
    handle: "@21-it",
    url: "https://github.com/21-it",
    icon: Github,
  },
  {
    name: "LinkedIn",
    handle: "Asril Ilham Nur Firmansyah",
    url: "https://www.linkedin.com/in/asril-ilham-nur-firmansyah-4a58bb389",
    icon: Linkedin,
  },
  {
    name: "Instagram",
    handle: "@from.cael",
    url: "https://www.instagram.com/from.cael/",
    icon: Instagram,
  },
  {
    name: "Email",
    handle: "sselasa170@gmail.com",
    url: "mailto:sselasa170@gmail.com",
    icon: Mail,
    isEmail: true,
  },
];

// ============================================================================
// HELPER COMPONENTS
// ============================================================================

/**
 * Terminal Window Wrapper — renders macOS/Linux terminal chrome in Terminal Mode,
 * or a sleek modern card/container in Desktop Mode.
 */
function ModeContainer({ isTerminal, title, children, className = "" }) {
  if (!isTerminal) {
    return (
      <div
        className={`bg-[#161B22] border border-[#30363D] rounded-2xl p-6 sm:p-8 shadow-xl shadow-black/20 transition-all duration-300 ${className}`}
      >
        {children}
      </div>
    );
  }

  return (
    <div
      className={`bg-[#161B22] border border-[#30363D] rounded-lg overflow-hidden shadow-lg shadow-black/40 transition-all duration-300 ${className}`}
    >
      {/* Terminal Window Chrome */}
      <div className="bg-[#0D1117] border-b border-[#30363D] px-4 py-2.5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-[#FF5F56] inline-block" />
          <span className="w-3 h-3 rounded-full bg-[#FFBD2E] inline-block" />
          <span className="w-3 h-3 rounded-full bg-[#27C93F] inline-block" />
        </div>
        <span className="text-xs font-mono text-[#8B949E] truncate max-w-[70%]">
          {title}
        </span>
        <div className="w-10" />
      </div>
      <div className="p-5 sm:p-7">{children}</div>
    </div>
  );
}

/**
 * Section Heading — adapts between CLI command prompt and modern Desktop heading.
 */
function SectionHeader({ isTerminal, cmd, title, subtitle }) {
  if (isTerminal) {
    return (
      <div className="mb-8">
        <div className="flex items-center flex-wrap gap-2 font-mono text-sm sm:text-base">
          <span className="text-[#39D353] font-semibold">zyre@portfolio</span>
          <span className="text-[#8B949E]">:</span>
          <span className="text-[#00F0FF]">~</span>
          <span className="text-[#8B949E]">$</span>
          <span className="text-[#E6EDF3] font-medium">{cmd}</span>
          <span className="inline-block w-2 h-4 bg-[#39D353] animate-pulse ml-0.5" />
        </div>
        {subtitle && (
          <p className="text-[#8B949E] text-sm font-mono mt-2 pl-3 border-l-2 border-[#30363D]">
            # {subtitle}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="mb-10">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#39D353]/10 border border-[#39D353]/25 text-[#39D353] text-xs font-mono mb-3">
        <span className="w-1.5 h-1.5 rounded-full bg-[#39D353]" />
        {cmd}
      </div>
      <h2 className="text-2xl sm:text-3xl font-bold text-[#E6EDF3] tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="text-[#8B949E] text-sm sm:text-base mt-2 max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}

// ============================================================================
// MAIN APP COMPONENT
// ============================================================================

export default function App() {
  // Persistent state: Mode ('terminal' | 'desktop') & Language ('id' | 'en')
  const [mode, setMode] = useState(() => {
    try {
      const saved = localStorage.getItem("zyre_portfolio_mode");
      return saved === "desktop" || saved === "terminal" ? saved : "terminal";
    } catch {
      return "terminal";
    }
  });

  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem("zyre_portfolio_lang");
      return saved === "en" || saved === "id" ? saved : "id";
    } catch {
      return "id";
    }
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [typedCmd, setTypedCmd] = useState("");
  const [showHeroOutput, setShowHeroOutput] = useState(false);

  // Interactive CLI state (Terminal Mode)
  const [cliInput, setCliInput] = useState("");
  const [cliHistory, setCliHistory] = useState([]);
  const cliInputRef = useRef(null);

  // Project link preview modal state
  const [previewModal, setPreviewModal] = useState(null);

  // Contact form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [formErrors, setFormErrors] = useState({});
  const [submitStatus, setSubmitStatus] = useState("idle"); // 'idle' | 'sending' | 'sent'
  const [copiedEmail, setCopiedEmail] = useState(false);

  const isTerminal = mode === "terminal";
  const t = TRANSLATIONS[lang];

  // Sync mode & lang to localStorage
  useEffect(() => {
    try {
      localStorage.setItem("zyre_portfolio_mode", mode);
    } catch {
      // Ignore storage errors
    }
  }, [mode]);

  useEffect(() => {
    try {
      localStorage.setItem("zyre_portfolio_lang", lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  // Hero typewriter effect for "whoami"
  useEffect(() => {
    const target = "whoami";
    let index = 0;
    setTypedCmd("");
    setShowHeroOutput(false);

    const interval = setInterval(() => {
      index += 1;
      setTypedCmd(target.slice(0, index));
      if (index >= target.length) {
        clearInterval(interval);
        setTimeout(() => setShowHeroOutput(true), 220);
      }
    }, 110);

    return () => clearInterval(interval);
  }, [mode]);

  // Smooth scroll helper
  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Interactive Terminal Command Handler
  const handleCliSubmit = (e) => {
    e.preventDefault();
    const raw = cliInput.trim();
    if (!raw) return;

    const cmd = raw.toLowerCase();
    let output = "";

    if (cmd === "help") {
      output =
        lang === "id"
          ? "Perintah tersedia: whoami, about, projects, skills, contact, mode desktop, lang en, lang id, clear"
          : "Available commands: whoami, about, projects, skills, contact, mode desktop, lang en, lang id, clear";
    } else if (cmd === "whoami") {
      output =
        "Zyre (Asril Ilham Nur Firmansyah) — SMK RPL | Full-Stack Developer";
      scrollToSection("home");
    } else if (cmd === "about") {
      output =
        lang === "id"
          ? "Menuju bagian Tentang Saya..."
          : "Navigating to About Me...";
      scrollToSection("about");
    } else if (cmd === "projects") {
      output =
        lang === "id" ? "Menuju daftar Proyek..." : "Navigating to Projects...";
      scrollToSection("projects");
    } else if (cmd === "skills") {
      output =
        lang === "id" ? "Menuju daftar Keahlian..." : "Navigating to Skills...";
      scrollToSection("skills");
    } else if (cmd === "contact") {
      output =
        lang === "id"
          ? "Menuju formulir Kontak..."
          : "Navigating to Contact...";
      scrollToSection("contact");
    } else if (cmd === "mode desktop") {
      setMode("desktop");
      output = "Switched to Desktop Mode.";
    } else if (cmd === "mode terminal") {
      setMode("terminal");
      output = "Already in Terminal Mode.";
    } else if (cmd === "lang en") {
      setLang("en");
      output = "Language switched to English (EN).";
    } else if (cmd === "lang id") {
      setLang("id");
      output = "Bahasa diubah ke Bahasa Indonesia (ID).";
    } else if (cmd === "clear") {
      setCliHistory([]);
      setCliInput("");
      return;
    } else {
      output =
        lang === "id"
          ? `bash: ${raw}: perintah tidak ditemukan. Ketik "help" untuk bantuan.`
          : `bash: ${raw}: command not found. Type "help" for available commands.`;
    }

    setCliHistory((prev) => [...prev.slice(-4), { cmd: raw, output }]);
    setCliInput("");
  };

  // Project filtering
  const categories = ["All", "F&B", "Service/SaaS", "Environment/Social"];
  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === activeCategory);

  const getCategoryCount = (cat) =>
    cat === "All"
      ? PROJECTS_DATA.length
      : PROJECTS_DATA.filter((p) => p.category === cat).length;

  // Contact form validation & simulated submission
  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = t.contact.errors.required;
    if (!formData.email.trim()) {
      errors.email = t.contact.errors.required;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errors.email = t.contact.errors.invalidEmail;
    }
    if (!formData.subject.trim()) errors.subject = t.contact.errors.required;
    if (!formData.message.trim()) errors.message = t.contact.errors.required;
    return errors;
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const errors = validateForm();
    setFormErrors(errors);

    if (Object.keys(errors).length > 0) return;

    setSubmitStatus("sending");
    setTimeout(() => {
      setSubmitStatus("sent");
    }, 1000);
  };

  const resetForm = () => {
    setFormData({ name: "", email: "", subject: "", message: "" });
    setFormErrors({});
    setSubmitStatus("idle");
  };

  const handleCopyEmail = () => {
    const email = "zyre.dev@example.com";
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).catch(() => {});
    }
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <div
      className={`min-h-screen bg-[#0D1117] text-[#E6EDF3] selection:bg-[#39D353]/30 selection:text-[#39D353] transition-colors duration-300 ${
        isTerminal ? "font-mono-custom" : "font-sans-custom"
      }`}
    >
      {/* Load Google Fonts & Custom Micro-Animations */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

        .font-mono-custom {
          font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
        }
        .font-sans-custom {
          font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }
        @keyframes fadeSlideUp {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-up {
          animation: fadeSlideUp 0.4s ease-out forwards;
        }
        html {
          scroll-behavior: smooth;
        }
      `}</style>

      {/* Subtle Ambient Background Glow (Desktop Mode) */}
      {!isTerminal && (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#39D353]/5 rounded-full blur-3xl" />
          <div className="absolute top-1/2 -left-40 w-96 h-96 bg-[#00F0FF]/5 rounded-full blur-3xl" />
        </div>
      )}

      {/* ====================================================================
          STICKY NAVBAR
         ==================================================================== */}
      <header className="sticky top-0 z-40 bg-[#0D1117]/90 backdrop-blur-md border-b border-[#30363D]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <button
            onClick={() => scrollToSection("home")}
            className="flex items-center gap-2 text-left group focus:outline-none"
          >
            {isTerminal ? (
              <span className="font-mono-custom font-bold text-base sm:text-lg text-[#E6EDF3] flex items-center gap-1.5">
                <span className="text-[#39D353]">&gt;_</span>
                <span>zyre@dev</span>
              </span>
            ) : (
              <span className="font-sans-custom font-extrabold text-xl tracking-tight text-[#E6EDF3] flex items-center gap-1">
                Zyre<span className="text-[#39D353]">.</span>
              </span>
            )}
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1">
            {["home", "about", "projects", "skills", "contact"].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="px-3 py-2 text-sm text-[#8B949E] hover:text-[#E6EDF3] hover:bg-[#161B22] rounded-lg transition-colors"
              >
                {isTerminal ? `./${item}` : t.nav[item]}
              </button>
            ))}
          </nav>

          {/* Controls: Mode Toggle & Language Switcher */}
          <div className="flex items-center gap-2">
            {/* Terminal / Desktop Mode Toggle (F-01) */}
            <div
              className="flex items-center bg-[#161B22] border border-[#30363D] rounded-lg p-0.5"
              role="group"
              aria-label="Toggle UI Mode"
            >
              <button
                onClick={() => setMode("terminal")}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-all ${
                  isTerminal
                    ? "bg-[#39D353]/15 text-[#39D353] border border-[#39D353]/30"
                    : "text-[#8B949E] hover:text-[#E6EDF3]"
                }`}
                title="Terminal Mode"
              >
                <Terminal className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{t.nav.terminalMode}</span>
              </button>
              <button
                onClick={() => setMode("desktop")}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-all ${
                  !isTerminal
                    ? "bg-[#00F0FF]/15 text-[#00F0FF] border border-[#00F0FF]/30"
                    : "text-[#8B949E] hover:text-[#E6EDF3]"
                }`}
                title="Desktop Mode"
              >
                <Monitor className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{t.nav.desktopMode}</span>
              </button>
            </div>

            {/* Dual-Language Switcher ID | EN (F-02) */}
            <button
              onClick={() => setLang(lang === "id" ? "en" : "id")}
              className="flex items-center gap-1.5 px-2.5 py-1.5 bg-[#161B22] border border-[#30363D] hover:border-[#8B949E] rounded-lg text-xs font-mono-custom text-[#E6EDF3] transition-colors"
              aria-label="Switch Language"
            >
              <Globe className="w-3.5 h-3.5 text-[#00F0FF]" />
              <span
                className={
                  lang === "id" ? "text-[#39D353] font-bold" : "text-[#8B949E]"
                }
              >
                ID
              </span>
              <span className="text-[#30363D]">|</span>
              <span
                className={
                  lang === "en" ? "text-[#39D353] font-bold" : "text-[#8B949E]"
                }
              >
                EN
              </span>
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 bg-[#161B22] border border-[#30363D] rounded-lg text-[#E6EDF3] hover:border-[#8B949E]"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4" />
              ) : (
                <Menu className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#161B22] border-b border-[#30363D] px-4 py-3 space-y-1 animate-fade-up">
            {["home", "about", "projects", "skills", "contact"].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="w-full text-left px-3 py-2.5 rounded-lg text-sm text-[#E6EDF3] hover:bg-[#0D1117] flex items-center justify-between"
              >
                <span>{isTerminal ? `./${item}` : t.nav[item]}</span>
                <ChevronRight className="w-4 h-4 text-[#8B949E]" />
              </button>
            ))}
          </div>
        )}
      </header>

      {/* ====================================================================
          MAIN CONTENT
         ==================================================================== */}
      <main className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-16 space-y-20 sm:space-y-28">
        {/* ------------------------------------------------------------------
            SECTION 1: HOME / HERO
           ------------------------------------------------------------------ */}
        <section id="home" className="scroll-mt-24">
          <ModeContainer
            isTerminal={isTerminal}
            title="zyre@portfolio: ~ — bash"
            className={!isTerminal ? "relative overflow-hidden" : ""}
          >
            {/* Status Badge */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#39D353]/10 border border-[#39D353]/30 text-[#39D353] text-xs font-mono-custom">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#39D353] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#39D353]" />
                </span>
                {t.hero.status}
              </div>
              {isTerminal && (
                <span className="text-xs text-[#8B949E] font-mono-custom">
                  [SESSION: ACTIVE]
                </span>
              )}
            </div>

            {/* Typing Command Line */}
            <div className="font-mono-custom text-sm sm:text-base mb-5 bg-[#0D1117] border border-[#30363D] rounded-lg px-4 py-3 flex items-center gap-2 overflow-x-auto">
              <span className="text-[#39D353] font-semibold shrink-0">
                zyre@portfolio
              </span>
              <span className="text-[#8B949E] shrink-0">:~$</span>
              <span className="text-[#E6EDF3]">{typedCmd}</span>
              <span className="inline-block w-2 h-4 bg-[#39D353] animate-pulse shrink-0" />
            </div>

            {/* Hero Output */}
            <div
              className={`transition-all duration-500 ${
                showHeroOutput
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-2"
              }`}
            >
              <div className="space-y-3">
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#E6EDF3]">
                  {isTerminal ? (
                    <>
                      <span className="text-[#39D353]">&gt;</span> Zyre
                    </>
                  ) : (
                    <>
                      Hi, I&apos;m <span className="text-[#39D353]">Zyre</span>
                    </>
                  )}
                </h1>
                <p className="text-lg sm:text-xl font-medium text-[#00F0FF]">
                  Asril Ilham Nur Firmansyah
                </p>
                <p className="text-sm sm:text-base text-[#8B949E] max-w-2xl">
                  {t.hero.role}
                </p>
              </div>

              {/* Quick CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
                <button
                  onClick={() => scrollToSection("projects")}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#39D353] hover:bg-[#2ea043] text-[#0D1117] font-semibold text-sm transition-all shadow-lg shadow-[#39D353]/15"
                >
                  <span>{t.hero.ctaProjects}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#0D1117] hover:bg-[#1f2630] border border-[#30363D] hover:border-[#00F0FF]/60 text-[#E6EDF3] font-medium text-sm transition-all"
                >
                  <Mail className="w-4 h-4 text-[#00F0FF]" />
                  <span>{t.hero.ctaContact}</span>
                </button>
              </div>
            </div>

            {/* Interactive Mini Command Bar (Terminal Mode Only) */}
            {isTerminal && (
              <div className="mt-8 pt-6 border-t border-[#30363D]">
                <p className="text-xs text-[#8B949E] mb-2">
                  {t.hero.cliWelcome}
                </p>

                {cliHistory.length > 0 && (
                  <div className="space-y-1.5 mb-3 text-xs font-mono-custom bg-[#0D1117] p-3 rounded-lg border border-[#30363D]/80">
                    {cliHistory.map((entry, idx) => (
                      <div key={idx} className="space-y-0.5">
                        <div className="text-[#8B949E]">
                          <span className="text-[#39D353]">
                            zyre@portfolio:~$
                          </span>{" "}
                          {entry.cmd}
                        </div>
                        <div className="text-[#E6EDF3] pl-3">
                          {entry.output}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <form
                  onSubmit={handleCliSubmit}
                  onClick={() => cliInputRef.current?.focus()}
                  className="flex items-center gap-2 bg-[#0D1117] border border-[#30363D] focus-within:border-[#39D353] rounded-lg px-3 py-2.5 cursor-text transition-colors"
                >
                  <span className="text-xs sm:text-sm text-[#39D353] font-semibold shrink-0">
                    zyre@portfolio:~$
                  </span>
                  <input
                    ref={cliInputRef}
                    type="text"
                    value={cliInput}
                    onChange={(e) => setCliInput(e.target.value)}
                    placeholder={t.hero.cliHint}
                    className="w-full bg-transparent text-xs sm:text-sm text-[#E6EDF3] placeholder-[#8B949E]/60 focus:outline-none"
                    aria-label="Terminal command input"
                  />
                </form>
              </div>
            )}
          </ModeContainer>
        </section>

        {/* ------------------------------------------------------------------
            SECTION 2: ABOUT ME
           ------------------------------------------------------------------ */}
        <section id="about" className="scroll-mt-24">
          <SectionHeader
            isTerminal={isTerminal}
            cmd={t.about.cmd}
            title={t.about.sectionTitle}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Bio Content */}
            <div className="lg:col-span-7">
              <ModeContainer
                isTerminal={isTerminal}
                title="about.txt — readonly"
              >
                <p className="text-[#E6EDF3] leading-relaxed text-sm sm:text-base">
                  {t.about.bio}
                </p>
              </ModeContainer>
            </div>

            {/* Structured Profile Summary */}
            <div className="lg:col-span-5">
              <ModeContainer isTerminal={isTerminal} title="profile.json">
                <h3 className="text-sm font-semibold text-[#00F0FF] mb-4 flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  {t.about.profileTitle}
                </h3>
                <dl className="space-y-3 text-sm">
                  <div className="flex items-start gap-3">
                    <User className="w-4 h-4 text-[#39D353] mt-0.5 shrink-0" />
                    <div>
                      <dt className="text-xs text-[#8B949E]">
                        {t.about.labels.name}
                      </dt>
                      <dd className="text-[#E6EDF3] font-medium">
                        Asril Ilham Nur Firmansyah
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Terminal className="w-4 h-4 text-[#39D353] mt-0.5 shrink-0" />
                    <div>
                      <dt className="text-xs text-[#8B949E]">
                        {t.about.labels.alias}
                      </dt>
                      <dd className="text-[#E6EDF3] font-medium">Zyre</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <GraduationCap className="w-4 h-4 text-[#39D353] mt-0.5 shrink-0" />
                    <div>
                      <dt className="text-xs text-[#8B949E]">
                        {t.about.labels.education}
                      </dt>
                      <dd className="text-[#E6EDF3] font-medium">
                        {t.about.values.education}
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Briefcase className="w-4 h-4 text-[#39D353] mt-0.5 shrink-0" />
                    <div>
                      <dt className="text-xs text-[#8B949E]">
                        {t.about.labels.focus}
                      </dt>
                      <dd className="text-[#E6EDF3] font-medium">
                        {t.about.values.focus}
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Target className="w-4 h-4 text-[#39D353] mt-0.5 shrink-0" />
                    <div>
                      <dt className="text-xs text-[#8B949E]">
                        {t.about.labels.goal}
                      </dt>
                      <dd className="text-[#E6EDF3] font-medium">
                        {t.about.values.goal}
                      </dd>
                    </div>
                  </div>
                </dl>
              </ModeContainer>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------------
            SECTION 3: PROJECTS
           ------------------------------------------------------------------ */}
        <section id="projects" className="scroll-mt-24">
          <SectionHeader
            isTerminal={isTerminal}
            cmd={t.projects.cmd}
            title={t.projects.sectionTitle}
            subtitle={t.projects.subtitle}
          />

          {/* Category Filter Pills (F-03) */}
          <div className="flex flex-wrap items-center gap-2 mb-8">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                    isActive
                      ? "bg-[#39D353] text-[#0D1117] font-semibold shadow-md shadow-[#39D353]/15"
                      : "bg-[#161B22] text-[#8B949E] border border-[#30363D] hover:text-[#E6EDF3] hover:border-[#8B949E]"
                  }`}
                >
                  <span>{t.projects.categories[cat]}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded text-[11px] font-mono-custom ${
                      isActive
                        ? "bg-[#0D1117]/20 text-[#0D1117]"
                        : "bg-[#0D1117] text-[#8B949E]"
                    }`}
                  >
                    {getCategoryCount(cat)}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Project Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className={`group bg-[#161B22] border border-[#30363D] hover:border-[#39D353]/60 transition-all duration-300 flex flex-col justify-between animate-fade-up ${
                  isTerminal
                    ? "rounded-lg"
                    : "rounded-2xl shadow-lg shadow-black/20 hover:-translate-y-1"
                }`}
              >
                {/* Card Top Bar in Terminal Mode */}
                {isTerminal && (
                  <div className="bg-[#0D1117] border-b border-[#30363D] px-4 py-2 flex items-center justify-between text-xs text-[#8B949E]">
                    <span className="flex items-center gap-1.5 truncate">
                      <FolderGit2 className="w-3.5 h-3.5 text-[#39D353]" />
                      ./{project.id}
                    </span>
                    <span className="text-[#00F0FF]">{project.category}</span>
                  </div>
                )}

                <div className="p-6 flex-1 flex flex-col">
                  {/* Category & Role Row */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    {!isTerminal && (
                      <span className="px-2.5 py-1 rounded-full text-xs font-mono-custom bg-[#00F0FF]/10 text-[#00F0FF] border border-[#00F0FF]/25">
                        {project.category}
                      </span>
                    )}
                    <span className="text-xs text-[#8B949E] font-mono-custom">
                      {t.projects.roleLabel}:{" "}
                      <span className="text-[#E6EDF3]">{project.role}</span>
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-lg font-bold text-[#E6EDF3] group-hover:text-[#39D353] transition-colors mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#8B949E] leading-relaxed mb-5 flex-1">
                    {project.description[lang]}
                  </p>

                  {/* Tech Stack Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 rounded bg-[#0D1117] border border-[#30363D] text-xs font-mono-custom text-[#E6EDF3]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="grid grid-cols-2 gap-2.5 pt-4 border-t border-[#30363D]">
                    <button
                      onClick={() =>
                        setPreviewModal({
                          type: "demo",
                          projectTitle: project.title,
                          url: project.demoUrl,
                        })
                      }
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#39D353]/10 hover:bg-[#39D353] text-[#39D353] hover:text-[#0D1117] border border-[#39D353]/30 text-xs font-semibold transition-all"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>{t.projects.demoBtn}</span>
                    </button>
                    <button
                      onClick={() =>
                        setPreviewModal({
                          type: "repo",
                          projectTitle: project.title,
                          url: project.repoUrl,
                        })
                      }
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#0D1117] hover:bg-[#1f2630] text-[#E6EDF3] border border-[#30363D] text-xs font-medium transition-all"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>{t.projects.repoBtn}</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ------------------------------------------------------------------
            SECTION 4: SKILLS
           ------------------------------------------------------------------ */}
        <section id="skills" className="scroll-mt-24">
          <SectionHeader
            isTerminal={isTerminal}
            cmd={t.skills.cmd}
            title={t.skills.sectionTitle}
            subtitle={t.skills.subtitle}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SKILLS_DATA.map((group) => {
              const IconComponent = group.icon;
              return (
                <ModeContainer
                  key={group.key}
                  isTerminal={isTerminal}
                  title={`skills/${group.key}.cfg`}
                >
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-lg bg-[#0D1117] border border-[#30363D] text-[#00F0FF]">
                        <IconComponent className="w-4 h-4" />
                      </div>
                      <h3 className="font-bold text-base text-[#E6EDF3]">
                        {t.skills.categories[group.key]}
                      </h3>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-[#39D353]/10 border border-[#39D353]/25 text-[#39D353] text-xs font-mono-custom">
                      {t.skills.levelBadge}
                    </span>
                  </div>

                  <div className="space-y-3">
                    {group.items.map((skill) => (
                      <div
                        key={skill}
                        className="flex items-center justify-between gap-4 bg-[#0D1117] border border-[#30363D]/80 rounded-lg px-3.5 py-2.5"
                      >
                        <span className="text-sm text-[#E6EDF3] font-medium">
                          {skill}
                        </span>
                        {isTerminal ? (
                          <span className="text-xs font-mono-custom text-[#39D353] tracking-wider">
                            [████░░░░░░]
                          </span>
                        ) : (
                          <div className="flex items-center gap-2">
                            <div className="w-20 h-1.5 bg-[#161B22] rounded-full overflow-hidden border border-[#30363D]">
                              <div className="w-2/5 h-full bg-gradient-to-r from-[#39D353] to-[#00F0FF] rounded-full" />
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </ModeContainer>
              );
            })}
          </div>
        </section>

        {/* ------------------------------------------------------------------
            SECTION 5: CONTACT
           ------------------------------------------------------------------ */}
        <section id="contact" className="scroll-mt-24">
          <SectionHeader
            isTerminal={isTerminal}
            cmd={t.contact.cmd}
            title={t.contact.sectionTitle}
            subtitle={t.contact.subtitle}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Contact / Feedback Form (F-05) */}
            <div className="lg:col-span-7">
              <ModeContainer
                isTerminal={isTerminal}
                title="contact.sh — interactive"
              >
                {submitStatus === "sent" ? (
                  <div className="py-6 text-center sm:text-left space-y-4 animate-fade-up">
                    {isTerminal ? (
                      <div className="bg-[#0D1117] border border-[#39D353]/50 rounded-lg p-4 font-mono-custom text-sm text-[#39D353]">
                        {t.contact.form.successTerminal}
                      </div>
                    ) : (
                      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 bg-[#39D353]/10 border border-[#39D353]/30 rounded-xl p-5">
                        <CheckCircle2 className="w-8 h-8 text-[#39D353] shrink-0" />
                        <div>
                          <h3 className="font-bold text-[#E6EDF3] text-lg">
                            {t.contact.form.successDesktopTitle}
                          </h3>
                          <p className="text-sm text-[#8B949E] mt-1">
                            {t.contact.form.successDesktopDesc}
                          </p>
                        </div>
                      </div>
                    )}
                    <button
                      onClick={resetForm}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0D1117] border border-[#30363D] hover:border-[#39D353] text-sm text-[#E6EDF3] transition-colors"
                    >
                      {t.contact.form.sendAnother}
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleFormSubmit}
                    noValidate
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="name"
                          className="block text-xs font-medium text-[#8B949E] mb-1.5"
                        >
                          {t.contact.form.name} *
                        </label>
                        <input
                          id="name"
                          type="text"
                          value={formData.name}
                          onChange={(e) => {
                            setFormData({ ...formData, name: e.target.value });
                            if (formErrors.name)
                              setFormErrors({ ...formErrors, name: "" });
                          }}
                          placeholder={t.contact.form.namePlaceholder}
                          className={`w-full px-3.5 py-2.5 rounded-lg bg-[#0D1117] border text-sm text-[#E6EDF3] placeholder-[#8B949E]/50 focus:outline-none transition-colors ${
                            formErrors.name
                              ? "border-red-500"
                              : "border-[#30363D] focus:border-[#39D353]"
                          }`}
                        />
                        {formErrors.name && (
                          <p className="text-xs text-red-400 mt-1">
                            {formErrors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="block text-xs font-medium text-[#8B949E] mb-1.5"
                        >
                          {t.contact.form.email} *
                        </label>
                        <input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => {
                            setFormData({ ...formData, email: e.target.value });
                            if (formErrors.email)
                              setFormErrors({ ...formErrors, email: "" });
                          }}
                          placeholder={t.contact.form.emailPlaceholder}
                          className={`w-full px-3.5 py-2.5 rounded-lg bg-[#0D1117] border text-sm text-[#E6EDF3] placeholder-[#8B949E]/50 focus:outline-none transition-colors ${
                            formErrors.email
                              ? "border-red-500"
                              : "border-[#30363D] focus:border-[#39D353]"
                          }`}
                        />
                        {formErrors.email && (
                          <p className="text-xs text-red-400 mt-1">
                            {formErrors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="subject"
                        className="block text-xs font-medium text-[#8B949E] mb-1.5"
                      >
                        {t.contact.form.subject} *
                      </label>
                      <input
                        id="subject"
                        type="text"
                        value={formData.subject}
                        onChange={(e) => {
                          setFormData({ ...formData, subject: e.target.value });
                          if (formErrors.subject)
                            setFormErrors({ ...formErrors, subject: "" });
                        }}
                        placeholder={t.contact.form.subjectPlaceholder}
                        className={`w-full px-3.5 py-2.5 rounded-lg bg-[#0D1117] border text-sm text-[#E6EDF3] placeholder-[#8B949E]/50 focus:outline-none transition-colors ${
                          formErrors.subject
                            ? "border-red-500"
                            : "border-[#30363D] focus:border-[#39D353]"
                        }`}
                      />
                      {formErrors.subject && (
                        <p className="text-xs text-red-400 mt-1">
                          {formErrors.subject}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-xs font-medium text-[#8B949E] mb-1.5"
                      >
                        {t.contact.form.message} *
                      </label>
                      <textarea
                        id="message"
                        rows={4}
                        value={formData.message}
                        onChange={(e) => {
                          setFormData({ ...formData, message: e.target.value });
                          if (formErrors.message)
                            setFormErrors({ ...formErrors, message: "" });
                        }}
                        placeholder={t.contact.form.messagePlaceholder}
                        className={`w-full px-3.5 py-2.5 rounded-lg bg-[#0D1117] border text-sm text-[#E6EDF3] placeholder-[#8B949E]/50 focus:outline-none resize-none transition-colors ${
                          formErrors.message
                            ? "border-red-500"
                            : "border-[#30363D] focus:border-[#39D353]"
                        }`}
                      />
                      {formErrors.message && (
                        <p className="text-xs text-red-400 mt-1">
                          {formErrors.message}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={submitStatus === "sending"}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#39D353] hover:bg-[#2ea043] disabled:opacity-60 text-[#0D1117] font-semibold text-sm transition-all"
                    >
                      <Send className="w-4 h-4" />
                      <span>
                        {submitStatus === "sending"
                          ? isTerminal
                            ? t.contact.form.sendingTerminal
                            : t.contact.form.sendingDesktop
                          : t.contact.form.submit}
                      </span>
                    </button>
                  </form>
                )}
              </ModeContainer>
            </div>

            {/* Social & Contact Platform Links */}
            <div className="lg:col-span-5">
              <ModeContainer isTerminal={isTerminal} title="links.md">
                <h3 className="text-sm font-semibold text-[#00F0FF] mb-4">
                  {t.contact.socialsTitle}
                </h3>
                <div className="space-y-3">
                  {SOCIAL_LINKS.map((social) => {
                    const IconComp = social.icon;
                    return (
                      <div
                        key={social.name}
                        className="flex items-center justify-between gap-3 p-3 rounded-lg bg-[#0D1117] border border-[#30363D] hover:border-[#39D353]/50 transition-colors"
                      >
                        <a
                          href={social.url}
                          target={social.isEmail ? undefined : "_blank"}
                          rel={
                            social.isEmail ? undefined : "noopener noreferrer"
                          }
                          className="flex items-center gap-3 min-w-0 flex-1"
                        >
                          <div className="p-2 rounded-lg bg-[#161B22] text-[#39D353] shrink-0">
                            <IconComp className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs text-[#8B949E]">
                              {social.name}
                            </p>
                            <p className="text-sm text-[#E6EDF3] font-medium truncate">
                              {social.handle}
                            </p>
                          </div>
                        </a>

                        {social.isEmail ? (
                          <button
                            onClick={handleCopyEmail}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-[#161B22] border border-[#30363D] hover:border-[#00F0FF] text-xs text-[#E6EDF3] shrink-0 transition-colors"
                            title={t.contact.copyEmail}
                          >
                            {copiedEmail ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-[#39D353]" />
                                <span className="text-[#39D353]">
                                  {t.contact.copied}
                                </span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5 text-[#8B949E]" />
                                <span className="hidden sm:inline">
                                  {t.contact.copyEmail}
                                </span>
                              </>
                            )}
                          </button>
                        ) : (
                          <a
                            href={social.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 text-[#8B949E] hover:text-[#E6EDF3]"
                            aria-label={social.name}
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    );
                  })}
                </div>
              </ModeContainer>
            </div>
          </div>
        </section>
      </main>

      {/* ====================================================================
          FOOTER
         ==================================================================== */}
      <footer className="border-t border-[#30363D] bg-[#0D1117] mt-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8B949E]">
          <div className="text-center sm:text-left">
            <p className="text-[#E6EDF3] font-medium">
              © {new Date().getFullYear()} Asril Ilham Nur Firmansyah (Zyre).{" "}
              {t.footer.rights}
            </p>
            <p className="mt-1">{t.footer.builtWith}</p>
          </div>
          <div className="flex items-center gap-3 font-mono-custom">
            <span className="px-2.5 py-1 rounded bg-[#161B22] border border-[#30363D]">
              MODE: <span className="text-[#39D353] uppercase">{mode}</span>
            </span>
            <span className="px-2.5 py-1 rounded bg-[#161B22] border border-[#30363D]">
              LANG: <span className="text-[#00F0FF] uppercase">{lang}</span>
            </span>
          </div>
        </div>
      </footer>

      {/* ====================================================================
          PROJECT LINK PREVIEW MODAL (Prevents dead placeholder links)
         ==================================================================== */}
      {previewModal && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPreviewModal(null)}
        >
          <div
            className="bg-[#161B22] border border-[#30363D] rounded-xl max-w-md w-full p-6 shadow-2xl animate-fade-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 mb-4">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-[#00F0FF]/10 text-[#00F0FF]">
                  <Info className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-[#E6EDF3] text-base">
                    {previewModal.type === "demo"
                      ? t.projects.modal.demoTitle
                      : t.projects.modal.repoTitle}
                  </h4>
                  <p className="text-xs text-[#39D353] font-mono-custom">
                    {previewModal.projectTitle}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setPreviewModal(null)}
                className="text-[#8B949E] hover:text-[#E6EDF3]"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-[#8B949E] leading-relaxed mb-4">
              {previewModal.type === "demo"
                ? t.projects.modal.demoDesc
                : t.projects.modal.repoDesc}
            </p>

            <div className="bg-[#0D1117] border border-[#30363D] rounded-lg px-3 py-2 text-xs font-mono-custom text-[#00F0FF] break-all mb-5">
              {previewModal.url}
            </div>

            <div className="flex justify-end">
              <button
                onClick={() => setPreviewModal(null)}
                className="px-4 py-2 rounded-lg bg-[#39D353] hover:bg-[#2ea043] text-[#0D1117] font-semibold text-xs transition-colors"
              >
                {t.projects.modal.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
