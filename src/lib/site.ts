export const SITE_DOMAIN = "MiAlforja.top";
export const SITE_NAME = "MiAlforja.top";
export const SITE_URL = "https://mialforja.top";
export const SITE_TAGLINE =
  "Guía de Alforjas, Maletas, Baúles y Equipaje para Viajar en Moto en Español";
export const LAUNCH_DATE_ISO = "2026-12-29";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  shortName: "Charlie Lingan",
  address: "Lima, Peru",
  email: "info@charlielingan.com",
  officialSite: "https://charlielingan.com",
} as const;

export interface ClusterDefinition {
  id: string;
  name: string;
  shortName: string;
  description: string;
  accent: string;
  icon: string;
}

export const CLUSTERS: ClusterDefinition[] = [
  {
    id: "alforjas-blandas-impermeables",
    name: "Alforjas Blandas, Semirrígidas y Sistemas Rackless",
    shortName: "Alforjas Blandas",
    description:
      "Alforjas laterales impermeables, semirrígidas y sistemas rackless sin herrajes para trail, naked y custom: Givi Canyon GRT720, Shad Terra TR40, SW-Motech PRO Blaze, Rhinowalk, Kriega y Kemimoto.",
    accent: "#c8101a",
    icon: "🎒",
  },
  {
    id: "maletas-laterales-rigidas",
    name: "Maletas Laterales Rígidas de Aluminio y ABS",
    shortName: "Maletas Laterales",
    description:
      "Juegos laterales con cerradura para gran turismo y maxi-trail: Givi Trekker Outback EVO, Alaska, Dolomiti y E22N, Shad SH36 y Terra TR47, SW-Motech TRAX ADV y DUSC.",
    accent: "#0a2a9c",
    icon: "🧳",
  },
  {
    id: "baules-top-case-traseros",
    name: "Baúles Traseros (Top Case) Monokey, Monolock y Expandibles",
    shortName: "Baúles Top Case",
    description:
      "Baúles para uno o dos cascos integrales, aluminio aventura y scooter urbano: Shad SH58X, SH59X, Terra TR55, Givi Outback EVO 58, Maxia 5 V58, V47, B32N y Kappa K-Venture.",
    accent: "#7a4a00",
    icon: "📦",
  },
  {
    id: "bolsas-sobredeposito-tank-bag",
    name: "Bolsas Sobredepósito (Tanklock, Click System, PRO e Imanes)",
    shortName: "Sobredepósito",
    description:
      "Bolsas de tanque con anillo rápido sin tocar la pintura, magnéticas para depósitos de acero y bolsas de túnel central para maxiscooter: Givi Tanklock, Shad Click System y SW-Motech PRO.",
    accent: "#c8101a",
    icon: "⛽",
  },
  {
    id: "bolsas-sillin-rulos-estancos",
    name: "Bolsas de Sillín, Petates Estancos y Bolsas de Defensas",
    shortName: "Sillín y Rulos",
    description:
      "Tail bags expandibles, rulos roll-top IPX6/IPX7 y bolsas para defensas de motor (crash bars): Kriega US-Drypack, Rhinowalk 20L–60L, Givi EA115BK, Oxford Aqua y SW-Motech Drybag.",
    accent: "#0a2a9c",
    icon: "🌧️",
  },
  {
    id: "soportes-herrajes-fijacion",
    name: "Soportes, Parrillas, Correas ROK Straps y Redes de Carga",
    shortName: "Herrajes y Correas",
    description:
      "Parrillas Monokey/Monolock, soportes 3P/4P y Cam-Side, correas planas sin ganchos metálicos ROK Straps, redes pulpo de alta tensión, escudos térmicos de escape y candados antirrobo.",
    accent: "#7a4a00",
    icon: "🔧",
  },
  {
    id: "mochilas-perneras-organizacion",
    name: "Mochilas Moteras, Perneras, Bolsas Interiores y Accesorios",
    shortName: "Mochilas y Extras",
    description:
      "Mochilas rígidas aerodinámicas OGIO No Drag y Kriega R20, perneras impermeables, bolsas interiores a medida para maletas de aluminio, respaldos de pasajero y organizadores de tapa.",
    accent: "#100d0c",
    icon: "🧭",
  },
  {
    id: "equipaje-por-moto-rutas",
    name: "Equipaje por Modelo de Moto, Normativa ITV/DGT, Pesos y Motocamping",
    shortName: "Por Moto y Rutas",
    description:
      "Kits de equipaje por moto (BMW GS, Ténéré 700, Africa Twin, Transalp, V-Strom, Himalayan, Rebel 500), normativa DGT/ITV y Latam, reparto de pesos, precarga y preparación de grandes rutas.",
    accent: "#c8101a",
    icon: "🏍️",
  },
];

export function getClusterById(id: string): ClusterDefinition | undefined {
  return CLUSTERS.find((c) => c.id === id);
}
