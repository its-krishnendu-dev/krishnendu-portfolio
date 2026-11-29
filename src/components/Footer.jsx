import { motion } from "motion/react";
import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Reveal from "./Reveal";

function Footer() {
  return (
    <footer
      className="border-t"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "var(--background)",
      }}
    >
      <div className="container">
        {/* Main Footer */}
        <div className="grid gap-10 py-10 sm:gap-12 sm:py-14 md:grid-cols-2 md:py-16">
          {/* Brand and Introduction */}
          <Reveal direction="left">
            <div className="min-w-0">
              <a
                href="#home"
                className="inline-flex items-center gap-3"
                aria-label="Back to homepage"
              >
                <img
                  src="/images/portfolio-logo.png"
                  alt="KG logo"
                  className="size-10 shrink-0 rounded-xl border object-contain sm:size-11"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--surface)",
                  }}
                />

                <div className="min-w-0">
                  <h3 className="text-sm font-semibold sm:text-base">
                    Krishnendu Guria
                  </h3>

                  <p
                    className="mt-0.5 text-xs"
                    style={{ color: "var(--muted)" }}
                  >
                    Frontend Developer
                  </p>
                </div>
              </a>

              <p
                className="mt-5 max-w-sm text-sm leading-7"
                style={{ color: "var(--muted)" }}
              >
                I build responsive and user-friendly web experiences with React
                and modern web technologies.
              </p>

              <a
                href="mailto:krishnenduguria2206@gmail.com"
                className="mt-5 inline-flex min-h-10 items-center gap-2 text-sm font-medium transition-opacity hover:opacity-60"
              >
                <Mail size={16} />
                Get in touch
                <ArrowUpRight size={15} />
              </a>
            </div>
          </Reveal>

          {/* Navigation and Social Links */}
          <Reveal direction="right" delay={0.15}>
            <div className="grid grid-cols-2 gap-6 sm:gap-8 md:justify-items-end">
              {/* Navigation */}
              <div>
                <h4
                  className="mb-4 text-xs font-semibold uppercase tracking-[0.15em] sm:mb-5"
                  style={{ color: "var(--muted)" }}
                >
                  Navigation
                </h4>

                <ul className="space-y-3 text-sm">
                  <li>
                    <a
                      href="#home"
                      className="transition-opacity hover:opacity-60"
                    >
                      Home
                    </a>
                  </li>

                  <li>
                    <a
                      href="#about"
                      className="transition-opacity hover:opacity-60"
                    >
                      About
                    </a>
                  </li>

                  <li>
                    <a
                      href="#projects"
                      className="transition-opacity hover:opacity-60"
                    >
                      Projects
                    </a>
                  </li>

                  <li>
                    <a
                      href="#experience"
                      className="transition-opacity hover:opacity-60"
                    >
                      Experience
                    </a>
                  </li>

                  <li>
                    <a
                      href="#contact"
                      className="transition-opacity hover:opacity-60"
                    >
                      Contact
                    </a>
                  </li>
                </ul>
              </div>

              {/* Connect */}
              <div>
                <h4
                  className="mb-4 text-xs font-semibold uppercase tracking-[0.15em] sm:mb-5"
                  style={{ color: "var(--muted)" }}
                >
                  Connect
                </h4>

                <ul className="space-y-3 text-sm">
                  <li>
                    <a
                      href="https://github.com/its-krishnendu-dev"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 transition-opacity hover:opacity-60"
                    >
                      <FaGithub size={16} />
                      GitHub
                      <ArrowUpRight size={14} />
                    </a>
                  </li>

                  <li>
                    <a
                      href="https://www.linkedin.com/in/krishnendu-guria-8aa9ab33a/"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 transition-opacity hover:opacity-60"
                    >
                      <FaLinkedin size={16} />
                      LinkedIn
                      <ArrowUpRight size={14} />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Bottom Footer */}
        <Reveal direction="up" delay={0.1}>
          <div
            className="flex flex-col items-start justify-between gap-4 border-t py-5 sm:flex-row sm:items-center sm:py-6"
            style={{ borderColor: "var(--border)" }}
          >
            <p className="text-xs leading-6" style={{ color: "var(--muted)" }}>
              © {new Date().getFullYear()} Krishnendu Guria. All rights
              reserved.
            </p>

            <motion.a
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2 }}
              href="#home"
              aria-label="Back to top"
              className="flex size-10 shrink-0 items-center justify-center rounded-full border transition-colors hover:bg-neutral-100 dark:hover:bg-neutral-800"
              style={{ borderColor: "var(--border)" }}
            >
              <ArrowUp size={16} />
            </motion.a>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}

export default Footer;
