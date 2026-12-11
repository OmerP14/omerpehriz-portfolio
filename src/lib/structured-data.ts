import { SITE_URL } from "./site";
import { personalInfo } from "@/content/personal";

export function businessSchema(description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Ömer Pehriz",
    url: SITE_URL,
    email: personalInfo.email,
    description,
    image: `${SITE_URL}/og.png`,
    areaServed: "TR",
    address: { "@type": "PostalAddress", addressLocality: "Konya", addressCountry: "TR" },
    founder: {
      "@type": "Person",
      name: "Ömer Pehriz",
      jobTitle: "Software Engineer",
      sameAs: [personalInfo.social.github, personalInfo.social.linkedin, personalInfo.social.instagram],
    },
  };
}
