import { useState } from "react";

const LINKS = [
  { href: "#quests", label: "Quest Board" },
  { href: "#add-quest-section", label: "Add Custom Quest" },
  { href: "#profile", label: "Your Profile" },
];

export default function Navbar({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-10 border-b border-line bg-nav backdrop-blur-md transition-colors">
      <div className="mx-auto flex max-w-[1100px] items-center gap-4 px-5 py-3">
        <div className="mr-auto flex items-baseline gap-2">
          <a href="#" className="font-display text-[1.4rem] font-bold text-primary-deep no-underline" title="Go to homepage">
            XP
          </a>
          <span className="hidden font-mono text-[0.68rem] text-ink-soft sm:inline">
            experience · expense · enterprise
          </span>
        </div>

        <nav className="hidden gap-[18px] md:flex">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="text-[0.88rem] font-semibold text-ink-soft no-underline hover:text-primary">
              {l.label}
            </a>
          ))}
        </nav>

        <button
          onClick={onToggleTheme}
          aria-label="Toggle dark mode"
          title="Toggle dark mode"
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-[1.5px] border-line bg-surface-2 text-[0.95rem] hover:border-primary"
        >
          {theme === "dark" ? "☀️" : "🌙"}
        </button>

        <a
          href="#quests"
          className="hidden whitespace-nowrap rounded-full bg-primary-deep px-4 py-2 text-[0.86rem] font-semibold text-bg no-underline hover:bg-primary sm:inline-block"
        >
          Start a Quest
        </a>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-[1.5px] border-line bg-surface-2 md:hidden"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {menuOpen && (
        <nav className="flex flex-col gap-1 border-t border-line px-5 pb-3 md:hidden">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="py-2 text-[0.92rem] font-semibold text-ink-soft no-underline"
            >
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
