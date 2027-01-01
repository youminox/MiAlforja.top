import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Términos y Condiciones de Uso`,
  description: `Condiciones generales de acceso, uso de herramientas interactivas y exención de responsabilidad de ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/terminos-y-condiciones/` },
};

export default function TerminosYCondicionesPage() {
  return (
    <section className="bg-[#ece0d8] pb-20 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl">
        <div className="space-y-6 rounded-[2rem] border border-[#100d0c]/15 bg-white p-5 sm:p-12 break-words">
        <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
          Condiciones de Uso
        </p>
        <h1 className="ravel-h text-4xl sm:text-5xl">Términos y Condiciones.</h1>
        <p className="text-[17px] leading-[1.7] text-[#100d0c]/90">
          El acceso y uso del sitio web <strong>{SITE_DOMAIN}</strong>, propiedad de{" "}
          <strong>{LEGAL_OWNER.name}</strong> ({LEGAL_OWNER.address} · {LEGAL_OWNER.email}), implica
          la aceptación plena de estas condiciones de uso.
        </p>
        <h2 className="ravel-h text-2xl">1. Carácter informativo de las guías y herramientas.</h2>
        <p className="text-[17px] leading-[1.7] text-[#100d0c]/90">
          El Buscador de Compatibilidad por Moto, la Calculadora de Capacidad en Litros y todos los
          artículos de {SITE_DOMAIN} tienen finalidad estrictamente orientativa e informativa. Antes
          de instalar herrajes, maletas o alforjas en tu motocicleta, verifica siempre el manual
          oficial del fabricante de tu vehículo, la Masa Máxima Autorizada (MMA) de la ficha técnica
          y las instrucciones de par de apriete del fabricante del accesorio.
        </p>
        <h2 className="ravel-h text-2xl">2. Propiedad intelectual y enlaces externos.</h2>
        <p className="text-[17px] leading-[1.7] text-[#100d0c]/90">
          Todos los textos, tablas comparativas, diseño gráfico y código de {SITE_DOMAIN} están
          protegidos por las leyes de propiedad intelectual. Las marcas comerciales citadas (Givi,
          SHAD, SW-Motech, Rhinowalk, Kriega, Kemimoto, BMW, Yamaha, Honda, etc.) pertenecen a sus
          respectivos propietarios y se mencionan únicamente con fines descriptivos y comparativos.
        </p>
      </div>
      </div>
    </section>
  );
}
