"use client";

import { faTerminal } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { NeoNavbar, type NeoNavbarItem } from "dil-ui";
import Link from "next/link";
import { useEffect, useState } from "react";
import { PortfolioThemeProvider } from "@/components/providers/PortfolioThemeProvider";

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
        className={`${
          isScrolled ? "opacity-100" : "opacity-0"
        } transition-opacity duration-300`}
        aria-hidden="true"
      >
        <FontAwesomeIcon
          icon={faTerminal}
          className="text-accent-green text-xl"
        />
      </div>
      <Link href="/" className="font-bold text-2xl md:text-3xl group">
        <span className="text-[#2a2a2a] dark:text-[#e0e0e0]">Aidil</span>
        <span className="text-accent-green terminal-glow group-hover:text-[#00d9ff] transition-colors">
          Dev
        </span>
        <span className="text-[#ff6b6b] animate-pulse">_</span>
      </Link>
    </div>
  );

  return (
    <div className="fixed inset-x-0 top-0 z-50 w-full">
      <PortfolioThemeProvider>
        <NeoNavbar
          brand={brand}
          items={navItems}
          menuLabel="Open menu"
          menuOpen={menuOpen}
          onMenuOpenChange={setMenuOpen}
          className={`min-h-16 md:min-h-20 px-4 md:px-8 lg:px-12 font-mono backdrop-blur-md transition-all duration-300 ${
            isScrolled
              ? "bg-[#f5f1e8]/95 dark:bg-[#0d0d0d]/95 shadow-lg border-b-2 border-accent-green/40"
              : "bg-[#f5f1e8]/80 dark:bg-[#0d0d0d]/80 border-b border-transparent shadow-none"
          }`}
        />
      </PortfolioThemeProvider>
    </div>
  );
}
