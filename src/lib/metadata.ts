import type { Metadata } from "next";
import { SITE_URL } from "./site";

export function pageMetadata({
  title,
  description,
  locale,
  path = "",
  image,
}: {
  title: string;
  description: string;
  locale: "tr" | "en";
  path?: string;
  image?: string;
}): Metadata {
  const url = `${SITE_URL}/${locale}${path}`;
  const ogImage = image ? `${SITE_URL}${image}` : `${SITE_URL}/og.png`;
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: { tr: `${SITE_URL}/tr${path}`, en: `${SITE_URL}/en${path}` },
    },
    openGraph: {
      type: "website",
      locale: locale === "tr" ? "tr_TR" : "en_US",
      url,
      title,
      description,
      siteName: "Ömer Pehriz",
      images: [{ url: ogImage, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [ogImage] },
  };
}
