"use client";

import { useState, useMemo } from "react";
import type { CatalogProduct, Category, Product } from "@/lib/data";
import ProductCard from "@/components/ProductCard";
import { useCountry } from "@/context/CountryContext";

interface CatalogExplorerProps {
  products: (CatalogProduct | Product)[];
  categories: Category[];
  initialCategory?: string;
  initialVisibleCount?: number;
}

export default function CatalogExplorer({
  products,
  categories,
  initialCategory = "all",
  initialVisibleCount = 16,
}: CatalogExplorerProps) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(initialVisibleCount);
  const { country, countryCode, countries, setCountryCode, localizeCatalog } =
    useCountry();

  // Filter products available in the active country
  const availableProducts = useMemo(() => {
    const filtered = products
      .filter((p) => Boolean(p.countryOffers?.[countryCode]?.available))
      .map((p) => localizeCatalog(p));
    return filtered.length > 0
      ? filtered
      : products.map((p) => localizeCatalog(p));
  }, [products, countryCode, localizeCatalog]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return availableProducts.filter((p) => {
      const matchCat =
        selectedCategory === "all" || p.categorySlug === selectedCategory;
      if (!matchCat) return false;
      if (!q) return true;
      const haystack = `${p.localName} ${p.cleanName} ${p.sku} ${p.badge} ${p.categoryName} ${p.shortDescription} ${p.searchKeywords}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [availableProducts, selectedCategory, searchQuery]);

  const visibleProducts = useMemo(() => {
    if (searchQuery.trim() || selectedCategory !== "all") {
      return filteredProducts;
    }
    return filteredProducts.slice(0, visibleCount);
  }, [filteredProducts, searchQuery, selectedCategory, visibleCount]);

  return (
    <div>
      {/* Barra de país activo + búsqueda + filtro por línea */}
      <div className="rounded-2xl border border-[#D7E4EC] bg-[#EDF7FD]/70 p-4 sm:p-5 mb-8">
        {/* Selector rápido de País y Moneda dentro del Explorador */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 mb-3.5 border-b border-[#D7E4EC]">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#12232E]">
            <span className="text-lg">{country.flag}</span>
            <span>
              Catálogo <strong>FuXion {country.name}</strong> (Distribuidor
              Autorizado) en{" "}
              <span className="text-[#0093DD]">{country.currencyLabel}</span>
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {countries.map((c) => {
              const active = c.code === countryCode;
              return (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => setCountryCode(c.code)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    active
                      ? "bg-[#0093DD] text-white shadow-2xs"
                      : "bg-white text-[#12232E] border border-[#D7E4EC] hover:border-[#0093DD]"
                  }`}
                >
                  <span>{c.flag}</span>
                  <span>{c.shortName}</span>
                  <span
                    className={
                      active ? "text-[#EFFBC4]" : "text-[#5A6B78] font-normal"
                    }
                  >
                    ({c.currencyCode})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between mb-4">
          <div className="relative flex-1">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Buscar en FuXion ${country.name} por nombre, beneficio o SKU (ej. Prunex1, colágeno, energía, quemar grasa...)`}
              className="w-full rounded-full border border-[#D7E4EC] bg-white pl-11 pr-4 py-3 text-sm text-[#12232E] placeholder:text-[#5A6B78] focus:outline-none focus:border-[#0093DD] focus:ring-2 focus:ring-[#0093DD]/20"
              aria-label={`Buscar productos FuXion ${country.name}`}
            />
            <svg
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#0093DD]"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </div>
          <div className="text-xs sm:text-sm font-semibold text-[#12232E] px-2">
            Mostrando{" "}
            <span className="text-[#0093DD]">{filteredProducts.length}</span> de{" "}
            {availableProducts.length} productos en {country.name}
          </div>
        </div>

        {/* Pills de Líneas */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              selectedCategory === "all"
                ? "bg-[#0093DD] text-white shadow-xs"
                : "bg-white text-[#12232E] border border-[#D7E4EC] hover:border-[#0093DD]"
            }`}
          >
            Todos ({availableProducts.length})
          </button>
          {categories.map((cat) => {
            const count = availableProducts.filter(
              (p) => p.categorySlug === cat.slug
            ).length;
            if (count === 0) return null;
            const active = selectedCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setSelectedCategory(cat.slug)}
                className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  active
                    ? "bg-[#0093DD] text-white shadow-xs"
                    : "bg-white text-[#12232E] border border-[#D7E4EC] hover:border-[#0093DD]"
                }`}
              >
                {cat.icon} {cat.shortName} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid de productos */}
      {visibleProducts.length > 0 ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {visibleProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
          {visibleProducts.length < filteredProducts.length && (
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + 24)}
                className="px-6 py-3 rounded-full bg-[#0093DD] hover:bg-[#0077B6] text-white font-bold text-sm shadow-sm transition-colors cursor-pointer"
              >
                Ver más productos (+24) — Quedan{" "}
                {filteredProducts.length - visibleProducts.length}
              </button>
              <button
                type="button"
                onClick={() => setVisibleCount(filteredProducts.length)}
                className="px-5 py-3 rounded-full border border-[#D7E4EC] bg-white hover:border-[#0093DD] text-[#12232E] font-semibold text-sm transition-colors cursor-pointer"
              >
                Ver los {filteredProducts.length} productos
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="rounded-2xl border border-[#D7E4EC] bg-white p-10 text-center">
          <p className="text-lg font-bold text-[#12232E] mb-2">
            No encontramos productos con ese término en {country.name}
          </p>
          <p className="text-sm text-[#5A6B78] mb-4">
            Prueba buscando por otra palabra clave o muestra todas las líneas
            del catálogo de {country.name}.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("all");
            }}
            className="btn-fx btn-fx--buy text-sm"
          >
            Ver todo el catálogo FuXion {country.name}
          </button>
        </div>
      )}
    </div>
  );
}
