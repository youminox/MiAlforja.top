import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `${LEGAL_OWNER.name} (${LEGAL_OWNER.shortName}) — Propietario y Fundador`,
  description: `Perfil oficial y declaración de titularidad de ${LEGAL_OWNER.name} (${LEGAL_OWNER.shortName}), fundador y responsable editorial de ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/carlos-eden-lingan-borja/` },
  openGraph: {
    type: "profile",
    locale: "es_ES",
    url: `${SITE_URL}/carlos-eden-lingan-borja/`,
    title: `${LEGAL_OWNER.name} — Propietario de ${SITE_DOMAIN}`,
    description: `Responsable editorial y fundador de ${SITE_DOMAIN}, guía independiente de alforjas, maletas, baúles y equipaje para viajar en moto.`,
  },
};

export default function CarlosEdenLinganBorjaPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: {
      "@type": "Person",
      name: LEGAL_OWNER.name,
      alternateName: LEGAL_OWNER.shortName,
      email: `mailto:${LEGAL_OWNER.email}`,
      homeLocation: {
        "@type": "Place",
        name: LEGAL_OWNER.address,
      },
      url: `${SITE_URL}/carlos-eden-lingan-borja/`,
      sameAs: [LEGAL_OWNER.officialSite],
      worksFor: {
        "@type": "Organization",
        name: SITE_DOMAIN,
        url: `${SITE_URL}/`,
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <section className="bg-[#ece0d8] pb-20 pt-28 sm:pt-32">
        <div className="wrap max-w-4xl space-y-10">
          <header className="rounded-[2rem] bg-[#100d0c] p-8 text-[#ece0d8] sm:p-12">
            <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
              Propietario Legal y Responsable Editorial
            </span>
            <h1
              className="mt-5 font-black tracking-[-0.05em] text-white"
              style={{ fontSize: "clamp(34px, 5.2vw, 62px)", lineHeight: 0.94 }}
            >
              {LEGAL_OWNER.name}.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#ece0d8]/82">
              Fundador, propietario legal y responsable editorial de <strong>{SITE_DOMAIN}</strong>,
              con domicilio en {LEGAL_OWNER.address}. Esta página acredita con total claridad la
              titularidad, autoría y compromiso de transparencia del proyecto ante los lectores,
              Google AdSense y el Programa de Afiliados de Amazon.
            </p>
          </header>

          <div className="space-y-8 rounded-[2rem] border border-[#100d0c]/15 bg-white p-7 shadow-sm sm:p-10">
            <section className="space-y-4">
              <h2 className="ravel-h text-3xl sm:text-4xl">
                Por qué creé {SITE_DOMAIN}: la visión editorial de Charlie Lingan.
              </h2>
              <p className="text-[17px] leading-[1.7] text-[#100d0c]/90">
                Preparar una motocicleta para viajar por carretera o por pistas de aventura suele
                generar dudas muy concretas: qué herrajes encajan realmente en tu año de moto sin
                tocar el escape, si conviene elegir aluminio rígido o alforjas blandas impermeables,
                cuántos litros reales se necesitan para una ruta de varios días y cómo evitar que un
                baúl sobrecargado provoque flaneo en el manillar. Creé <strong>{SITE_DOMAIN}</strong>{" "}
                con un propósito práctico y honesto: ayudar a los motociclistas de habla hispana a
                resolver sus dudas de equipaje y tomar mejores decisiones de compra mediante guías
                claras y comparativas verificables.
              </p>
              <p className="text-[17px] leading-[1.7] text-[#100d0c]/90">
                Junto con el análisis técnico de modelos reales de Givi, SHAD, SW-Motech, Rhinowalk,
                Kriega, Kemimoto, Nelson-Rigg y Oxford, hemos creado un{" "}
                <Link
                  href="/buscador-compatibilidad-moto/"
                  className="font-bold text-[#c8101a] underline"
                >
                  Buscador de Compatibilidad por Marca, Modelo y Año
                </Link>{" "}
                y una{" "}
                <Link
                  href="/calculadora-capacidad-equipaje/"
                  className="font-bold text-[#c8101a] underline"
                >
                  Calculadora de Capacidad en Litros y Reparto de Pesos
                </Link>{" "}
                para planificar cada ruta con precisión antes de comprar.
              </p>
            </section>

            <section className="space-y-4 border-t border-[#100d0c]/10 pt-8">
              <h2 className="ravel-h text-3xl sm:text-4xl">
                Trayectoria y respaldo empresarial.
              </h2>
              <p className="text-[17px] leading-[1.7] text-[#100d0c]/90">
                Mi trabajo como emprendedor digital y editor independiente se apoya en años de
                experiencia desarrollando marcas propias, comercio electrónico y guías prácticas de
                compra. Como referencia profesional de mi trayectoria empresarial, he impulsado y
                dirigido proyectos como <strong>You Minox</strong>, <strong>Venzzio</strong> y{" "}
                <strong>Proflimsa</strong>, trasladando a cada publicación el mismo compromiso con
                el rigor técnico, la claridad editorial y la utilidad real para el lector.
              </p>
              <p className="text-[17px] leading-[1.7] text-[#100d0c]/90">
                Si deseas conocer más sobre mi perfil profesional y mis proyectos principales, puedes
                visitar mi sitio web oficial en{" "}
                <a
                  href="https://charlielingan.com"
                  className="font-black text-[#c8101a] underline decoration-2 underline-offset-4 hover:text-[#100d0c]"
                >
                  charlielingan.com
                </a>
                .
              </p>
            </section>

            <section className="space-y-4 border-t border-[#100d0c]/10 pt-8">
              <h2 className="ravel-h text-3xl sm:text-4xl">
                Contacto directo y compromiso con los lectores.
              </h2>
              <p className="text-[17px] leading-[1.7] text-[#100d0c]/90">
                Si tienes dudas sobre compatibilidad de alforjas o baúles, detectas algún dato
                técnico que debamos actualizar o deseas comunicarte directamente conmigo por
                cualquier consulta editorial o legal sobre {SITE_DOMAIN}, puedes escribirme al
                correo{" "}
                <a
                  href={`mailto:${LEGAL_OWNER.email}`}
                  className="font-black text-[#0a2a9c] underline underline-offset-4 hover:text-[#c8101a]"
                >
                  {LEGAL_OWNER.email}
                </a>
                .
              </p>

              <div className="grid gap-4 pt-2 sm:grid-cols-3">
                <div className="rounded-2xl bg-[#f5ede7] p-4">
                  <p className="font-mono text-[11px] font-bold uppercase text-[#c8101a]">
                    Titular Legal
                  </p>
                  <p className="mt-1 text-sm font-black text-[#100d0c]">{LEGAL_OWNER.name}</p>
                </div>
                <div className="rounded-2xl bg-[#f5ede7] p-4">
                  <p className="font-mono text-[11px] font-bold uppercase text-[#c8101a]">
                    Domicilio
                  </p>
                  <p className="mt-1 text-sm font-black text-[#100d0c]">{LEGAL_OWNER.address}</p>
                </div>
                <div className="rounded-2xl bg-[#f5ede7] p-4">
                  <p className="font-mono text-[11px] font-bold uppercase text-[#c8101a]">
                    Correo Directo
                  </p>
                  <p className="mt-1 text-sm font-black text-[#100d0c]">{LEGAL_OWNER.email}</p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
