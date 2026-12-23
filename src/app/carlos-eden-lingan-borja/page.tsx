import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import { LEGAL_LOCATION, LEGAL_OWNER, SITE_NAME, SITE_URL } from "@/lib/data";

const PAGE_PATH = "/carlos-eden-lingan-borja/";
const CANONICAL_URL = `${SITE_URL}${PAGE_PATH}`;

export const metadata: Metadata = {
  title: {
    absolute: "Carlos Eden Lingan Borja (Charlie Lingan) — Titular de fuxion.site",
  },
  description:
    "Información oficial del propietario y Distribuidor Independiente Autorizado detrás de fuxion.site: Carlos Eden Lingan Borja (Charlie Lingan), catálogo FuXion en 6 países y contacto directo.",
  alternates: {
    canonical: CANONICAL_URL,
  },
  openGraph: {
    type: "profile",
    locale: "es_PE",
    url: CANONICAL_URL,
    siteName: SITE_NAME,
    title: "Carlos Eden Lingan Borja (Charlie Lingan) — Propietario de fuxion.site",
    description:
      "Conoce al fundador, propietario legal y Distribuidor Independiente Autorizado responsable del catálogo nutracéutico de fuxion.site en Perú, Colombia, EE. UU., México, Ecuador y Guatemala.",
  },
};

