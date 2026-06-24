/**
 * Brand configuration resolved from environment variables.
 * Allows the marketing site to be deployed under any brand without code changes.
 * @module @agrag-labs/marketing-web
 */

export interface BrandConfig {
  serviceName: string;
  tagline: string;
  description: string;
  primaryDomain: string;
  supportEmail: string;
  twitterHandle: string;
  githubUrl: string;
}

export function getBrandConfig(): BrandConfig {
  return {
    serviceName: process.env.NEXT_PUBLIC_SERVICE_NAME ?? "Platform",
    tagline: process.env.NEXT_PUBLIC_TAGLINE ?? "Build something great.",
    description: process.env.NEXT_PUBLIC_DESCRIPTION ?? "A modern cloud platform.",
    primaryDomain: process.env.NEXT_PUBLIC_PRIMARY_DOMAIN ?? "example.com",
    supportEmail: process.env.NEXT_PUBLIC_SUPPORT_EMAIL ?? "support@example.com",
    twitterHandle: process.env.NEXT_PUBLIC_TWITTER_HANDLE ?? "",
    githubUrl: process.env.NEXT_PUBLIC_GITHUB_URL ?? "",
  };
}
