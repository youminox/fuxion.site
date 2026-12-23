import productsData from "@/data/products.json";
import categoriesData from "@/data/categories.json";
import countriesData from "@/data/countries.json";
import countryCatalogData from "@/data/country_catalog.json";

export const SITE_URL = "https://fuxion.site";
export const SITE_NAME = "Catálogo FuXion | Distribuidor Autorizado";
export const SHOP_BASE_URL = "https://carlos-lingan.site.fuxion.com";
export const SHOP_TIENDA_URL = "https://carlos-lingan.site.fuxion.com/pe/tienda/";
export const LEGAL_OWNER = "CARLOS EDEN LINGAN BORJA";
export const LEGAL_LOCATION = "Lima, Perú";
export const LEGAL_EMAIL = "info@charlielingan.com";

export type CountryCode = "pe" | "co" | "us" | "mx" | "ec" | "gt";

export const VALID_COUNTRY_CODES: CountryCode[] = ["pe", "co", "us", "mx", "ec", "gt"];
export const DEFAULT_COUNTRY_CODE: CountryCode = "pe";

export interface CountryConfig {
  code: CountryCode;
  iso: string;
  locale: string;
  name: string;
  shortName: string;
  flag: string;
  currencyCode: string;
  currencySymbol: string;
  currencyName: string;
  currencyLabel: string;
  taxLabel: string;
  shopHomeUrl: string;
  shopTiendaUrl: string;
  checkoutUrl: string;
  shippingRegions: string;
  shippingBadge: string;
  deliveryEstimate: string;
  entityName: string;
}

export interface ProductPresentation {
  sku: string;
  name: string;
  pack: string;
  price: number;
  formattedPrice: string;
  points: number;
  sticks: number;
  perStickFormatted: string;
  inStock: boolean;
  shopUrl: string;
  directProductUrl: string;
  isLanding: boolean;
  gallery: string[];
}

export interface CountryProductOffer {
  countryCode: CountryCode;
  available: boolean;
  localName: string;
  rawName: string;
  sku: string;
  allSkus: string[];
  price: number;
  formattedPrice: string;
  currencyCode: string;
  currencySymbol: string;
  pack: string;
  points: number;
  sticks: number;
  perStickFormatted: string;
  inStock: boolean;
  shopUrl: string;
  directProductUrl: string;
  presentations: ProductPresentation[];
}

export interface CatalogProductOffer {
  available: boolean;
  localName: string;
  sku: string;
  formattedPrice: string;
  pack: string;
  perStickFormatted: string;
  inStock: boolean;
  shopUrl: string;
  presentationsCount: number;
}

export interface CountryDirectoryItem {
  sku: string;
  name: string;
  cleanName: string;
  productSlug: string;
  categorySlug: string;
  categoryName: string;
  badge: string;
  pack: string;
  price: number;
  formattedPrice: string;
  perStickFormatted: string;
  points: number;
  inStock: boolean;
  shopUrl: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  slug: string;
  sku: string;
  allSkus: string[];
  name: string;
  cleanName: string;
  categorySlug: string;
  categoryName: string;
  categoryShortName: string;
  badge: string;
  isFlagship: boolean;
  price: number;
  formattedPrice: string;
  pack: string;
  points: number;
  sticks: number;
  perStickFormatted: string;
  inStock: boolean;
  shopUrl: string;
  directProductUrl: string;
  mainImage: string;
  bodegonImage: string;
  heroImage: string;
  gallery: string[];
  nutritionalImage: string;
  videoUrl: string;
  shortDescription: string;
  description: string;
  benefits: string[];
  ingredientsRaw: string;
  ingredients: string[];
  preparation: string;
  idealTime: string;
  recommendedCombinations: string[];
  presentations: ProductPresentation[];
  seoTitle: string;
  seoDescription: string;
  faqs: ProductFaq[];
  availableCountries?: CountryCode[];
  countryOffers?: Partial<Record<CountryCode, CountryProductOffer>>;
}

export interface CatalogProduct {
  slug: string;
  sku: string;
  cleanName: string;
  categorySlug: string;
  categoryName: string;
  badge: string;
  isFlagship: boolean;
  formattedPrice: string;
  pack: string;
  perStickFormatted: string;
  inStock: boolean;
  shopUrl: string;
  image: string;
  shortDescription: string;
  searchKeywords: string;
  presentationsCount: number;
  countryOffers?: Partial<Record<CountryCode, CatalogProductOffer>>;
}

