import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedArticleIndex } from "@/lib/articles";
import { CLUSTERS, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Mapa del Sitio — Todas las Páginas y Guías Activas`,
  description: `Mapa HTML completo y rastreable de ${SITE_DOMAIN} con acceso directo a la portada, buscador de compatibilidad por moto, calculadora de litros, las 8 categorías y todos los artículos activos.`,
  alternates: { canonical: `${SITE_URL}/mapa-del-sitio/` },
};

export default function MapaDelSitioPage() {
  const published = getPublishedArticleIndex();

  return (
    <section className="bg-[#ece0d8] pb-20 pt-28 sm:pt-32">
      <div className="wrap max-w-5xl space-y-10">
        <header className="rounded-[2rem] bg-[#100d0c] p-8 text-[#ece0d8] sm:p-12">
          <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
            Arquitectura Rastreada · Crawl Budget Optimizado
          </span>
          <h1
            className="mt-4 font-black tracking-[-0.05em] text-white"
            style={{ fontSize: "clamp(34px, 5vw, 60px)", lineHeight: 0.94 }}
          >
            Mapa del Sitio.
          </h1>
          <p className="mt-4 text-base text-[#ece0d8]/80">
            Acceso HTML directo a todas las herramientas interactivas, categorías especializadas,
            páginas institucionales y los <strong>{published.length} artículos publicados</strong>{" "}
            en {SITE_DOMAIN}.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-[#100d0c]/15 bg-white p-6">
            <h2 className="ravel-h text-2xl">Páginas Principales y Herramientas.</h2>
            <ul className="mt-4 space-y-2 text-sm font-bold text-[#100d0c]">
              <li>
                <Link href="/" className="hover:text-[#c8101a]">
                  Inicio — {SITE_DOMAIN}
                </Link>
              </li>
              <li>
                <Link href="/buscador-compatibilidad-moto/" className="hover:text-[#c8101a]">
                  Buscador de Compatibilidad de Alforjas y Baúles por Moto
                </Link>
              </li>
              <li>
                <Link href="/calculadora-capacidad-equipaje/" className="hover:text-[#c8101a]">
                  Calculadora de Capacidad de Almacenamiento (Litros y Pesos)
                </Link>
              </li>
              <li>
                <Link href="/guias/" className="hover:text-[#c8101a]">
                  Archivo General de Guías y Comparativas
                </Link>
              </li>
              <li>
                <Link href="/carlos-eden-lingan-borja/" className="hover:text-[#c8101a]">
                  CARLOS EDEN LINGAN BORJA — Propietario y Fundador
                </Link>
              </li>
              <li>
                <Link href="/sobre-nosotros/" className="hover:text-[#c8101a]">
                  Sobre Nosotros y Metodología Editorial
                </Link>
              </li>
              <li>
                <Link href="/aviso-afiliados-amazon/" className="hover:text-[#c8101a]">
                  Aviso de Afiliados de Amazon
                </Link>
              </li>
              <li>
                <Link href="/politica-de-privacidad/" className="hover:text-[#c8101a]">
                  Política de Privacidad
                </Link>
              </li>
              <li>
                <Link href="/terminos-y-condiciones/" className="hover:text-[#c8101a]">
                  Términos y Condiciones
                </Link>
              </li>
              <li>
                <Link href="/aviso-legal/" className="hover:text-[#c8101a]">
                  Aviso Legal y Contacto
                </Link>
              </li>
            </ul>
          </div>

          <div className="rounded-3xl border border-[#100d0c]/15 bg-white p-6">
            <h2 className="ravel-h text-2xl">Categorías Temáticas (8 Silos).</h2>
            <ul className="mt-4 space-y-2 text-sm font-bold text-[#100d0c]">
              {CLUSTERS.map((c) => (
                <li key={c.id}>
                  <Link href={`/categoria/${c.id}/`} className="hover:text-[#c8101a]">
                    {c.icon} {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-6">
          {CLUSTERS.map((c) => {
            const items = published.filter((a) => a.cluster === c.id);
            if (items.length === 0) return null;
            return (
              <div key={c.id} className="rounded-3xl border border-[#100d0c]/15 bg-white p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="ravel-h text-2xl">
                    <Link href={`/categoria/${c.id}/`} className="hover:text-[#c8101a]">
                      {c.name}
                    </Link>
                  </h2>
                  <span className="rounded-full bg-[#ece0d8] px-3 py-0.5 font-mono text-xs font-bold">
                    {items.length} activos
                  </span>
                </div>
                <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                  {items.map((art) => (
                    <li key={art.slug}>
                      <Link
                        href={`/${art.slug}/`}
                        className="font-semibold text-[#100d0c]/85 hover:text-[#c8101a] hover:underline"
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
      </div>
    </section>
  );
}
