import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { ArrowLeft, ArrowUpRight, Check, ChevronRight, Download } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { Work } from "@/content/work";
import { BrowserFrame, DeviceDuo, PhoneFrame, hostOf } from "@/components/work/Devices";
import { ScrollReveal } from "@/components/site/ScrollReveal";

export async function LeafPage({ work, next }: { work: Work; next: Work }) {
  const t = await getTranslations("leaf");
  const s = await getTranslations("status");
  const desktop = work.images.filter((i) => !i.mobile);
  const phones = work.images.filter((i) => i.mobile);
  const mobileFirst = work.cover.mobile;
  const heroPhones = mobileFirst ? phones.slice(0, 4) : [];
  const galleryDesktop = desktop.filter((i) => i !== work.cover);
  const galleryPhones = mobileFirst ? phones.slice(4) : phones.filter((i) => i !== work.phone);
  const facts: [string, string][] = [
    [t("client"), work.client],
    [t("year"), work.year],
    [t("kind"), work.kind],
    [t("status"), s(work.status)],
  ];

  return (
    <article>
      <header className="on-dark overflow-hidden bg-night text-white">
        <div className="mx-auto max-w-[80rem] px-4 pt-8 sm:px-8 sm:pt-10">
          <Link href="/#isler" className="inline-flex min-h-11 items-center gap-2 text-[0.92rem] text-white/70 hover:text-white">
            <ArrowLeft size={17} aria-hidden />
            {t("back")}
          </Link>

          <div data-hero-text className="mx-auto mt-8 max-w-[52rem] text-center">
            <h1 className="display text-[clamp(2.6rem,6.5vw,5rem)] [text-wrap:balance]">{work.title}</h1>
            <p className="mt-3 text-[1.15rem] text-mute-dark">{work.kind}</p>
            <p className="mx-auto mt-6 max-w-[44rem] text-[1.1rem] leading-relaxed text-white/85">{work.summary}</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              {work.liveUrl && (
                <a href={work.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
                  {t("visit")}
                  <ArrowUpRight size={17} aria-hidden />
                </a>
              )}
              {work.downloadUrl && (
                <a href={work.downloadUrl} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
                  {t("download")}
                  <Download size={17} aria-hidden />
                </a>
              )}
              {work.repoUrl && (
                <a href={work.repoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light">
                  {t("source")}
                  <ArrowUpRight size={17} aria-hidden />
                </a>
              )}
            </div>
            {work.related && (
              <p className="mt-6 text-[0.95rem] text-mute-dark">
                {t("related", { name: work.related.name })}:{" "}
                <a href={work.related.url} target="_blank" rel="noopener noreferrer" className="font-medium text-gold underline-offset-4 hover:underline">
                  {new URL(work.related.url).hostname}
                  <ArrowUpRight size={14} aria-hidden className="ml-0.5 inline" />
                </a>
              </p>
            )}
          </div>

          <div data-hero-device className="relative mx-auto mt-14 max-w-[66rem] pb-16 sm:pb-24">
            <div aria-hidden className="glow pointer-events-none absolute inset-x-[-20%] bottom-[-10%] top-[10%]" />
            <div className="relative">
              {mobileFirst ? (
                <div className="flex flex-wrap items-start justify-center gap-4 sm:gap-6">
                  {heroPhones.map((im, i) => (
                    <PhoneFrame
                      key={im.src}
                      image={im}
                      alt={t("image", { title: work.title, n: i + 1 })}
                      priority={i === 0}
                      sizes={im.w > im.h ? "560px" : "220px"}
                      className={im.w > im.h ? "w-full max-w-[35rem]" : "w-[42%] max-w-[13.5rem] sm:w-[13.5rem]"}
                    />
                  ))}
                </div>
              ) : (
                <DeviceDuo
                  work={work}
                  alt={t("image", { title: work.title, n: 1 })}
                  phoneAlt={work.phone ? t("image", { title: work.title, n: 2 }) : ""}
                  sizes="(max-width: 1100px) 92vw, 1000px"
                  priority
                />
              )}
            </div>
          </div>
        </div>
      </header>

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-[80rem] px-4 sm:px-8">
          <dl data-reveal className="grid grid-cols-2 gap-x-8 lg:grid-cols-4">
            {facts.map(([k, v]) => (
              <div key={k} className="border-t border-line py-4">
                <dt className="text-[0.88rem] text-mute">{k}</dt>
                <dd className="mt-1 font-medium">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div data-reveal className="flex flex-col gap-12 lg:col-span-7">
              <section aria-labelledby="leaf-problem">
                <h2 id="leaf-problem" className="display text-[clamp(1.8rem,3vw,2.4rem)]">{t("problem")}</h2>
                <p className="mt-4 max-w-[60ch] text-[1.1rem] leading-relaxed text-ink/85">{work.problem}</p>
              </section>
              <section aria-labelledby="leaf-solution">
                <h2 id="leaf-solution" className="display text-[clamp(1.8rem,3vw,2.4rem)]">{t("solution")}</h2>
                <p className="mt-4 max-w-[60ch] text-[1.1rem] leading-relaxed text-ink/85">{work.solution}</p>
              </section>
            </div>
            <section data-reveal aria-labelledby="leaf-features" className="rounded-[1.75rem] bg-paper p-8 sm:p-9 lg:col-span-5">
              <h2 id="leaf-features" className="display text-[1.8rem]">{t("features")}</h2>
              <ul className="mt-5 flex flex-col gap-3">
                {work.features.map((f) => (
                  <li key={f} className="flex gap-3">
                    <Check size={18} aria-hidden className="mt-[0.2em] shrink-0 text-gold-deep" />
                    {f}
                  </li>
                ))}
              </ul>
              <p className="mt-7 border-t border-line pt-5 text-[0.88rem] text-mute">{t("stack")}</p>
              <p className="mt-1 font-medium">{work.tech.join(" · ")}</p>
            </section>
          </div>
        </div>
      </section>

      {(galleryDesktop.length > 0 || galleryPhones.length > 0) && (
        <section aria-labelledby="leaf-gallery" className="bg-paper py-20 sm:py-28">
          <div className="mx-auto max-w-[80rem] px-4 sm:px-8">
            <h2 id="leaf-gallery" data-reveal className="display text-center text-[clamp(2rem,4vw,3rem)]">{t("gallery")}</h2>
            {galleryDesktop.length > 0 && (
              <ul className="mt-12 grid gap-6 md:grid-cols-2">
                {galleryDesktop.map((im, i) => (
                  <li key={im.src} data-reveal>
                    <a href={im.src} target="_blank" rel="noopener noreferrer" className="block transition-transform duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1">
                      <BrowserFrame image={im} alt={t("image", { title: work.title, n: i + 2 })} sizes="(max-width: 768px) 92vw, 620px" host={hostOf(work)} tone="light" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
            {galleryPhones.length > 0 && (
              <ul className="mt-12 flex flex-wrap items-start justify-center gap-5 sm:gap-7">
                {galleryPhones.map((im, i) => (
                  <li key={im.src} data-reveal className={im.w > im.h ? "w-full max-w-[35rem]" : "w-[42%] max-w-[13rem] sm:w-[13rem]"}>
                    <PhoneFrame image={im} alt={t("image", { title: work.title, n: desktop.length + i + 2 })} sizes={im.w > im.h ? "560px" : "208px"} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}

      <div className="grid gap-4 bg-white p-4 sm:p-8 lg:grid-cols-2">
        <Link href={`/projects/${next.slug}`} className="group flex items-center gap-6 rounded-[1.75rem] bg-paper p-6 sm:p-8">
          <div className="relative aspect-[16/10] w-32 shrink-0 overflow-hidden rounded-xl bg-white sm:w-52">
            <Image src={next.cover.src} alt="" fill sizes="208px" className="object-cover object-top transition-transform duration-700 group-hover:scale-105" />
          </div>
          <div className="min-w-0">
            <p className="text-[0.9rem] text-mute">{t("next")}</p>
            <p className="display mt-1 text-[clamp(1.5rem,2.6vw,2.2rem)]">{next.title}</p>
            <span className="link-more">
              {next.kind}
              <ChevronRight size={17} aria-hidden />
            </span>
          </div>
        </Link>
        <div className="on-dark rounded-[1.75rem] bg-night p-8 text-white sm:p-10">
          <p className="display text-[clamp(1.8rem,3vw,2.5rem)]">{t("ctaTitle")}</p>
          <p className="mt-3 max-w-[46ch] text-mute-dark">{t("ctaBody")}</p>
          <Link href="/#teklif" className="btn btn-gold mt-7">{t("cta")}</Link>
        </div>
      </div>
      <ScrollReveal />
    </article>
  );
}
