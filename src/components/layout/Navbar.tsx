"use client";

import { faTerminal } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { NeoNavbar, type NeoNavbarItem } from "dil-ui";
import Link from "next/link";
import { useEffect, useState } from "react";

import {
  usePortfolioAppearance,
  usePortfolioLocale,
} from "@/components/providers/PortfolioThemeProvider";
import LocaleSwitcher from "@/components/shared/LocaleSwitcher";

const SECTION_OFFSET = 100;

const SECTION_ITEMS = [
  { id: "about-me", href: "#about-me", label: "About" },
  { id: "skill", href: "#skill", label: "Skills" },
  { id: "projects", href: "#projects", label: "Projects" },
  { id: "contact-me", href: "#contact-me", label: "Contact" },
] as const;

export default function Navbar() {
  const { appearance } = usePortfolioAppearance();
  const { t } = usePortfolioLocale();
  const theme = appearance.theme;
  const isRetro = theme === "retroterminal";
  const isGlass = theme === "glassmorphism";

  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>(
    SECTION_ITEMS[0].id
  );
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const updateScrollState = () => {
      setIsScrolled(window.scrollY > 50);

      let current: string = SECTION_ITEMS[0].id;
      for (const section of SECTION_ITEMS) {
        const top =
          document.getElementById(section.id)?.getBoundingClientRect().top ??
          Infinity;
        if (top <= SECTION_OFFSET + 1) {
          current = section.id;
        }
      }
      setActiveSection(current);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, []);

  const navItems: NeoNavbarItem[] = [
    {
      href: "#about-me",
      label: t.navAbout,
      active: activeSection === "about-me",
      onClick: () => setActiveSection("about-me"),
    },
    {
      href: "#skill",
      label: t.navSkills,
      active: activeSection === "skill",
      onClick: () => setActiveSection("skill"),
    },
    {
      href: "#projects",
      label: t.navProjects,
      active: activeSection === "projects",
      onClick: () => setActiveSection("projects"),
    },
    {
      href: "/playground",
      label: t.navPlayground,
    },
    {
      href: "#contact-me",
      label: t.navContact,
      active: activeSection === "contact-me",
      onClick: () => setActiveSection("contact-me"),
    },
  ];

  const brand = (
    <div className="flex items-center gap-2.5">
      {isRetro ? (
        <div
          className={`${
            isScrolled ? "opacity-100" : "opacity-0"
          } transition-opacity duration-300`}
          aria-hidden="true"
        >
          <FontAwesomeIcon
            icon={faTerminal}
            className="text-[var(--dil-color-primary-text)] text-xl"
          />
        </div>
      ) : null}
      <Link
        href="/"
        className="portfolio-heading font-bold text-2xl md:text-3xl tracking-tight group inline-flex items-center gap-0.5"
      >
        <span className="text-[var(--dil-color-text)]">Aidil</span>
        <span className="text-[var(--dil-color-primary-text)] portfolio-brand-accent terminal-glow group-hover:text-[var(--dil-color-info-text)] transition-colors">
          Dev
        </span>
        {isRetro ? (
          <span
            className="text-[var(--dil-color-danger-text)] animate-pulse"
            aria-hidden="true"
          >
            _
          </span>
        ) : isGlass ? (
          <span
            className="w-2 h-2 rounded-full bg-[var(--dil-color-primary)] ml-0.5 self-end mb-2"
            aria-hidden="true"
          />
        ) : null}
      </Link>
    </div>
  );

  return (
    <div className="fixed inset-x-0 top-0 z-50 w-full">
      <NeoNavbar
        brand={brand}
        items={navItems}
        actions={<LocaleSwitcher />}
        mobileActions={<LocaleSwitcher />}
        menuLabel={t.navOpenMenu}
        menuOpen={menuOpen}
        onMenuOpenChange={setMenuOpen}
        className={`min-h-16 md:min-h-20 px-4 sm:px-6 lg:px-10 backdrop-blur-md transition-shadow duration-200 ${
          isScrolled
            ? "bg-[var(--dil-color-surface)] border-b-2 border-b-[var(--dil-color-border)] shadow-md"
            : "bg-[var(--dil-color-overlay)] border-b border-transparent shadow-none"
        }`}
      />
    </div>
  );
}
