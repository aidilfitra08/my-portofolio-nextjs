"use client";

import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faHandshake, faPaperPlane } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Button, Card } from "dil-ui";

import { usePortfolioAppearance } from "@/components/providers/PortfolioThemeProvider";

export default function ContactMe() {
  const { appearance } = usePortfolioAppearance();
  const theme = appearance.theme;
  const isRetro = theme === "retroterminal";
  const isBrutalist = theme === "neobrutalism";

  return (
    <section
      className="py-8 md:py-12 px-4 sm:px-6 lg:px-8 scroll-mt-20"
      id="contact-me"
    >
      <div className="max-w-6xl mx-auto">
        <Card
          padding="none"
          className="portfolio-card p-8 md:p-12 max-w-4xl mx-auto text-center space-y-6"
        >
          {/* Section Title */}
          <div className="space-y-2">
            {isRetro ? (
              <div className="flex items-center justify-center gap-3">
                <FontAwesomeIcon
                  icon={faHandshake}
                  className="text-2xl md:text-3xl text-[var(--dil-color-info-text)]"
                />
                <h2 className="portfolio-heading text-2xl md:text-3xl font-bold text-[var(--dil-color-info-text)]">
                  Get In Touch
                </h2>
              </div>
            ) : (
              <>
                <p className="text-xs font-bold uppercase tracking-widest text-[var(--dil-color-muted-text)]">
                  {isBrutalist ? "GET IN TOUCH" : "Contact"}
                </p>
                <h2 className="portfolio-heading text-3xl md:text-4xl font-bold text-[var(--dil-color-text)]">
                  Let&apos;s build something dependable together.
                </h2>
              </>
            )}
          </div>

          {/* Description */}
          <p className="text-base md:text-lg text-[var(--dil-color-muted-text)] max-w-2xl mx-auto leading-relaxed">
            {isRetro ? (
              <span
                className="text-[var(--dil-color-danger-text)] font-bold portfolio-mono mr-1.5"
                aria-hidden="true"
              >
                &gt;&gt;
              </span>
            ) : null}
            I&apos;m open to backend engineering roles, architecture reviews,
            and thoughtful collaborations. Reach out by email or connect on
            GitHub and LinkedIn.
          </p>

          {/* Contact Buttons: 1 primary CTA + 2 secondary links */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-3 pt-2">
            <Button
              as="a"
              variant="primary"
              size="lg"
              href="mailto:aidil.fitra.work@gmail.com"
              className="w-full sm:w-auto font-semibold"
            >
              <FontAwesomeIcon icon={faPaperPlane} className="w-4 h-4" />
              <span>Email Me</span>
            </Button>

            <Button
              as="a"
              variant="outline"
              size="lg"
              href="https://github.com/aidilfitra08"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto font-semibold"
            >
              <FontAwesomeIcon icon={faGithub} className="w-4 h-4" />
              <span>GitHub</span>
            </Button>

            <Button
              as="a"
              variant="outline"
              size="lg"
              href="https://www.linkedin.com/in/aidil-fitra"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto font-semibold"
            >
              <FontAwesomeIcon icon={faLinkedin} className="w-4 h-4" />
              <span>LinkedIn</span>
            </Button>
          </div>
        </Card>

        {/* Terminal-style footer (retroterminal theme only) */}
        {isRetro ? (
          <div className="mt-10 text-center text-sm text-[var(--dil-color-muted-text)] portfolio-mono">
            <span className="text-[var(--dil-color-danger-text)]">$</span> echo
            &quot;Looking forward to hearing from you!&quot;
            <br />
            <span className="text-[var(--dil-color-primary-text)] animate-pulse">
              ▊
            </span>
          </div>
        ) : null}
      </div>
    </section>
  );
}
