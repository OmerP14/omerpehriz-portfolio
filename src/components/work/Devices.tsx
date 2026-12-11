import Image from "next/image";
import type { Work, WorkImage } from "@/content/work";
import { cn } from "@/lib/utils";

function hostOf(work: Work) {
  if (!work.liveUrl) return null;
  try {
    return new URL(work.liveUrl).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}

export function BrowserFrame({
  image,
  alt,
  sizes,
  priority,
  host,
  tone = "dark",
  className,
}: {
  image: WorkImage;
  alt: string;
  sizes: string;
  priority?: boolean;
  host?: string | null;
  tone?: "dark" | "light";
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <div
      className={cn(
        "overflow-hidden rounded-[0.9rem] shadow-[0_40px_80px_-30px_rgb(0_0_0/0.55)]",
        dark ? "bg-[#1c1c1f] ring-1 ring-white/10" : "bg-white ring-1 ring-black/[0.08]",
        className,
      )}
    >
      <div className={cn("flex h-7 items-center gap-1.5 px-3 sm:h-8", dark ? "bg-[#1c1c1f]" : "bg-[#f1f1f3]")} aria-hidden>
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        {host && (
          <span
            className={cn(
              "mx-auto hidden h-[1.15rem] min-w-[40%] items-center justify-center rounded-md px-3 text-[0.68rem] sm:flex",
              dark ? "bg-white/[0.07] text-white/55" : "bg-black/[0.05] text-black/50",
            )}
          >
            {host}
          </span>
        )}
      </div>
      <div className="relative" style={{ aspectRatio: `${image.w} / ${image.h}` }}>
        <Image src={image.src} alt={alt} fill priority={priority} sizes={sizes} className="object-cover object-top" />
      </div>
    </div>
  );
}

export function PhoneFrame({
  image,
  alt,
  sizes,
  priority,
  className,
}: {
  image: WorkImage;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const landscape = image.w > image.h;
  return (
    <div
      className={cn(
        "rounded-[clamp(1rem,2.6vw,2.2rem)] bg-[#0d0d0f] p-[clamp(0.25rem,0.5vw,0.45rem)] shadow-[0_30px_60px_-20px_rgb(0_0_0/0.6)] ring-1 ring-white/15",
        className,
      )}
    >
      <div className="relative overflow-hidden rounded-[clamp(0.8rem,2.1vw,1.8rem)]" style={{ aspectRatio: `${image.w} / ${image.h}` }}>
        <Image src={image.src} alt={alt} fill priority={priority} sizes={sizes} className="object-cover object-top" />
        {!landscape && (
          <span aria-hidden className="absolute left-1/2 top-[2.2%] h-[3.2%] w-[30%] -translate-x-1/2 rounded-full bg-black" />
        )}
      </div>
    </div>
  );
}

/** Desktop screenshot in a browser with the phone screenshot overlapping it, at its real aspect ratio. */
export function DeviceDuo({
  work,
  alt,
  phoneAlt,
  sizes,
  priority,
  tone = "dark",
  flip,
}: {
  work: Work;
  alt: string;
  phoneAlt: string;
  sizes: string;
  priority?: boolean;
  tone?: "dark" | "light";
  flip?: boolean;
}) {
  return (
    <div className={cn("relative", work.phone && (flip ? "pl-[5%]" : "pr-[5%]"), work.phone && "pb-[7%]")}>
      <BrowserFrame image={work.cover} alt={alt} sizes={sizes} priority={priority} host={hostOf(work)} tone={tone} />
      {work.phone && (
        <PhoneFrame
          image={work.phone}
          alt={phoneAlt}
          sizes="(max-width: 1024px) 24vw, 220px"
          priority={priority}
          className={cn("absolute bottom-0 w-[23%] min-w-[4.75rem]", flip ? "left-0" : "right-0")}
        />
      )}
    </div>
  );
}

export { hostOf };
