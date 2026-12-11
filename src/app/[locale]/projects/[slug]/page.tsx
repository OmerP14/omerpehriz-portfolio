import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { getWork, getWorkBySlug, toLocale } from "@/content/work";
import { LeafPage } from "@/components/leaf/LeafPage";
import { pageMetadata } from "@/lib/metadata";
import { routing } from "@/i18n/routing";

interface Props {
  params: Promise<{ locale: string; slug: string }>;
}

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => getWork(locale).map((w) => ({ locale, slug: w.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const loc = toLocale(locale);
  const work = getWorkBySlug(loc, slug);
  if (!work) return {};
  return pageMetadata({ title: work.title, description: work.summary, locale: loc, path: `/projects/${slug}`, image: work.cover.src });
}

export default async function ProjectPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const all = getWork(toLocale(locale));
  const i = all.findIndex((w) => w.slug === slug);
  if (i === -1) notFound();
  return <LeafPage work={all[i]} next={all[(i + 1) % all.length]} />;
}
