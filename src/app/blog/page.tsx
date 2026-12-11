import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import BlogExplorer from "@/components/BlogExplorer";
import { SITE_URL } from "@/lib/data";
import {
  getAllArticles,
  getAllBlogCategories,
  getArticleClusters,
  getArticleSummaries,
} from "@/lib/articles";

export const revalidate = 86400;

export const metadata: Metadata = {
  title:
    "Blog y Guías FuXion: Para Qué Sirven, Cómo Tomarlos y Comparativas",
  description:
    "Guías especializadas sobre productos nutracéuticos FuXion: para qué sirven, ingredientes de etiqueta, horarios recomendados, comparativas y compra directa en tu país.",
  alternates: {
    canonical: `${SITE_URL}/blog/`,
  },
};

export default function BlogIndexPage() {
  const articles = getAllArticles();
  const articleSummaries = getArticleSummaries();
  const clusters = getArticleClusters();
  const blogCategories = getAllBlogCategories();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Guías de Uso y Bienestar FuXion — Catálogo FuXion",
    url: `${SITE_URL}/blog/`,
    description:
      "Guías prácticas de uso, beneficios, horarios y composición de los productos nutracéuticos FuXion.",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />

      <main className="min-h-screen bg-white pb-20">
        {/* Hero del Blog */}
        <section className="bg-[#0093DD] text-[#FFFFF0] py-12 sm:py-16">
          <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-bold uppercase tracking-wider text-[#EFFBC4] mb-3">
              📚 Biblioteca Nutracéutica · {articles.length} Guías Pilar
            </span>
            <h1
              className="text-3xl sm:text-5xl font-extrabold text-white leading-tight mb-3"
              style={{ fontFamily: "var(--display)" }}
            >
              Guías de Uso, Beneficios y Bienestar FuXion
            </h1>
            <p className="text-base sm:text-lg text-[#EAF6FD] max-w-3xl leading-relaxed">
              Aprende para qué sirve cada bebida funcional, a qué hora tomarla,
              cómo combinarla según tu meta y accede directamente al producto
              en la moneda de tu país.
            </p>
          </div>
        </section>

        <div className="mx-auto max-w-[1180px] px-4 sm:px-6 pt-8">
          <Breadcrumbs
            items={[
              { label: "Inicio", href: "/" },
              { label: `Blog y Guías de Salud (${articles.length} Artículos)` },
            ]}
          />

          <BlogExplorer articles={articleSummaries} clusters={clusters} />

          {/* Hubs por Problema o Objetivo de Salud */}
          <section className="mt-14 pt-10 border-t border-[#D7E4EC]">
            <div className="xrule" aria-hidden="true" />
            <p className="text-xs font-bold uppercase tracking-wider text-[#0093DD] mb-1">
              Especialidades y Hábitos
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#12232E] mb-2">
              Explora por tema o necesidad de bienestar
            </h2>
            <p className="text-sm sm:text-base text-[#5A6B78] mb-6 max-w-3xl">
              Accede a nuestras 20 áreas temáticas dedicadas con hábitos cotidianos,
              nutrición peruana y orientación preventiva.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {blogCategories.map((cat) => {
                const count = articles.filter(
                  (a) => a.categorySlug === cat.slug
                ).length;
                return (
                  <Link
                    key={cat.slug}
                    href={`/blog/categoria/${cat.slug}/`}
                    className="rounded-2xl border border-[#D7E4EC] bg-[#EDF7FD]/35 hover:bg-white hover:border-[#0093DD] p-4 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#0093DD]">
                        {cat.clusterName}
                      </span>
                      <h3 className="text-base font-extrabold text-[#12232E] mt-1">
                        {cat.name}
                      </h3>
                    </div>
                    <span className="text-xs font-semibold text-[#5A6B78] mt-2">
                      {count > 0 ? `${count} guías publicadas →` : "Ver especialidad →"}
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* Índice Maestro por Categoría para Rastreo SEO Completo */}
          <section className="mt-16 pt-12 border-t border-[#D7E4EC]">
            <div className="xrule" aria-hidden="true" />
            <p className="text-xs font-bold uppercase tracking-wider text-[#0093DD] mb-1">
              Directorio Temático Completo
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#12232E] mb-2">
              Índice de las {articles.length} Guías de Salud por Especialidad
            </h2>
            <p className="text-sm sm:text-base text-[#5A6B78] mb-6 max-w-3xl">
              Explora nuestras {articles.length} guías pilar organizadas por área
              de bienestar, con modo de preparación, horario ideal y enlace
              directo al producto en tu moneda local.
            </p>

            <div className="space-y-4">
              {clusters.map((cluster) => {
                const clusterArticles = articles.filter(
                  (a) => a.clusterSlug === cluster.slug
                );
                return (
                  <div
                    key={cluster.slug}
                    className="rounded-2xl border border-[#D7E4EC] bg-[#EDF7FD]/35 p-5"
                  >
                    <h3 className="font-extrabold text-base sm:text-lg text-[#12232E] mb-3">
                      {cluster.name}{" "}
                      <span className="text-sm font-bold text-[#0093DD]">
                        ({clusterArticles.length} guías)
                      </span>
                    </h3>
                    <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2 text-xs sm:text-sm">
                      {clusterArticles.map((art) => (
                        <li key={art.slug}>
                          <Link
                            href={`/blog/${art.slug}/`}
                            className="text-[#2B3D4B] hover:text-[#0093DD] hover:underline leading-snug"
                          >
                            {art.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
