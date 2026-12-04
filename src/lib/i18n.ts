export const PORTFOLIO_LOCALES = ["en", "id"] as const;
export type PortfolioLocale = (typeof PORTFOLIO_LOCALES)[number];

export const DEFAULT_PORTFOLIO_LOCALE: PortfolioLocale = "en";
export const PORTFOLIO_LOCALE_STORAGE_KEY = "portfolio:locale";

export function isPortfolioLocale(value: unknown): value is PortfolioLocale {
  return (
    typeof value === "string" &&
    (PORTFOLIO_LOCALES as readonly string[]).includes(value)
  );
}

export function parseStoredPortfolioLocale(
  raw: string | null | undefined
): PortfolioLocale {
  if (!raw) return DEFAULT_PORTFOLIO_LOCALE;
  const normalized = raw.trim().toLowerCase();
  return isPortfolioLocale(normalized) ? normalized : DEFAULT_PORTFOLIO_LOCALE;
}

export interface PortfolioMessages {
  languageLabel: string;
  navAbout: string;
  navSkills: string;
  navProjects: string;
  navPlayground: string;
  navContact: string;
  navOpenMenu: string;
  heroViewCv: string;
  heroSelectedProjects: string;
  heroSnapshotLabel: string;
  heroSnapshotHeading: string;
  heroFocus: string;
  heroBase: string;
  heroStrengths: string;
  heroCoreStack: string;
  heroPreferCli: string;
  heroOpenConsole: string;
  heroBackToSummary: string;
  skillsEyebrow: string;
  skillsHeading: string;
  experienceEyebrow: string;
  experienceHeading: string;
  experienceCurrent: string;
  educationEyebrow: string;
  educationHeading: string;
  projectsEyebrow: string;
  projectsHeading: string;
  projectsFilterLabel: string;
  projectsFilterPlaceholder: string;
  projectsShownLabel: string;
  projectsClearFilter: string;
  projectsNoMatchTitle: string;
  projectsNoMatchBody: string;
  projectsResetFilter: string;
  projectsPrivateNda: string;
  certsEyebrow: string;
  certsHeading: string;
  certsVerify: string;
  faqEyebrow: string;
  faqHeading: string;
  blogEyebrow: string;
  blogHeading: string;
  contactEyebrow: string;
  contactHeading: string;
  contactSubtitle: string;
  contactEmailMe: string;
  footerBackToTop: string;
  playgroundTitle: string;
  playgroundSubtitle: string;
  playgroundReturnHome: string;
  playgroundBack: string;
  playgroundInfoTitle: string;
  playgroundInfoBody: string;
  notFoundHeading: string;
  notFoundBody: string;
  notFoundGoBack: string;
  notFoundCancelRedirect: string;
}

