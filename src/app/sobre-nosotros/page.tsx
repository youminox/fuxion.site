import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import { LEGAL_LOCATION, LEGAL_OWNER, SHOP_TIENDA_URL, SITE_URL } from "@/lib/data";

export const metadata: Metadata = {
  title: "Sobre Nosotros — Distribuidor Independiente Autorizado FuXion",
  description: `Conoce quién administra ${SITE_URL}: ${LEGAL_OWNER}, Distribuidor Independiente Autorizado FuXion en ${LEGAL_LOCATION}, con catálogo transparente para 6 países.`,
  alternates: {
    canonical: `${SITE_URL}/sobre-nosotros/`,
  },
};

export default function SobreNosotrosPage() {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: LEGAL_OWNER,
    jobTitle: "Distribuidor Independiente Autorizado FuXion",
    url: `${SITE_URL}/sobre-nosotros/`,
    sameAs: ["https://charlielingan.com/"],
    homeLocation: {
      "@type": "Place",
      name: LEGAL_LOCATION,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <Header />
      <main className="min-h-screen bg-[#EDF7FD]/35 pt-8 pb-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <Breadcrumbs
            items={[
              { label: "Inicio", href: "/" },
              { label: "Sobre Nosotros" },
            ]}
          />

          <div className="rounded-3xl border border-[#D7E4EC] bg-white p-6 sm:p-10 shadow-xs fx-prose">
            <div className="xrule" aria-hidden="true" />
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#12232E] mb-6">
              Sobre Nosotros — Catálogo Independiente Autorizado FuXion
            </h1>

            <p>
              Bienvenido a <strong>fuxion.site</strong>, catálogo digital y guía
              informativa de alimentos nutracéuticos <strong>FuXion®</strong>{" "}
              administrado de forma independiente por{" "}
              <strong>{LEGAL_OWNER}</strong>,{" "}
              <strong>Distribuidor Independiente Autorizado de FuXion Biotech</strong>{" "}
              domiciliado en <strong>{LEGAL_LOCATION}</strong>.
            </p>

            <h2>Transparencia sobre este Portal</h2>
            <p>
              Este sitio web no es el portal corporativo de FuXion Biotech SAC,
              sino un catálogo informativo independiente creado para facilitar la
              consulta de ingredientes, presentaciones, modos de preparación y
              precios actualizados en moneda local en{" "}
              <strong>
                Perú, Colombia, Estados Unidos, México, Ecuador y Guatemala
              </strong>
              .
            </p>
            <p>
              Todas las compras, pagos con tarjeta, facturación y envíos se
              procesan directamente en la tienda oficial del distribuidor alojada
              en la plataforma de FuXion Biotech:{" "}
              <a
                href={SHOP_TIENDA_URL}
                className="text-[#0093DD] font-semibold hover:underline"
              >
                carlos-lingan.site.fuxion.com
              </a>
              .
            </p>

            <h2>¿Qué es la Fusión Nutracéutica®?</h2>
            <p>
              Fundada en el Perú en el año 2006,{" "}
              <strong>FuXion Biotech SAC</strong> nació con la visión de unir
              los conocimientos ancestrales de culturas milenarias —en especial
              la riqueza botánica de la{" "}
              <strong>Amazonía y Cordillera de los Andes</strong>— con avances
              en biología celular y nutrición humana.
            </p>

            <h2>Criterio Editorial y Compromiso con el Consumidor</h2>
            <ul>
              <li>
                <strong>Información basada en etiquetas oficiales:</strong>{" "}
                Fichas claras con ingredientes declarados, tablas nutricionales,
                horarios de consumo y precios verificados en tu moneda local.
              </li>
              <li>
                <strong>Compra directa y segura:</strong> Cada botón de compra
                dirige sin intermediarios al entorno oficial{" "}
                <code>https://carlos-lingan.site.fuxion.com</code>.
              </li>
              <li>
                <strong>Guías prácticas y responsables:</strong> Contenido
                educativo sobre bienestar nutricional y hábitos diarios, sin
                promesas médicas ni sustitución de tratamientos profesionales.
              </li>
            </ul>

            <p className="text-sm text-[#5A6B78] border-t border-[#D7E4EC] pt-4 mt-6">
              <strong>Descargo de salud:</strong> Los productos FuXion son
              alimentos nutracéuticos y bebidas funcionales de origen natural
              (Clean Label); no son medicamentos ni están destinados a
              diagnosticar, tratar, curar ni prevenir enfermedades. Consulta con
              un profesional de la salud ante cualquier condición médica.
            </p>

            <div className="mt-8 not-prose flex flex-wrap gap-3">
              <a
                href={SHOP_TIENDA_URL}
                className="btn-fx btn-fx--buy text-sm sm:text-base font-bold"
              >
                Explorar Tienda Oficial FuXion →
              </a>
              <a
                href="https://charlielingan.com/"
                rel="noopener"
                className="btn-fx btn-fx--ghost text-sm sm:text-base font-bold"
              >
                Perfil del Titular (charlielingan.com) →
              </a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
