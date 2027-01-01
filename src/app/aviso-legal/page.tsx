import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Aviso Legal y Contacto`,
  description: `Información identificativa del titular legal y canal directo de contacto de ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/aviso-legal/` },
};

export default function AvisoLegalPage() {
  return (
    <section className="bg-[#ece0d8] pb-20 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl">
        <div className="space-y-6 rounded-[2rem] border border-[#100d0c]/15 bg-white p-5 sm:p-12 break-words">
        <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
          Datos Identificativos
        </p>
        <h1 className="ravel-h text-4xl sm:text-5xl">Aviso Legal y Contacto.</h1>
        <p className="text-[17px] leading-[1.7] text-[#100d0c]/90">
          En cumplimiento de los principios de transparencia digital, se informa que el dominio{" "}
          <strong>{SITE_DOMAIN}</strong> es titularidad de:
        </p>
        <ul className="space-y-2 rounded-2xl bg-[#f5ede7] p-6 text-base font-semibold text-[#100d0c]">
          <li>
            <strong>Propietario Legal:</strong>{" "}
            <Link href="/carlos-eden-lingan-borja/" className="text-[#c8101a] underline">
              {LEGAL_OWNER.name}
            </Link>
          </li>
          <li>
            <strong>Domicilio:</strong> {LEGAL_OWNER.address}
          </li>
          <li>
            <strong>Correo electrónico de contacto:</strong>{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="text-[#0a2a9c] underline">
              {LEGAL_OWNER.email}
            </a>
          </li>
          <li>
            <strong>Actividad:</strong> Portal editorial independiente de guías, herramientas de
            compatibilidad y comparativas de equipaje para motocicletas con monetización mediante
            Amazon Afiliados y Google AdSense.
          </li>
        </ul>
      </div>
      </div>
    </section>
  );
}
