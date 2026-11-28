import { useState } from "react";
import { Menu, X } from "lucide-react";

import ThemeToggle from "./ThemeToggle";

function Navbar({ theme, toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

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
        <a href="#home" className="flex items-center gap-2" onClick={closeMenu}>
          <img
            src="/images/portfolio-logo.png"
            alt="KG logo"
            className="h-10 w-10 rounded-full object-contain"
          />
          <span className="text-lg font-semibold tracking-tight">
            Krishnendu Guria
          </span>
        </a>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-6 md:flex lg:gap-8">
          <div
            className="flex items-center gap-5 text-sm lg:gap-8"
            style={{ color: "var(--muted)" }}
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:opacity-70"
              >
                {link.label}
              </a>
            ))}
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
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="rounded-lg px-3 py-3 text-sm transition-colors hover:opacity-70"
                style={{ color: "var(--muted)" }}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
