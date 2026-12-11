"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Menu, X } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

const SECTIONS = [
  { id: "isler", key: "work" },
  { id: "projeler", key: "projects" },
  { id: "paketler", key: "packages" },
  { id: "surec", key: "process" },
  { id: "hakkimda", key: "about" },
] as const;

export function SiteHeader() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const otherLocale = locale === "tr" ? "en" : "tr";

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-night text-white">
      <a
        href="#icerik"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[60] focus:rounded-full focus:bg-gold focus:px-4 focus:py-2 focus:text-night"
      >
        {t("skip")}
      </a>
      <div className="mx-auto flex h-[var(--header-h)] max-w-[80rem] items-center gap-6 px-4 sm:px-8">
        <Link href="/" className="group flex items-center gap-3" aria-label={`Ömer Pehriz, ${t("home")}`}>
          <span className="monogram h-7 w-6 text-white" aria-hidden />
          <span className="script whitespace-nowrap pt-1 text-[1.75rem] text-gold">Ömer Pehriz</span>
        </Link>

        <nav aria-label={t("menu")} className="ml-auto hidden items-center gap-7 lg:flex">
          {SECTIONS.map((s) => (
            <Link key={s.id} href={`/#${s.id}`} className="text-[0.9rem] text-white/70 transition-colors hover:text-white">
              {t(s.key)}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3 lg:ml-2">
          <Link
            href={pathname}
            locale={otherLocale}
            className="flex min-h-11 min-w-11 items-center justify-center text-[0.85rem] font-medium text-white/70 hover:text-white"
            aria-label={`${t("language")}: ${otherLocale === "tr" ? "Türkçe" : "English"}`}
          >
            {otherLocale.toUpperCase()}
          </Link>
          <Link href="/#teklif" className="btn btn-gold hidden !min-h-9 !px-4 !text-[0.88rem] sm:inline-flex">
            {t("quote")}
          </Link>
          <button
            ref={toggleRef}
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-full text-white hover:bg-white/10 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t("close") : t("menu")}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        ref={panelRef}
        hidden={!open}
        className={cn("fixed inset-x-0 bottom-0 top-[var(--header-h)] z-40 overflow-y-auto bg-night lg:hidden")}
      >
        <nav aria-label={t("menu")} className="flex flex-col px-6 pb-10 pt-6">
          {SECTIONS.map((s) => (
            <Link
              key={s.id}
              href={`/#${s.id}`}
              onClick={() => setOpen(false)}
              className="display border-b border-white/10 py-4 text-[2.2rem] text-white"
            >
              {t(s.key)}
            </Link>
          ))}
          <Link href="/#teklif" onClick={() => setOpen(false)} className="btn btn-gold mt-8 w-full">
            {t("quote")}
          </Link>
        </nav>
      </div>
    </header>
  );
}
