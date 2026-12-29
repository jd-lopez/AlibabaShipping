import type { APIRoute, GetStaticPaths } from "astro";
import { getRelativeLocaleUrl } from "astro:i18n";
import { languages } from "../i18n/config.mjs";

// Only publish a sitemap when the build has an absolute site origin.
export const getStaticPaths = (() =>
  import.meta.env.SITE ? [{ params: { name: "sitemap" } }] : []
) satisfies GetStaticPaths;

export const GET: APIRoute = ({ site }) => {
  const urls = Object.keys(languages).map(code => {
    const url = new URL(getRelativeLocaleUrl(code), site);
    return `  <url><loc>${url}</loc></url>`;
  });
  return new Response([
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
  ].join("\n"), { headers: { "Content-Type": "application/xml" } });
};
