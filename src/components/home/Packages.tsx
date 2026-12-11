import { getTranslations } from "next-intl/server";
import { Check } from "lucide-react";
import { isNeedId } from "@/lib/quote";
import { QuoteButton } from "./QuoteButton";
import { SectionHead } from "./SectionHead";

interface PackageItem {
  id: string;
  need: string;
  title: string;
  for: string;
  includes: string[];
  example: string;
}

export async function Packages() {
  const t = await getTranslations("packages");
  const items = t.raw("items") as PackageItem[];

  return (
    <section id="paketler" aria-labelledby="packages-title" className="on-dark bg-night py-24 text-white sm:py-32">
      <div className="mx-auto max-w-[80rem] px-4 sm:px-8">
        <SectionHead id="packages-title" title={t("title")} intro={t("intro")} dark center />
        <ol className="mt-14 grid gap-5 sm:mt-20 lg:grid-cols-3">
          {items.map((p) => (
            <li key={p.id} data-reveal className="flex flex-col rounded-[1.75rem] bg-night-2 p-8 ring-1 ring-white/[0.06] sm:p-9">
              <h3 className="display text-[1.9rem] tracking-[-0.025em] [text-wrap:balance]">{p.title}</h3>
              <p className="mt-3 text-mute-dark">{p.for}</p>
              <ul className="mt-7 flex flex-col gap-3 border-t border-white/10 pt-7 text-[0.98rem]">
                {p.includes.map((line) => (
                  <li key={line} className="flex gap-3">
                    <Check size={18} aria-hidden className="mt-[0.2em] shrink-0 text-gold" />
                    <span className="text-white/90">{line}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-7 text-[0.9rem] text-mute-dark">
                {t("example")}: <span className="text-white/80">{p.example}</span>
              </p>
              <div className="mt-auto pt-8">
                <QuoteButton needs={isNeedId(p.need) ? [p.need] : []} className="btn-ghost-light w-full">
                  {t("cta")}
                </QuoteButton>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
