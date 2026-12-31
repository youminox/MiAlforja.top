import type { Metadata } from "next";
import Link from "next/link";
import {
  getFeaturedInformationalArticles,
  getFeaturedTransactionalArticlesWithImages,
  getPublishedArticleIndex,
} from "@/lib/articles";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";
import RavelMotoScrollFilm from "@/components/home/RavelMotoScrollFilm";
import RavelMotoShowcaseSection from "@/components/home/RavelMotoShowcaseSection";
import AmazonHomeShowcase from "@/components/home/AmazonHomeShowcase";
import MotoCompatibilityFinder from "@/components/MotoCompatibilityFinder";
import LuggageCapacityCalculator from "@/components/LuggageCapacityCalculator";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `${SITE_DOMAIN} — Guía de Alforjas, Maletas, Baúles y Equipaje para Moto`,
  description:
    "Guía especializada en español sobre alforjas, maletas laterales, baúles traseros y equipaje para viajar en moto. Buscador de compatibilidad por marca, modelo y año, calculadora de litros y comparativas de Givi, SHAD, SW-Motech, Rhinowalk, Kriega y Kemimoto en Amazon.",
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: `${SITE_URL}/`,
    title: `${SITE_DOMAIN} — Alforjas, Maletas y Baúles para Moto · Compatibilidad y Capacidad`,
    description:
      "Comprueba compatibilidad de herrajes para más de 55 motos, calcula los litros exactos de tu ruta y compara Givi, SHAD, SW-Motech, Rhinowalk y Kriega en Amazon España y USA/Latam.",
  },
};

const HOME_FAQS = [
  {
    q: "¿Qué elegir para viajar en moto: alforjas blandas impermeables o maletas rígidas de aluminio?",
    a: "Depende del terreno y las paradas. Las maletas rígidas de aluminio o polímero con cerradura (Givi Outback EVO, Shad Terra o SH36, SW-Motech TRAX ADV) ganan en autopista, ciudad y protección antirrobo al aparcar. Las alforjas blandas termoselladas o rackless (Givi Canyon GRT720, Shad TR40, Kriega OS, Rhinowalk 48L) ahorran 6–10 kg de peso y evitan lesiones de tobillo en caídas off-road.",
  },
  {
    q: "¿Cuántos litros de equipaje necesito para un viaje en moto de 5 a 7 días?",
    a: "Para un solo motorista durmiendo en hotel durante 5 a 7 días suele bastar entre 45 y 65 litros (por ejemplo, un baúl de 48–58 L más bolsa sobredepósito de 6–10 L, o dos alforjas de 25 L). Si viajas con pasajero o llevas tienda y saco de motocamping, conviene subir a 90–130 litros repartiendo siempre el peso denso en la zona baja lateral.",
  },
  {
    q: "¿Hay que homologar los baúles y maletas laterales de moto en la ITV?",
    a: "En España, según el Manual de Reformas de Vehículos (categoría L), los baúles, alforjas y maletas desmontables instalados en puntos previstos por el fabricante están exentos de homologación siempre que no tapen matrícula ni intermitentes y respeten los límites de la DGT: máximo 50 cm desde el eje longitudinal a cada lado y máximo 25 cm por detrás.",
  },
  {
    q: "¿Cuál es la diferencia real entre Givi Monokey y Givi Monolock?",
    a: "Monolock está pensado para scooters y motos urbanas ligeras con una carga útil máxima habitual de 3 a 5 kg (e incluye su parrilla universal en la caja). Monokey utiliza un anclaje más robusto diseñado para viajes largos, baúles de 42 a 58 L y maletas laterales, soportando hasta 10 kg en parrillas específicas de aluminio o acero.",
  },
];

