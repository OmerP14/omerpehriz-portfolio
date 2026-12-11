import { cn } from "@/lib/utils";

export function SectionHead({
  id,
  title,
  intro,
  dark,
  center,
  className,
}: {
  id: string;
  title: string;
  intro?: string;
  dark?: boolean;
  center?: boolean;
  className?: string;
}) {
  return (
    <div data-reveal className={cn("max-w-3xl", center && "mx-auto text-center", className)}>
      <h2 id={id} className={cn("display text-[clamp(2.4rem,5.2vw,4.25rem)] [text-wrap:balance]", dark ? "text-white" : "text-ink")}>
        {title}
      </h2>
      {intro && (
        <p className={cn("mt-5 text-[clamp(1.05rem,1.4vw,1.25rem)] leading-relaxed", center && "mx-auto", "max-w-[56ch]", dark ? "text-mute-dark" : "text-mute")}>
          {intro}
        </p>
      )}
    </div>
  );
}
