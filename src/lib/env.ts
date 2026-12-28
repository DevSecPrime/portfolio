/** Returns the site's origin, or null when SITE_URL is not set. Throws when it is not a valid web address. */
export function parseSiteUrl(value: string | undefined): string | null {
  if (!value) return null;

  const url = URL.canParse(value) ? new URL(value) : null;
  if (url?.protocol !== "https:" && url?.protocol !== "http:") {
    throw new Error("SITE_URL must be a full web address, for example https://example.com");
  }

  return url.origin;
}

export const siteUrl = parseSiteUrl(process.env.SITE_URL);
