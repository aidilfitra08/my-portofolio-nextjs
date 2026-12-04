import React from "react";
import HeroSection from "@/components/sections/HeroSection";
import MetricsStrip from "@/components/sections/MetricsStrip";
import EducationSection from "@/components/sections/EducationSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import ContactSection from "@/components/sections/ContactSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import CertificationsSection from "@/components/sections/CertificationsSection";
import FaqSection from "@/components/sections/FaqSection";
import BlogSection from "@/components/sections/BlogSection";
import SkillsSection from "@/components/sections/SkillsSection";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { loadPortfolioData } from "@/lib/portfolio";
import { deriveFallbackMetrics } from "@/lib/portfolio-extras";

const Homepage = async () => {
  const data = await loadPortfolioData();
  const projects = data?.projects || [];
  const metrics =
    data?.metrics && data.metrics.length > 0
      ? data.metrics
      : data
      ? deriveFallbackMetrics(data)
      : [];

  return (
    <>
      <Navbar />
      <main className="portfolio-page-shell min-h-screen relative">
        {/* Vintage scanline effect overlay (retroterminal theme only) */}
        <div
          className="portfolio-retro-only fixed inset-0 pointer-events-none z-40 opacity-[0.03]"
          aria-hidden="true"
        >
          <div className="absolute inset-0 bg-linear-to-b from-transparent via-black to-transparent animate-pulse" />
        </div>

        {/* Main content container */}
        <div className="relative z-10 pt-16 md:pt-20 pb-12">
          <div className="w-full">
            <HeroSection data={data} />
          </div>

          <div className="w-full space-y-12 md:space-y-20">
            <MetricsStrip metrics={metrics} />
            <SkillsSection />
            <ExperienceSection />
            <EducationSection />
            <ProjectsSection projects={projects} />
            <CertificationsSection certifications={data?.certifications} />
            <FaqSection faqs={data?.faqs} />
            <BlogSection />
            <ContactSection />
          </div>
        </div>

        {/* Vintage corner decorations (retroterminal theme only) */}
        <div
          className="portfolio-retro-only fixed top-0 left-0 w-32 h-32 border-l-2 border-t-2 border-[var(--dil-color-primary)] opacity-25 pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="portfolio-retro-only fixed bottom-0 right-0 w-32 h-32 border-r-2 border-b-2 border-[var(--dil-color-primary)] opacity-25 pointer-events-none"
          aria-hidden="true"
        />
      </main>
      <Footer />
    </>
  );
};

export default Homepage;
