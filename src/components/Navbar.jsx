import ThemeToggle from "./ThemeToggle";

function Navbar({ theme, toggleTheme }) {
  return (
    <header
      className="sticky top-0 z-50 border-b backdrop-blur-md"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "var(--background)",
      }}
    >
      <nav className="container flex h-20 items-center justify-between">
        {/* Portfolio logo */}
        <a href="#home" className="text-xl font-semibold tracking-tight">
          KG<span style={{ color: "var(--muted)" }}>.</span>
        </a>

        {/* Desktop navigation */}
        <div
          className="hidden items-center gap-8 text-sm md:flex"
          style={{ color: "var(--muted)" }}
        >
          <a href="#projects" className="transition hover:opacity-70">
            Projects
          </a>

          <a href="#about" className="transition hover:opacity-70">
            About
          </a>

          <a href="#experience" className="transition hover:opacity-70">
            Experience
          </a>

          <a href="#contact" className="transition hover:opacity-70">
            Contact
          </a>
        </div>

        {/* Theme toggle */}
        <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
      </nav>
    </header>
  );
}

export default Navbar;
