import { getTranslations } from "next-intl/server";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { Work } from "@/content/work";
import { DeviceDuo } from "@/components/work/Devices";
import { cn } from "@/lib/utils";
import { SectionHead } from "./SectionHead";

export async function FeaturedWork({ work }: { work: Work[] }) {
  const t = await getTranslations("work");
  const s = await getTranslations("status");

  return (
    <section id="isler" aria-labelledby="work-title" className="bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-[80rem] px-4 sm:px-8">
        <SectionHead id="work-title" title={t("title")} intro={t("intro")} center />

        <ol className="mt-14 flex flex-col gap-5 sm:mt-20 sm:gap-7">
          {work.map((w, i) => {
            const dark = i % 2 === 0;
            const flip = i % 2 === 1;
            return (
              <li key={w.slug} data-reveal>
                <article
                  aria-labelledby={`work-${w.slug}`}
                  className={cn(
                    "grid items-center gap-10 overflow-hidden rounded-[2rem] px-6 py-10 sm:px-12 sm:py-14 lg:grid-cols-12 lg:gap-12 lg:px-14 lg:py-16",
                    dark ? "on-dark bg-night text-white" : "bg-white text-ink",
                  )}
                >
                  <div className={cn("lg:col-span-5", flip && "lg:order-2")}>
                    <h3 id={`work-${w.slug}`} className="display text-[clamp(2rem,3.6vw,3.1rem)] [text-wrap:balance]">
                      {w.title}
                    </h3>
                    <p className={cn("mt-2 text-[1.08rem]", dark ? "text-mute-dark" : "text-mute")}>
                      {w.kind} · <span className={dark ? "text-gold" : "text-gold-deep"}>{s(w.status)}</span>
                    </p>
                    <p className={cn("mt-5 max-w-[48ch] leading-relaxed", dark ? "text-white/85" : "text-ink/85")}>{w.summary}</p>
                    <p className={cn("mt-5 text-[0.9rem]", dark ? "text-mute-dark" : "text-mute")}>{w.tech.join(" · ")}</p>
                    {w.related && (
                      <p className={cn("mt-4 border-t pt-4 text-[0.92rem]", dark ? "border-white/10 text-mute-dark" : "border-line text-mute")}>
                        {t("related", { name: w.related.name })}:{" "}
                        <a href={w.related.url} target="_blank" rel="noopener noreferrer" className={cn("font-medium underline-offset-4 hover:underline", dark ? "text-gold" : "text-gold-deep")}>
                          {new URL(w.related.url).hostname}
                          <ArrowUpRight size={14} aria-hidden className="ml-0.5 inline" />
                        </a>
                      </p>
                    )}
                    <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
                      <Link href={`/projects/${w.slug}`} className={cn("btn", dark ? "btn-gold" : "btn-dark")}>
                        {t("details")}
                      </Link>
                      {w.liveUrl && (
                        <a href={w.liveUrl} target="_blank" rel="noopener noreferrer" className="link-more">
                          {t("visit")}
                          <ArrowUpRight size={17} aria-hidden />
                        </a>
                      )}
                    </div>
                  </div>

                  <div className={cn("lg:col-span-7", flip && "lg:order-1")}>
                    <Link href={`/projects/${w.slug}`} tabIndex={-1} aria-hidden className="block transition-transform duration-700 ease-[var(--ease-out-expo)] hover:-translate-y-1">
                      <DeviceDuo
                        work={w}
                        alt=""
                        phoneAlt=""
                        sizes="(max-width: 1024px) 90vw, 700px"
                        tone={dark ? "dark" : "light"}
                        flip={flip}
                      />
                    </Link>
                  </div>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
