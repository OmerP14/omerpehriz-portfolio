import { setRequestLocale } from "next-intl/server";
import { getWork, toLocale } from "@/content/work";
import { Hero } from "@/components/home/Hero";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { OtherWork } from "@/components/home/OtherWork";
import { Packages } from "@/components/home/Packages";
import { Process } from "@/components/home/Process";
import { About } from "@/components/home/About";
import { QuoteForm } from "@/components/home/QuoteForm";
import { ScrollReveal } from "@/components/site/ScrollReveal";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const work = getWork(toLocale(locale));
  const featured = work.filter((w) => w.tier === "web");
  const others = work.filter((w) => w.tier === "software");

  return (
    <>
      <Hero />
      <FeaturedWork work={featured} />
      <OtherWork work={others} />
      <Packages />
      <Process />
      <About />
      <QuoteForm />
      <ScrollReveal />
    </>
  );
}
