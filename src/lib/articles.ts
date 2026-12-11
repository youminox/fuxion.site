import articlesData from "@/data/articles.json";
import blogCategoriesData from "@/data/blogCategories.json";
import {
  getAllCountries,
  getAllProducts,
  getProductBySlug,
  type Article,
  type ArticleSummary,
  type BlogCategoryHub,
  type CountryCode,
} from "@/lib/data";

const allRawArticles: Article[] = articlesData as Article[];
const blogCategories: BlogCategoryHub[] =
  blogCategoriesData as BlogCategoryHub[];

export function getTodayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

/**
 * Evaluates dynamically whether an article is currently published & indexable.
 * - Day-1 "indexed" articles are always published.
 * - Scheduled "vault" articles unlock automatically once todayIso >= releaseAt
 *   (unless paused via VAULT_DRIP_DISABLED="true" or VAULT_PAUSE_UNTIL="YYYY-MM-DD").
 * - Permanent quarantine vault articles (no releaseAt) and "redirect" articles return false.
 */
export function isArticlePublished(
  article: Article,
  todayIso: string = getTodayIso()
): boolean {
  const status = article.seoStatus ?? "indexed";
  if (status === "indexed") return true;
  if (status !== "vault" || !article.releaseAt) return false;
  if (process.env.VAULT_DRIP_DISABLED === "true") return false;
  const pauseUntil = (process.env.VAULT_PAUSE_UNTIL || "").trim();
  if (pauseUntil && todayIso < pauseUntil) return false;
  return todayIso >= article.releaseAt;
}

/**
 * Returns ONLY currently published & indexable articles (evaluated dynamically per ISR cycle).
 */
export function getAllArticles(todayIso: string = getTodayIso()): Article[] {
  return allRawArticles.filter((a) => isArticlePublished(a, todayIso));
}

/**
 * Returns all non-redirect articles (indexed + vault) for static route generation.
 * Unpublished vault articles render with noindex, follow; redirects are handled by next.config.ts.
 */
export function getRenderableArticles(): Article[] {
  return allRawArticles.filter((a) => a.seoStatus !== "redirect");
}

/**
 * Looks up any article by slug (indexed, vault, or redirect) for /blog/[slug]/.
 */
export function getArticleBySlug(slug: string): Article | undefined {
  return allRawArticles.find((a) => a.slug === slug);
}

/**
 * Returns published articles strictly related to the given product (no unrelated padding).
 */
export function getArticlesByProduct(
  productSlug: string,
  limit = 6
): Article[] {
  const published = getAllArticles();
  const primary = published.filter(
    (a) => a.primaryProductSlug === productSlug
  );
  const secondary = published.filter(
    (a) =>
      a.primaryProductSlug !== productSlug &&
      a.secondaryProductSlugs.includes(productSlug)
  );
  return [...primary, ...secondary].slice(0, limit);
}

/**
 * Returns published articles whose primary product belongs to a product line category.
 */
export function getArticlesByCategory(
  categorySlug: string,
  limit = 9
): Article[] {
  const catProducts = new Set(
    getAllProducts()
      .filter((p) => p.categorySlug === categorySlug)
      .map((p) => p.slug)
  );
  return getAllArticles()
    .filter((a) => catProducts.has(a.primaryProductSlug))
    .slice(0, limit);
}

export function getAllBlogCategories(): BlogCategoryHub[] {
  return blogCategories;
}

export function getBlogCategoryBySlug(
  slug: string
): BlogCategoryHub | undefined {
  return blogCategories.find((c) => c.slug === slug);
}

export function getArticlesByBlogCategory(categorySlug: string): Article[] {
  return getAllArticles().filter((a) => a.categorySlug === categorySlug);
}

export function toArticleSummary(a: Article): ArticleSummary {
  const prod = getProductBySlug(a.primaryProductSlug);
  const prices: Partial<Record<CountryCode, string>> = {};

  if (prod?.countryOffers) {
    for (const c of getAllCountries()) {
      const offer = prod.countryOffers[c.code];
      if (offer?.available) {
        prices[c.code] = offer.formattedPrice;
      }
    }
  }

  const shortExcerpt =
    a.excerpt.length > 125 ? `${a.excerpt.slice(0, 122).trimEnd()}…` : a.excerpt;

  return {
    slug: a.slug,
    title: a.title,
    excerpt: shortExcerpt,
    clusterSlug: a.clusterSlug,
    clusterName: a.clusterName,
    readingTime: a.readingTime,
    primaryProductSlug: a.primaryProductSlug,
    heroImage: a.heroImage,
    prices,
  };
}

export function getArticleSummaries(): ArticleSummary[] {
  return getAllArticles().map(toArticleSummary);
}

/**
 * Always links to currently published articles only (even when viewed from an unpublished vault article).
 */
export function getRelatedArticlesForArticle(
  article: Article,
  limit = 6
): Article[] {
  const published = getAllArticles();
  const sameBlogCategory = article.categorySlug
    ? published.filter(
        (a) =>
          a.slug !== article.slug && a.categorySlug === article.categorySlug
      )
    : [];
  const rotatedCategory: Article[] = [];
  if (sameBlogCategory.length > 0) {
    const startCat = (article.id * 3) % sameBlogCategory.length;
    for (let i = 0; i < sameBlogCategory.length; i++) {
      rotatedCategory.push(
        sameBlogCategory[(startCat + i) % sameBlogCategory.length]
      );
    }
  }

  const sameProduct = published.filter(
    (a) =>
      a.slug !== article.slug &&
      a.primaryProductSlug === article.primaryProductSlug &&
      !rotatedCategory.some((c) => c.slug === a.slug)
  );
  const sameCluster = published.filter(
    (a) =>
      a.slug !== article.slug &&
      a.primaryProductSlug !== article.primaryProductSlug &&
      a.clusterSlug === article.clusterSlug &&
      !rotatedCategory.some((c) => c.slug === a.slug)
  );

  const rotatedCluster: Article[] = [];
  if (sameCluster.length > 0) {
    const startIdx = (article.id * 5) % sameCluster.length;
    for (let i = 0; i < sameCluster.length; i++) {
      rotatedCluster.push(sameCluster[(startIdx + i) % sameCluster.length]);
    }
  }

  return [
    ...rotatedCategory.slice(0, 3),
    ...sameProduct,
    ...rotatedCluster,
  ].slice(0, limit);
}

export function getArticleClusters(): {
  slug: string;
  name: string;
  count: number;
}[] {
  const map = new Map<
    string,
    { slug: string; name: string; count: number }
  >();
  for (const a of getAllArticles()) {
    const existing = map.get(a.clusterSlug);
    if (existing) {
      existing.count += 1;
    } else {
      map.set(a.clusterSlug, {
        slug: a.clusterSlug,
        name: a.clusterName,
        count: 1,
      });
    }
  }
  return Array.from(map.values());
}
