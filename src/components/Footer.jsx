import { motion } from "motion/react";
import { ArrowUp, ArrowUpRight, Mail, Phone } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Reveal from "./Reveal";

function Footer() {
  return (
    <footer
      className="border-t border-(--border) bg-(--background)"
      style={{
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
                className="group inline-flex items-center gap-3"
                aria-label="Back to homepage"
              >
                <img
                  src="https://res.cloudinary.com/jlfx6dob/image/upload/v1796105189/portfolio-logo.png"
                  alt="KG logo"
                  className="size-10 shrink-0 rounded-full border border-(--border) object-contain transition-colors duration-300 group-hover:border-indigo-500/50 sm:size-11"
                  style={{
                    backgroundColor: "var(--surface)",
                  }}
                />

                <div className="min-w-0">
                  <h3 className="text-sm font-semibold transition-colors duration-300 group-hover:text-indigo-500 sm:text-base">
                    Krishnendu Guria
                  </h3>

                  <p className="mt-0.5 text-xs text-(--muted)">
                    Frontend Developer
                  </p>
                </div>
              </a>

              <p className="mt-5 max-w-sm text-sm leading-7 text-(--muted)">
                I build responsive and user-friendly web experiences with React
                and modern web technologies.
              </p>

              {/* Get in Touch */}
              <a
                href="mailto:krishnenduguria2206@gmail.com"
                className="mt-5 inline-flex min-h-10 items-center gap-2 text-sm font-medium text-indigo-500 transition-colors duration-300 hover:text-indigo-400"
              >
                <Mail size={16} />
                Get in touch
                <ArrowUpRight size={15} />
              </a>

              {/* CV Links */}
              <div className="mt-4 flex flex-wrap gap-3">
                {/* View CV */}
                <a
                  href="/My_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center justify-center rounded-full border border-(--border) px-4 text-sm font-medium transition-all duration-300 hover:border-indigo-500/50 hover:bg-indigo-500/5 hover:text-indigo-500"
                >
                  View CV
                  <ArrowUpRight size={14} className="ml-2" />
                </a>

                {/* Download CV */}
                <a
                  href="/My_Resume.pdf"
                  download="Krishnendu-Guria-CV.pdf"
                  className="inline-flex min-h-10 items-center justify-center rounded-full bg-indigo-600 px-4 text-sm font-medium text-white transition-colors duration-300 hover:bg-indigo-500"
                >
                  Download CV
                  <ArrowUpRight size={14} className="ml-2" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Navigation and Social Links */}
          <Reveal direction="right" delay={0.15}>
            <div className="grid grid-cols-2 gap-6 sm:gap-8 md:justify-items-end">
              {/* Navigation */}
              <div>
                <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.15em] text-indigo-500 sm:mb-5">
                  Navigation
                </h4>

                <ul className="space-y-3 text-sm">
                  {[
                    ["Home", "#home"],
                    ["About", "#about"],
                    ["Projects", "#projects"],
                    ["Experience", "#experience"],
                    ["Contact", "#contact"],
                  ].map(([label, href]) => (
                    <li key={label}>
                      <a
                        href={href}
                        className="inline-block transition-colors duration-300 hover:translate-x-1 hover:text-indigo-500"
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Connect */}
              <div>
                <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.15em] text-indigo-500 sm:mb-5">
                  Connect
                </h4>

                <ul className="space-y-3 text-sm">
                  {/* GitHub */}
                  <li>
                    <a
                      href="https://github.com/its-krishnendu-dev"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 transition-colors duration-300 hover:text-indigo-500"
                    >
                      <FaGithub size={16} />
                      GitHub
                      <ArrowUpRight size={14} />
                    </a>
                  </li>

                  {/* LinkedIn */}
                  <li>
                    <a
                      href="https://www.linkedin.com/in/krishnendu-guria-8aa9ab33a/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 transition-colors duration-300 hover:text-indigo-500"
                    >
                      <FaLinkedin size={16} />
                      LinkedIn
                      <ArrowUpRight size={14} />
                    </a>
                  </li>

                  {/* Phone Contact */}
                  <li>
                    <a
                      href="tel:+918942879556"
                      className="inline-flex items-center gap-2 transition-colors duration-300 hover:text-indigo-500"
                    >
                      <Phone size={16} />
                      Contact
                      <ArrowUpRight size={14} />
                    </a>
                  </li>

                  {/* Email */}
                  <li>
                    <a
                      href="mailto:krishnenduguria2206@gmail.com"
                      className="inline-flex items-center gap-2 transition-colors duration-300 hover:text-indigo-500"
                    >
                      <Mail size={16} />
                      Email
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
          <div className="flex flex-col items-start justify-between gap-4 border-t border-(--border) py-5 sm:flex-row sm:items-center sm:py-6">
            <p className="text-xs leading-6 text-(--muted)">
              © {new Date().getFullYear()} Krishnendu Guria. All rights
              reserved.
            </p>

            <motion.a
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2 }}
              href="#home"
              aria-label="Back to top"
              className="flex size-10 shrink-0 items-center justify-center rounded-full border border-(--border) text-indigo-500 transition-all duration-300 hover:border-indigo-500 hover:bg-indigo-500/10"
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
