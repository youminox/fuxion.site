import type { MetadataRoute } from "next";
import { getAllCategories, getAllProducts, SITE_URL } from "@/lib/data";
import {
  getAllArticles,
  getAllBlogCategories,
  getArticlesByBlogCategory,
} from "@/lib/articles";

export const revalidate = 86400;

const CATALOG_UPDATED_AT = new Date("2026-12-11T12:00:00Z");
const LEGAL_UPDATED_AT = new Date("2026-11-18T12:00:00Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: CATALOG_UPDATED_AT,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/tienda/`,
      lastModified: CATALOG_UPDATED_AT,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${SITE_URL}/blog/`,
      lastModified: CATALOG_UPDATED_AT,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/sobre-nosotros/`,
      lastModified: CATALOG_UPDATED_AT,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/carlos-eden-lingan-borja/`,
      lastModified: CATALOG_UPDATED_AT,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/envios-y-garantia/`,
      lastModified: LEGAL_UPDATED_AT,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/aviso-legal/`,
      lastModified: LEGAL_UPDATED_AT,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/politica-privacidad/`,
      lastModified: LEGAL_UPDATED_AT,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/politica-de-cookies/`,
      lastModified: LEGAL_UPDATED_AT,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = getAllCategories().map((c) => ({
    url: `${SITE_URL}/linea/${c.slug}/`,
    lastModified: CATALOG_UPDATED_AT,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const productRoutes: MetadataRoute.Sitemap = getAllProducts().map((p) => ({
    url: `${SITE_URL}/productos/${p.slug}/`,
    lastModified: CATALOG_UPDATED_AT,
    changeFrequency: "weekly",
    priority: p.isFlagship ? 0.95 : 0.85,
  }));

  const blogCategoryRoutes: MetadataRoute.Sitemap = getAllBlogCategories()
    .map((bc) => {
      const catArts = getArticlesByBlogCategory(bc.slug);
      if (catArts.length === 0) return null;
      const maxDate = catArts.reduce((acc, a) => {
        const d = a.updatedAt || a.publishedAt;
        return d > acc ? d : acc;
      }, "2026-11-10");
      return {
        url: `${SITE_URL}/blog/categoria/${bc.slug}/`,
        lastModified: new Date(maxDate),
        changeFrequency: "weekly" as const,
        priority: 0.8,
      };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const articleRoutes: MetadataRoute.Sitemap = getAllArticles().map((a) => ({
    url: `${SITE_URL}/blog/${a.slug}/`,
    lastModified: new Date(a.updatedAt || a.publishedAt),
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [
    ...staticRoutes,
    ...categoryRoutes,
    ...productRoutes,
    ...blogCategoryRoutes,
    ...articleRoutes,
  ];
}
