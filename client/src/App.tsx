import { useEffect, useRef, useState } from "react";
import { AiHelperSection } from "./sections/AiHelperSection";
import { ContactSection } from "./sections/ContactSection";
import { Footer } from "./sections/Footer";
import { Header } from "./sections/Header";
import { HeroSection } from "./sections/HeroSection";
import { ProjectsSection } from "./sections/ProjectsSection";
import { StackSection } from "./sections/StackSection";
import { WorkflowSection } from "./sections/WorkflowSection";
import { translations } from "./data/i18n";
import type { ContactFormData } from "./types/contact";
import type { Language, ThemeMode } from "./types/i18n";

const initialFormData: ContactFormData = {
  name: "",
  phone: "",
  email: "",
  comment: "",
};

function getInitialTheme(): ThemeMode {
  const savedTheme = localStorage.getItem("portfolio-theme");

  if (savedTheme === "light" || savedTheme === "dark") {
    return savedTheme;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function App() {
  const [language, setLanguage] = useState<Language>("ru");
  const [theme, setTheme] = useState<ThemeMode>(() => getInitialTheme());
  const [formData, setFormData] = useState<ContactFormData>(initialFormData);
  const contactSectionRef = useRef<HTMLElement | null>(null);

  const t = translations[language];

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  function toggleLanguage() {
    setLanguage((currentLanguage) =>
      currentLanguage === "ru" ? "en" : "ru",
    );
  }

  function toggleTheme() {
    setTheme((currentTheme) =>
      currentTheme === "dark" ? "light" : "dark",
    );
  }

  function useImprovedText(text: string) {
    setFormData((currentData) => ({
      ...currentData,
      comment: text,
    }));

    contactSectionRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,_#dbeafe_0,_transparent_34%),linear-gradient(135deg,_#f8fafc_0%,_#eef2ff_48%,_#f8fafc_100%)] text-slate-950 transition-colors duration-300 dark:bg-[radial-gradient(circle_at_top_left,_rgba(37,99,235,0.22)_0,_transparent_36%),linear-gradient(135deg,_#020617_0%,_#0f172a_52%,_#111827_100%)] dark:text-white">
      <Header
        language={language}
        theme={theme}
        t={t}
        onToggleLanguage={toggleLanguage}
        onToggleTheme={toggleTheme}
      />

      <HeroSection t={t.hero} />
      <StackSection language={language} t={t.stack} />
      <WorkflowSection t={t.workflow} language={language} />
      <ProjectsSection t={t.projects} />
      <AiHelperSection
        language={language}
        t={t.ai}
        onUseText={useImprovedText}
      />

      <section ref={contactSectionRef}>
        <ContactSection
          formData={formData}
          t={t.contact}
          onFormChange={setFormData}
        />
      </section>

      <Footer t={t.footer} />
    </main>
  );
}

export default App;
