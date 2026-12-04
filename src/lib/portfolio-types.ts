import type { PortfolioAppearance } from "./portfolio-theme";

export type {
  PortfolioAppearance,
  PortfolioThemeMode,
  PortfolioThemeName,
} from "./portfolio-theme";

export interface HeaderData {
  greeting: string;
  name: string;
  title: string;
  description: string;
  location: string;
  availability?: string;
  focus?: string;
  strengths?: string;
  highlights?: string[];
  cvUrl?: string;
  avatarUrl?: string;
}

export interface PortfolioMetric {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  note?: string;
}

export interface PortfolioFaq {
  question: string;
  answer: string;
}

export interface PortfolioCertification {
  name: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
}

export interface Skill {
  category: string;
  items: string[];
  color: string;
  bgColor: string;
  icon: string;
}

export interface Education {
  university: string;
  degree: string;
  gpa: string;
  startDate: string;
  endDate: string;
  location: string;
}

export interface Experience {
  title: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  responsibilities: string[];
}

export interface Project {
  name: string;
  tech: string;
  description: string;
  github: string;
  live: string;
  image: string;
  images?: string[];
  visible?: boolean;
}

export interface BingoData {
  title?: string;
  subtitle?: string;
  defaultThemeId?: string;
  texts: string[];
}

export interface PortfolioData {
  appearance?: PortfolioAppearance;
  header: HeaderData;
  skills: Skill[];
  education: Education | Education[];
  experience: Experience[];
  projects: Project[];
  metrics?: PortfolioMetric[];
  faqs?: PortfolioFaq[];
  certifications?: PortfolioCertification[];
  bingo?: BingoData;
}
