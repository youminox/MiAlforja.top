import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Política de Privacidad`,
  description: `Política de privacidad, tratamiento de datos, cookies publicitarias de Google AdSense y chat en línea de ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/politica-de-privacidad/` },
};

export default function PoliticaDePrivacidadPage() {
  return (
    <section className="bg-[#ece0d8] pb-20 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl">
        <div className="space-y-6 rounded-[2rem] border border-[#100d0c]/15 bg-white p-5 sm:p-12 break-words">
        <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
          Protección de Datos
        </p>
        <h1 className="ravel-h text-4xl sm:text-5xl">Política de Privacidad.</h1>
        <p className="text-[17px] leading-[1.7] text-[#100d0c]/90">
          El titular responsable de <strong>{SITE_DOMAIN}</strong> es{" "}
          <strong>{LEGAL_OWNER.name}</strong>, domiciliado en {LEGAL_OWNER.address}, con correo
          electrónico de contacto{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#0a2a9c] underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
        <h2 className="ravel-h text-2xl">1. Datos recopilados y finalidad.</h2>
        <p className="text-[17px] leading-[1.7] text-[#100d0c]/90">
          {SITE_DOMAIN} no exige registro de cuenta para consultar sus artículos, el buscador de
          compatibilidad o la calculadora de capacidad. Si utilizas voluntariamente nuestro chat
          asesor en línea, almacenamos temporalmente los mensajes enviados y un identificador
          anónimo de sesión para responder tus consultas sobre equipaje de moto y mejorar la
          precisión editorial. También registramos métricas agregadas y anónimas de clics salientes
          hacia Amazon con fines estadísticos internos.
        </p>
        <h2 className="ravel-h text-2xl">2. Google AdSense, Cookies y Terceros.</h2>
        <p className="text-[17px] leading-[1.7] text-[#100d0c]/90">
          Este sitio utiliza Google AdSense para mostrar anuncios relevantes y participa en el
          Programa de Afiliados de Amazon. Google y sus socios pueden utilizar cookies para mostrar
          anuncios basados en visitas previas del usuario a este u otros sitios web. Puedes
          gestionar o desactivar la publicidad personalizada desde la configuración de anuncios de
          Google o las preferencias de cookies de tu navegador.
        </p>
        <h2 className="ravel-h text-2xl">3. Derechos del usuario.</h2>
        <p className="text-[17px] leading-[1.7] text-[#100d0c]/90">
          Puedes ejercer tus derechos de acceso, rectificación, supresión u oposición escribiendo
          en cualquier momento a{" "}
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
