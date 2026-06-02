type FooterProps = {
  t: {
    text: string;
    note: string;
  };
};

export function Footer({ t }: FooterProps) {
  return (
    <footer className="border-t border-slate-200 px-5 py-8 dark:border-white/10 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 text-sm text-slate-500 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between">
        <p>{t.text}</p>
        <p>{t.note}</p>
      </div>
    </footer>
  );
}