export interface LocalizedProduct extends Product {
  activeCountry: CountryConfig;
  availableInCountry: boolean;
  localName: string;
  rawLocalName: string;
  currencyCode: string;
  currencySymbol: string;
  currencyLabel: string;
  taxLabel: string;
}

export interface LocalizedCatalogProduct extends CatalogProduct {
  activeCountry: CountryConfig;
  availableInCountry: boolean;
  localName: string;
  currencyCode: string;
  currencySymbol: string;
  currencyLabel: string;
  taxLabel: string;
}

export interface Category {
  slug: string;
  name: string;
  shortName: string;
  step: string;
  badge: string;
  icon: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
}

export type ArticleSeoStatus = "indexed" | "redirect" | "vault";

export type ArticleBlock =
  | {
      type: "quick_answer";
      label?: string;
      summary: string;
      keyTakeaway?: string;
    }
  | {
      type: "prose";
      id?: string;
      heading: string;
      paragraphs: string[];
      highlight?: string;
    }
  | {
      type: "steps";
      id?: string;
      heading: string;
      intro?: string;
      steps: { title: string; detail: string }[];
    }
  | {
      type: "checklist";
      id?: string;
      heading: string;
      intro?: string;
      items: { label: string; detail?: string }[];
    }
  | {
      type: "myths";
      id?: string;
      heading: string;
      pairs: { myth: string; reality: string }[];
    }
  | {
      type: "comparison";
      id?: string;
      heading: string;
      intro?: string;
      headers: string[];
      rows: string[][];
    }
  | {
      type: "menu_or_recipe";
      id?: string;
      heading: string;
      intro?: string;
      entries: { label: string; description: string }[];
    }
  | {
      type: "timeline";
      id?: string;
      heading: string;
      intro?: string;
      phases: { phase: string; focus: string }[];
    }
  | {
      type: "callout";
      tone?: "info" | "tip" | "caution";
      title: string;
      body: string;
    }
  | {
      type: "medical_notice";
      id?: string;
      heading?: string;
      intro?: string;
      warningSigns: string[];
      disclaimer?: string;
    };

export interface BlogCategoryHub {
  slug: string;
  name: string;
  clusterSlug: string;
  clusterName: string;
  seoTitle: string;
  seoDescription: string;
  headline: string;
  intro: string;
}

export interface ArticleSummary {
  slug: string;
  title: string;
  excerpt: string;
  clusterSlug: string;
  clusterName: string;
  readingTime: string;
  primaryProductSlug: string;
  heroImage?: string;
  prices?: Partial<Record<CountryCode, string>>;
}

export interface Article {
  id: number;
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  excerpt: string;
  clusterSlug: string;
  clusterName: string;
  categorySlug?: string;
  primaryKeyword?: string;
  heroImage?: string;
  heroAlt?: string;
  publishedAt: string;
  updatedAt?: string;
  readingTime: string;
  primaryProductSlug: string;
  primaryProductSku: string;
  primaryProductShopUrl: string;
  primaryProductDirectUrl: string;
  secondaryProductSlugs: string[];
  focusTopic: string;
  seoStatus?: ArticleSeoStatus;
  redirectTo?: string;
  releaseAt?: string;
  layoutVariant?: "guide" | "editorial" | "checklist" | "comparison";
  cardPosition?: number;
  cardContextNote?: string;
  blocks?: ArticleBlock[];
  introHtml?: string;
  beforeCardHtml?: string;
  afterCardHtml?: string;
  comparisonRows?: { label: string; value: string }[];
  faqs: { question: string; answer: string }[];
}

const countries: CountryConfig[] = countriesData as CountryConfig[];
const products: Product[] = productsData as unknown as Product[];
const categories: Category[] = categoriesData as Category[];
const directoryByCountry = (
  countryCatalogData as unknown as {
    directoryByCountry: Record<CountryCode, CountryDirectoryItem[]>;
  }
).directoryByCountry;

export function isValidCountryCode(code?: string | null): code is CountryCode {
  if (!code) return false;
  return VALID_COUNTRY_CODES.includes(code.toLowerCase() as CountryCode);
}

export function getAllCountries(): CountryConfig[] {
  return countries;
}

export function getCountryConfig(code?: string | null): CountryConfig {
  const norm = (code || DEFAULT_COUNTRY_CODE).toLowerCase();
  return (
    countries.find((c) => c.code === norm) ||
    countries.find((c) => c.code === DEFAULT_COUNTRY_CODE)!
  );
}

