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
import RetroSurfaceDecor from "@/components/shared/RetroSurfaceDecor";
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
        <RetroSurfaceDecor showCorners />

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
      </main>
      <Footer />
    </>
  );
};

export default Homepage;
