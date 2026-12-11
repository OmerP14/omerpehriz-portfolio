import { getTranslations } from "next-intl/server";
import { ArrowDown } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { WaveCanvas } from "./WaveCanvas";

export async function Hero() {
  const t = await getTranslations("hero");
  const lines = t.raw("lines") as string[];
  const ticker = t.raw("ticker") as string[];

  return (
    <section
      aria-labelledby="hero-title"
      className="on-dark relative isolate flex min-h-[calc(100svh-var(--header-h))] flex-col overflow-hidden bg-night text-white"
    >
      <div data-hero-bg className="absolute inset-0 -z-20 origin-top">
        <WaveCanvas poster />
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-night/90 via-night/45 to-night/0" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-gradient-to-t from-night via-night/60 to-night/0" />

      <div className="mx-auto flex w-full max-w-[80rem] flex-1 flex-col justify-end px-5 pb-12 pt-20 sm:px-8 sm:pb-16">
        <div data-hero-text>
          <h1 id="hero-title" className="display text-[clamp(3.25rem,9.4vw,8.75rem)] leading-[0.94] tracking-[-0.045em]">
            {lines.map((line, i) => (
              <span key={line} className={i === lines.length - 1 ? "block text-gold" : "block"}>
                {line}
              </span>
            ))}
          </h1>
          <div className="mt-9 grid gap-8 lg:grid-cols-[minmax(0,34rem)_1fr] lg:items-end">
            <p className="text-[clamp(1.05rem,1.4vw,1.25rem)] leading-relaxed text-white/70">
              <span className="font-medium text-white">{t("tagline")}</span> {t("lede")}
            </p>
            <div className="flex flex-wrap items-center gap-3 lg:justify-end">
              <Link href="/#teklif" className="btn btn-gold">{t("cta")}</Link>
              <Link href="/#isler" className="btn btn-ghost-light">
                {t("seeWork")}
                <ArrowDown size={16} aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-night/40 py-4 backdrop-blur-md">
        <ul className="sr-only">
          {ticker.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div aria-hidden className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
          <div className="marquee">
            {[0, 1].map((copy) => (
              <ul key={copy} className="flex shrink-0 items-center">
                {[...ticker, ...ticker].map((item, i) => (
                  <li key={`${copy}-${i}`} className="flex items-center whitespace-nowrap text-[0.95rem] text-white/65">
                    <span className="px-7">{item}</span>
                    <span className="h-1 w-1 rounded-full bg-gold" />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
