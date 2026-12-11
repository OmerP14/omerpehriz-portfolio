"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Check, Mail } from "lucide-react";
import { NEED_IDS, QUOTE_EVENT, readStoredNeeds, type NeedId } from "@/lib/quote";
import { personalInfo } from "@/content/personal";
import { SectionHead } from "./SectionHead";

type Status = "idle" | "sending" | "sent" | "fallback" | "error";
type Errors = Partial<Record<"name" | "email" | "message", string>>;

export function QuoteForm() {
  const t = useTranslations("quote");
  const needsT = useTranslations("needs");
  const [needs, setNeeds] = useState<NeedId[]>([]);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});

  useEffect(() => {
    setNeeds(readStoredNeeds());
    const onNeeds = (e: Event) => setNeeds((e as CustomEvent<NeedId[]>).detail);
    window.addEventListener(QUOTE_EVENT, onNeeds);
    return () => window.removeEventListener(QUOTE_EVENT, onNeeds);
  }, []);

  const toggle = (id: NeedId) => setNeeds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = {
      name: String(fd.get("name") ?? "").trim(),
      business: String(fd.get("business") ?? "").trim(),
      email: String(fd.get("email") ?? "").trim(),
      phone: String(fd.get("phone") ?? "").trim(),
      message: String(fd.get("message") ?? "").trim(),
      website: String(fd.get("website") ?? ""),
      needs,
    };
    const next: Errors = {};
    if (data.name.length < 2) next.name = t("errorName");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) next.email = t("errorEmail");
    if (data.message.length < 10) next.message = t("errorMessage");
    setErrors(next);
    if (Object.keys(next).length) {
      document.getElementById(`quote-${Object.keys(next)[0]}`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setStatus("sent");
        return;
      }
      if (res.status === 503) {
        openMailDraft(data);
        setStatus("fallback");
        return;
      }
      setStatus("error");
    } catch {
      openMailDraft(data);
      setStatus("fallback");
    }
  }

  function openMailDraft(d: { name: string; business: string; email: string; phone: string; message: string; needs: NeedId[] }) {
    const subject = t("mailSubject", { business: d.business || d.name });
    const body = [
      `${t("name")}: ${d.name}`,
      d.business && `${t("business")}: ${d.business}`,
      `${t("email")}: ${d.email}`,
      d.phone && `${t("phone")}: ${d.phone}`,
      d.needs.length > 0 && `${t("needs")} ${d.needs.map((n) => needsT(n)).join(", ")}`,
      "",
      d.message,
    ]
      .filter((line) => line !== false && line !== "")
      .join("\n");
    window.location.href = `mailto:${personalInfo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <section id="teklif" aria-labelledby="quote-title" className="on-dark bg-night py-24 text-white sm:py-32">
      <div className="mx-auto grid max-w-[80rem] gap-12 px-4 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5 lg:pt-4">
          <SectionHead id="quote-title" title={t("title")} intro={t("intro")} dark />
          <p className="mt-10 text-[0.9rem] text-mute-dark">{t("direct")}</p>
          <a href={`mailto:${personalInfo.email}`} className="link-more mt-1 text-[1.1rem]">
            <Mail size={18} aria-hidden />
            {personalInfo.email}
          </a>
        </div>

        <div data-reveal className="lg:col-span-7">
          <div className="rounded-[2rem] bg-night-2 p-6 ring-1 ring-white/[0.06] sm:p-10">
            {status === "sent" || status === "fallback" ? (
              <div role="status" className="flex min-h-[24rem] flex-col items-center justify-center text-center">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-gold text-night">
                  <Check size={30} aria-hidden />
                </span>
                <p className="display mt-6 text-[2.2rem]">{status === "sent" ? t("successTitle") : t("fallbackTitle")}</p>
                <p className="mt-3 max-w-md text-mute-dark">
                  {status === "sent" ? t("success") : t("fallback", { email: personalInfo.email })}
                </p>
              </div>
            ) : (
              <form noValidate onSubmit={onSubmit} className="relative grid gap-5 sm:grid-cols-2">
                <Field id="name" label={t("name")} error={errors.name}>
                  <input id="quote-name" name="name" autoComplete="name" placeholder={t("namePlaceholder")} aria-invalid={!!errors.name} aria-describedby={errors.name ? "quote-name-error" : undefined} />
                </Field>
                <Field id="business" label={t("business")}>
                  <input id="quote-business" name="business" autoComplete="organization" placeholder={t("businessPlaceholder")} />
                </Field>
                <Field id="email" label={t("email")} error={errors.email}>
                  <input id="quote-email" name="email" type="email" autoComplete="email" inputMode="email" placeholder={t("emailPlaceholder")} aria-invalid={!!errors.email} aria-describedby={errors.email ? "quote-email-error" : undefined} />
                </Field>
                <Field id="phone" label={`${t("phone")} (${t("phoneOptional")})`}>
                  <input id="quote-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder={t("phonePlaceholder")} />
                </Field>

                <fieldset className="sm:col-span-2">
                  <legend className="mb-2.5 text-[0.88rem] text-mute-dark">{t("needs")}</legend>
                  <div className="flex flex-wrap gap-2">
                    {NEED_IDS.map((id) => (
                      <button key={id} type="button" aria-pressed={needs.includes(id)} onClick={() => toggle(id)} className="chip">
                        {needs.includes(id) && <Check size={16} aria-hidden />}
                        {needsT(id)}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <Field id="message" label={t("message")} error={errors.message} wide>
                  <textarea id="quote-message" name="message" rows={5} placeholder={t("messagePlaceholder")} aria-invalid={!!errors.message} aria-describedby={errors.message ? "quote-message-error" : undefined} />
                </Field>

                <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
                  <label htmlFor="quote-website">Website</label>
                  <input id="quote-website" name="website" tabIndex={-1} autoComplete="off" />
                </div>

                <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center">
                  <button type="submit" className="btn btn-gold !min-h-[3.25rem] !px-8 !text-[1.05rem]" disabled={status === "sending"}>
                    {status === "sending" ? t("sending") : t("send")}
                  </button>
                  {status === "error" && (
                    <p role="alert" className="text-[0.95rem] text-[#ff8a8a]">{t("error", { email: personalInfo.email })}</p>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ id, label, error, wide, children }: { id: string; label: string; error?: string; wide?: boolean; children: React.ReactNode }) {
  return (
    <div className={`field ${wide ? "sm:col-span-2" : ""}`}>
      <label htmlFor={`quote-${id}`}>{label}</label>
      {children}
      {error && (
        <p id={`quote-${id}-error`} className="mt-1.5 text-[0.9rem] text-[#ff8a8a]">{error}</p>
      )}
    </div>
  );
}
