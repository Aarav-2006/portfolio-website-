import type { MetadataRoute } from "next";

const BASE_URL = "https://aaravjhawar.is-a.dev";

export const dynamic = "force-static";

// Only pages that exist, are linked from the homepage, and are their own canonical.
// Trailing slashes match next.config's trailingSlash: true. No lastModified:
// a build-time "now" on every URL tells crawlers nothing true.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${BASE_URL}/`, priority: 1 },
    { url: `${BASE_URL}/work/marc/`, priority: 0.8 },
    { url: `${BASE_URL}/work/universal-compression/`, priority: 0.6 },
  ];
}
