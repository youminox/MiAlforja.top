import type { Metadata } from "next";
import LuggageCapacityCalculator from "@/components/LuggageCapacityCalculator";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Calculadora de Capacidad de Equipaje para Moto (Litros y Reparto de Pesos)`,
  description:
    "Calcula cuántos litros de alforjas, maletas laterales o baúl necesitas para tu viaje en moto según días, pasajero, hotel o motocamping, clima y cascos, con reparto seguro del centro de gravedad.",
  alternates: { canonical: `${SITE_URL}/calculadora-capacidad-equipaje/` },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: `${SITE_URL}/calculadora-capacidad-equipaje/`,
    title: `Calculadora de Capacidad de Equipaje | ${SITE_DOMAIN}`,
    description:
      "Herramienta gratuita para motoviajeros: calcula litros reales, peso estimado y configuraciones recomendadas en Amazon.",
  },
};

export default function CalculadoraCapacidadEquipajePage() {
  return (
    <div className="pt-16">
      <LuggageCapacityCalculator />
    </div>
  );
}
