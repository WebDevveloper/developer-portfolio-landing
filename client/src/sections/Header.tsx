import { Languages, Moon, Sun } from "lucide-react";
import type { Language, ThemeMode } from "../types/i18n";

type HeaderProps = {
  language: Language;
  theme: ThemeMode;
  t: {
    nav: {
      about: string;
      workflow: string;
      projects: string;
      ai: string;
      contact: string;
    };
    header: {
      role: string;
      contact: string;
    };
  };
  onToggleLanguage: () => void;
  onToggleTheme: () => void;
};

export function Header({
  language,
  theme,
  t,
  onToggleLanguage,
  onToggleTheme,
}: HeaderProps) {
  const navItems = [
    { label: t.nav.about, href: "#about" },
    { label: t.nav.workflow, href: "#workflow" },
    { label: t.nav.projects, href: "#projects" },
    { label: t.nav.ai, href: "#ai-helper" },
    { label: t.nav.contact, href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-white/60 bg-white/75 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/75">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-6 lg:px-8">
        <a href="#top" className="flex min-w-0 items-center gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-slate-950 text-sm font-bold text-white dark:bg-white dark:text-slate-950">
            AD
          </span>

          <span className="min-w-0">
            <span className="block truncate text-sm font-bold leading-5 text-slate-950 dark:text-white">
              Artem Developer
            </span>
            <span className="block truncate text-xs text-slate-500 dark:text-slate-400">
              {t.header.role}
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition-colors duration-300 hover:text-blue-600 dark:hover:text-blue-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleLanguage}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 transition-all duration-300 ease-out hover:border-blue-200 hover:text-blue-700 dark:border-white/10 dark:bg-white/10 dark:text-slate-200 dark:hover:text-white"
            aria-label="Toggle language"
          >
            <Languages className="h-4 w-4" />
            {language.toUpperCase()}
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 transition-all duration-300 ease-out hover:border-blue-200 hover:text-blue-700 dark:border-white/10 dark:bg-white/10 dark:text-slate-200 dark:hover:text-white"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href="#contact"
            className="hidden rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all duration-300 ease-out hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 sm:inline-flex"
          >
            {t.header.contact}
          </a>
        </div>
      </div>
    </header>
  );
}
