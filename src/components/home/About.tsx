import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { ArrowUpRight, Download } from "lucide-react";
import { personalInfo } from "@/content/personal";

export async function About() {
  const t = await getTranslations("about");
  const locale = (await getLocale()) === "en" ? "en" : "tr";
  const facts = [
    ["location", "locationValue"],
    ["education", "educationValue"],
    ["languages", "languagesValue"],
    ["stack", "stackValue"],
  ] as const;
  const socials = [
    ["GitHub", personalInfo.social.github],
    ["LinkedIn", personalInfo.social.linkedin],
    ["Instagram", personalInfo.social.instagram],
  ] as const;

  return (
    <section id="hakkimda" aria-labelledby="about-title" className="bg-white py-24 sm:py-32">
      <div className="mx-auto grid max-w-[80rem] items-center gap-12 px-4 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <figure data-reveal className="lg:col-span-5">
          <div className="relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-[2rem] bg-paper shadow-[0_30px_60px_-30px_rgb(0_0_0/0.35)] ring-1 ring-black/[0.06]">
            <Image src={personalInfo.portraitPath} alt={t("portrait")} fill sizes="(max-width: 1024px) 90vw, 450px" className="object-cover object-[50%_30%]" />
          </div>
        </figure>

        <div data-reveal className="lg:col-span-7">
          <h2 id="about-title" className="display text-[clamp(2.4rem,5.2vw,4.25rem)]">{t("title")}</h2>
          <p className="mt-6 max-w-[60ch] text-[1.12rem] leading-relaxed text-ink/85">{t("p1")}</p>
          <p className="mt-4 max-w-[60ch] text-[1.12rem] leading-relaxed text-ink/85">{t("p2")}</p>
          <p className="script mt-6 text-[3.4rem] text-gold-deep" aria-hidden>Ömer Pehriz</p>

          <dl className="mt-8 grid max-w-3xl gap-x-10 sm:grid-cols-2">
            {facts.map(([label, value]) => (
              <div key={label} className="border-t border-line py-4">
                <dt className="text-[0.88rem] text-mute">{t(`facts.${label}`)}</dt>
                <dd className="mt-1 font-medium">{t(`facts.${value}`)}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
            <a href={personalInfo.cvPath[locale]} download={personalInfo.cvFileName[locale]} className="btn btn-dark">
              <Download size={17} aria-hidden />
              {t("cv")}
            </a>
            {socials.map(([name, href]) => (
              <a key={name} href={href} target="_blank" rel="noopener noreferrer" className="link-more">
                {name}
                <ArrowUpRight size={16} aria-hidden />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