export function toCatalogProduct(product: Product): CatalogProduct {
  const slimOffers: Partial<Record<CountryCode, CatalogProductOffer>> = {};
  if (product.countryOffers) {
    for (const [code, offer] of Object.entries(product.countryOffers)) {
      if (!offer || !offer.available) continue;
      slimOffers[code as CountryCode] = {
        available: true,
        localName: offer.localName,
        sku: offer.sku,
        formattedPrice: offer.formattedPrice,
        pack: offer.pack,
        perStickFormatted: offer.perStickFormatted,
        inStock: offer.inStock,
        shopUrl: offer.shopUrl,
        presentationsCount: offer.presentations?.length || 1,
      };
    }
  }

  const searchKeywords = [
    product.cleanName,
    product.badge,
    ...(product.ingredients || []).slice(0, 3),
  ]
    .filter(Boolean)
    .join(" ")
    .slice(0, 90);

  const shortDesc =
    product.shortDescription.length > 115
      ? `${product.shortDescription.slice(0, 112).trimEnd()}…`
      : product.shortDescription;

  return {
    slug: product.slug,
    sku: product.sku,
    cleanName: product.cleanName,
    categorySlug: product.categorySlug,
    categoryName: product.categoryName,
    badge: product.badge,
    isFlagship: product.isFlagship,
    formattedPrice: product.formattedPrice,
    pack: product.pack,
    perStickFormatted: product.perStickFormatted,
    inStock: product.inStock,
    shopUrl: product.shopUrl,
    image: product.bodegonImage || product.mainImage,
    shortDescription: shortDesc,
    searchKeywords,
    presentationsCount: product.presentations?.length || 1,
    countryOffers: slimOffers,
  };
}

const catalogProducts: CatalogProduct[] = products.map(toCatalogProduct);

export function getCatalogProducts(): CatalogProduct[] {
  return catalogProducts;
}

export function localizeProduct(
  product: Product,
  countryCode: CountryCode = DEFAULT_COUNTRY_CODE
): LocalizedProduct {
  const country = getCountryConfig(countryCode);
  const offer = product.countryOffers?.[country.code];

  if (offer && offer.available) {
    return {
      ...product,
      activeCountry: country,
      availableInCountry: true,
      localName: offer.localName || product.cleanName,
      rawLocalName: offer.rawName || product.name,
      sku: offer.sku,
      allSkus: offer.allSkus,
      price: offer.price,
      formattedPrice: offer.formattedPrice,
      currencyCode: offer.currencyCode,
      currencySymbol: offer.currencySymbol,
      currencyLabel: country.currencyLabel,
      taxLabel: country.taxLabel,
      pack: offer.pack,
      points: offer.points,
      sticks: offer.sticks,
      perStickFormatted: offer.perStickFormatted,
      inStock: offer.inStock,
      shopUrl: offer.shopUrl,
      directProductUrl: offer.directProductUrl,
      presentations: offer.presentations,
    };
  }

  return {
    ...product,
    activeCountry: country,
    availableInCountry: false,
    localName: product.cleanName,
    rawLocalName: product.name,
    currencyCode: country.currencyCode,
    currencySymbol: country.currencySymbol,
    currencyLabel: country.currencyLabel,
    taxLabel: country.taxLabel,
    inStock: false,
    shopUrl: country.shopTiendaUrl,
    directProductUrl: country.shopTiendaUrl,
  };
}

export function localizeCatalogProduct(
  product: CatalogProduct | Product,
  countryCode: CountryCode = DEFAULT_COUNTRY_CODE
): LocalizedCatalogProduct {
  const base: CatalogProduct =
    "searchKeywords" in product ? product : toCatalogProduct(product);
  const country = getCountryConfig(countryCode);
  const offer = base.countryOffers?.[country.code];

  if (offer && offer.available) {
    return {
      ...base,
      activeCountry: country,
      availableInCountry: true,
      localName: offer.localName || base.cleanName,
      sku: offer.sku,
      formattedPrice: offer.formattedPrice,
      currencyCode: country.currencyCode,
      currencySymbol: country.currencySymbol,
      currencyLabel: country.currencyLabel,
      taxLabel: country.taxLabel,
      pack: offer.pack,
      perStickFormatted: offer.perStickFormatted,
      inStock: offer.inStock,
      shopUrl: offer.shopUrl,
      presentationsCount: offer.presentationsCount,
    };
  }

  return {
    ...base,
    activeCountry: country,
    availableInCountry: false,
    localName: base.cleanName,
    currencyCode: country.currencyCode,
    currencySymbol: country.currencySymbol,
    currencyLabel: country.currencyLabel,
    taxLabel: country.taxLabel,
    inStock: false,
    shopUrl: country.shopTiendaUrl,
  };
}

