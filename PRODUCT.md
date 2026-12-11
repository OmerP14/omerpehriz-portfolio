# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
- **Primary:** owners and managers of small and mid-sized businesses (KOBİ) in Türkiye, starting from Konya: construction firms, studios, clinics, education centers, shops. They need a professional website (often with a CMS they can edit themselves) and some of them need custom software: an admin panel, a mobile app, an AI automation. They arrive from a referral, Instagram or Google, look at real work, and decide whether to ask for a quote.
- **Secondary:** businesses with a specific software problem (internal management system, voice assistant, Instagram automation) who need one engineer to own it end to end.

## Product Purpose
The site sells Ömer Pehriz's services as a sole-proprietor web studio: custom websites with CMS, web panels/SaaS, mobile apps and AI automation. Success = a qualified visitor sends a quote request.

## Positioning
One software engineer builds, ships and maintains the whole thing, with no hand-offs. Websites are custom-coded (not page-builder templates), come with an admin/CMS the client edits, and are tuned for speed and SEO. The same person also builds the hard software (AI voice agent, SaaS management system in production use), which a template web agency cannot truthfully claim.

## Operating Context
Visitors compare him against local agencies and template sellers. They judge mostly on the work: screenshots of live client sites (Konyap Mühendislik, Ober Yapı, Profit EMS) and a live management system. Many browse on phones from an Instagram link.

## Capabilities and Constraints
- Next.js 15 App Router, React 19, Tailwind 4, next-intl (tr, en), Three.js and framer-motion already installed.
- Content lives in `src/content/data/projects.json` and `messages/*.json`.
- **Every project shown must have real imagery.** Projects without images are not shown.
- Web work leads; app/AI work is shown second as proof of custom-software ability.
- **No prices.** Packages are described by scope; the conversion is a free quote request.
- Contact API must actually deliver leads (Resend when `RESEND_API_KEY` is set), with an email fallback.

## Brand Commitments
- Name: **Ömer Pehriz** (personal brand, sole proprietorship). Existing logo files in `public/images/profile/logom/pngler/` and favicons stay.
- Turkish is the primary audience language; English stays available.
- Voice: direct, first person ("ben yapıyorum"), concrete, no agency jargon or inflated claims.

## Evidence on Hand
- Live client sites: konyapmuhendislik.com, oberyapi.com, profitems.com; live app: special-education-management-system.vercel.app (in production use at a special education center), kariyer-radari.vercel.app.
- Real screenshots under `public/images/projects/` and in the GitHub repos (OmerP14/*).
- Nova voice agent evaluation numbers (27/27, 38/38, 24/24) are documented in project data.
- **Absent, do not fabricate:** client testimonials, client counts, prices, ratings, awards, delivery-time guarantees.

## Product Principles
1. The work is the pitch: real screenshots of real, live projects come first.
2. One owner, end to end: make the no-hand-off promise concrete.
3. Clarity over hype: plain claims a business owner can check.
4. Every path ends at a quote request.

## Accessibility & Inclusion
WCAG 2.1 AA; respect `prefers-reduced-motion`; usable on phones first.
