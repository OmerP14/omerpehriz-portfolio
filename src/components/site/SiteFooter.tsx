import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { personalInfo } from "@/content/personal";

export async function SiteFooter() {
  const t = await getTranslations("footer");
  const nav = await getTranslations("nav");
  const year = new Date().getFullYear();
  const links = [
    ["isler", "work"],
    ["projeler", "projects"],
    ["paketler", "packages"],
    ["surec", "process"],
    ["hakkimda", "about"],
    ["teklif", "quote"],
  ] as const;

  return (
    <footer className="border-t border-white/[0.08] bg-night text-white">
      <div className="mx-auto grid max-w-[80rem] gap-10 px-4 py-16 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="monogram h-10 w-9 text-white" aria-hidden />
            <span className="script pt-1 text-[2.6rem] text-gold">Ömer Pehriz</span>
          </div>
          <p className="mt-4 max-w-sm text-mute-dark">{t("tagline")}</p>
        </div>

        <nav aria-label={nav("menu")} className="flex flex-col gap-1">
          {links.map(([id, key]) => (
            <Link key={id} href={`/#${id}`} className="w-fit py-1 text-[0.95rem] text-white/70 hover:text-white">
              {nav(key)}
            </Link>
          ))}
        </nav>

        <div className="flex flex-col gap-2 text-[0.95rem] text-mute-dark">
          <a href={`mailto:${personalInfo.email}`} className="w-fit text-white/85 hover:text-gold">
            {personalInfo.email}
          </a>
          <span>{personalInfo.location}</span>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
            <a href={personalInfo.social.github} target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-white">GitHub</a>
            <a href={personalInfo.social.linkedin} target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-white">LinkedIn</a>
            <a href={personalInfo.social.instagram} target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-white">Instagram</a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/[0.08]">
        <div className="mx-auto flex max-w-[80rem] flex-wrap items-center justify-between gap-3 px-4 py-6 text-[0.85rem] text-mute-dark sm:px-8">
          <span className="tabular">© {year} Ömer Pehriz. {t("rights")}</span>
          <span>{t("coded")}</span>
        </div>
      </div>
    </footer>
  );
}
