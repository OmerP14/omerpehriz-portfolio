import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function NotFound() {
  const t = await getTranslations("notFound");
  return (
    <section className="flex min-h-[70vh] items-center bg-night text-white">
      <div className="mx-auto max-w-[80rem] px-4 py-24 text-center sm:px-8">
        <p className="display tabular text-[clamp(5rem,14vw,10rem)] text-gold" aria-hidden>404</p>
        <h1 className="display mt-2 text-[clamp(2rem,4.5vw,3.25rem)]">{t("title")}</h1>
        <p className="mx-auto mt-4 max-w-[44ch] text-mute-dark">{t("body")}</p>
        <Link href="/" className="btn btn-gold mt-9">{t("home")}</Link>
      </div>
    </section>
  );
}
