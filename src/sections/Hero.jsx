import { useEffect, useState } from "react";
import { ArrowUpRight, Download, Mail, Phone } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { useReducedMotion } from "motion/react";
import Reveal from "../components/Reveal";

const developerCode = `const developer = {
  name: "Krishnendu Guria",
  role: "Frontend / MERN Stack Developer",
  skills: [
    "React",
    "JavaScript",
    "Tailwind CSS",
    "Node.js",
    "MongoDB",
  ],
  openTo: ["On-site", "Hybrid", "Remote"],
  building: "Responsive web applications",
};`;

// Syntax highlighting for the animated code editor
function renderHighlightedCode(code) {
  const pattern =
    /("(?:[^"\\]|\\.)*"|\b(?:const|let|var|return|true|false|null)\b|\b(?:name|role|skills|openTo|building)\b|[{}(),.:;]|\[|\])/g;

  return code.split(pattern).map((part, index) => {
    if (!part) return null;

    let color = "text-neutral-700 dark:text-neutral-300";

    // Strings
    if (/^"/.test(part)) {
      color = "text-emerald-600 dark:text-emerald-400";
    }
    // JavaScript keywords
    else if (/^(const|let|var|return|true|false|null)$/.test(part)) {
      color = "text-violet-600 dark:text-violet-400";
    }
    // Object property names
    else if (/^(name|role|skills|openTo|building)$/.test(part)) {
      color = "text-sky-600 dark:text-sky-400";
    }
    // Brackets and punctuation
    else if (/^[{}(),.:;\[\]]$/.test(part)) {
      color = "text-neutral-500 dark:text-neutral-400";
    }

    return (
      <span className={color} key={index}>
        {part}
      </span>
    );
  });
}

