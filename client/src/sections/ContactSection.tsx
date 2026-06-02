import { useState } from "react";
import { Mail, Send } from "lucide-react";
import { sendContactForm } from "../api/contactApi";
import { SectionHeading } from "../components/SectionHeading";
import { StatusMessage } from "../components/StatusMessage";
import type { ContactFormData, ContactStatus } from "../types/contact";

type ContactSectionProps = {
  formData: ContactFormData;
  t: {
    eyebrow: string;
    title: string;
    description: string;
    name: string;
    phone: string;
    email: string;
    comment: string;
    namePlaceholder: string;
    phonePlaceholder: string;
    emailPlaceholder: string;
    commentPlaceholder: string;
    send: string;
    sending: string;
    whatHappens: string;
    steps: string[][];
    direct: string;
  };
  onFormChange: (data: ContactFormData) => void;
};

const emptyStatus: ContactStatus = {
  type: "idle",
  message: "",
};

export function ContactSection({
  formData,
  t,
  onFormChange,
}: ContactSectionProps) {
  const [status, setStatus] = useState<ContactStatus>(emptyStatus);
  const [isSending, setIsSending] = useState(false);

  function updateField(field: keyof ContactFormData, value: string) {
    onFormChange({
      ...formData,
      [field]: value,
    });

    if (status.type !== "idle") {
      setStatus(emptyStatus);
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setIsSending(true);
    setStatus(emptyStatus);

    try {
      const result = await sendContactForm(formData);

      setStatus({
        type: "success",
        message: result.message,
      });

      onFormChange({
        name: "",
        phone: "",
        email: "",
        comment: "",
      });
    } catch (err) {
      setStatus({
        type: "error",
        message:
          err instanceof Error
            ? err.message
            : "Could not send the message. Please try again.",
      });
    } finally {
      setIsSending(false);
    }
  }

  return (
    <section id="contact" className="px-5 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} description={t.description} />

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <form
            onSubmit={handleSubmit}
            className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/10"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                  {t.name}
                </span>
                <input
                  value={formData.name}
                  onChange={(event) => updateField("name", event.target.value)}
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition-all duration-300 ease-out focus:border-blue-300 focus:ring-4 focus:ring-blue-100 dark:border-white/10 dark:bg-slate-950/60 dark:text-white dark:focus:ring-blue-400/10"
                  placeholder={t.namePlaceholder}
                />
              </label>

              <label className="block">
                <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                  {t.phone}
                </span>
                <input
                  value={formData.phone}
                  onChange={(event) => updateField("phone", event.target.value)}
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition-all duration-300 ease-out focus:border-blue-300 focus:ring-4 focus:ring-blue-100 dark:border-white/10 dark:bg-slate-950/60 dark:text-white dark:focus:ring-blue-400/10"
                  placeholder={t.phonePlaceholder}
                />
              </label>
            </div>

            <label className="mt-4 block">
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                {t.email}
              </span>
              <input
                value={formData.email}
                onChange={(event) => updateField("email", event.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition-all duration-300 ease-out focus:border-blue-300 focus:ring-4 focus:ring-blue-100 dark:border-white/10 dark:bg-slate-950/60 dark:text-white dark:focus:ring-blue-400/10"
                placeholder={t.emailPlaceholder}
              />
            </label>

            <label className="mt-4 block">
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                {t.comment}
              </span>
              <textarea
                value={formData.comment}
                onChange={(event) => updateField("comment", event.target.value)}
                rows={7}
                className="mt-2 w-full resize-none rounded-2xl border border-slate-200 bg-white px-4 py-3 leading-6 outline-none transition-all duration-300 ease-out focus:border-blue-300 focus:ring-4 focus:ring-blue-100 dark:border-white/10 dark:bg-slate-950/60 dark:text-white dark:focus:ring-blue-400/10"
                placeholder={t.commentPlaceholder}
              />
            </label>

            <button
              type="submit"
              disabled={isSending}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              {isSending ? t.sending : t.send}
              <Send className="h-4 w-4" />
            </button>

            {status.type !== "idle" && (
              <div className="mt-4">
                <StatusMessage type={status.type}>{status.message}</StatusMessage>
              </div>
            )}
          </form>

          <aside className="rounded-[2rem] border border-slate-200 bg-slate-950 p-6 text-white shadow-sm dark:border-white/10 dark:bg-white/10">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-blue-500/20 text-blue-200">
                <Mail className="h-5 w-5" />
              </span>
              <h3 className="text-xl font-bold">{t.whatHappens}</h3>
            </div>

            <div className="mt-6 space-y-5">
              {t.steps.map(([title, text], index) => (
                <div key={title} className="flex gap-4">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-blue-500 text-sm font-bold">
                    {index + 1}
                  </span>

                  <div>
                    <p className="font-semibold">{title}</p>
                    <p className="mt-1 text-sm leading-6 text-slate-300">{text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-3xl bg-white/10 p-5">
              <p className="text-sm font-semibold text-blue-200">{t.direct}</p>

              <div className="mt-3 space-y-2 text-sm text-slate-300">
                <p>GitHub: github.com/WebDevveloper</p>
                <p>Telegram: @Silent1508</p>
                <p>Email: truall562gensf@gmail.com</p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
