"use client";

import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faHandshake, faPaperPlane } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Button, Card } from "dil-ui";
import { PortfolioThemeProvider } from "@/components/providers/PortfolioThemeProvider";

export default function ContactMe() {
  return (
    <section className="py-12 md:py-16 px-4 mb-8 scroll-mt-20" id="contact-me">
      <PortfolioThemeProvider>
        <div className="max-w-4xl mx-auto">
          {/* Section Title */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <FontAwesomeIcon
              icon={faHandshake}
              className="text-2xl md:text-3xl text-[#00d9ff]"
            />
            <h2 className="text-2xl md:text-3xl font-bold text-center text-[#00d9ff]">
              Get In Touch
            </h2>
          </div>

          {/* Description */}
          <Card
            padding="none"
            className="vintage-card dark:bg-[#1a1a1a] rounded-lg p-8 border-2 border-[#00d9ff] border-opacity-30 mb-8 text-center"
          >
            <p className="text-base md:text-lg text-[#2a2a2a] dark:text-[#c0c0c0] max-w-2xl mx-auto leading-relaxed">
              <span className="text-[#ff6b6b] font-bold">&gt;&gt;</span> I&apos;m
              always interested in{" "}
              <span className="text-accent-green font-semibold">
                new opportunities
              </span>{" "}
              and{" "}
              <span className="text-accent-green font-semibold">
                collaborations
              </span>
              . Let&apos;s build something{" "}
              <span className="text-[#ffb000] font-semibold">amazing</span>{" "}
              together!
            </p>
          </Card>

          {/* Contact Buttons */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 md:gap-6">
            <Button
              as="a"
              variant="outline"
              size="lg"
              href="mailto:aidil.fitra.work@gmail.com"
              className="group w-full sm:w-auto flex items-center justify-center gap-3 vintage-card dark:bg-[#1a1a1a] hover:bg-[#00d9ff] dark:hover:bg-[#00d9ff] border-2 border-[#00d9ff] px-6 py-4 rounded-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <FontAwesomeIcon
                icon={faPaperPlane}
                className="text-lg text-[#00d9ff] group-hover:text-[#1a1a1a] transition-colors"
              />
              <span className="font-semibold text-[#2a2a2a] dark:text-[#00d9ff] group-hover:text-[#1a1a1a] transition-colors">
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
              className="group w-full sm:w-auto flex items-center justify-center gap-3 vintage-card dark:bg-[#1a1a1a] hover:bg-[#2a2a2a] dark:hover:bg-[#2a2a2a] border-2 border-[#2a2a2a] dark:border-[#a0a0a0] px-6 py-4 rounded-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <FontAwesomeIcon
                icon={faGithub}
                className="text-lg text-[#2a2a2a] dark:text-[#a0a0a0] group-hover:text-white transition-colors"
              />
              <span className="font-semibold text-[#2a2a2a] dark:text-[#a0a0a0] group-hover:text-white transition-colors">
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
              className="group w-full sm:w-auto flex items-center justify-center gap-3 vintage-card dark:bg-[#1a1a1a] hover:bg-[#0077b5] dark:hover:bg-[#0077b5] border-2 border-[#0077b5] px-6 py-4 rounded-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <FontAwesomeIcon
                icon={faLinkedin}
                className="text-lg text-[#0077b5] group-hover:text-white transition-colors"
              />
              <span className="font-semibold text-[#2a2a2a] dark:text-[#0077b5] group-hover:text-white transition-colors">
                LinkedIn
              </span>
            </Button>
          </div>

          {/* Terminal-style footer */}
          <div className="mt-12 text-center text-sm text-[#2a2a2a] dark:text-[#606060] font-mono">
            <span className="text-[#ff6b6b]">$</span> echo &quot;Looking forward to
            hearing from you!&quot;
            <br />
            <span className="text-accent-green animate-pulse">▊</span>
          </div>
        </div>
      </PortfolioThemeProvider>
    </section>
  );
}