function CodeEditor() {
  const [visibleCode, setVisibleCode] = useState("");
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) {
      setVisibleCode(developerCode);
      return;
    }

    if (visibleCode.length >= developerCode.length) {
      const resetTimer = setTimeout(() => {
        setVisibleCode("");
      }, 2200);

      return () => clearTimeout(resetTimer);
    }

    const typingTimer = setTimeout(() => {
      setVisibleCode(developerCode.slice(0, visibleCode.length + 1));
    }, 35);

    return () => clearTimeout(typingTimer);
  }, [visibleCode, shouldReduceMotion]);

  return (
    <div
      className="hero-code-card w-full overflow-hidden rounded-2xl border border-neutral-200 shadow-xl shadow-neutral-200/40 dark:border-neutral-800 dark:shadow-black/20"
      style={{ backgroundColor: "var(--surface)" }}
      aria-label="Animated developer code editor"
    >
      {/* Editor header */}
      <div className="flex items-center gap-2 border-b border-neutral-200 px-4 py-4 dark:border-neutral-800">
        <span className="h-3 w-3 rounded-full bg-red-400" />
        <span className="h-3 w-3 rounded-full bg-yellow-400" />
        <span className="h-3 w-3 rounded-full bg-green-400" />

        <span className="ml-3 font-mono text-xs text-neutral-500">
          developer.js
        </span>
      </div>

      {/* Editor content */}
      <div className="min-h-75 overflow-x-auto p-5 sm:p-6">
        <pre className="whitespace-pre-wrap wrap-break-word font-mono text-xs leading-6 sm:text-sm sm:leading-7">
          <code>{renderHighlightedCode(visibleCode)}</code>
          <span
            className="ml-0.5 inline-block h-4 w-2 animate-pulse align-middle"
            style={{ backgroundColor: "var(--foreground)" }}
            aria-hidden="true"
          />
        </pre>
      </div>

      {/* Editor footer */}
      <div className="flex items-center justify-between border-t border-neutral-200 px-4 py-3 dark:border-neutral-800">
        <span className="font-mono text-xs text-neutral-500">JavaScript</span>
        <span className="text-xs text-neutral-500">Portfolio · 2026</span>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section
      id="home"
      className="container scroll-mt-20 py-16 sm:py-20 md:py-28 lg:py-32"
    >
      <div className="grid items-center gap-12 md:grid-cols-[1.1fr_0.9fr] md:gap-10 lg:gap-16">
        {/* Left side: Profile and introduction */}
        <div className="min-w-0">
          {/* Profile image and availability */}
          <Reveal direction="left" delay={0.05}>
            <div className="mb-8 flex flex-wrap items-center gap-4 sm:mb-10">
              <div
                className="shrink-0 overflow-hidden rounded-full border-2 border-neutral-200 p-1 dark:border-neutral-700"
                style={{
                  width: "80px",
                  height: "80px",
                  minWidth: "80px",
                }}
              >
                <img
                  src="https://res.cloudinary.com/jlfx6dob/image/upload/v1796063544/profile.jpg"
                  alt="Krishnendu Guria"
                  className="block h-full w-full rounded-full object-cover"
                  style={{
                    objectPosition: "center 25%",
                  }}
                />
              </div>

              <div className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-3 py-2 dark:border-green-900 dark:bg-green-950/40">
                <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-green-500" />

                <p className="text-xs font-medium text-green-700 sm:text-sm dark:text-green-400">
                  Open for On-site, Hybrid &amp; Remote roles
                </p>
              </div>
            </div>
          </Reveal>

          {/* Greeting */}
          <Reveal direction="left" delay={0.12}>
            <p className="mb-3 font-mono text-sm font-medium text-indigo-500">
              Hi, I&apos;m
            </p>
          </Reveal>

          {/* Name */}
          <Reveal direction="left" delay={0.2}>
            <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Krishnendu Guria
            </h1>
          </Reveal>

          {/* Profession */}
          <Reveal direction="left" delay={0.25}>
            <p className="mt-3 text-xl font-medium sm:text-2xl">
              <span className="text-indigo-500">
                Frontend / MERN Stack Developer
              </span>
            </p>
          </Reveal>

          {/* Introduction */}
          <Reveal direction="left" delay={0.3}>
            <p className="mt-5 max-w-xl text-sm leading-7 text-neutral-600 sm:mt-6 sm:text-base sm:leading-8 dark:text-neutral-400">
              I build responsive websites and web applications with clean
              interfaces, thoughtful user experiences, and practical
              functionality.
            </p>
          </Reveal>

          {/* CV and Projects buttons */}
          <Reveal direction="up" delay={0.4}>
            <div className="mt-7 flex flex-wrap gap-3 sm:mt-8">
              {/* Download CV */}
              <a
                href="/My_Resume.pdf"
                download="Krishnendu-Guria-CV.pdf"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-opacity duration-200 hover:opacity-80 sm:px-6"
                style={{
                  backgroundColor: "var(--foreground)",
                  color: "var(--background)",
                }}
              >
                <Download size={16} />
                Download CV
              </a>

              {/* View Projects */}
              <a
                href="#projects"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-neutral-300 px-5 py-3 text-sm font-medium transition-colors duration-200 hover:bg-neutral-100 sm:px-6 dark:border-neutral-700 dark:hover:bg-neutral-800"
              >
                View Projects
                <ArrowUpRight size={16} />
              </a>
            </div>
          </Reveal>

          {/* Contact and social links */}
          <Reveal direction="up" delay={0.5}>
            <div className="mt-8 flex items-center gap-3 sm:mt-10">
              <a
                href="mailto:krishnenduguria2206@gmail.com"
                aria-label="Email"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-neutral-200 text-neutral-500 transition-colors hover:text-neutral-900 dark:border-neutral-800 dark:hover:text-white"
              >
                <Mail size={18} />
              </a>

              <div className="group relative">
                <button
                  type="button"
                  aria-label="Call"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-neutral-200 text-neutral-500 transition-colors hover:text-neutral-900 dark:border-neutral-800 dark:hover:text-white"
                >
                  <Phone size={18} />
                </button>

                <div className="absolute bottom-full left-1/2 z-50 mb-2 hidden w-48 -translate-x-1/2 rounded-xl border border-neutral-200 bg-white p-2 shadow-lg group-hover:block dark:border-neutral-800 dark:bg-neutral-900">
                  <a
                    href="tel:+918942879556"
                    className="block rounded-lg px-3 py-2 text-sm text-neutral-700 hover:bg-neutral-100 dark:text-neutral-200 dark:hover:bg-neutral-800"
                  >
                    Primary: 8942879556
                  </a>

                  <a
                    href="tel:+918617404639"
                    className="block rounded-lg px-3 py-2 text-sm text-neutral-700 hover:bg-neutral-100 dark:text-neutral-200 dark:hover:bg-neutral-800"
                  >
                    Alternate: 8617404639
                  </a>
                </div>
              </div>

              <a
                href="https://github.com/its-krishnendu-dev"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-neutral-200 text-neutral-500 transition-colors hover:text-neutral-900 dark:border-neutral-800 dark:hover:text-white"
              >
                <FaGithub size={18} />
              </a>

              <a
                href="https://www.linkedin.com/in/krishnendu-guria-8aa9ab33a/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-neutral-200 text-neutral-500 transition-colors hover:text-neutral-900 dark:border-neutral-800 dark:hover:text-white"
              >
                <FaLinkedin size={18} />
              </a>
            </div>
          </Reveal>
        </div>

        {/* Right side: Animated code editor */}
        <Reveal direction="right" delay={0.25}>
          <div className="flex justify-center md:justify-end">
            <div className="w-full max-w-xl">
              <CodeEditor />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Hero;
