import type { NextConfig } from "next";
import articleRedirectsData from "./src/data/article_redirects.json";

const articleRedirects = articleRedirectsData as { from: string; to: string }[];

const nextConfig: NextConfig = {
  trailingSlash: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "fuxionstorage.blob.core.windows.net",
      },
      {
        protocol: "https",
        hostname: "carlos-lingan.site.fuxion.com",
      },
    ],
  },
  async redirects() {
    const landings = [
      "beauty-in",
      "biopro-fit",
      "biopro-sport",
      "biopro-tect",
      "nocarb-t",
      "thermo-t3",
      "vita-xtra-t",
      "youth-elixir",
      "prunex1",
      "no-stress",
    ];
    const landingRedirects = landings.flatMap((slug) => [
      {
        source: `/${slug}`,
        destination: `/productos/${slug}/`,
        permanent: true,
      },
      {
        source: `/${slug}/`,
        destination: `/productos/${slug}/`,
        permanent: true,
      },
    ]);

    const seen = new Set<string>();
    const curatedArticleRedirects = articleRedirects.flatMap(({ from, to }) => {
      if (!from || !to || seen.has(from)) return [];
      seen.add(from);
      return [
        {
          source: `/blog/${from}`,
          destination: to,
          permanent: true,
        },
        {
          source: `/blog/${from}/`,
          destination: to,
          permanent: true,
        },
      ];
    });

    return [...landingRedirects, ...curatedArticleRedirects];
  },
};

export default nextConfig;