export function getProductsForCountry(
  countryCode: CountryCode = DEFAULT_COUNTRY_CODE
): LocalizedProduct[] {
  const country = getCountryConfig(countryCode);
  return products
    .filter((p) => Boolean(p.countryOffers?.[country.code]?.available))
    .map((p) => localizeProduct(p, country.code));
}

export function getCountryDirectory(
  countryCode: CountryCode = DEFAULT_COUNTRY_CODE
): CountryDirectoryItem[] {
  const country = getCountryConfig(countryCode);
  return directoryByCountry[country.code] || directoryByCountry.pe || [];
}

export function getAllProducts(): Product[] {
  return products;
}

export function getFlagshipProducts(
  countryCode: CountryCode = DEFAULT_COUNTRY_CODE
): LocalizedProduct[] {
  const countryProds = getProductsForCountry(countryCode);
  const flags = countryProds.filter((p) => p.isFlagship);
  return flags.length > 0 ? flags : countryProds.slice(0, 10);
}

export function getProductBySlug(slug: string): Product | undefined {
  return (
    products.find((p) => p.slug === slug) ||
    products.find((p) => p.allSkus.includes(slug))
  );
}

export function getProductsByCategory(
  categorySlug: string,
  countryCode?: CountryCode
): Product[] {
  if (countryCode) {
    return getProductsForCountry(countryCode).filter(
      (p) => p.categorySlug === categorySlug
    );
  }
  return products.filter((p) => p.categorySlug === categorySlug);
}

export function getRelatedProducts(
  product: Product,
  countryCode?: CountryCode
): Product[] {
  const pool = countryCode ? getProductsForCountry(countryCode) : products;
  const combos = product.recommendedCombinations
    .map((slug) => pool.find((p) => p.slug === slug))
    .filter((p): p is Product => Boolean(p));
  if (combos.length >= 4) return combos.slice(0, 4);

  const sameCat = pool.filter(
    (p) =>
      p.categorySlug === product.categorySlug &&
      p.slug !== product.slug &&
      !combos.some((c) => c.slug === p.slug)
  );
  if (combos.length + sameCat.length >= 4) {
    return [...combos, ...sameCat].slice(0, 4);
  }
  const others = pool.filter(
    (p) =>
      p.slug !== product.slug &&
      !combos.some((c) => c.slug === p.slug) &&
      !sameCat.some((c) => c.slug === p.slug)
  );
  return [...combos, ...sameCat, ...others].slice(0, 4);
}

export function getAllCategories(): Category[] {
  return categories;
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function cleanSeoTitle(rawTitle: string): string {
  return rawTitle
    .replace(/\s*\|\s*Catálogo\s+FuXion.*$/i, "")
    .replace(/\s*\|\s*FuXion\s+Oficial.*$/i, "")
    .replace(/\s*\|\s*FuXion\s+Per[uú]\s*$/i, "")
    .replace(/\s*—\s*FuXion\s+Per[uú]\s*$/i, "")
    .trim();
}

export function getMerchantOfferExtras(countryCode: CountryCode = "pe") {
  const country = getCountryConfig(countryCode);
  return {
    priceValidUntil: "2027-12-31",
    shippingDetails: {
      "@type": "OfferShippingDetails",
      shippingRate: {
        "@type": "MonetaryAmount",
        value: "0.00",
        currency: country.currencyCode,
      },
      shippingDestination: {
        "@type": "DefinedRegion",
        addressCountry: country.iso,
      },
      deliveryTime: {
        "@type": "ShippingDeliveryTime",
        handlingTime: {
          "@type": "QuantitativeValue",
          minValue: 0,
          maxValue: 1,
          unitCode: "DAY",
        },
        transitTime: {
          "@type": "QuantitativeValue",
          minValue: 1,
          maxValue: 4,
          unitCode: "DAY",
        },
      },
    },
    hasMerchantReturnPolicy: {
      "@type": "MerchantReturnPolicy",
      applicableCountry: country.iso,
      returnPolicyCategory:
        "https://schema.org/MerchantReturnFiniteReturnWindow",
      merchantReturnDays: 7,
      returnMethod: "https://schema.org/ReturnByMail",
      returnFees: "https://schema.org/FreeReturn",
    },
  };
}