export const PORTFOLIO_MESSAGES: Record<PortfolioLocale, PortfolioMessages> = {
  en: {
    languageLabel: "Language",
    navAbout: "About",
    navSkills: "Skills",
    navProjects: "Projects",
    navPlayground: "Playground",
    navContact: "Contact",
    navOpenMenu: "Open menu",
    heroViewCv: "View CV",
    heroSelectedProjects: "Selected Projects",
    heroSnapshotLabel: "At a Glance",
    heroSnapshotHeading: "Engineering Snapshot",
    heroFocus: "Focus",
    heroBase: "Base",
    heroStrengths: "Strengths",
    heroCoreStack: "Core Stack",
    heroPreferCli: "Prefer CLI exploration?",
    heroOpenConsole: "Open Console",
    heroBackToSummary: "Back to Profile Summary",
    skillsEyebrow: "Capabilities",
    skillsHeading: "Skills & Stack",
    experienceEyebrow: "Career History",
    experienceHeading: "Experience",
    experienceCurrent: "Current",
    educationEyebrow: "Academic Background",
    educationHeading: "Education",
    projectsEyebrow: "Selected Work",
    projectsHeading: "Recent Projects",
    projectsFilterLabel: "Filter by technology",
    projectsFilterPlaceholder: "Filter stack (Go, React, PostgreSQL...)",
    projectsShownLabel: "shown",
    projectsClearFilter: "Clear",
    projectsNoMatchTitle: "No matching projects",
    projectsNoMatchBody: "No projects match the selected technology filter.",
    projectsResetFilter: "Reset filter",
    projectsPrivateNda: "Private / NDA",
    certsEyebrow: "Credentials",
    certsHeading: "Certifications & Achievements",
    certsVerify: "Verify",
    faqEyebrow: "How I Work",
    faqHeading: "Engineering Notes & FAQ",
    blogEyebrow: "Articles",
    blogHeading: "Writing & Notes",
    contactEyebrow: "Contact",
    contactHeading: "Let's build something dependable together.",
    contactSubtitle:
      "I'm open to backend engineering roles, architecture reviews, and thoughtful collaborations. Reach out by email or connect on GitHub and LinkedIn.",
    contactEmailMe: "Email Me",
    footerBackToTop: "Back to top",
    playgroundTitle: "Playground",
    playgroundSubtitle:
      "Small tools, interactive experiments, and UI prototypes built alongside the portfolio.",
    playgroundReturnHome: "Return Home",
    playgroundBack: "Back to Playground",
    playgroundInfoTitle: "Experimental Lab",
    playgroundInfoBody:
      "These tools and mini-apps are interactive experiments and prototypes. Some features (like the AI Agent and Chat Room) connect to optional external APIs configured in your environment.",
    notFoundHeading: "This page doesn't exist",
    notFoundBody:
      "The link may be broken, or the page may have moved. Pick a place to continue from below.",
    notFoundGoBack: "Go back",
    notFoundCancelRedirect: "Cancel redirect",
  },
  id: {
    languageLabel: "Bahasa",
    navAbout: "Tentang",
    navSkills: "Keahlian",
    navProjects: "Proyek",
    navPlayground: "Playground",
    navContact: "Kontak",
    navOpenMenu: "Buka menu",
    heroViewCv: "Lihat CV",
    heroSelectedProjects: "Proyek Pilihan",
    heroSnapshotLabel: "Sekilas Profil",
    heroSnapshotHeading: "Ringkasan Engineering",
    heroFocus: "Fokus",
    heroBase: "Domisili",
    heroStrengths: "Keunggulan",
    heroCoreStack: "Teknologi Utama",
    heroPreferCli: "Lebih suka eksplorasi CLI?",
    heroOpenConsole: "Buka Konsol",
    heroBackToSummary: "Kembali ke Ringkasan Profil",
    skillsEyebrow: "Kapabilitas",
    skillsHeading: "Keahlian & Teknologi",
    experienceEyebrow: "Riwayat Karier",
    experienceHeading: "Pengalaman",
    experienceCurrent: "Saat Ini",
    educationEyebrow: "Latar Belakang Akademik",
    educationHeading: "Pendidikan",
    projectsEyebrow: "Karya Pilihan",
    projectsHeading: "Proyek Terbaru",
    projectsFilterLabel: "Filter berdasarkan teknologi",
    projectsFilterPlaceholder: "Cari teknologi (Go, React, PostgreSQL...)",
    projectsShownLabel: "ditampilkan",
    projectsClearFilter: "Hapus",
    projectsNoMatchTitle: "Tidak ada proyek yang cocok",
    projectsNoMatchBody:
      "Tidak ada proyek yang sesuai dengan filter teknologi yang dipilih.",
    projectsResetFilter: "Atur ulang filter",
    projectsPrivateNda: "Privat / NDA",
    certsEyebrow: "Kredensial",
    certsHeading: "Sertifikasi & Pencapaian",
    certsVerify: "Verifikasi",
    faqEyebrow: "Cara Kerja",
    faqHeading: "Catatan Engineering & FAQ",
    blogEyebrow: "Artikel",
    blogHeading: "Tulisan & Catatan",
    contactEyebrow: "Kontak",
    contactHeading: "Mari bangun sistem yang andal bersama.",
    contactSubtitle:
      "Saya terbuka untuk peran backend engineering, diskusi arsitektur, dan kolaborasi teknis. Hubungi melalui email atau terhubung di GitHub dan LinkedIn.",
    contactEmailMe: "Kirim Email",
    footerBackToTop: "Kembali ke atas",
    playgroundTitle: "Playground",
    playgroundSubtitle:
      "Kumpulan alat bantu, eksperimen interaktif, dan prototipe UI yang dibangun bersama portofolio ini.",
    playgroundReturnHome: "Kembali ke Beranda",
    playgroundBack: "Kembali ke Playground",
    playgroundInfoTitle: "Lab Eksperimen",
    playgroundInfoBody:
      "Alat dan mini-aplikasi ini adalah eksperimen interaktif dan prototipe. Beberapa fitur (seperti AI Agent dan Chat Room) terhubung ke API eksternal opsional.",
    notFoundHeading: "Halaman ini tidak ditemukan",
    notFoundBody:
      "Tautan mungkin rusak atau halaman telah dipindahkan. Pilih tujuan di bawah untuk melanjutkan.",
    notFoundGoBack: "Kembali",
    notFoundCancelRedirect: "Batalkan pengalihan",
  },
};

export function getPortfolioMessages(locale: PortfolioLocale): PortfolioMessages {
  return PORTFOLIO_MESSAGES[locale] ?? PORTFOLIO_MESSAGES.en;
}