export default function HomePage() {
  const published = getPublishedArticleIndex();
  const featuredWithPhotos = getFeaturedTransactionalArticlesWithImages(20);
  const featuredInfos = getFeaturedInformationalArticles(8);
  const publishedSlugs = published.map((a) => a.slug);

  const countByCluster = new Map<string, number>();
  for (const a of published) {
    countByCluster.set(a.cluster, (countByCluster.get(a.cluster) || 0) + 1);
  }

  const homeSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        alternateName: SITE_DOMAIN,
        inLanguage: "es",
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        founder: {
          "@type": "Person",
          name: LEGAL_OWNER.name,
          alternateName: LEGAL_OWNER.shortName,
          url: `${SITE_URL}/carlos-eden-lingan-borja/`,
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }}
      />

      {/* 1. Ravel-Style Pinned Scroll-Scrubbed Motorcycle Touring Film (700svh) + Fixed Rail */}
      <RavelMotoScrollFilm />

      {/* 2. Ravel-Style 2-Row Showcase + Self-Drawing Continuous Crimson Touring Strap Thread */}
      <RavelMotoShowcaseSection />

      {/* 3. Interactive Tool 1: Motorcycle Luggage Compatibility Finder (Brand, Model & Year) */}
      <MotoCompatibilityFinder publishedSlugs={publishedSlugs} compactTitle />

      {/* 4. Interactive Tool 2: Storage Capacity (Liters) & Dynamic Weight Distribution Calculator */}
      <LuggageCapacityCalculator compactTitle />

      {/* 4B. Live Amazon Creators API Flagship Moto Luggage Showcase */}
      <AmazonHomeShowcase />

      {/* 5. Mandatory Visual Gallery: EXCLUSIVELY the 20 Day-1 Transactional Articles with Real WebP Photos */}
      {featuredWithPhotos.length > 0 && (
        <section
          id="analisis-visuales"
          className="relative z-10 scroll-mt-24 border-t border-[#100d0c]/10 bg-[#ece0d8] py-16 sm:py-24"
        >
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                  Rankings y Modelos Estrella · Selección Visual
                </span>
                <h2 className="ravel-h mt-4 text-4xl sm:text-6xl">
                  Comparativas con foto real.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#100d0c]/80">
                  Los 20 análisis comerciales clave de nuestra guía: rankings pilares y pruebas
                  técnicas de Shad SH58X, SH36, Givi Outback EVO 58, Canyon GRT720, Tanklock XS308,
                  SW-Motech TRAX ADV, Rhinowalk 48L, Kriega US-20, rulos y correas en Amazon.
                </p>
              </div>
              <Link href="/guias/" className="more">
                Ver catálogo completo ({published.length} activas)
              </Link>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredWithPhotos.map((item) => (
                <Link
                  key={item.slug}
                  href={`/${item.slug}/`}
                  data-reveal=""
                  className="group flex flex-col overflow-hidden rounded-[1.5rem] border border-[#100d0c]/12 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c8101a]/55 hover:shadow-xl"
                >
                  <div className="aspect-[3/2] w-full overflow-hidden bg-[#e0d4ce]">
                    <img
                      src={item.image!}
                      alt={item.imageAlt || item.title}
                      width={item.imageWidth || 840}
                      height={item.imageHeight || 560}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <span className="inline-flex w-fit rounded-full bg-[#c8101a]/12 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#c8101a]">
                      {item.transactionalSubtype
                        ? SUBTYPE_LABELS[item.transactionalSubtype]
                        : "Comparativa"}
                    </span>
                    <h3 className="mt-2.5 text-lg font-black leading-snug tracking-[-0.025em] text-[#100d0c] transition-colors group-hover:text-[#c8101a]">
                      {item.title}
                    </h3>
                    <p className="mt-2 flex-1 text-xs leading-relaxed text-[#100d0c]/72 line-clamp-3">
                      {item.metaDescription}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 font-mono text-[11px] font-bold text-[#c8101a]">
                      Leer análisis →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. Eight Specialized Motorcycle Luggage Clusters */}
      <section className="relative z-10 border-t border-[#100d0c]/10 bg-[#f6eee9] py-16 sm:py-24">
        <div className="wrap">
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full bg-[#100d0c] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#ece0d8]">
              Arquitectura Temática · 8 Categorías Especializadas
            </span>
            <h2 className="ravel-h mt-4 text-4xl sm:text-6xl">
              Explora cada sistema de equipaje.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#100d0c]/80">
              Navega por silos limpios desde alforjas blandas impermeables y maletas de aluminio
              hasta baúles de dos cascos, sobredepósito, rulos estancos, herrajes, mochilas y rutas.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CLUSTERS.map((cluster) => (
              <Link
                key={cluster.id}
                href={`/categoria/${cluster.id}/`}
                data-reveal=""
                className="group flex flex-col justify-between rounded-3xl border border-[#100d0c]/12 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#c8101a]/55 hover:shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl" aria-hidden="true">
                      {cluster.icon}
                    </span>
                    <span className="rounded-full bg-[#ece0d8] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#100d0c]">
                      {countByCluster.get(cluster.id) || 0} guías
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-black leading-snug tracking-[-0.03em] text-[#100d0c] group-hover:text-[#c8101a]">
                    {cluster.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#100d0c]/75">
                    {cluster.description}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1 font-mono text-xs font-bold text-[#c8101a]">
                  Explorar categoría →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Featured Informational Guides (Google Trends) */}
      {featuredInfos.length > 0 && (
        <section className="relative z-10 border-t border-[#100d0c]/10 bg-[#ece0d8] py-16 sm:py-24">
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <span className="inline-flex rounded-full bg-[#0a2a9c] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                  Guías Técnicas · Tendencias Mototurismo
                </span>
                <h2 className="ravel-h mt-4 text-4xl sm:text-6xl">
                  Viaja más ligero y seguro.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#100d0c]/80">
                  Normativa ITV y límites DGT, reparto de pesos contra el shimmy, precarga de
                  suspensiones, impermeabilización real y listas de empaque para grandes rutas.
                </p>
              </div>
              <Link href="/guias/" className="more">
                Ver todas las guías
              </Link>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {featuredInfos.map((info) => (
                <Link
                  key={info.slug}
                  href={`/${info.slug}/`}
                  data-reveal=""
                  className="group flex flex-col justify-between rounded-3xl border border-[#100d0c]/12 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#0a2a9c]/50 hover:shadow-lg"
                >
                  <div>
                    <span className="inline-flex rounded-full bg-[#0a2a9c]/10 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#0a2a9c]">
                      Guía Práctica · {info.readTime}
                    </span>
                    <h3 className="mt-3 text-lg font-black leading-snug tracking-[-0.025em] text-[#100d0c] group-hover:text-[#0a2a9c]">
                      {info.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#100d0c]/75 line-clamp-3">
                      {info.metaDescription}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 font-mono text-[11px] font-bold text-[#0a2a9c]">
                    Leer guía →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 8. Home FAQs */}
      <section className="relative z-10 border-t border-[#100d0c]/10 bg-[#f6eee9] py-16 sm:py-24">
        <div className="wrap max-w-4xl">
          <span className="inline-flex rounded-full bg-[#100d0c] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#ece0d8]">
            Dudas Esenciales del Motoviajero
          </span>
          <h2 className="ravel-h mt-4 text-4xl sm:text-5xl">Preguntas frecuentes.</h2>

          <div className="mt-8 space-y-3">
            {HOME_FAQS.map((item) => (
              <details
                key={item.q}
                className="group rounded-3xl border border-[#100d0c]/15 bg-white p-6 open:border-[#c8101a]/45"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-black tracking-tight text-[#100d0c]">
                  <span>{item.q}</span>
                  <span className="shrink-0 font-mono text-xl text-[#c8101a] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-[16px] leading-relaxed text-[#100d0c]/85">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
