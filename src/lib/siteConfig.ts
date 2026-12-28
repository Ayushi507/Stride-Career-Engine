/**
 * Centralized Site Configuration & SEO Metadata for Stride
 * Guarantees correct domain resolution across production, staging, and local environments.
 */

function resolveBaseUrl(): string {
  // 1. Explicit public app URL if defined
  if (process.env.NEXT_PUBLIC_APP_URL) {
    return process.env.NEXT_PUBLIC_APP_URL.replace(/\/$/, "");
  }

  // 2. NextAuth URL if valid and NOT the exact legacy hostname or localhost
  if (process.env.NEXTAUTH_URL) {
    try {
      const { hostname } = new URL(process.env.NEXTAUTH_URL);
      const isLegacy = hostname === "career-engine.vercel.app" || hostname === "career-engine.onrender.com";
      const isLocal = hostname === "localhost" || hostname === "127.0.0.1";
      if (!isLegacy && !isLocal) {
        return process.env.NEXTAUTH_URL.replace(/\/$/, "");
      }
    } catch {
      // Fall through to Vercel/default production URL
    }
  }

  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`.replace(/\/$/, "");
  }

  // 3. Default authoritative production domain
  return "https://stride.app";
}

export const SITE_URL = resolveBaseUrl();

export const siteConfig = {
  name: "Stride",
  shortName: "Stride",
  title: "Stride | Autonomous Remote Career Intelligence & ATS Resume Engine",
  description:
    "Stride is the premier autonomous remote career intelligence platform. Featuring 21-provider automated job scraping, deep ATS resume scoring, 1-click tailored application kits, and background job synchronization.",
  url: SITE_URL,
  ogImage: `${SITE_URL}/og-image.png`,
  author: "Ayushi Raj & Roushan Kumar",
  creator: "Ayushi Raj & Roushan Kumar",
  links: {
    github: "https://github.com/Hey-Astreon/Career_Engine",
    portfolioRoushan: "https://astreon.me",
    portfolioAyushi: "https://ayushiraj.me",
    twitter: "https://x.com/Hey_Astreon",
  },
  keywords: [
    "Stride",
    "Stride remote jobs",
    "Stride career engine",
    "autonomous remote job discovery",
    "remote software developer jobs",
    "ATS resume maker",
    "tailored resume generator",
    "AI career engine",
    "21-provider job aggregator",
    "automated job application pipeline",
    "remote tech careers",
    "StridePilot",
    "StrideShield",
    "Roushan Kumar Stride",
    "Ayushi Raj Stride",
  ],
};
