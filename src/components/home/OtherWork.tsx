import { getTranslations } from "next-intl/server";
import { ChevronRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { Work } from "@/content/work";
import { BrowserFrame, PhoneFrame } from "@/components/work/Devices";
import { cn } from "@/lib/utils";
import { SectionHead } from "./SectionHead";

export async function OtherWork({ work }: { work: Work[] }) {
  const t = await getTranslations("software");

  return (
    <section id="projeler" aria-labelledby="other-title" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-[80rem] px-4 sm:px-8">
        <SectionHead id="other-title" title={t("title")} intro={t("intro")} center />

        <ul className="mt-14 grid gap-5 sm:mt-20 sm:grid-cols-2 lg:grid-cols-3">
          {work.map((w, i) => {
            const wideFirst = i === 0 && work.length % 2 === 1;
            const wideLast = i === work.length - 1 && i > 0 && (work.length + (wideFirst ? 1 : 0)) % 3 === 2;
            const phones = w.images.filter((im) => im.mobile);
            const landscapePhone = w.cover.mobile && w.cover.w > w.cover.h;
            return (
              <li key={w.slug} data-reveal className={cn(wideFirst && "sm:col-span-2", wideLast && "lg:col-span-2")}>
                <Link
                  href={`/projects/${w.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-paper transition-transform duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1"
                >
                  <div
                    aria-hidden
                    className={cn(
                      "relative flex aspect-[4/3] justify-center overflow-hidden lg:aspect-auto lg:h-[19rem] bg-gradient-to-b from-[#ececf0] to-paper px-7",
                      landscapePhone ? "items-center" : "items-start pt-8",
                    )}
                  >
                    {w.cover.mobile ? (
                      landscapePhone ? (
                        <PhoneFrame image={w.cover} alt="" sizes="360px" className="w-[92%]" />
                      ) : (
                        <div className="flex w-full justify-center gap-4">
                          {phones.slice(0, 2).map((im) => (
                            <PhoneFrame key={im.src} image={im} alt="" sizes="160px" className="w-[40%] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-translate-y-1.5" />
                          ))}
                        </div>
                      )
                    ) : (
                      <BrowserFrame
                        image={w.cover}
                        alt=""
                        sizes="(max-width: 640px) 90vw, 400px"
                        tone="light"
                        className="w-full transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-translate-y-1.5"
                      />
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <h3 className="display text-[1.6rem] tracking-[-0.025em]">{w.title}</h3>
                    <p className="mt-1 text-[0.95rem] text-mute">{w.kind}</p>
                    <p className="mt-3 line-clamp-3 text-[0.98rem] leading-relaxed text-ink/80">{w.summary}</p>
                    <span className="link-more mt-auto pt-3">
                      {t("details")}
                      <ChevronRight size={17} aria-hidden className="transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
