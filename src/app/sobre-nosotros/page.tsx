import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Sobre Nosotros y Metodología Editorial`,
  description: `Cómo investigamos, comparamos y evaluamos alforjas, maletas laterales, baúles traseros y accesorios de moto en ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/sobre-nosotros/` },
};

export default function SobreNosotrosPage() {
  return (
    <section className="bg-[#ece0d8] pb-20 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl space-y-8">
        <header className="rounded-[2rem] bg-[#100d0c] p-8 text-[#ece0d8] sm:p-12">
          <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
            Metodología Editorial E-E-A-T
          </span>
          <h1
            className="mt-4 font-black tracking-[-0.05em] text-white"
            style={{ fontSize: "clamp(34px, 5vw, 58px)", lineHeight: 0.94 }}
          >
            Cómo evaluamos el equipaje para moto en {SITE_DOMAIN}.
          </h1>
          <p className="mt-4 text-base text-[#ece0d8]/80">
            Rigor técnico independiente sobre capacidad real, impermeabilidad, sistemas de anclaje,
            normativa y durabilidad en ruta.
          </p>
        </header>

        <div className="space-y-6 rounded-[2rem] border border-[#100d0c]/15 bg-white p-7 sm:p-10">
          <h2 className="ravel-h text-3xl">1. Verificación de especificaciones y compatibilidad real.</h2>
          <p className="text-[17px] leading-[1.7] text-[#100d0c]/90">
            Cada ficha y comparativa publicada en <strong>{SITE_DOMAIN}</strong> contrasta los
            manuales oficiales de fabricantes como Givi, SHAD, SW-Motech, Kriega, Nelson-Rigg,
            Kappa, Oxford, Rhinowalk y Kemimoto frente a medidas reales de cascos integrales y
            modulares, límites de carga de parrillas (Monolock 3–5 kg frente a Monokey/Terra 10 kg),
            grosor de aluminio (1.5 mm) y certificaciones de estanqueidad (IPX5, IPX6, IPX7).
          </p>

          <h2 className="ravel-h text-3xl">2. Criterios de puntuación y transparencia comercial.</h2>
          <ul className="space-y-2.5 text-[16px] leading-relaxed text-[#100d0c]/88">
            <li>• <strong>Fijación y seguridad en marcha:</strong> estabilidad a velocidad de autovía, holgura de herrajes y distancia respecto a escapes altos.</li>
            <li>• <strong>Impermeabilidad real:</strong> prioridad a costuras termoselladas en TPU/PVC y juntas EPDM frente a fundas externas susceptibles de volarse.</li>
            <li>• <strong>Relación peso-volumen:</strong> penalizamos soluciones que sobrecargan en exceso el colín o disparan la anchura legal (máx. 50 cm por lado desde el eje longitudinal en España).</li>
            <li>• <strong>Independencia editorial:</strong> los enlaces a Amazon España y Amazon USA/Latam nos permiten financiar el proyecto sin influir jamás en nuestras críticas ni en los contras honestos de cada modelo.</li>
          </ul>

          <h2 className="ravel-h text-3xl">3. Titularidad y contacto.</h2>
          <p className="text-[17px] leading-[1.7] text-[#100d0c]/90">
            {SITE_DOMAIN} es propiedad de{" "}
            <Link href="/carlos-eden-lingan-borja/" className="font-black text-[#c8101a] underline">
              {LEGAL_OWNER.name}
            </Link>{" "}
            ({LEGAL_OWNER.address}). Para correcciones técnicas o consultas editoriales, escribe a{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#0a2a9c] underline">
              {LEGAL_OWNER.email}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
