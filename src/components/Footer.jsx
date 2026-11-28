import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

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
        <div className="grid gap-12 py-14 md:grid-cols-2 md:py-16">
          {/* Brand and Introduction */}
          <div>
            <a
              href="#home"
              className="inline-flex items-center gap-3"
              aria-label="Back to homepage"
            >
              <div
                className="flex size-11 items-center justify-center rounded-xl border text-sm font-semibold tracking-tight"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--surface)",
                }}
              >
                KG
              </div>

              <div>
                <h3 className="text-base font-semibold">Krishnendu Guria</h3>

                <p className="mt-0.5 text-xs" style={{ color: "var(--muted)" }}>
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
  className="mt-5 inline-flex items-center gap-2 text-sm font-medium transition-opacity hover:opacity-60"
>
  <Mail size={16} />
  Get in touch
  <ArrowUpRight size={15} />
</a>
          </div>

          {/* Navigation and Social Links */}
          <div className="grid grid-cols-2 gap-8 sm:justify-items-end">
            <div>
              <h4
                className="mb-5 text-xs font-semibold uppercase tracking-[0.15em]"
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

            <div>
              <h4
                className="mb-5 text-xs font-semibold uppercase tracking-[0.15em]"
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
                    href="YOUR_LINKEDIN_PROFILE_URL"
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
        </div>

        {/* Bottom Footer */}
        <div
          className="flex flex-col items-start justify-between gap-4 border-t py-6 sm:flex-row sm:items-center"
          style={{ borderColor: "var(--border)" }}
        >
          <p className="text-xs" style={{ color: "var(--muted)" }}>
            © {new Date().getFullYear()} Krishnendu Guria. All rights reserved.
          </p>

          <div className="flex items-center gap-5">
            <p className="text-xs" style={{ color: "var(--muted)" }}>
              React · Tailwind CSS
            </p>

            <a
              href="#home"
              aria-label="Back to top"
              className="flex size-9 items-center justify-center rounded-full border transition-colors hover:bg-neutral-100 dark:hover:bg-neutral-800"
              style={{ borderColor: "var(--border)" }}
            >
              <ArrowUp size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
