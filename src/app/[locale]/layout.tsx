import type { Metadata, Viewport } from "next";
import { Great_Vibes, Inter, Inter_Tight } from "next/font/google";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import "../globals.css";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { businessSchema } from "@/lib/structured-data";
import { pageMetadata } from "@/lib/metadata";
import { SITE_URL } from "@/lib/site";
import { routing } from "@/i18n/routing";

const interTight = Inter_Tight({ subsets: ["latin", "latin-ext"], weight: ["500", "600", "700"], variable: "--font-inter-tight", display: "swap" });
const vibes = Great_Vibes({ weight: "400", subsets: ["latin", "latin-ext"], variable: "--font-vibes", display: "swap" });
const inter = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-inter", display: "swap" });

export const viewport: Viewport = { themeColor: "#0b0b0c" };

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  const loc = locale === "en" ? "en" : "tr";
  return {
    metadataBase: new URL(SITE_URL),
    ...pageMetadata({ title: t("title"), description: t("description"), locale: loc }),
    title: { default: t("title"), template: "%s | Ömer Pehriz" },
    authors: [{ name: "Ömer Pehriz" }],
    icons: {
      icon: [
        { url: "/favicon-black-32.png", sizes: "32x32", media: "(prefers-color-scheme: light)" },
        { url: "/favicon-white-32.png", sizes: "32x32", media: "(prefers-color-scheme: dark)" },
      ],
      apple: "/favicon-black-180.png",
    },
    robots: { index: true, follow: true },
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const messages = await getMessages();
  const t = await getTranslations({ locale, namespace: "meta" });

  return (
    <html lang={locale} className={`${interTight.variable} ${inter.variable} ${vibes.variable}`}>
      <body className="flex min-h-screen flex-col antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema(t("description"))).replace(/</g, "\\u003c") }} />
        <NextIntlClientProvider messages={messages}>
          <SiteHeader />
          <main id="icerik" className="flex-1">{children}</main>
          <SiteFooter />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