export default function CarlosEdenLinganBorjaPage() {
  const profileSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${CANONICAL_URL}#profilepage`,
    url: CANONICAL_URL,
    name: "Carlos Eden Lingan Borja (Charlie Lingan) — Titular de fuxion.site",
    inLanguage: "es",
    isPartOf: {
      "@type": "WebSite",
      name: SITE_NAME,
      url: `${SITE_URL}/`,
    },
    mainEntity: {
      "@type": "Person",
      "@id": "https://charlielingan.com/#person",
      name: "Carlos Eden Lingan Borja",
      alternateName: "Charlie Lingan",
      email: "info@charlielingan.com",
      url: "https://charlielingan.com",
      sameAs: ["https://charlielingan.com"],
      jobTitle: "Propietario de fuxion.site y Distribuidor Independiente Autorizado FuXion",
      homeLocation: {
        "@type": "Place",
        name: LEGAL_LOCATION,
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }}
      />
      <Header />
      <main className="min-h-screen bg-[#EDF7FD]/40 pb-20">
        {/* Top Full-Width FuXion Brand Band — Layout Variant 3 */}
        <section className="bg-[#0093DD] text-[#FFFFF0] pt-8 pb-12">
          <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
            <div className="mb-5 text-xs text-[#E9F6FF]">
              <Link href="/" className="hover:underline">
                Inicio
              </Link>{" "}
              <span className="mx-1.5 opacity-70">/</span>
              <span className="font-semibold text-[#EFFBC4]">Carlos Eden Lingan Borja</span>
            </div>

            <div className="xrule xrule--light" aria-hidden="true" />

            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="inline-flex items-center rounded-full bg-[#EFFBC4] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#1F3105]">
                Titularidad Oficial · E-E-A-T
              </span>
              <span className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-white border border-white/25">
                Distribuidor Independiente Autorizado FuXion
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight max-w-4xl">
              Carlos Eden Lingan Borja (Charlie Lingan) — Titular de fuxion.site
            </h1>

            <p className="mt-4 max-w-3xl text-base sm:text-lg text-[#E9F6FF] leading-relaxed">
              Declaración transparente de propiedad, dirección editorial y respaldo empresarial del
              catálogo independiente de bebidas nutracéuticas FuXion para Perú, Colombia, Estados
              Unidos, México, Ecuador y Guatemala.
            </p>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-4xl">
              <div className="rounded-2xl bg-white/12 border border-white/25 px-4 py-3.5 backdrop-blur-xs">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#EFFBC4]">
                  Titular Legal
                </p>
                <p className="mt-1 text-sm font-extrabold text-white">{LEGAL_OWNER}</p>
              </div>
              <div className="rounded-2xl bg-white/12 border border-white/25 px-4 py-3.5 backdrop-blur-xs">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#EFFBC4]">
                  Identidad Pública
                </p>
                <p className="mt-1 text-sm font-extrabold text-white">Charlie Lingan</p>
              </div>
              <div className="rounded-2xl bg-white/12 border border-white/25 px-4 py-3.5 backdrop-blur-xs">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#EFFBC4]">
                  Correo Oficial
                </p>
                <p className="mt-1 text-sm font-bold">
                  <a
                    href="mailto:info@charlielingan.com"
                    className="text-[#EFFBC4] underline underline-offset-2 hover:text-white"
                  >
                    info@charlielingan.com
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-[1180px] px-4 sm:px-6 -mt-6 space-y-8">
          <div className="sr-only">
            <Breadcrumbs
              items={[
                { label: "Inicio", href: "/" },
                { label: "Carlos Eden Lingan Borja" },
              ]}
            />
          </div>

          {/* Section 1: Niche Purpose + Independent Distributor Clarity */}
          <section className="rounded-3xl border border-[#D7E4EC] bg-white p-6 sm:p-10 shadow-sm">
            <div className="xrule" aria-hidden="true" />
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#12232E]">
              Propósito de fuxion.site para consultar el catálogo FuXion en 6 países
            </h2>
            <p className="mt-4 text-[#2B3D4B] leading-relaxed">
              Quienes buscan bebidas funcionales FuXion suelen encontrar listados desactualizados,
              precios en monedas que no corresponden a su país o descripciones confusas sobre los
              ingredientes de cada fórmula. <strong>fuxion.site</strong> nació para ofrecer un
              catálogo ordenado, verificable y fácil de comparar, mostrando presentaciones, formas
              de preparación y precios actualizados en moneda local para{" "}
              <strong>Perú, Colombia, Estados Unidos, México, Ecuador y Guatemala</strong>.
            </p>
            <p className="mt-3 text-[#2B3D4B] leading-relaxed">
              Nuestro objetivo práctico es ayudar a cada visitante a identificar qué línea
              nutracéutica se ajusta mejor a sus hábitos cotidianos, resolviendo dudas reales antes
              de completar su pedido directamente en la tienda oficial del distribuidor en{" "}
              <code className="rounded bg-[#EDF7FD] px-1.5 py-0.5 text-sm text-[#007CBC]">
                carlos-lingan.site.fuxion.com
              </code>
              . Puedes explorar las opciones vigentes en nuestra{" "}
              <Link
                href="/tienda/"
                className="font-semibold text-[#0093DD] underline underline-offset-2 hover:text-[#007CBC]"
              >
                sección de tienda del catálogo
              </Link>{" "}
              o revisar nuestra página de{" "}
              <Link
                href="/envios-y-garantia/"
                className="font-semibold text-[#0093DD] underline underline-offset-2 hover:text-[#007CBC]"
              >
                envíos y garantía oficial
              </Link>
              .
            </p>

            <div className="mt-5 rounded-2xl border border-[#D7E4EC] bg-[#EDF7FD] p-4 sm:p-5 text-sm text-[#12232E] leading-relaxed">
              <strong>Declaración de Distribuidor Independiente y Descargo Nutracéutico:</strong>{" "}
              fuxion.site no es el sitio web corporativo de FuXion Biotech SAC; es un portal
              informativo independiente administrado por un Distribuidor Independiente Autorizado.
              Los productos FuXion son alimentos nutracéuticos y bebidas funcionales de origen
              natural, no son medicamentos y no están destinados a diagnosticar, tratar, curar ni
              prevenir ninguna enfermedad.
            </div>
          </section>

          {/* Section 2: Side-by-Side Legal Identity & Official Contact */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <section className="lg:col-span-7 rounded-3xl border border-[#D7E4EC] bg-white p-6 sm:p-8 shadow-sm">
              <div className="xrule" aria-hidden="true" />
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#12232E]">
                Identidad del distribuidor independiente y titular legal de fuxion.site
              </h2>
              <p className="mt-4 text-[#2B3D4B] leading-relaxed">
                Este portal digital (<strong>fuxion.site</strong>) es propiedad de{" "}
                <strong>CARLOS EDEN LINGAN BORJA, más conocido como Charlie Lingan</strong>,
                fundador, propietario legal, Distribuidor Independiente Autorizado y director
                editorial responsable del proyecto desde {LEGAL_LOCATION}.
              </p>
              <p className="mt-3 text-[#2B3D4B] leading-relaxed">
                Cada ficha de producto, tabla comparativa y artículo informativo se elabora siguiendo
                estándares claros de autoría, transparencia comercial y rigor documental compatibles
                con las directrices <strong>E-E-A-T</strong> de Google, las políticas de{" "}
                <strong>Google AdSense</strong> y los principios de transparencia del{" "}
                <strong>Acuerdo Operativo de Amazon Afiliados</strong> (Amazon Associates Operating
                Agreement) que rigen todo el ecosistema editorial del titular. Consulta también
                nuestro{" "}
                <Link
                  href="/aviso-legal/"
                  className="font-semibold text-[#0093DD] underline underline-offset-2 hover:text-[#007CBC]"
                >
                  Aviso Legal
                </Link>{" "}
                y nuestra{" "}
                <Link
                  href="/politica-privacidad/"
                  className="font-semibold text-[#0093DD] underline underline-offset-2 hover:text-[#007CBC]"
                >
                  Política de Privacidad
                </Link>
                .
              </p>
            </section>

            <section className="lg:col-span-5 rounded-3xl border border-[#D7E4EC] bg-white p-6 sm:p-8 shadow-sm flex flex-col justify-between">
              <div>
                <div className="xrule" aria-hidden="true" />
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#12232E]">
                  Canal oficial de correo para consultas sobre el catálogo de fuxion.site
                </h2>
                <p className="mt-4 text-[#2B3D4B] leading-relaxed">
                  Si necesitas aclarar detalles sobre disponibilidad por país, reportar una
                  corrección en una etiqueta o precio, enviar sugerencias editoriales o plantear una
                  consulta comercial relacionada con <strong>fuxion.site</strong>, puedes escribir
                  directamente a la dirección oficial del titular:
                </p>
              </div>
              <div className="mt-6 pt-5 border-t border-[#D7E4EC]">
                <a
                  href="mailto:info@charlielingan.com"
                  className="btn-fx btn-fx--buy w-full text-sm sm:text-base font-bold"
                >
                  info@charlielingan.com
                </a>
                <p className="mt-2.5 text-xs text-[#5A6B78] text-center">
                  Atención directa del titular · {LEGAL_LOCATION}
                </p>
              </div>
            </section>
          </div>

          {/* Section 3: Horizontal Business Trajectory Showcase */}
          <section className="rounded-3xl border border-[#D7E4EC] bg-white p-6 sm:p-10 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="inline-flex items-center rounded-full bg-[#E8F6D5] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#3B630C]">
                  Credenciales Empresariales
                </span>
                <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-[#12232E]">
                  Trayectoria emprendedora de Charlie Lingan que respalda a fuxion.site
                </h2>
              </div>
            </div>

            <p className="mt-4 max-w-3xl text-[#2B3D4B] leading-relaxed">
              Detrás de la operación digital de <strong>fuxion.site</strong> hay experiencia
              comprobable en emprendimiento digital, comercio electrónico y construcción de marcas
              consolidadas que operan con foco en servicio real, claridad comercial y cumplimiento.
            </p>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-2xl border border-[#D7E4EC] bg-[#EDF7FD]/65 p-5">
                <p className="text-base font-extrabold text-[#007CBC]">You Minox</p>
                <p className="mt-2 text-sm text-[#2B3D4B] leading-relaxed">
                  Marca consolidada de referencia en la trayectoria de Charlie Lingan dentro del
                  comercio directo al consumidor y posicionamiento digital especializado.
                </p>
              </div>
              <div className="rounded-2xl border border-[#D7E4EC] bg-[#EDF7FD]/65 p-5">
                <p className="text-base font-extrabold text-[#007CBC]">Venzzio</p>
                <p className="mt-2 text-sm text-[#2B3D4B] leading-relaxed">
                  Proyecto empresarial que refleja consistencia en desarrollo de marca, estándares
                  de calidad y atención estructurada para compradores exigentes.
                </p>
              </div>
              <div className="rounded-2xl border border-[#D7E4EC] bg-[#EDF7FD]/65 p-5">
                <p className="text-base font-extrabold text-[#007CBC]">Proflimsa</p>
                <p className="mt-2 text-sm text-[#2B3D4B] leading-relaxed">
                  Trayectoria en gestión empresarial consolidada que aporta solvencia organizativa y
                  responsabilidad profesional a la administración de este catálogo en seis países.
                </p>
              </div>
            </div>
          </section>

          {/* Section 4: Founder Website Reference — Single Dofollow External Link */}
          <section className="rounded-3xl border border-[#8CC63F]/50 bg-gradient-to-r from-[#F4FCE8] via-white to-[#EDF7FD] p-6 sm:p-8 shadow-sm">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#12232E]">
              Dónde ampliar el perfil profesional del creador de fuxion.site
            </h2>
            <p className="mt-3 text-[#2B3D4B] leading-relaxed max-w-4xl">
              Para quienes desean explorar la historia empresarial completa, otros proyectos
              digitales activos y la visión de negocio de Carlos Eden Lingan Borja fuera del ámbito
              de los alimentos nutracéuticos, existe un espacio centralizado donde puedes{" "}
              <a
                href="https://charlielingan.com"
                className="font-bold text-[#0093DD] underline decoration-2 underline-offset-4 hover:text-[#007CBC]"
              >
                conocer más sobre Charlie Lingan
              </a>{" "}
              y verificar directamente su identidad profesional.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
