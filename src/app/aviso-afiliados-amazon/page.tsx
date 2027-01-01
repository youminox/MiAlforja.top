import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Aviso de Afiliados de Amazon`,
  description: `Declaración de transparencia y participación de ${SITE_DOMAIN} en el Programa de Afiliados de Amazon España y Amazon Estados Unidos.`,
  alternates: { canonical: `${SITE_URL}/aviso-afiliados-amazon/` },
};

export default function AvisoAfiliadosAmazonPage() {
  return (
    <section className="bg-[#ece0d8] pb-20 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl">
        <div className="space-y-6 rounded-[2rem] border border-[#100d0c]/15 bg-white p-5 sm:p-12 break-words">
        <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
          Transparencia Comercial
        </p>
        <h1 className="ravel-h text-4xl sm:text-5xl">Aviso de Afiliados de Amazon.</h1>
        <p className="text-[17px] leading-[1.7] text-[#100d0c]/90">
          <strong>{SITE_DOMAIN}</strong>, sitio web propiedad de{" "}
          <strong>{LEGAL_OWNER.name}</strong> ({LEGAL_OWNER.address}), participa en el Programa de
          Afiliados de Amazon EU (Amazon.es) y en el Amazon Services LLC Associates Program
          (Amazon.com), programas de publicidad para afiliados diseñados para ofrecer a sitios web
          un modo de obtener comisiones por publicidad, publicitando e incluyendo enlaces hacia
          Amazon.es y Amazon.com.
        </p>
        <p className="text-[17px] leading-[1.7] text-[#100d0c]/90">
          <strong>En calidad de Afiliado de Amazon, obtenemos ingresos por las compras adscritas
          que cumplen los requisitos aplicables.</strong> Comprar a través de nuestros enlaces no
          supone ningún sobrecoste ni modificación del precio final para el usuario.
        </p>
        <p className="text-[17px] leading-[1.7] text-[#100d0c]/90">
          Amazon y el logotipo de Amazon son marcas registradas de Amazon.com, Inc. o sus afiliados.
          Los precios y la disponibilidad de alforjas, maletas, baúles y accesorios mostrados en
          nuestras guías son orientativos y están sujetos a las condiciones vigentes en Amazon en el
          momento de la compra. Para consultas, escribe a{" "}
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
