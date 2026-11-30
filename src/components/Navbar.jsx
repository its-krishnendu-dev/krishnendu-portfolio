import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

import ThemeToggle from "./ThemeToggle";

function Navbar({ theme, toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Projects", href: "#projects" },
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ];

  const closeMenu = () => {
    setMenuOpen(false);
  };

  // Detect active section while scrolling
  useEffect(() => {
    const sectionIds = navLinks.map((link) => link.href.slice(1));

    const updateActiveSection = () => {
      const header = document.querySelector("header");
      const headerHeight = header?.getBoundingClientRect().height || 80;

      // Detection line just below the navbar
      const activationPoint = headerHeight + 20;

      let currentSection = "home";
      let foundSection = false;

      sectionIds.forEach((id) => {
        const section = document.getElementById(id);

        if (!section) return;

        const rect = section.getBoundingClientRect();

        // Activate only the section containing the detection line
        if (rect.top <= activationPoint && rect.bottom > activationPoint) {
          currentSection = id;
          foundSection = true;
        }
      });

      // If no section contains the detection line,
      // use the last section above it
      if (!foundSection) {
        sectionIds.forEach((id) => {
          const section = document.getElementById(id);

          if (!section) return;

          const rect = section.getBoundingClientRect();

          if (rect.top <= activationPoint) {
            currentSection = id;
          }
        });
      }

      // Keep Contact active at the bottom of the page
      const atPageBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 5;

      if (atPageBottom) {
        currentSection = "contact";
      }

      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", updateActiveSection, {
      passive: true,
    });

    window.addEventListener("resize", updateActiveSection);

    updateActiveSection();

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  // Handle navigation clicks
  const handleNavClick = (event, sectionId) => {
    event.preventDefault();

    const section = document.getElementById(sectionId);

    if (!section) return;

    setActiveSection(sectionId);
    setMenuOpen(false);

    const header = document.querySelector("header");
    const headerHeight = header?.getBoundingClientRect().height || 80;

    const targetPosition =
      section.getBoundingClientRect().top + window.scrollY - headerHeight - 20;

    history.replaceState(null, "", `#${sectionId}`);

    window.scrollTo({
      top: targetPosition,
      behavior: "smooth",
    });
  };

  return (
    <header
      className="sticky top-0 z-50 border-b backdrop-blur-md"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "var(--background)",
      }}
    >
      <nav className="container flex h-16 items-center justify-between sm:h-20">
        {/* Portfolio logo */}
        <a
          href="#home"
          className="flex items-center gap-2"
          onClick={(event) => handleNavClick(event, "home")}
        >
          <span className="font-mono text-lg font-semibold tracking-tight">
            <span className="text-indigo-500">{"<"}</span>
            krishnendu
            <span className="text-indigo-500">{" />"}</span>
          </span>
        </a>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-6 md:flex lg:gap-8">
          <div
            className="flex items-center gap-5 text-sm lg:gap-8"
            style={{ color: "var(--muted)" }}
          >
            {navLinks.map((link) => {
              const sectionId = link.href.slice(1);
              const isActive = activeSection === sectionId;

              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(event) => handleNavClick(event, sectionId)}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative py-2 transition-colors duration-200 ${
                    isActive ? "text-indigo-500" : "hover:text-indigo-500"
                  }`}
                >
                  {link.label}

                  {/* Active underline */}
                  <span
                    className={`absolute bottom-0 left-0 h-0.5 rounded-full bg-indigo-500 transition-[width] duration-300 ease-in-out ${
                      isActive ? "w-full" : "w-0"
                    }`}
                  />
                </a>
              );
            })}
          </div>

          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-3 md:hidden">
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            className="flex size-10 items-center justify-center rounded-lg border transition-colors"
            style={{
              borderColor: "var(--border)",
              color: "var(--foreground)",
            }}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile navigation menu */}
      {menuOpen && (
        <div
          className="border-t px-5 py-4 md:hidden"
          style={{
            borderColor: "var(--border)",
            backgroundColor: "var(--background)",
          }}
        >
          <div className="container flex flex-col gap-1">
            {navLinks.map((link) => {
              const sectionId = link.href.slice(1);
              const isActive = activeSection === sectionId;

              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(event) => handleNavClick(event, sectionId)}
                  aria-current={isActive ? "location" : undefined}
                  className={`flex items-center justify-between rounded-lg px-3 py-3 text-sm transition-colors ${
                    isActive
                      ? "bg-indigo-500/10 text-indigo-500"
                      : "hover:bg-indigo-500/5"
                  }`}
                  style={{
                    color: isActive ? undefined : "var(--muted)",
                  }}
                >
                  {link.label}

                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
                  )}
                </a>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
