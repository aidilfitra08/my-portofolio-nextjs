"use client";

import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faHandshake, faPaperPlane } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Button, Card } from "dil-ui";

export default function ContactMe() {
  return (
    <section className="py-12 md:py-16 px-4 mb-8 scroll-mt-20" id="contact-me">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-center gap-3 mb-6">
          <FontAwesomeIcon
            icon={faHandshake}
            className="text-2xl md:text-3xl text-[var(--dil-color-info-text)]"
          />
          <h2 className="portfolio-heading text-2xl md:text-3xl font-bold text-center text-[var(--dil-color-info-text)]">
            Get In Touch
          </h2>
        </div>

        <Card padding="none" className="portfolio-card p-8 mb-8 text-center">
          <p className="text-base md:text-lg text-[var(--dil-color-text)] max-w-2xl mx-auto leading-relaxed">
            <span
              className="text-[var(--dil-color-danger-text)] font-bold portfolio-mono mr-1.5"
              aria-hidden="true"
            >
              &gt;&gt;
            </span>
            I&apos;m always interested in{" "}
            <span className="text-[var(--dil-color-primary-text)] font-semibold">
              new opportunities
            </span>{" "}
            and{" "}
            <span className="text-[var(--dil-color-primary-text)] font-semibold">
              collaborations
            </span>
            . Let&apos;s build something{" "}
            <span className="text-[var(--dil-color-secondary-text)] font-semibold">
              amazing
            </span>{" "}
            together!
          </p>
        </Card>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 md:gap-6">
          <Button
            as="a"
            variant="outline"
            size="lg"
            href="mailto:aidil.fitra.work@gmail.com"
            className="group w-full sm:w-auto flex items-center justify-center gap-3 portfolio-card portfolio-card-interactive px-6 py-4 hover:-translate-y-1"
          >
            <FontAwesomeIcon
              icon={faPaperPlane}
              className="text-lg text-[var(--dil-color-info-text)] transition-colors"
            />
            <span className="font-semibold text-[var(--dil-color-text)] transition-colors">
              Email Me
            </span>
          </Button>

          <Button
            as="a"
            variant="outline"
            size="lg"
            href="https://github.com/aidilfitra08"
            target="_blank"
            rel="noopener noreferrer"
            className="group w-full sm:w-auto flex items-center justify-center gap-3 portfolio-card portfolio-card-interactive px-6 py-4 hover:-translate-y-1"
          >
            <FontAwesomeIcon
              icon={faGithub}
              className="text-lg text-[var(--dil-color-text)] transition-colors"
            />
            <span className="font-semibold text-[var(--dil-color-text)] transition-colors">
              GitHub
            </span>
          </Button>

          <Button
            as="a"
            variant="outline"
            size="lg"
            href="https://www.linkedin.com/in/aidil-fitra"
            target="_blank"
            rel="noopener noreferrer"
            className="group w-full sm:w-auto flex items-center justify-center gap-3 portfolio-card portfolio-card-interactive px-6 py-4 hover:-translate-y-1"
          >
            <FontAwesomeIcon
              icon={faLinkedin}
              className="text-lg text-[var(--dil-color-info-text)] transition-colors"
            />
            <span className="font-semibold text-[var(--dil-color-text)] transition-colors">
              LinkedIn
            </span>
          </Button>
        </div>

        <div className="portfolio-retro-only mt-12 text-center text-sm text-[var(--dil-color-muted-text)] portfolio-mono">
          <span className="text-[var(--dil-color-danger-text)]">$</span> echo
          &quot;Looking forward to hearing from you!&quot;
          <br />
          <span className="text-[var(--dil-color-primary-text)] animate-pulse">
            ▊
          </span>
        </div>
      </div>
    </section>
  );
}
