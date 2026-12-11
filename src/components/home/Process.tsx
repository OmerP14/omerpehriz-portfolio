import { getTranslations } from "next-intl/server";
import { SectionHead } from "./SectionHead";

export async function Process() {
  const t = await getTranslations("process");
  const steps = t.raw("steps") as { title: string; body: string }[];

  return (
    <section id="surec" aria-labelledby="process-title" className="bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-[80rem] px-4 sm:px-8">
        <SectionHead id="process-title" title={t("title")} intro={t("intro")} center />
        <ol className="mt-14 grid gap-5 sm:mt-20 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, i) => (
            <li key={step.title} data-reveal className="rounded-[1.75rem] bg-white p-8">
              <span aria-hidden className="display tabular text-[2.6rem] text-gold-deep">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-[1.3rem] font-semibold tracking-[-0.02em]">
                <span className="sr-only">{i + 1}. </span>
                {step.title}
              </h3>
              <p className="mt-2 leading-relaxed text-mute">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
