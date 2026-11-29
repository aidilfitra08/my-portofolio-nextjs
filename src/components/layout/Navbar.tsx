"use client";

import { faTerminal } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { NeoNavbar, type NeoNavbarItem } from "dil-ui";
import Link from "next/link";
import { useEffect, useState } from "react";

const SECTION_OFFSET = 100;

const SECTION_ITEMS = [
  { id: "about-me", href: "#about-me", label: "About" },
  { id: "skill", href: "#skill", label: "Skills" },
  { id: "projects", href: "#projects", label: "Projects" },
  { id: "contact-me", href: "#contact-me", label: "Contact" },
] as const;

export default function Navbar() {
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
      label: "About",
      active: activeSection === "about-me",
      onClick: () => setActiveSection("about-me"),
    },
    {
      href: "#skill",
      label: "Skills",
      active: activeSection === "skill",
      onClick: () => setActiveSection("skill"),
    },
    {
      href: "#projects",
      label: "Projects",
      active: activeSection === "projects",
      onClick: () => setActiveSection("projects"),
    },
    {
      href: "/playground",
      label: "Playground",
    },
    {
      href: "#contact-me",
      label: "Contact",
      active: activeSection === "contact-me",
      onClick: () => setActiveSection("contact-me"),
    },
  ];

  const brand = (
    <div className="flex items-center gap-3">
      <div
        className={`portfolio-retro-only ${
          isScrolled ? "opacity-100" : "opacity-0"
        } transition-opacity duration-300`}
        aria-hidden="true"
      >
        <FontAwesomeIcon
          icon={faTerminal}
          className="text-[var(--dil-color-primary-text)] text-xl"
        />
      </div>
      <Link
        href="/"
        className="portfolio-heading font-bold text-2xl md:text-3xl tracking-tight group inline-flex items-center gap-0.5"
      >
        <span className="text-[var(--dil-color-text)]">Aidil</span>
        <span className="text-[var(--dil-color-primary-text)] portfolio-brand-accent terminal-glow group-hover:text-[var(--dil-color-info-text)] transition-colors">
          Dev
        </span>
        <span
          className="text-[var(--dil-color-danger-text)] animate-pulse"
          aria-hidden="true"
        >
          _
        </span>
      </Link>
    </div>
  );

  return (
    <div className="fixed inset-x-0 top-0 z-50 w-full">
      <NeoNavbar
        brand={brand}
        items={navItems}
        menuLabel="Open menu"
        menuOpen={menuOpen}
        onMenuOpenChange={setMenuOpen}
        className={`min-h-16 md:min-h-20 px-4 md:px-8 lg:px-12 backdrop-blur-md transition-shadow duration-200 ${
          isScrolled
            ? "bg-[var(--dil-color-surface)] border-b-2 border-b-[var(--dil-color-border)] shadow-lg"
            : "bg-[var(--dil-color-overlay)] border-b border-transparent shadow-none"
        }`}
      />
    </div>
  );
}
