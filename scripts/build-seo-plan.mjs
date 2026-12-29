#!/usr/bin/env node
/**
 * Generates data/seo-plan.json with exactly 360 unique, zero-cannibalization articles for MiAlforja.top:
 * - 180 transactional (16 top-ranking, 82 single-product, 42 product-type, 16 brand, 24 vs-comparison)
 * - 180 informational (Google Trends Spanish motorcycle touring, DGT/ITV, weights, packing, motocamping, routes)
 * - 45 articles per cluster across 8 clusters
 * - Day-1 Active (20% = 72 articles, 9 per cluster: 5 tx + 4 info, including all 20 requiresImage=true)
 * - ISR Vault (80% = 288 articles, uniform daily drip 2-3/day over 120 days = 72/month = 20%/month, Round-Robin)
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT_PATH = path.join(ROOT, "data", "seo-plan.json");
const LAUNCH_DATE = "2026-12-29";

const CLUSTERS = [
  "alforjas-blandas-impermeables",
  "maletas-laterales-rigidas",
  "baules-top-case-traseros",
  "bolsas-sobredeposito-tank-bag",
  "bolsas-sillin-rulos-estancos",
  "soportes-herrajes-fijacion",
  "mochilas-perneras-organizacion",
  "equipaje-por-moto-rutas",
];

// 20 flagship transactional articles with unique photorealistic visual briefs (HARD CAP = 20)
const IMAGE_BRIEFS = {
  "mejores-alforjas-moto-calidad-precio":
    "Pair of black waterproof soft motorcycle saddlebags neatly strapped on a modern adventure motorcycle parked beside a sunlit mountain road",
  "mejores-alforjas-impermeables-moto-trail":
    "Rugged mud-splashed dual-sport trail motorcycle fitted with roll-top waterproof TPU soft panniers on a scenic alpine gravel track",
  "mejores-maletas-laterales-rigidas-moto":
    "Sleek sport-touring motorcycle equipped with symmetrical aerodynamic matte-black hard side cases overlooking a Mediterranean coastal highway",
  "mejores-maletas-aluminio-moto-adventure":
    "Brushed silver aluminum adventure side panniers with black reinforced polymer corners mounted on a touring trail motorcycle at a mountain pass",
  "mejores-baules-moto-dos-cascos-integrales":
    "Large expandable matte-black motorcycle top case opened cleanly on a parked touring bike revealing two full-face motorcycle helmets inside",
  "mejores-baules-traseros-moto-calidad-precio":
    "Modern commuter and touring motorcycle parked on stone pavement showing a sleek rigid rear top box with integrated passenger backrest",
  "mejores-bolsas-sobredeposito-moto":
    "Structured quick-release motorcycle tank bag clipped cleanly onto an anodized tank ring above a sculpted metallic fuel tank in morning light",
  "mejores-bolsas-sillin-traseras-moto":
    "Expandable semi-rigid motorcycle tail bag mounted snugly over a naked bike passenger seat with heavy-duty compression straps",
  "mejores-rulos-petates-impermeables-moto":
    "Cylindrical 40-liter waterproof roll-top motorcycle dry bag tied across a rear luggage rack with flat black elastic touring straps",
  "mejores-correas-redes-sujecion-equipaje-moto":
    "Overhead flat-lay on clean timber workbench showing flat adjustable buckle motorcycle straps, heavy-duty cargo net, and aluminum tie-down loops",
  "mejores-mochilas-moteras-aerodinamicas-impermeables":
    "Sculpted matte-graphite hard-shell aerodynamic motorcycle backpack resting beside a motorcycle helmet and leather gloves on a concrete ledge",
  "mejores-kits-equipaje-viajar-en-moto":
    "Fully packed long-distance adventure touring motorcycle with matching aluminum top case, waterproof side bags, and tank bag ready for a road trip",
  "shad-sh58x-expandable-analisis-opiniones":
    "Carbon-textured expandable rigid motorcycle top case mounted on a dark sport-touring bike rear rack with sleek modern lines",
  "givi-trekker-outback-evo-58-analisis-opiniones":
    "Heavy-duty silver aluminum 58-liter adventure top box with stainless steel latches and reinforced corners on an adventure bike overlooking mountains",
  "shad-sh36-maletas-laterales-3p-analisis":
    "Rear three-quarter view of curved matte-black aerodynamic rigid side panniers tightly integrated onto slim minimalist side rails of a touring motorcycle",
  "sw-motech-trax-adv-maletas-aluminio-analisis":
    "Anodized matte-black chamfered aluminum expedition side panniers mounted cleanly on a maxi-trail motorcycle on a misty highland pass",
  "rhinowalk-alforjas-impermeables-48l-analisis":
    "Pair of heavy-duty black welded PVC 500D waterproof roll-top soft saddlebags strapped over a trail bike seat on an ochre dirt track",
  "givi-grt720-canyon-alforjas-trail-analisis":
    "Technical waterproof hypalon and ballistic nylon soft side bags clipped onto tubular side frames of an off-road adventure motorcycle",
  "kriega-us-20-drypack-bolsa-sillin-analisis":
    "Compact rugged black Cordura waterproof motorcycle tail drypack anchored with alloy hooks onto a minimalist rear tail section",
  "givi-xs308-tanklock-bolsa-sobredeposito-analisis":
    "Expedition-sized 20-liter sculpted quick-lock tank bag with clear map pocket and side pouches mounted cleanly on an adventure motorcycle fuel tank",
};

// Raw definitions: [cluster, subtype, slug, primaryKeyword, title, amazonBrandsModels]
// Exact counts: 180 transactional = 16 top-ranking + 82 single-product + 42 product-type + 16 brand + 24 vs-comparison
// Cluster distribution of transactional (180 total): 23, 23, 23, 22, 22, 22, 22, 23 -> sum = 180
const TX_ITEMS = [
  // ==================== CLUSTER 1: alforjas-blandas-impermeables (23 tx) ====================
  ["alforjas-blandas-impermeables", "top-ranking", "mejores-alforjas-moto-calidad-precio", "mejores alforjas moto calidad precio", "Mejores Alforjas para Moto Calidad Precio en Amazon", ["Rhinowalk MT1448 48L", "Givi EA100C 40L", "Shad E48", "Kemimoto Alforjas PVC 50L", "SW-Motech PRO Blaze H"]],
  ["alforjas-blandas-impermeables", "top-ranking", "mejores-alforjas-impermeables-moto-trail", "mejores alforjas impermeables moto trail", "Mejores Alforjas Impermeables para Moto Trail y Enduro", ["Givi GRT720 Canyon", "Shad Terra TR40", "Kriega OS-Base + OS-18", "Nelson-Rigg Hurricane SE-4050", "Rhinowalk MT1448 48L"]],
  ["alforjas-blandas-impermeables", "single-product", "rhinowalk-alforjas-impermeables-48l-analisis", "rhinowalk alforjas impermeables 48l opiniones", "Rhinowalk Alforjas Impermeables 48L (MT1448): Análisis Real", ["Rhinowalk MT1448 48L", "Rockbros Alforjas 62L", "Kemimoto Alforjas PVC 50L"]],
  ["alforjas-blandas-impermeables", "single-product", "givi-grt720-canyon-alforjas-trail-analisis", "givi grt720 canyon opiniones", "Givi GRT720 Canyon (25+25L): Análisis, Anclaje Monokey y Pros", ["Givi GRT720 Canyon", "Shad Terra TR40", "SW-Motech SysBag WP L"]],
  ["alforjas-blandas-impermeables", "single-product", "shad-terra-tr40-alforjas-adventure-analisis", "shad terra tr40 opiniones", "Shad Terra TR40 Adventure (32+32L): Análisis y Doble Cierre 4P", ["Shad Terra TR40", "Givi GRT720 Canyon", "SW-Motech SysBag WP L"]],
  ["alforjas-blandas-impermeables", "single-product", "sw-motech-pro-blaze-h-alforjas-analisis", "sw motech pro blaze h opiniones", "SW-Motech PRO Blaze H: Análisis de Alforjas para Naked y Sport", ["SW-Motech PRO Blaze H", "Shad E48SR", "Givi EA100C"]],
  ["alforjas-blandas-impermeables", "single-product", "sw-motech-sysbag-wp-l-analisis-opiniones", "sw motech sysbag wp l opiniones", "SW-Motech SysBag WP L: Análisis de Estanqueidad TPU y Soporte", ["SW-Motech SysBag WP L", "Givi GRT720 Canyon", "Kriega OS-18"]],
  ["alforjas-blandas-impermeables", "single-product", "sw-motech-legend-gear-lc2-analisis", "sw motech legend gear lc2 opiniones", "SW-Motech Legend Gear LC2 (13.5L): Análisis Retro con Soporte SLC", ["SW-Motech Legend Gear LC2", "Givi Corium CRM102", "Shad SR38 Cafe Racer"]],
  ["alforjas-blandas-impermeables", "single-product", "givi-grt721-canyon-base-rackless-analisis", "givi grt721 canyon base opiniones", "Givi GRT721 Canyon-Base: Análisis del Sistema Rackless Trail", ["Givi GRT721 Canyon-Base", "Kriega OS-Base", "Rhinowalk Base Rackless"]],
  ["alforjas-blandas-impermeables", "single-product", "givi-ea100c-alforjas-extensibles-analisis", "givi ea100c alforjas opiniones", "Givi EA100C Easy-T (40L): Análisis, Capacidad y Ajuste Universal", ["Givi EA100C", "Shad E48", "Oxford P50R"]],
  ["alforjas-blandas-impermeables", "single-product", "shad-e48-e48sr-alforjas-semirrigidas-analisis", "shad e48sr opiniones", "Shad E48 y E48SR Semirrígidas: Análisis, Cerradura y Montaje", ["Shad E48SR", "Shad E48", "SW-Motech PRO Blaze H"]],
  ["alforjas-blandas-impermeables", "single-product", "kriega-os-base-os-18-adventure-analisis", "kriega os base os 18 opiniones", "Kriega OS-Base + OS-18 Adventure Pack: Análisis Off-Road", ["Kriega OS-Base", "Kriega OS-18", "Givi GRT721 Canyon-Base"]],
  ["alforjas-blandas-impermeables", "single-product", "nelson-rigg-hurricane-se-4050-analisis", "nelson rigg hurricane se 4050 opiniones", "Nelson-Rigg Hurricane Dual Sport SE-4050: Análisis y Garantía", ["Nelson-Rigg Hurricane SE-4050", "Nelson-Rigg Sierra SE-3050", "Rhinowalk MT1448"]],
  ["alforjas-blandas-impermeables", "single-product", "kemimoto-alforjas-cuero-pu-cruiser-analisis", "kemimoto alforjas cuero moto custom opiniones", "Kemimoto Alforjas Cuero PU Cruiser: Análisis para Custom y Rebel", ["Kemimoto Alforjas Cuero PU", "Viking Bags Lamellar", "Shad SR38"]],
  ["alforjas-blandas-impermeables", "single-product", "rockbros-alforjas-impermeables-62l-analisis", "rockbros alforjas moto 62l opiniones", "Rockbros Alforjas Impermeables 62L PVC 500D: Análisis y Opiniones", ["Rockbros Alforjas 62L", "Rhinowalk MT1448 48L", "Kemimoto PVC 50L"]],
  ["alforjas-blandas-impermeables", "single-product", "kappa-av07-krugged-alforjas-analisis", "kappa av07 k rugged opiniones", "Kappa AV07 K'Rugged (30+30L): Análisis de Alforjas de Aventura", ["Kappa AV07 K'Rugged", "Givi GRT720 Canyon", "Shad Terra TR40"]],
  ["alforjas-blandas-impermeables", "product-type", "alforjas-sin-soportes-rackless-moto-trail", "alforjas sin soportes rackless moto", "Mejores Alforjas sin Soportes (Rackless) para Moto Trail", ["Kriega OS-Base", "Givi GRT721 Canyon-Base", "Rhinowalk Base Rackless", "Nelson-Rigg Hurricane SE-4050"]],
  ["alforjas-blandas-impermeables", "product-type", "alforjas-cuero-moto-custom-cruiser", "mejores alforjas cuero moto custom", "Mejores Alforjas de Cuero y Sintéticas para Moto Custom y Cruiser", ["Kemimoto Alforjas Cuero PU", "Viking Bags", "Saddlemen Drifter", "Givi Corium CRM102"]],
  ["alforjas-blandas-impermeables", "product-type", "alforjas-moto-naked-deportiva-escape-alto", "mejores alforjas moto naked deportiva", "Mejores Alforjas para Moto Naked y Deportiva sin Rozar el Escape", ["SW-Motech PRO Blaze H", "Shad E48SR", "Givi EA101C", "Oxford P50R"]],
  ["alforjas-blandas-impermeables", "product-type", "alforjas-retro-cafe-racer-scrambler", "alforjas moto cafe racer scrambler", "Mejores Alforjas Retro y de Lona Encerada para Café Racer y Scrambler", ["SW-Motech Legend Gear LC2", "Shad SR38", "Givi Corium CRM102", "Kappa Rambler RB100"]],
  ["alforjas-blandas-impermeables", "product-type", "alforjas-moto-baratas-menos-100-euros", "alforjas moto baratas buenas", "Mejores Alforjas para Moto Baratas por Menos de 100 €/$ en Amazon", ["Rhinowalk MT1428 28L", "Kemimoto Alforjas Expandibles", "Rockbros Alforjas PVC", "Bagtecs Alforjas Universales"]],
  ["alforjas-blandas-impermeables", "brand", "mejores-alforjas-bolsas-rhinowalk-moto", "alforjas y bolsas rhinowalk moto", "Alforjas y Bolsas Rhinowalk para Moto: Guía Completa en Amazon", ["Rhinowalk MT1448 48L", "Rhinowalk MT1428 28L", "Rhinowalk Bolsa Sillín 30L", "Rhinowalk Rulo 40L"]],
  ["alforjas-blandas-impermeables", "vs-comparison", "shad-terra-tr40-vs-givi-grt720-canyon", "shad terra tr40 vs givi grt720 canyon", "Shad Terra TR40 vs Givi GRT720 Canyon: ¿Qué Alforja Trail Elegir?", ["Shad Terra TR40", "Givi GRT720 Canyon"]],

  // ==================== CLUSTER 2: maletas-laterales-rigidas (23 tx) ====================
  ["maletas-laterales-rigidas", "top-ranking", "mejores-maletas-laterales-rigidas-moto", "mejores maletas laterales rigidas moto", "Mejores Maletas Laterales Rígidas para Moto en Amazon", ["Shad SH36 3P", "Givi V37 Monokey Side", "SW-Motech TRAX ADV", "Givi Trekker Outback EVO", "Givi E22N"]],
  ["maletas-laterales-rigidas", "top-ranking", "mejores-maletas-aluminio-moto-adventure", "mejores maletas aluminio moto adventure", "Mejores Maletas Laterales de Aluminio para Moto Trail y Adventure", ["SW-Motech TRAX ADV", "Givi Trekker Outback EVO", "Shad Terra TR47/TR36", "Givi Trekker Alaska ALA36", "Givi Trekker Dolomiti DLM36"]],
  ["maletas-laterales-rigidas", "single-product", "shad-sh36-maletas-laterales-3p-analisis", "shad sh36 opiniones", "Shad SH36 (3P System): Análisis, Capacidad para Casco XXL y Pros", ["Shad SH36", "Givi V37 Monokey Side", "Shad SH35"]],
  ["maletas-laterales-rigidas", "single-product", "sw-motech-trax-adv-maletas-aluminio-analisis", "sw motech trax adv opiniones", "SW-Motech TRAX ADV (37L y 45L): Análisis de Aluminio 1.5 mm", ["SW-Motech TRAX ADV", "Givi Trekker Outback EVO", "Shad Terra TR47"]],
  ["maletas-laterales-rigidas", "single-product", "givi-trekker-outback-evo-laterales-analisis", "givi trekker outback evo laterales opiniones", "Givi Trekker Outback EVO 37L y 48L Cam-Side: Análisis Técnico", ["Givi Trekker Outback EVO 37L", "Givi Trekker Outback EVO 48L", "SW-Motech TRAX ADV"]],
  ["maletas-laterales-rigidas", "single-product", "givi-trekker-alaska-ala36-analisis", "givi trekker alaska ala36 opiniones", "Givi Trekker Alaska ALA36 Pack2: Análisis del Sistema Wirelease", ["Givi Trekker Alaska ALA36", "Givi Trekker Dolomiti DLM36", "Givi Trekker Outback EVO"]],
  ["maletas-laterales-rigidas", "single-product", "givi-trekker-dolomiti-dlm36-analisis", "givi trekker dolomiti dlm36 opiniones", "Givi Trekker Dolomiti DLM36 Aluminio: Análisis y Uso Monokey", ["Givi Trekker Dolomiti DLM36", "Givi Trekker Alaska ALA36", "SW-Motech TRAX ION"]],
  ["maletas-laterales-rigidas", "single-product", "givi-v37-monokey-side-analisis-opiniones", "givi v37 monokey side opiniones", "Givi V37 Monokey Side: Análisis Aerodinámico y Capacidad Real", ["Givi V37 Monokey Side", "Shad SH36", "Givi V35"]],
  ["maletas-laterales-rigidas", "single-product", "givi-e22n-maletas-laterales-compactas-analisis", "givi e22n opiniones", "Givi E22N Cruiser Monokey (22+22L): Análisis para Ciudad y Ruta", ["Givi E22N", "Shad SH23", "Givi TRK33N"]],
  ["maletas-laterales-rigidas", "single-product", "shad-sh23-maletas-laterales-compactas-analisis", "shad sh23 opiniones", "Shad SH23 (3P System): Análisis de Maletas Compactas Urbanas", ["Shad SH23", "Givi E22N", "Shad SH36"]],
  ["maletas-laterales-rigidas", "single-product", "shad-terra-tr47-tr36-laterales-aluminio-analisis", "shad terra tr47 tr36 opiniones", "Shad Terra TR47 y TR36 Aluminio 4P: Análisis y Cierre Integrado", ["Shad Terra TR47", "Shad Terra TR36", "Givi Trekker Outback EVO"]],
  ["maletas-laterales-rigidas", "single-product", "sw-motech-dusc-m-l-maletas-hibridas-analisis", "sw motech dusc opiniones", "SW-Motech DUSC M (33L) y L (41L): Análisis Híbrido ABS y Aluminio", ["SW-Motech DUSC L", "SW-Motech DUSC M", "SW-Motech TRAX ADV"]],
  ["maletas-laterales-rigidas", "single-product", "sw-motech-urban-abs-laterales-analisis", "sw motech urban abs opiniones", "SW-Motech URBAN ABS Laterales (16.5L): Análisis para Naked y Sport", ["SW-Motech URBAN ABS", "Shad SH23", "SW-Motech PRO Blaze H"]],
  ["maletas-laterales-rigidas", "single-product", "givi-trk33n-trk46n-trekker-analisis", "givi trk33n trk46n opiniones", "Givi Trekker TRK33N y TRK46N: Análisis de Doble Apertura Selectiva", ["Givi TRK33N", "Givi TRK46N", "Kappa KGR33 Garda"]],
  ["maletas-laterales-rigidas", "product-type", "maletas-laterales-moto-donde-cabe-casco-integral", "maletas laterales moto cabe casco integral", "Mejores Maletas Laterales donde Cabe un Casco Integral o Modular", ["Shad SH36", "Givi V37 Monokey Side", "Shad Terra TR47", "SW-Motech TRAX ADV 45L"]],
  ["maletas-laterales-rigidas", "product-type", "maletas-laterales-estrechas-ciudad-trafico", "maletas laterales estrechas moto ciudad", "Mejores Maletas Laterales Estrechas para Filtrar en Ciudad", ["Givi E22N", "Shad SH23", "SW-Motech URBAN ABS", "Givi WL900 Weightless"]],
  ["maletas-laterales-rigidas", "product-type", "maletas-laterales-rigidas-moto-custom-cruiser", "maletas rigidas moto custom", "Mejores Maletas Laterales Rígidas con Cerradura para Moto Custom", ["Viking Bags Lamellar", "Viking Bags Baldur", "Kemimoto Maletas Rígidas Custom"]],
  ["maletas-laterales-rigidas", "brand", "mejores-maletas-equipaje-sw-motech", "maletas y equipaje sw motech", "Maletas y Equipaje SW-Motech: Guía de Gamas TRAX, DUSC, PRO y Legend", ["SW-Motech TRAX ADV", "SW-Motech DUSC", "SW-Motech PRO Blaze", "SW-Motech SysBag WP"]],
  ["maletas-laterales-rigidas", "brand", "mejores-maletas-alforjas-viking-bags-saddlemen", "viking bags y saddlemen opiniones", "Viking Bags y Saddlemen para Motos Custom: Comparativa en Amazon", ["Viking Bags Lamellar", "Saddlemen Drifter", "Saddlemen TS3200DE"]],
  ["maletas-laterales-rigidas", "vs-comparison", "sw-motech-trax-adv-vs-givi-trekker-outback-evo", "sw motech trax adv vs givi trekker outback", "SW-Motech TRAX ADV vs Givi Trekker Outback EVO: Duelo Aluminio", ["SW-Motech TRAX ADV", "Givi Trekker Outback EVO"]],
  ["maletas-laterales-rigidas", "vs-comparison", "shad-sh36-vs-givi-v37-monokey-side", "shad sh36 vs givi v37", "Shad SH36 vs Givi V37 Monokey Side: Comparativa de Maletas Touring", ["Shad SH36", "Givi V37 Monokey Side"]],
  ["maletas-laterales-rigidas", "vs-comparison", "givi-e22n-vs-shad-sh23-laterales-compactas", "givi e22n vs shad sh23", "Givi E22N vs Shad SH23: ¿Qué Maleta Lateral Compacta Comprar?", ["Givi E22N", "Shad SH23"]],
  ["maletas-laterales-rigidas", "vs-comparison", "sw-motech-dusc-vs-trax-adv", "sw motech dusc vs trax adv", "SW-Motech DUSC vs TRAX ADV: Híbrida ABS frente a Aluminio Puro", ["SW-Motech DUSC L", "SW-Motech TRAX ADV"]],

  // ==================== CLUSTER 3: baules-top-case-traseros (23 tx) ====================
  ["baules-top-case-traseros", "top-ranking", "mejores-baules-moto-dos-cascos-integrales", "mejores baules moto dos cascos", "Mejores Baúles de Moto para 2 Cascos Integrales o Modulares", ["Shad SH58X Expandable", "Givi Trekker Outback EVO 58", "Givi V58 Maxia 5", "Shad Terra TR55", "Givi TRK52N"]],
  ["baules-top-case-traseros", "top-ranking", "mejores-baules-traseros-moto-calidad-precio", "mejores baules moto calidad precio", "Mejores Baúles Traseros (Top Case) para Moto Calidad Precio", ["Shad SH58X Expandable", "Shad SH45", "Givi E43NTL Mulebox", "Givi V47NNT", "Shad SH40 Cargo"]],
  ["baules-top-case-traseros", "single-product", "shad-sh58x-expandable-analisis-opiniones", "shad sh58x opiniones", "Shad SH58X Expandable (46–58L): Análisis Real, Cascos y Opiniones", ["Shad SH58X Expandable", "Shad SH59X Expandable", "Givi V58 Maxia 5"]],
  ["baules-top-case-traseros", "single-product", "givi-trekker-outback-evo-58-analisis-opiniones", "givi trekker outback evo 58 opiniones", "Givi Trekker Outback EVO 58L: Análisis del Baúl de Aluminio Rey", ["Givi Trekker Outback EVO 58", "Shad Terra TR55", "Kappa K-Venture KVE58A"]],
  ["baules-top-case-traseros", "single-product", "shad-sh59x-expandable-aluminio-analisis", "shad sh59x opiniones", "Shad SH59X Expandable Aluminio: Análisis Trail de 3 Posiciones", ["Shad SH59X Expandable", "Shad SH58X Expandable", "Shad Terra TR55"]],
  ["baules-top-case-traseros", "single-product", "givi-v58-maxia-5-analisis-opiniones", "givi v58 maxia 5 opiniones", "Givi V58 Maxia 5 Monokey: Análisis, Capacidad y Comparativa", ["Givi V58 Maxia 5", "Givi V56 Maxia 4", "Shad SH58X Expandable"]],
  ["baules-top-case-traseros", "single-product", "shad-terra-tr55-baul-aluminio-analisis", "shad terra tr55 opiniones", "Shad Terra TR55 Aluminio: Análisis para 2 Cascos y Sistema Terra Lock", ["Shad Terra TR55", "Givi Trekker Outback EVO 58", "Shad Terra TR48"]],
  ["baules-top-case-traseros", "single-product", "shad-terra-tr48-tr37-baul-aluminio-analisis", "shad terra tr48 tr37 opiniones", "Shad Terra TR48 y TR37 Aluminio: Análisis de Capacidad y Peso", ["Shad Terra TR48", "Shad Terra TR37", "Givi Trekker Outback EVO 42"]],
  ["baules-top-case-traseros", "single-product", "givi-trekker-outback-evo-42-analisis", "givi trekker outback evo 42 opiniones", "Givi Trekker Outback EVO 42L: Análisis Compacto para 1 Casco", ["Givi Trekker Outback EVO 42", "Shad Terra TR37", "SW-Motech TRAX ADV Topcase 38L"]],
  ["baules-top-case-traseros", "single-product", "givi-v47nnt-tech-monokey-analisis", "givi v47nnt opiniones", "Givi V47NNT Tech Monokey (47L): Análisis para Moto y Maxiscooter", ["Givi V47NNT", "Shad SH47", "Givi V58 Maxia 5"]],
  ["baules-top-case-traseros", "single-product", "givi-trk52n-trekker-52l-analisis", "givi trk52n trekker 52 opiniones", "Givi Trekker TRK52N (52L): Análisis del Clásico Mixto Aluminio-ABS", ["Givi TRK52N", "Kappa KGR52 Garda", "Givi Trekker Outback EVO 58"]],
  ["baules-top-case-traseros", "single-product", "givi-e43ntl-adv-mulebox-analisis", "givi e43ntl mulebox opiniones", "Givi E43NTL-Adv Mulebox (43L): Análisis con Red y Respaldo", ["Givi E43NTL-Adv", "Shad SH40 Cargo", "Givi B45+"]],
  ["baules-top-case-traseros", "single-product", "givi-b32n-bold-monolock-analisis", "givi b32n bold opiniones", "Givi B32N Bold Monolock (32L): Análisis para Scooter y 125cc", ["Givi B32N Bold", "Shad SH34", "Shad SH33"]],
  ["baules-top-case-traseros", "single-product", "shad-sh45-sh47-baul-analisis-opiniones", "shad sh45 sh47 opiniones", "Shad SH45 y SH47: Análisis de Capacidad, Parrilla y Calidad-Precio", ["Shad SH45", "Shad SH47", "Givi B45+"]],
  ["baules-top-case-traseros", "single-product", "shad-sh40-cargo-baul-analisis", "shad sh40 cargo opiniones", "Shad SH40 Cargo con Parrilla Superior: Análisis para Trail y Urbano", ["Shad SH40 Cargo", "Givi E43NTL-Adv", "Shad SH39"]],
  ["baules-top-case-traseros", "single-product", "kappa-k-venture-kve58a-baul-analisis", "kappa k venture kve58a opiniones", "Kappa K-Venture KVE58A (58L): Análisis Aluminio Monokey Económico", ["Kappa K-Venture KVE58A", "Givi Trekker Outback EVO 58", "Kappa KGR52 Garda"]],
  ["baules-top-case-traseros", "product-type", "baules-scooter-125-compactos-un-casco", "mejores baules scooter 125", "Mejores Baúles para Scooter 125cc (Compactos para 1 Casco Integral)", ["Givi B32N Bold", "Shad SH34", "Shad SH39", "Givi B37 Blade"]],
  ["baules-top-case-traseros", "product-type", "baules-aluminio-negros-moto-trail", "baules aluminio negros moto trail", "Mejores Baúles de Aluminio Negros (Black Line) para Moto Trail", ["Givi Outback EVO 58 Black", "Shad Terra TR55 Black", "SW-Motech TRAX ADV Black", "Kappa KVE58B"]],
  ["baules-top-case-traseros", "brand", "mejores-baules-maletas-givi-guia", "mejores baules y maletas givi", "Mejores Baúles, Maletas y Alforjas Givi: Guía Completa de Gamas", ["Givi Trekker Outback EVO", "Givi V58 Maxia 5", "Givi GRT720 Canyon", "Givi XS308 Tanklock"]],
  ["baules-top-case-traseros", "brand", "mejores-baules-maletas-shad-guia", "mejores baules y maletas shad", "Mejores Baúles y Maletas SHAD: Comparativa SH58X, Terra y 3P System", ["Shad SH58X", "Shad Terra TR55", "Shad SH36", "Shad Terra TR40"]],
  ["baules-top-case-traseros", "vs-comparison", "givi-vs-shad-baules-maletas-moto", "givi vs shad cual es mejor", "Givi vs SHAD: Comparativa Definitiva de Baúles, Maletas y Herrajes", ["Givi Trekker Outback EVO", "Shad SH58X", "Shad Terra TR55"]],
  ["baules-top-case-traseros", "vs-comparison", "shad-sh58x-vs-shad-sh59x", "shad sh58x vs sh59x", "Shad SH58X vs Shad SH59X: Diferencias Reales de Tapa, Peso y Uso", ["Shad SH58X Expandable", "Shad SH59X Expandable"]],
  ["baules-top-case-traseros", "vs-comparison", "givi-trekker-outback-evo-58-vs-shad-terra-tr55", "givi outback 58 vs shad terra tr55", "Givi Trekker Outback EVO 58 vs Shad Terra TR55: ¿Cuál Comprar?", ["Givi Trekker Outback EVO 58", "Shad Terra TR55"]],

  // ==================== CLUSTER 4: bolsas-sobredeposito-tank-bag (22 tx) ====================
  ["bolsas-sobredeposito-tank-bag", "top-ranking", "mejores-bolsas-sobredeposito-moto", "mejores bolsas sobredeposito moto", "Mejores Bolsas Sobredepósito (Tank Bags) para Moto en Amazon", ["Givi XS308 Tanklock", "SW-Motech PRO Daypack", "Shad E09CL Click System", "Givi EA106B", "Nelson-Rigg Trails End"]],
  ["bolsas-sobredeposito-tank-bag", "top-ranking", "mejores-bolsas-deposito-anillo-rapido", "mejores bolsas deposito anillo rapido", "Mejores Bolsas de Depósito con Anillo Rápido (Tanklock, Click y PRO)", ["Givi XS308 Tanklock", "Givi ST611 Tanklock", "Shad TR15CL Click System", "SW-Motech PRO GS", "SW-Motech PRO Micro"]],
  ["bolsas-sobredeposito-tank-bag", "single-product", "givi-xs308-tanklock-bolsa-sobredeposito-analisis", "givi xs308 tanklock opiniones", "Givi XS308 Tanklock Xstream (20L): Análisis para Motos Trail", ["Givi XS308 Tanklock", "SW-Motech PRO GS", "Shad TR15CL Click System"]],
  ["bolsas-sobredeposito-tank-bag", "single-product", "givi-st611-st612b-tanklock-analisis", "givi st611 tanklock opiniones", "Givi ST611 y ST612B Sport-T Tanklock: Análisis Semirrígido 6L–15L", ["Givi ST611 Tanklock", "Givi ST612B Tanklock", "Shad E09CL Click System"]],
  ["bolsas-sobredeposito-tank-bag", "single-product", "shad-e09cl-click-system-bolsa-deposito-analisis", "shad e09cl click system opiniones", "Shad E09CL Click System (9L): Análisis de Fijación por Botón", ["Shad E09CL Click System", "Shad E03CL Click System", "Givi ST611 Tanklock"]],
  ["bolsas-sobredeposito-tank-bag", "single-product", "shad-tr15cl-terra-click-system-analisis", "shad tr15cl terra opiniones", "Shad TR15CL Terra Click System (13L): Análisis Trail con Cerradura", ["Shad TR15CL Click System", "Givi XS308 Tanklock", "SW-Motech PRO Enduro WP"]],
  ["bolsas-sobredeposito-tank-bag", "single-product", "sw-motech-pro-daypack-tank-bag-analisis", "sw motech pro daypack opiniones", "SW-Motech PRO Daypack (5–8L): Análisis del Anillo Magnético Fidlock", ["SW-Motech PRO Daypack", "SW-Motech PRO Micro", "Givi ST611 Tanklock"]],
  ["bolsas-sobredeposito-tank-bag", "single-product", "sw-motech-pro-micro-bolsa-deposito-analisis", "sw motech pro micro opiniones", "SW-Motech PRO Micro (3–5L): Análisis Compacto para Deportivas", ["SW-Motech PRO Micro", "Shad E03CL Click System", "Givi EA144B"]],
  ["bolsas-sobredeposito-tank-bag", "single-product", "sw-motech-pro-gs-city-bolsa-deposito-analisis", "sw motech pro gs opiniones", "SW-Motech PRO GS (16–20L) y PRO City: Análisis para Maxi-Trail", ["SW-Motech PRO GS", "SW-Motech PRO City", "Givi XS308 Tanklock"]],
  ["bolsas-sobredeposito-tank-bag", "single-product", "givi-ea106b-bolsa-deposito-magnetica-analisis", "givi ea106b magnetica opiniones", "Givi EA106B Magnética (6L): Análisis Calidad-Precio con Portamóvil", ["Givi EA106B", "Oxford M15R Magnetic", "Rockbros Bolsa Depósito EVA"]],
  ["bolsas-sobredeposito-tank-bag", "single-product", "givi-ea135-ea136-bolsa-tunel-scooter-analisis", "givi ea135 bolsa tunel scooter opiniones", "Givi EA135 y EA136 Bolsa Túnel Scooter (15–23L): Análisis Práctico", ["Givi EA135", "Givi EA136", "Shad SC25"]],
  ["bolsas-sobredeposito-tank-bag", "single-product", "shad-sc25-bolsa-tunel-scooter-analisis", "shad sc25 bolsa tunel scooter opiniones", "Shad SC25 Bolsa Túnel Central (25L): Análisis para Maxiscooter", ["Shad SC25", "Givi EA135", "Givi EA136"]],
  ["bolsas-sobredeposito-tank-bag", "single-product", "nelson-rigg-trails-end-tank-bag-analisis", "nelson rigg trails end tank bag opiniones", "Nelson-Rigg Trails End Dual Sport Tank Bag: Análisis con Correas", ["Nelson-Rigg Trails End", "SW-Motech PRO Enduro WP", "Rhinowalk Bolsa Depósito"]],
  ["bolsas-sobredeposito-tank-bag", "single-product", "oxford-q4r-m15r-bolsa-deposito-analisis", "oxford m15r q4r tank bag opiniones", "Oxford M15R y Q4R Tank Bag: Análisis de Imanes y Quick Release", ["Oxford M15R", "Oxford Q4R", "Givi EA106B"]],
  ["bolsas-sobredeposito-tank-bag", "single-product", "rockbros-bolsa-sobredeposito-eva-rigida-analisis", "rockbros bolsa deposito moto opiniones", "Rockbros Bolsa Sobredepósito Rígida EVA: Análisis y Opiniones", ["Rockbros Bolsa Depósito EVA", "Givi EA106B", "Kemimoto Tank Bag"]],
  ["bolsas-sobredeposito-tank-bag", "product-type", "bolsas-sobredeposito-magneticas-deposito-acero", "bolsas sobredeposito magneticas moto", "Mejores Bolsas Sobredepósito Magnéticas para Depósitos de Acero", ["Givi EA106B", "SW-Motech Legend Gear LT1", "Oxford M15R", "Shad SL12M"]],
  ["bolsas-sobredeposito-tank-bag", "product-type", "bolsas-sobredeposito-depositos-plastico-correas", "bolsas deposito plastico moto sin imanes", "Mejores Bolsas Sobredepósito para Depósitos de Plástico (Sin Imanes)", ["Givi ST611 Tanklock", "Shad E09CL Click System", "SW-Motech PRO Daypack", "Nelson-Rigg Trails End"]],
  ["bolsas-sobredeposito-tank-bag", "product-type", "bolsas-tunel-central-scooter-maxiscooter", "mejores bolsas tunel scooter", "Mejores Bolsas de Túnel Central para Scooter y Maxiscooter", ["Givi EA135", "Shad SC25", "Givi EA136", "Givi EA122"]],
  ["bolsas-sobredeposito-tank-bag", "product-type", "bolsas-sobredeposito-impermeables-enduro-trail", "bolsas sobredeposito impermeables trail", "Mejores Bolsas Sobredepósito Impermeables para Trail y Enduro", ["SW-Motech PRO Enduro WP", "Givi GRT715", "Nelson-Rigg Trails End", "Shad TR15CL"]],
  ["bolsas-sobredeposito-tank-bag", "brand", "mejores-bolsas-equipaje-oxford-moto", "equipaje moto oxford aqua opiniones", "Equipaje para Moto Oxford (Aqua T-50, P50R y Tank Bags) en Amazon", ["Oxford Aqua T-50", "Oxford P50R", "Oxford M15R", "Oxford Monster Net"]],
  ["bolsas-sobredeposito-tank-bag", "vs-comparison", "givi-tanklock-vs-shad-click-system-vs-sw-motech-pro", "givi tanklock vs shad click system vs sw motech pro", "Givi Tanklock vs SHAD Click System vs SW-Motech PRO: Comparativa", ["Givi Tanklock", "Shad Click System", "SW-Motech PRO Tank Ring"]],
  ["bolsas-sobredeposito-tank-bag", "vs-comparison", "bolsa-sobredeposito-magnetica-vs-anillo-rapido", "bolsa deposito magnetica vs tanklock", "Bolsa Sobredepósito Magnética vs Anillo Rápido: ¿Cuál Conviene?", ["Givi EA106B Magnética", "Givi ST611 Tanklock", "Shad E09CL Click System"]],

  // ==================== CLUSTER 5: bolsas-sillin-rulos-estancos (22 tx) ====================
  ["bolsas-sillin-rulos-estancos", "top-ranking", "mejores-bolsas-sillin-traseras-moto", "mejores bolsas sillin traseras moto", "Mejores Bolsas de Sillín (Tail Bags) para Asiento Trasero de Moto", ["Kriega US-20 Drypack", "Rhinowalk Bolsa Sillín 30L", "Kemimoto Tail Bag EVA 30L", "Nelson-Rigg Commuter Touring", "Shad Terra TR50"]],
  ["bolsas-sillin-rulos-estancos", "top-ranking", "mejores-rulos-petates-impermeables-moto", "mejores rulos impermeables moto", "Mejores Rulos y Petates Estancos Impermeables para Moto (20L a 60L)", ["Givi EA115BK 40L", "SW-Motech Drybag 600", "Oxford Aqua T-50", "Rhinowalk Rulo 40L", "Lomo Dry Bag 60L"]],
  ["bolsas-sillin-rulos-estancos", "single-product", "kriega-us-20-drypack-bolsa-sillin-analisis", "kriega us 20 drypack opiniones", "Kriega US-20 Drypack: Análisis de la Bolsa de Sillín Referencia", ["Kriega US-20 Drypack", "Kriega US-30 Drypack", "Rhinowalk Bolsa Sillín 20L"]],
  ["bolsas-sillin-rulos-estancos", "single-product", "kriega-us-30-us-40-rackpack-analisis", "kriega us 30 us 40 opiniones", "Kriega US-30 y US-40 Rackpack: Análisis Modular para Grandes Rutas", ["Kriega US-30 Drypack", "Kriega US-40 Rackpack", "SW-Motech Drybag 350"]],
  ["bolsas-sillin-rulos-estancos", "single-product", "givi-ea115bk-rulo-impermeable-40l-analisis", "givi ea115bk 40l opiniones", "Givi EA115BK (40L): Análisis del Rulo Impermeable Superventas", ["Givi EA115BK 40L", "Oxford Aqua T-50", "Rhinowalk Rulo 40L"]],
  ["bolsas-sillin-rulos-estancos", "single-product", "sw-motech-drybag-350-600-analisis", "sw motech drybag 350 600 opiniones", "SW-Motech Drybag 350 y 600: Análisis de Petates Estancos 35L y 60L", ["SW-Motech Drybag 350", "SW-Motech Drybag 600", "Oxford Aqua T-50"]],
  ["bolsas-sillin-rulos-estancos", "single-product", "oxford-aqua-t50-t70-roll-bag-analisis", "oxford aqua t50 opiniones", "Oxford Aqua T-50 y T-70 Roll Bag: Análisis Impermeable para Rutas", ["Oxford Aqua T-50", "Oxford Aqua T-70", "Givi EA115BK 40L"]],
  ["bolsas-sillin-rulos-estancos", "single-product", "rhinowalk-bolsa-sillin-modular-20l-30l-analisis", "rhinowalk bolsa sillin 20l 30l opiniones", "Rhinowalk Bolsa de Sillín Modular 20L y 30L (MT21610): Análisis", ["Rhinowalk MT21610 20L", "Rhinowalk MT21620 30L", "Kriega US-20 Drypack"]],
  ["bolsas-sillin-rulos-estancos", "single-product", "rhinowalk-bolsas-defensas-motor-8l-analisis", "rhinowalk bolsas defensas motor 8l opiniones", "Rhinowalk Bolsas para Defensas de Motor 6L y 8L: Análisis Trail", ["Rhinowalk Crash Bar 8L", "Kriega OS-6", "Givi GRT722"]],
  ["bolsas-sillin-rulos-estancos", "single-product", "kemimoto-bolsa-sillin-expandible-eva-30l-analisis", "kemimoto bolsa asiento trasero moto opiniones", "Kemimoto Bolsa Trasera Expandible EVA 22–30L (Cabe Casco): Análisis", ["Kemimoto Tail Bag EVA 30L", "Nelson-Rigg Commuter Touring", "Rockbros Tail Bag"]],
  ["bolsas-sillin-rulos-estancos", "single-product", "nelson-rigg-commuter-touring-tail-bag-analisis", "nelson rigg commuter tail bag opiniones", "Nelson-Rigg Commuter Lite y Touring (CL-1060): Análisis Estructurado", ["Nelson-Rigg Commuter Touring", "Nelson-Rigg Commuter Lite", "Kemimoto Tail Bag EVA 30L"]],
  ["bolsas-sillin-rulos-estancos", "single-product", "shad-terra-tr50-bolsa-trasera-40l-analisis", "shad terra tr50 opiniones", "Shad Terra TR50 (40L para 2 Cascos): Análisis de Bolsa Trasera", ["Shad Terra TR50", "SW-Motech PRO Rearbag", "Kriega US-40 Rackpack"]],
  ["bolsas-sillin-rulos-estancos", "single-product", "lomo-bolsa-estanca-moto-40l-60l-analisis", "lomo dry bag moto opiniones", "Lomo 40L y 60L Motorcycle Dry Bag: Análisis Estanco Económico", ["Lomo Dry Bag 40L", "Lomo Dry Bag 60L", "Givi EA115BK 40L"]],
  ["bolsas-sillin-rulos-estancos", "single-product", "kemimoto-bolsa-sissy-bar-respaldo-custom-analisis", "kemimoto bolsa sissy bar opiniones", "Kemimoto Bolsa Sissy Bar para Respaldo Custom: Análisis 45L", ["Kemimoto Sissy Bar Bag", "Saddlemen Sissy Bar", "SW-Motech Legend Gear LR2"]],
  ["bolsas-sillin-rulos-estancos", "product-type", "bolsas-defensas-motor-crash-bar-moto-trail", "mejores bolsas defensas motor moto", "Mejores Bolsas para Defensas de Motor (Crash Bar Bags) en Amazon", ["Rhinowalk Crash Bar 8L", "Kriega OS-6", "Givi GRT722", "Touratech Extreme"]],
  ["bolsas-sillin-rulos-estancos", "product-type", "bolsas-manillar-horquilla-herramientas-moto", "bolsas manillar horquilla moto", "Mejores Bolsas de Manillar y Horquilla para Herramientas y Peajes", ["Kemimoto Bolsa Manillar", "Rhinowalk Bolsa Manillar", "Givi EA138", "Wunderlich BarBag"]],
  ["bolsas-sillin-rulos-estancos", "product-type", "bolsas-sillin-moto-donde-cabe-casco", "bolsa sillin moto cabe casco", "Mejores Bolsas de Sillín Expandibles donde Cabe un Casco Integral", ["Kemimoto Tail Bag EVA 30L", "Shad Terra TR50", "Nelson-Rigg Commuter Touring", "SW-Motech PRO Rearbag"]],
  ["bolsas-sillin-rulos-estancos", "brand", "mejores-bolsas-equipaje-kriega-moto", "equipaje moto kriega opiniones", "Equipaje para Moto Kriega: Guía de US-Drypack, OS-Base y Mochilas", ["Kriega US-20 Drypack", "Kriega US-30 Drypack", "Kriega OS-Base", "Kriega R20"]],
  ["bolsas-sillin-rulos-estancos", "brand", "mejores-bolsas-alforjas-nelson-rigg-moto", "alforjas y bolsas nelson rigg opiniones", "Equipaje Nelson-Rigg para Moto: Hurricane, Sierra y Commuter en Amazon", ["Nelson-Rigg Hurricane SE-4050", "Nelson-Rigg Sierra SE-3050", "Nelson-Rigg Commuter Touring", "Nelson-Rigg Trails End"]],
  ["bolsas-sillin-rulos-estancos", "brand", "mejores-bolsas-estancas-lomo-bagtecs-moto", "bolsas moto bagtecs y lomo opiniones", "Bolsas y Petates Lomo y Bagtecs para Moto: Análisis Calidad-Precio", ["Lomo Dry Bag 40L", "Bagtecs XF40", "Bagtecs Alforjas PVC"]],
  ["bolsas-sillin-rulos-estancos", "vs-comparison", "rhinowalk-vs-kriega-bolsas-moto", "rhinowalk vs kriega opiniones", "Rhinowalk vs Kriega: ¿Vale la Pena Pagar el Triple en Equipaje Blando?", ["Rhinowalk Bolsa Sillín 20L", "Kriega US-20 Drypack", "Rhinowalk MT1448", "Kriega OS-18"]],
  ["bolsas-sillin-rulos-estancos", "vs-comparison", "oxford-aqua-t50-vs-sw-motech-drybag-600", "oxford aqua t50 vs sw motech drybag", "Oxford Aqua T-50 vs SW-Motech Drybag 600: Comparativa de Rulos", ["Oxford Aqua T-50", "SW-Motech Drybag 600"]],

  // ==================== CLUSTER 6: soportes-herrajes-fijacion (22 tx) ====================
  ["soportes-herrajes-fijacion", "top-ranking", "mejores-correas-redes-sujecion-equipaje-moto", "mejores correas equipaje moto", "Mejores Correas y Redes de Sujeción para Equipaje de Moto en Amazon", ["ROK Straps Heavy Duty 18-60\"", "ROK Straps 12-42\"", "Oxford Monster Cargo Net", "Givi S351 Correas", "RAM / Correas Trinquete"]],
  ["soportes-herrajes-fijacion", "top-ranking", "mejores-parrillas-soportes-baul-maletas-moto", "mejores soportes maletas baul moto", "Mejores Parrillas y Soportes para Baúles y Maletas Laterales", ["Givi M5 / M7 / M8A Monokey", "Givi E251 Parrilla Universal", "Shad Top Master + 3P/4P", "SW-Motech ADVENTURE-RACK"]],
  ["soportes-herrajes-fijacion", "single-product", "rok-straps-heavy-duty-correas-moto-analisis", "rok straps correas moto opiniones", "ROK Straps Heavy Duty (25mm): Análisis de las Correas Sin Ganchos", ["ROK Straps 18-60\" Heavy Duty", "ROK Straps 12-42\"", "Givi S351"]],
  ["soportes-herrajes-fijacion", "single-product", "givi-e251-parrilla-universal-monokey-analisis", "givi e251 parrilla universal opiniones", "Givi E251 Parrilla Universal Monokey: Análisis, Tornillería y Uso", ["Givi E251", "Givi M5 Monokey", "Givi M8A Aluminio"]],
  ["soportes-herrajes-fijacion", "single-product", "givi-m8a-m8b-parrilla-aluminio-monokey-analisis", "givi m8a m8b parrilla aluminio opiniones", "Givi M8A y M8B Parrilla de Aluminio Monokey: Análisis de Carga", ["Givi M8A Aluminio", "Givi M8B Negra", "Givi M7 Monokey"]],
  ["soportes-herrajes-fijacion", "single-product", "givi-s150-portaequipajes-superior-baul-analisis", "givi s150 portaequipajes baul opiniones", "Givi S150 Portaequipajes Universal sobre Tapa de Baúl: Análisis", ["Givi S150", "Shad D0PS00 Parrilla Superior", "ROK Straps"]],
  ["soportes-herrajes-fijacion", "single-product", "oxford-monster-cargo-net-red-moto-analisis", "oxford monster cargo net opiniones", "Oxford Monster Cargo Net: Análisis de Red Elástica Portaequipajes", ["Oxford Monster Cargo Net", "ROK Straps 12-42\"", "Givi T10N Red"]],
  ["soportes-herrajes-fijacion", "single-product", "abus-combiflex-candado-casco-alforjas-analisis", "abus combiflex candado casco opiniones", "Abus Combiflex Candado de Cable Retráctil para Casco y Alforjas", ["Abus Combiflex 2503", "Abus Combiflex Break", "Pacsafe Cable Antirrobo"]],
  ["soportes-herrajes-fijacion", "single-product", "givi-sl102-sl103-kit-llave-unica-bombines-analisis", "givi sl102 sl103 bombines llave unica", "Givi Security Lock SL102 y SL103: Kit para Unificar 2 o 3 Maletas", ["Givi SL102", "Givi SL103", "Shad Kit Bombines Unificados"]],
  ["soportes-herrajes-fijacion", "product-type", "escudos-termicos-protector-escape-alforjas-moto", "protector termico escape alforjas moto", "Mejores Escudos Térmicos (Heat Shield) de Escape para Alforjas", ["Giant Loop Hot Springs Heat Shield", "Tusk Exhaust Heat Shield", "Kemimoto Escudo Térmico Escape"]],
  ["soportes-herrajes-fijacion", "product-type", "vinilo-protector-ppf-colin-alforjas-moto", "vinilo protector pintura colin moto alforjas", "Mejores Láminas Protectoras PPF para Evitar Arañazos de Alforjas", ["3M Scotchgard PPF Moto", "Oxford Paint Saver Film", "Luxshield Película Protectora"]],
  ["soportes-herrajes-fijacion", "product-type", "soportes-separadores-alforjas-moto-custom-naked", "separadores alforjas moto universal", "Mejores Soportes Separadores de Alforjas para Custom y Naked", ["Shad Side Bag Holder", "Givi TE Remove-X", "Kemimoto Soportes Separadores Custom"]],
  ["soportes-herrajes-fijacion", "product-type", "parrillas-superiores-tapa-baul-moto", "parrilla superior tapa baul moto", "Mejores Parrillas Superiores sobre Baúl para Amarrar Saco o Esterilla", ["Givi S150", "Shad D0PS00", "SW-Motech TRAX Expansion Bag"]],
  ["soportes-herrajes-fijacion", "product-type", "soportes-bidon-gasolina-agua-maletas-aluminio", "soporte bidon maleta aluminio moto", "Mejores Soportes de Bidón y Portabotellas MOLLE para Maletas Trail", ["Givi E162 + TAN01", "SW-Motech TRAX Bottle Kit", "Rhinowalk Portabotellas MOLLE"]],
  ["soportes-herrajes-fijacion", "product-type", "candados-cables-antirrobo-equipaje-blando-moto", "candado antirrobo alforjas casco moto", "Mejores Candados y Cables de Acero Antirrobo para Alforjas y Cascos", ["Abus Combiflex", "Pacsafe Retractasafe", "Master Lock Cable Acero"]],
  ["soportes-herrajes-fijacion", "brand", "correas-rok-straps-guia-tamanos-moto", "correas rok straps tamanos moto", "Correas ROK Straps para Moto: Guía de Tamaños, Colores y Carga", ["ROK Straps 12-42\"", "ROK Straps 18-60\" Heavy Duty", "ROK Straps Commuter"]],
  ["soportes-herrajes-fijacion", "brand", "accesorios-herrajes-kappa-moto-amazon", "baules y maletas kappa opiniones", "Baúles, Maletas y Herrajes Kappa Moto: Alternativa Económica a Givi", ["Kappa K-Venture KVE58A", "Kappa KGR52 Garda", "Kappa AV07 K'Rugged", "Kappa K47NN"]],
  ["soportes-herrajes-fijacion", "vs-comparison", "givi-monokey-vs-givi-monolock", "givi monokey vs monolock", "Givi Monokey vs Givi Monolock: Diferencias Reales de Carga y Parrilla", ["Givi Monokey", "Givi Monolock"]],
  ["soportes-herrajes-fijacion", "vs-comparison", "shad-3p-system-vs-shad-4p-system", "shad 3p vs 4p system", "SHAD 3P System vs SHAD 4P System: Qué Herraje Lateral Necesitas", ["Shad 3P System", "Shad 4P System"]],
  ["soportes-herrajes-fijacion", "vs-comparison", "rok-straps-vs-pulpos-elasticos-ganchos", "rok straps vs pulpos elasticos moto", "ROK Straps vs Pulpos Elásticos con Ganchos: Seguridad y Sujeción", ["ROK Straps Heavy Duty", "Oxford Monster Cargo Net"]],
  ["soportes-herrajes-fijacion", "vs-comparison", "givi-vs-kappa-compatibilidad-monokey", "givi vs kappa son lo mismo", "Givi vs Kappa: ¿Son Compatibles sus Parrillas Monokey y Calidad?", ["Givi Trekker Outback", "Kappa K-Venture"]],
  ["soportes-herrajes-fijacion", "vs-comparison", "givi-trekker-outback-evo-vs-alaska", "givi trekker outback vs alaska", "Givi Trekker Outback EVO vs Trekker Alaska: Aluminio Trail a Examen", ["Givi Trekker Outback EVO", "Givi Trekker Alaska"]],

  // ==================== CLUSTER 7: mochilas-perneras-organizacion (22 tx) ====================
  ["mochilas-perneras-organizacion", "top-ranking", "mejores-mochilas-moteras-aerodinamicas-impermeables", "mejores mochilas para moto", "Mejores Mochilas para Moto Aerodinámicas e Impermeables en Amazon", ["OGIO No Drag Mach 5", "Kriega R20", "Alpinestars City Hunter", "Dainese D-Mach", "Rhinowalk Mochila Impermeable"]],
  ["mochilas-perneras-organizacion", "top-ranking", "mejores-bolsas-interiores-maletas-baul-moto", "mejores bolsas interiores maletas moto", "Mejores Bolsas Interiores a Medida para Maletas Laterales y Baúles", ["Kemimoto Bolsas Interiores GS", "Givi T512 / T484B", "Shad X0IB00 / X0IB10", "SW-Motech TRAX Inner Bag"]],
  ["mochilas-perneras-organizacion", "single-product", "ogio-no-drag-mach-5-mochila-moto-analisis", "ogio no drag mach 5 opiniones", "OGIO No Drag Mach 5 y Mach 3: Análisis de la Mochila Rígida Motera", ["OGIO No Drag Mach 5", "OGIO No Drag Mach 3", "Dainese D-Mach"]],
  ["mochilas-perneras-organizacion", "single-product", "kriega-r20-r25-mochila-moto-analisis", "kriega r20 mochila moto opiniones", "Kriega R20 y R25 con Arnés Quadloc: Análisis sin Dolor de Hombros", ["Kriega R20", "Kriega R25", "Kriega Trail 18"]],
  ["mochilas-perneras-organizacion", "single-product", "alpinestars-city-hunter-mochila-moto-analisis", "alpinestars city hunter mochila opiniones", "Alpinestars City Hunter (25L): Análisis con Red Portacasco", ["Alpinestars City Hunter", "OGIO No Drag Mach 5", "Kriega R20"]],
  ["mochilas-perneras-organizacion", "single-product", "givi-ea139-st608b-pernera-moto-analisis", "givi ea139 pernera moto opiniones", "Givi EA139 y ST608B Bolsa de Pierna: Análisis para Peajes y Rutas", ["Givi EA139", "Givi ST608B", "Alpinestars Access Thigh Bag"]],
  ["mochilas-perneras-organizacion", "single-product", "alpinestars-access-thigh-bag-pernera-analisis", "alpinestars pernera moto opiniones", "Alpinestars Access Thigh Bag: Análisis de Pernera Moto Compacta", ["Alpinestars Access Thigh Bag", "Givi EA139", "Dainese Leg Bag"]],
  ["mochilas-perneras-organizacion", "single-product", "kemimoto-bolsas-interiores-bmw-r1250gs-analisis", "kemimoto bolsas interiores bmw gs opiniones", "Kemimoto Bolsas Interiores para Maletas BMW R1250GS y R1300GS", ["Kemimoto Bolsas Interiores GS", "Givi T512", "Touratech Inner Bags"]],
  ["mochilas-perneras-organizacion", "single-product", "givi-e131s-e172-respaldo-baul-analisis", "respaldo baul givi e131s e172 opiniones", "Respaldos Givi E131S y E172 para Baúl: Confort Real del Pasajero", ["Givi E131S", "Givi E172", "Shad D0RI80"]],
  ["mochilas-perneras-organizacion", "single-product", "shad-d0ri80-respaldo-sh58x-sh59x-analisis", "respaldo shad sh58x d0ri80 opiniones", "Respaldo Shad D0RI80 para SH58X y SH59X: Análisis e Instalación", ["Shad D0RI80", "Shad D0RI47", "Givi E172"]],
  ["mochilas-perneras-organizacion", "single-product", "givi-t512-t484b-bolsa-interior-maleta-analisis", "givi t512 bolsa interior opiniones", "Givi T512 y T484B Bolsas Interiores: Análisis para Outback y Trekker", ["Givi T512", "Givi T484B", "Shad X0IB10"]],
  ["mochilas-perneras-organizacion", "single-product", "rockbros-pernera-muslera-moto-impermeable-analisis", "rockbros pernera moto opiniones", "Rockbros Pernera Impermeable Rígida para Moto: Análisis Económico", ["Rockbros Pernera Moto", "Givi EA139", "Shad SL05"]],
  ["mochilas-perneras-organizacion", "product-type", "perneras-musleras-impermeables-moto", "mejores perneras moto impermeables", "Mejores Perneras y Musleras Impermeables para Moto en Amazon", ["Givi EA139", "Givi ST608B", "Alpinestars Access Thigh Bag", "Rockbros Pernera Moto"]],
  ["mochilas-perneras-organizacion", "product-type", "mochilas-portacasco-impermeables-moto", "mochila moto llevar casco", "Mejores Mochilas para Moto con Red o Compartimento Portacasco", ["Alpinestars City Hunter", "Rhinowalk Mochila Portacasco", "Kemimoto Mochila Casco", "Ogio Mach 5"]],
  ["mochilas-perneras-organizacion", "product-type", "respaldos-acolchados-pasajero-baul-moto", "mejores respaldos baul moto pasajero", "Mejores Respaldos Acolchados para Baúl de Moto (Givi y SHAD)", ["Shad D0RI80", "Givi E172", "Givi E131S", "Shad D0RI47"]],
  ["mochilas-perneras-organizacion", "product-type", "organizadores-tapa-maleta-aluminio-moto", "organizador tapa maleta aluminio moto", "Mejores Organizadores y Redes de Tapa para Maletas de Aluminio", ["SW-Motech TRAX Lid Net", "Givi E168 Red Elástica", "Kemimoto Organizador Tapa Aluminio"]],
  ["mochilas-perneras-organizacion", "product-type", "cubos-compresion-bolsas-estancas-interiores-moto", "bolsas compresion ropa viaje moto", "Mejores Cubos de Compresión y Bolsas Estancas para Empacar en Moto", ["Sea to Summit Ultra-Sil Dry Sack", "Gonex Cubos Compresión", "Lomo Dry Bag Interior"]],
  ["mochilas-perneras-organizacion", "brand", "mejores-mochilas-perneras-ogio-moto", "mochilas ogio moto opiniones", "Mochilas OGIO para Moto: Comparativa No Drag Mach 1, Mach 3 y Mach 5", ["OGIO No Drag Mach 5", "OGIO No Drag Mach 3", "OGIO Tail Bag"]],
  ["mochilas-perneras-organizacion", "brand", "mejores-mochilas-perneras-dainese-alpinestars", "mochilas y perneras dainese alpinestars", "Mochilas y Perneras Dainese y Alpinestars para Moto en Amazon", ["Alpinestars City Hunter", "Dainese D-Mach", "Alpinestars Access Thigh Bag", "Dainese Explorer WP"]],
  ["mochilas-perneras-organizacion", "brand", "accesorios-equipaje-kemimoto-moto-amazon", "alforjas y accesorios kemimoto moto", "Equipaje Kemimoto para Moto en Amazon: Alforjas, Tail Bags y Liners", ["Kemimoto Alforjas Cuero PU", "Kemimoto Tail Bag EVA 30L", "Kemimoto Bolsas Interiores GS", "Kemimoto PVC 50L"]],
  ["mochilas-perneras-organizacion", "vs-comparison", "ogio-no-drag-mach-5-vs-kriega-r20", "ogio mach 5 vs kriega r20", "OGIO No Drag Mach 5 vs Kriega R20: Rígida Aero frente a Arnés Quadloc", ["OGIO No Drag Mach 5", "Kriega R20"]],
  ["mochilas-perneras-organizacion", "vs-comparison", "rhinowalk-vs-kemimoto-alforjas-moto", "rhinowalk vs kemimoto alforjas", "Rhinowalk vs Kemimoto: ¿Qué Marca de Equipaje en Amazon Conviene Más?", ["Rhinowalk MT1448 48L", "Kemimoto Alforjas PVC 50L"]],

  // ==================== CLUSTER 8: equipaje-por-moto-rutas (23 tx) ====================
  ["equipaje-por-moto-rutas", "top-ranking", "mejores-kits-equipaje-viajar-en-moto", "mejor equipaje para viajar en moto", "Mejores Kits Completos de Equipaje para Viajar en Moto en Amazon", ["Givi Outback EVO 58 + GRT720", "Shad SH58X + SH36", "SW-Motech TRAX ADV Kit", "Rhinowalk 48L + Rulo 40L"]],
  ["equipaje-por-moto-rutas", "top-ranking", "mejores-accesorios-imprescindibles-mototurismo", "accesorios imprescindibles viajar en moto", "Mejores Accesorios de Equipaje Imprescindibles para Mototurismo", ["ROK Straps Heavy Duty", "Givi EA115BK 40L", "Kemimoto Bolsas Interiores", "Abus Combiflex", "Givi EA139 Pernera"]],
  ["equipaje-por-moto-rutas", "product-type", "mejores-maletas-alforjas-bmw-r1250gs-r1300gs", "maletas y baul bmw r1250gs r1300gs", "Mejores Maletas, Baúles y Alforjas para BMW R 1250 GS y R 1300 GS", ["Givi Trekker Outback EVO 58", "SW-Motech TRAX ADV", "Givi GRT720 Canyon", "Kemimoto Bolsas Interiores GS"]],
  ["equipaje-por-moto-rutas", "product-type", "mejores-alforjas-maletas-yamaha-tenere-700", "alforjas y maletas yamaha tenere 700", "Mejores Alforjas Rackless y Maletas para Yamaha Ténéré 700", ["Kriega OS-Base Ténéré 700", "Givi GRT720 Canyon", "Rhinowalk 48L", "Givi XS308 Tanklock"]],
  ["equipaje-por-moto-rutas", "product-type", "mejores-maletas-baul-honda-africa-twin-1100", "maletas honda africa twin 1100", "Mejores Maletas de Aluminio y Alforjas para Honda Africa Twin 1100", ["Givi Trekker Outback EVO", "SW-Motech TRAX ADV", "Shad Terra TR55", "Givi XS308 Tanklock"]],
  ["equipaje-por-moto-rutas", "product-type", "mejores-maletas-baul-honda-transalp-750", "maletas y baul honda transalp 750", "Mejores Maletas, Baúles y Alforjas para Honda XL750 Transalp", ["Shad Terra TR48", "Givi GRT720 Canyon", "SW-Motech DUSC L", "Shad TR15CL"]],
  ["equipaje-por-moto-rutas", "product-type", "mejores-maletas-baul-honda-cb500x-nx500", "maletas y baul honda cb500x nx500", "Mejores Maletas Laterales y Baúles para Honda CB500X y NX500", ["Shad SH58X Expandable", "Shad SH36 3P", "Givi E22N", "Givi ST611 Tanklock"]],
  ["equipaje-por-moto-rutas", "product-type", "mejores-maletas-baul-suzuki-vstrom-650-800", "maletas suzuki v strom 650 800", "Mejores Maletas, Baúles y Alforjas para Suzuki V-Strom 650 y 800DE", ["Shad SH58X", "Shad SH36", "Givi Trekker Outback EVO", "Givi GRT720 Canyon"]],
  ["equipaje-por-moto-rutas", "product-type", "mejores-alforjas-maletas-royal-enfield-himalayan", "alforjas royal enfield himalayan 411 450", "Mejores Alforjas y Baúles para Royal Enfield Himalayan 411 y 450", ["Rhinowalk MT1448 48L", "Givi E43NTL Mulebox", "Rhinowalk Crash Bar 8L", "Givi Trekker Outback 42"]],
  ["equipaje-por-moto-rutas", "product-type", "mejores-maletas-baul-kawasaki-versys-650", "maletas kawasaki versys 650", "Mejores Maletas Laterales y Baúles para Kawasaki Versys 650", ["Shad SH58X Expandable", "Shad SH36 3P", "Givi V37 Monokey Side", "Givi XS308 Tanklock"]],
  ["equipaje-por-moto-rutas", "product-type", "mejores-maletas-baul-yamaha-tracer-7-9", "maletas yamaha tracer 7 9", "Mejores Maletas y Baúles para Yamaha Tracer 7 y Tracer 9 GT", ["Shad SH58X", "Shad SH36 3P", "Givi V58 Maxia 5", "Shad E09CL Click System"]],
  ["equipaje-por-moto-rutas", "product-type", "mejores-alforjas-honda-rebel-500-custom", "alforjas honda rebel 500", "Mejores Alforjas y Bolsas de Respaldo para Honda CMX500 Rebel", ["Kemimoto Alforjas Cuero PU", "SW-Motech Legend Gear LC2/LC1", "Shad SR38", "Kemimoto Sissy Bar"]],
  ["equipaje-por-moto-rutas", "product-type", "mejores-alforjas-maletas-cfmoto-450mt-800mt", "alforjas cfmoto 450mt 800mt", "Mejores Alforjas Impermeables y Baúles para CFMoto 450MT y 800MT", ["Rhinowalk 48L", "Kriega US-20 Drypack", "Shad Terra TR40", "Givi Outback EVO 58"]],
  ["equipaje-por-moto-rutas", "product-type", "mejores-alforjas-maletas-ktm-390-890-adventure", "alforjas ktm 390 890 adventure", "Mejores Alforjas y Maletas para KTM 390, 790 y 890 Adventure", ["Givi GRT720 Canyon", "Rhinowalk 48L", "Kriega OS-Base", "SW-Motech PRO Enduro WP"]],
  ["equipaje-por-moto-rutas", "product-type", "mejores-maletas-baul-benelli-trk-502x-702x", "maletas benelli trk 502x 702x", "Mejores Maletas, Baúles y Bolsas para Benelli TRK 502X y 702X", ["Shad SH58X", "Givi Outback EVO 58", "Shad SH36", "Rhinowalk Crash Bar 8L"]],
  ["equipaje-por-moto-rutas", "product-type", "mejores-alforjas-yamaha-mt07-kawasaki-z900", "alforjas yamaha mt07 kawasaki z900", "Mejores Alforjas y Bolsas de Sillín para Yamaha MT-07 y Kawasaki Z900", ["SW-Motech PRO Blaze H", "Kriega US-20 Drypack", "Kemimoto Tail Bag EVA 30L", "SW-Motech PRO Micro"]],
  ["equipaje-por-moto-rutas", "brand", "equipaje-accesorios-rockbros-moto-amazon", "equipaje moto rockbros opiniones", "Equipaje Rockbros para Moto en Amazon: Alforjas 62L, Tank Bag y Pernera", ["Rockbros Alforjas 62L", "Rockbros Bolsa Depósito EVA", "Rockbros Pernera Moto"]],
  ["equipaje-por-moto-rutas", "brand", "equipaje-moto-touratech-puig-alternativas", "equipaje moto touratech y puig", "Equipaje Touratech y Puig para Moto: Modelos Clave y Alternativas", ["Touratech Extreme Edition", "Puig Alforjas Semi-Rígidas", "SW-Motech TRAX ADV"]],
  ["equipaje-por-moto-rutas", "vs-comparison", "givi-v58-maxia-5-vs-shad-sh58x", "givi v58 maxia 5 vs shad sh58x", "Givi V58 Maxia 5 vs Shad SH58X Expandable: Gran Capacidad a Examen", ["Givi V58 Maxia 5", "Shad SH58X Expandable"]],
  ["equipaje-por-moto-rutas", "vs-comparison", "sw-motech-pro-blaze-vs-shad-e48sr", "sw motech pro blaze vs shad e48sr", "SW-Motech PRO Blaze vs Shad E48SR: Alforjas para Naked y Deportiva", ["SW-Motech PRO Blaze H", "Shad E48SR"]],
  ["equipaje-por-moto-rutas", "vs-comparison", "sw-motech-legend-gear-lc2-vs-givi-corium-crm102", "legend gear lc2 vs givi corium crm102", "SW-Motech Legend Gear LC2 vs Givi Corium CRM102: Alforjas Retro", ["SW-Motech Legend Gear LC2", "Givi Corium CRM102"]],
  ["equipaje-por-moto-rutas", "vs-comparison", "nelson-rigg-hurricane-vs-kriega-os-18", "nelson rigg hurricane vs kriega os 18", "Nelson-Rigg Hurricane vs Kriega OS-18: Duelo de Alforjas Off-Road", ["Nelson-Rigg Hurricane SE-4050", "Kriega OS-18"]],
  ["equipaje-por-moto-rutas", "vs-comparison", "rhinowalk-vs-rockbros-alforjas-moto", "rhinowalk vs rockbros alforjas moto", "Rhinowalk vs Rockbros: Comparativa de Alforjas Impermeables PVC", ["Rhinowalk MT1448 48L", "Rockbros Alforjas 62L"]],
];

// 180 Informational articles (Google Trends driven, 100% distinct intent, zero overlap with transactional keywords)
// Cluster distribution of informational (180 total): 22, 22, 22, 23, 23, 23, 23, 22 -> so each cluster has EXACTLY 45 articles total!
const INFO_ITEMS = [
  // ==================== CLUSTER 1: alforjas-blandas-impermeables (22 info) ====================
  ["alforjas-blandas-impermeables", "alforjas-blandas-vs-maletas-rigidas-moto", "alforjas blandas vs maletas rigidas moto", "Alforjas Blandas vs Maletas Rígidas en Moto: Ventajas, Seguridad y Uso Real", ["Givi GRT720 Canyon", "Givi Trekker Outback EVO"]],
  ["alforjas-blandas-impermeables", "como-colocar-alforjas-universales-moto-sin-soportes", "como poner alforjas en moto sin soportes", "Cómo Colocar Alforjas Universales sin Soportes sin Dañar la Moto", ["Rhinowalk MT1448 48L", "ROK Straps Heavy Duty"]],
  ["alforjas-blandas-impermeables", "como-evitar-que-alforjas-quemen-con-escape-alto", "como evitar quemar alforjas con escape moto", "Cómo Evitar que las Alforjas se Quemen con un Escape Alto", ["Giant Loop Hot Springs Heat Shield", "Rhinowalk MT1448 48L"]],
  ["alforjas-blandas-impermeables", "como-evitar-que-alforjas-rocen-rueda-trasera", "como evitar alforjas rocen rueda moto", "Cómo Evitar que las Alforjas Rocen la Rueda Trasera o el Basculante", ["SW-Motech PRO Blaze H", "Shad Side Bag Holder"]],
  ["alforjas-blandas-impermeables", "que-es-sistema-equipaje-rackless-moto-ventajas", "que es equipaje rackless moto", "Qué Es el Equipaje Rackless para Moto Trail y Cuándo Compensa", ["Kriega OS-Base", "Givi GRT721 Canyon-Base"]],
  ["alforjas-blandas-impermeables", "pvc-tarpaulin-500d-vs-tpu-cordura-hypalon-alforjas", "pvc 500d vs tpu cordura hypalon alforjas", "PVC Tarpaulin 500D vs TPU, Cordura 1000D e Hypalon en Alforjas", ["Kriega OS-18", "Rhinowalk MT1448 48L"]],
  ["alforjas-blandas-impermeables", "cierre-roll-top-ipx6-vs-cremalleras-funda-lluvia", "cierre roll top vs funda lluvia alforjas", "Cierre Roll-Top IPX6 vs Cremalleras con Funda Exterior bajo Tormenta", ["Givi GRT720 Canyon", "Shad E48"]],
  ["alforjas-blandas-impermeables", "como-reparar-rasgon-pinchazo-alforja-pvc-tpu-ruta", "como reparar alforja pvc tpu rota", "Cómo Reparar en Ruta un Rasgón o Pinchazo en una Alforja de PVC o TPU", ["Rhinowalk MT1448 48L", "Tear-Aid Parche TPU"]],
  ["alforjas-blandas-impermeables", "como-limpiar-nutrir-alforjas-cuero-moto-custom", "como limpiar y cuidar alforjas cuero moto", "Cómo Limpiar, Hidratar e Impermeabilizar Alforjas de Cuero sin Deformarlas", ["Kemimoto Alforjas Cuero PU", "SW-Motech Legend Gear LC2"]],
  ["alforjas-blandas-impermeables", "como-encerar-mantener-alforjas-lona-vintage", "como encerar alforjas lona encerada moto", "Cómo Limpiar y Re-Encerar Alforjas de Lona Encerada Retro y Scrambler", ["SW-Motech Legend Gear LC2", "Givi Corium CRM102"]],
  ["alforjas-blandas-impermeables", "alforjas-bajo-asiento-vs-encima-asiento-pasajero", "correas alforjas debajo o encima asiento moto", "Correas de Alforjas: ¿Mejor por Debajo o por Encima del Asiento?", ["Givi EA100C", "Shad E48"]],
  ["alforjas-blandas-impermeables", "seguridad-antirrobo-viajar-con-alforjas-blandas", "seguridad antirrobo alforjas blandas moto", "Seguridad Antirrobo con Alforjas Blandas: Cómo Proteger tu Equipaje en Paradas", ["Abus Combiflex", "Shad Terra TR40"]],
  ["alforjas-blandas-impermeables", "efecto-trampa-tobillos-maletas-rigidas-vs-alforjas-offroad", "peligro maletas rigidas caida off road", "El Efecto Trampa en Off-Road: Por Qué las Alforjas Salvan Tobillos", ["Givi GRT720 Canyon", "Kriega OS-Base"]],
  ["alforjas-blandas-impermeables", "como-equilibrar-volumen-alforjas-blandas-sin-que-cuelguen", "como llenar alforjas blandas equilibradas", "Cómo Empacar Alforjas Blandas para que Mantengan Forma y Equilibrio", ["Rhinowalk MT1448 48L", "Shad Terra TR40"]],
  ["alforjas-blandas-impermeables", "alforjas-con-pasajero-como-no-molestar-estriberas", "alforjas moto con pasajero estriberas", "Alforjas y Pasajero en Moto: Cómo Evitar Golpear las Estriberas y Piernas", ["Shad E48SR", "SW-Motech PRO Blaze H"]],
  ["alforjas-blandas-impermeables", "sistema-molle-alforjas-moto-como-usar-seguridad", "que es sistema molle equipaje moto", "Sistema MOLLE en Alforjas de Moto: Qué Es y Qué Accesorios Acoplar", ["Shad Terra TR40", "Rhinowalk Crash Bar 8L"]],
  ["alforjas-blandas-impermeables", "proteccion-pintura-colin-alforjas-correas-paso-a-paso", "como proteger pintura moto alforjas", "Cómo Proteger la Pintura del Colín Antes de Instalar Alforjas de Correas", ["3M Scotchgard PPF Moto", "Givi EA100C"]],
  ["alforjas-blandas-impermeables", "por-que-vuelan-fundas-lluvia-alforjas-autovia", "funda lluvia alforjas vuela autovia", "Por Qué se Vuelan las Fundas de Lluvia a 120 km/h y Cómo Solucionarlo", ["Givi EA100C", "Sea to Summit Ultra-Sil Dry Sack"]],
  ["alforjas-blandas-impermeables", "cuanto-peso-soportan-alforjas-textiles-correas", "peso maximo alforjas blandas moto", "Cuánto Peso Soportan Realmente las Alforjas Blandas sin Rasgar Costuras", ["Nelson-Rigg Hurricane SE-4050", "Rhinowalk MT1448 48L"]],
  ["alforjas-blandas-impermeables", "alforjas-simetricas-vs-asimetricas-moto-escape-unico", "alforjas asimetricas escape unico moto", "Alforjas Simétricas vs Asimétricas en Motos con Escape Lateral Único", ["SW-Motech Legend Gear LC2", "Givi GRT720 Canyon"]],
  ["alforjas-blandas-impermeables", "como-secar-guardar-alforjas-impermeables-evitar-moho", "como guardar alforjas impermeables evitar moho", "Cómo Secar y Almacenar Alforjas Estancas Tras Lluvia para Evitar Moho", ["Rhinowalk MT1448 48L", "Oxford Aqua T-50"]],
  ["alforjas-blandas-impermeables", "viajar-en-moto-custom-con-alforjas-amortiguadores-intermitentes", "instalar alforjas custom intermitentes amortiguadores", "Cómo Instalar Alforjas en una Moto Custom sin Chocar con Intermitentes", ["Kemimoto Alforjas Cuero PU", "SW-Motech Legend Gear LC2"]],

  // ==================== CLUSTER 2: maletas-laterales-rigidas (22 info) ====================
  ["maletas-laterales-rigidas", "aluminio-anodizado-vs-aluminio-natural-maletas-moto", "aluminio anodizado vs natural maletas moto", "Aluminio Anodizado vs Aluminio Natural en Maletas: Residuo Gris y Cuidado", ["SW-Motech TRAX ADV", "Givi Trekker Outback EVO"]],
  ["maletas-laterales-rigidas", "maletas-aluminio-vs-abs-polipropileno-moto", "maletas aluminio vs plastico abs moto", "Maletas de Aluminio vs Plástico ABS en Moto: Resistencia, Peso y Precio", ["Shad SH36", "SW-Motech DUSC L"]],
  ["maletas-laterales-rigidas", "como-enderezar-sellar-maleta-aluminio-abollada-caida", "como enderezar maleta aluminio moto abollada", "Cómo Enderezar y Sellar una Maleta de Aluminio Abollada Tras una Caída", ["Givi Trekker Outback EVO", "SW-Motech TRAX ADV"]],
  ["maletas-laterales-rigidas", "como-limpiar-maletas-aluminio-moto-sin-manchas", "como limpiar maletas aluminio moto manchas", "Cómo Limpiar Maletas de Aluminio sin Dejar Manchas Blancas de Jabón", ["Givi Trekker Outback EVO", "Shad Terra TR47"]],
  ["maletas-laterales-rigidas", "anchura-total-moto-maletas-laterales-filtrar-trafico", "anchura maletas laterales moto trafico", "Anchura Total con Maletas Laterales: Trucos para Calcular Espacios en Tráfico", ["Givi E22N", "Shad SH23"]],
  ["maletas-laterales-rigidas", "conducir-viento-lateral-maletas-moto-efecto-vela", "conducir viento lateral maletas moto", "Conducción con Viento Lateral Racheado y Maletas Rígidas: Técnica Segura", ["Shad SH36", "Givi V37 Monokey Side"]],
  ["maletas-laterales-rigidas", "apertura-superior-top-loading-vs-apertura-lateral-maletas", "apertura superior vs lateral maletas moto", "Apertura Superior vs Apertura Lateral en Maletas de Moto: Qué Es Más Cómodo", ["Givi Trekker Outback EVO", "Shad SH36"]],
  ["maletas-laterales-rigidas", "maletas-asimetricas-37l-45l-por-que-distinto-tamano", "por que maletas moto distinto tamano 37 45", "Por Qué las Maletas Trail Suelen Ser Asimétricas (37L + 45L o 48L)", ["SW-Motech TRAX ADV", "Givi Trekker Outback EVO"]],
  ["maletas-laterales-rigidas", "cuanto-aumenta-consumo-gasolina-maletas-laterales", "cuanto consume moto con maletas laterales", "Cuánto Aumenta el Consumo de Gasolina y Cae la Aerodinámica con Maletas", ["Shad SH23", "Shad SH36"]],
  ["maletas-laterales-rigidas", "como-cambiar-junta-estanqueidad-epdm-maleta-moto", "cambiar goma estanqueidad maleta moto", "Cómo Revisar y Cambiar la Junta EPDM Cuando Entra Agua en tu Maleta", ["Givi Trekker Outback EVO", "Shad Terra TR47"]],
  ["maletas-laterales-rigidas", "es-legal-circular-con-una-sola-maleta-lateral-moto", "circular con una sola maleta lateral moto", "¿Se Puede Viajar con una Sola Maleta Lateral en Moto? Estabilidad y Ley", ["SW-Motech Legend Gear LC2", "Givi E22N"]],
  ["maletas-laterales-rigidas", "temperatura-interior-maletas-negras-vs-plateadas-sol", "maletas aluminio negras vs plata calor sol", "Maletas Negras vs Plateadas al Sol: Temperatura Real Interior en Verano", ["Givi Trekker Outback EVO", "SW-Motech TRAX ADV"]],
  ["maletas-laterales-rigidas", "como-usar-maletas-aluminio-mesa-silla-camping", "usar maletas aluminio moto mesa camping", "Cómo Usar Maletas de Aluminio como Mesa o Asiento en Ruta sin Dañar Tapas", ["Givi Trekker Outback EVO", "SW-Motech TRAX ADV"]],
  ["maletas-laterales-rigidas", "vinilos-reflectantes-maletas-laterales-visibilidad-nocturna", "pegatinas reflectantes maletas moto legal", "Pegatinas Reflectantes en Maletas Laterales: Colores Legales y Visibilidad", ["Givi Trekker Outback EVO", "Shad Terra TR47"]],
  ["maletas-laterales-rigidas", "diferencia-grosor-aluminio-1-5mm-vs-2mm-maletas", "grosor aluminio maletas moto 1.5mm vs 2mm", "Aluminio de 1.5 mm vs 2 mm en Maletas de Moto: Rigidez vs Peso Real", ["SW-Motech TRAX ADV", "Givi Trekker Outback EVO"]],
  ["maletas-laterales-rigidas", "como-evitar-vibraciones-ruido-metalico-maletas-laterales", "quitar holgura ruido maletas laterales moto", "Cómo Eliminar el Ruido Metálico y la Holgura en Maletas Laterales", ["Givi Trekker Outback EVO", "Shad SH36"]],
  ["maletas-laterales-rigidas", "cuando-conviene-alquilar-vs-comprar-maletas-rigidas", "alquilar o comprar maletas moto viaje", "Comprar vs Alquilar Maletas Rígidas para un Solo Viaje Largo al Año", ["Rhinowalk MT1448 48L", "Shad SH36"]],
  ["maletas-laterales-rigidas", "como-lubricar-cerraduras-bombines-maletas-moto", "como lubricar cerraduras maletas moto", "Cómo Lubricar Cerraduras y Bombines de Maletas (Grafito vs Aceite)", ["Givi SL103", "Shad Terra TR47"]],
  ["maletas-laterales-rigidas", "que-hacer-si-pierdes-llave-maleta-givi-shad", "perdi llave baul maleta givi shad solucion", "Qué Hacer si Pierdes la Llave de tu Baúl o Maleta Givi o SHAD", ["Givi SL102", "Shad SH36"]],
  ["maletas-laterales-rigidas", "como-guardar-maletas-moto-garaje-soportes-pared", "como guardar maletas moto en garaje", "Cómo Almacenar Maletas Rígidas en Casa o Garaje sin Rayarlas", ["Givi Trekker Outback EVO", "Shad SH36"]],
  ["maletas-laterales-rigidas", "maletas-laterales-plastico-abs-cuidado-rayos-uv", "restaurar plastico maletas moto sol uv", "Cómo Proteger y Restaurar Maletas de Plástico ABS Quemadas por el Sol", ["Shad SH36", "Givi V37 Monokey Side"]],
  ["maletas-laterales-rigidas", "viajar-solo-maletas-laterales-sin-baul-trasero", "viajar en moto sin baul solo maletas laterales", "Viajar Solo con Maletas Laterales sin Baúl Trasero: Ventajas Dinámicas", ["Shad SH36", "Givi E22N"]],

  // ==================== CLUSTER 3: baules-top-case-traseros (22 info) ====================
  ["baules-top-case-traseros", "que-tamano-baul-moto-necesito-litros-cascos", "que tamano baul moto necesito litros", "Qué Tamaño de Baúl de Moto Necesito (32L, 42L, 48L o 58L) Según tu Casco", ["Shad SH58X Expandable", "Givi B32N Bold"]],
  ["baules-top-case-traseros", "caben-dos-cascos-modulares-xl-baul-48l-vs-58l", "caben dos cascos modulares baul 48l 58l", "¿Caben Dos Cascos Modulares o Trail con Visera en un Baúl de 48L vs 58L?", ["Shad SH58X Expandable", "Givi Trekker Outback EVO 58"]],
  ["baules-top-case-traseros", "por-que-tiembla-manillar-shimmy-con-baul-trasero", "por que vibra manillar con baul moto shimmy", "Por Qué Tiembla el Manillar (Shimmy) al Poner un Baúl y Cómo Eliminarlo", ["Shad SH58X Expandable", "Givi V47NNT"]],
  ["baules-top-case-traseros", "por-que-parrilla-monolock-dice-maximo-3kg", "peso maximo baul moto 3 kg monolock", "Por Qué tu Baúl de 45 Litros Dice Máximo 3 kg y Qué Pasa si lo Superas", ["Givi B45+", "Givi M8A Aluminio"]],
  ["baules-top-case-traseros", "velocidad-maxima-recomendada-baul-trasero-moto", "velocidad maxima legal baul moto", "Velocidad Máxima Recomendada con Baúl Trasero y Turbulencias en Autovía", ["Shad SH58X Expandable", "Givi V58 Maxia 5"]],
  ["baules-top-case-traseros", "como-quitar-holgura-vibracion-baul-parrilla-gomas", "baul moto tiene holgura vibra solucion", "Cómo Quitar la Holgura y el Golpeteo del Baúl Cambiando Gomas Silentblock", ["Givi M5 Monokey", "Givi E251"]],
  ["baules-top-case-traseros", "luz-freno-led-en-baul-trasero-es-legal-itv", "luz freno en baul moto legal itv", "Luz de Freno Auxiliar en el Baúl de Moto: ¿Pasa la ITV en España?", ["Shad SH58X Expandable", "Givi V47NNT"]],
  ["baules-top-case-traseros", "como-instalar-respaldo-baul-moto-sin-filtraciones", "como instalar respaldo baul moto sin agua", "Cómo Instalar un Respaldo en tu Baúl Taladrando sin Filtraciones de Agua", ["Shad D0RI80", "Givi E172"]],
  ["baules-top-case-traseros", "es-seguro-dejar-casco-dentro-baul-moto-calle", "es seguro dejar casco en baul moto", "¿Es Seguro Dejar el Casco y la Chaqueta en el Baúl Aparcado en Ciudad?", ["Givi Trekker Outback EVO 58", "Abus Combiflex"]],
  ["baules-top-case-traseros", "como-forrar-interior-baul-evitar-rayar-casco", "forrar interior baul moto proteger casco", "Cómo Forrar el Interior del Baúl con Goma EVA para No Rayar el Casco", ["Givi Trekker Outback EVO 58", "Shad Terra TR55"]],
  ["baules-top-case-traseros", "baul-trasero-vs-bolsa-sillin-diferencias-conduccion", "baul trasero vs bolsa sillin moto", "Baúl Trasero Rígido vs Bolsa de Sillín: Aerodinámica, Peso y Practicidad", ["Shad SH58X Expandable", "Kriega US-20 Drypack"]],
  ["baules-top-case-traseros", "como-abrir-baul-givi-shad-cerradura-atascada", "cerradura baul moto atascada no abre", "Cerradura del Baúl Atascada o Dura: Cómo Liberarla sin Romper la Llave", ["Givi V47NNT", "Shad SH45"]],
  ["baules-top-case-traseros", "posicion-correcta-parrilla-baul-espacio-pasajero", "ajustar distancia baul moto pasajero", "Cómo Ajustar la Posición de la Parrilla del Baúl para No Agobiar al Pasajero", ["Shad D0RI80", "Givi E251"]],
  ["baules-top-case-traseros", "baul-moto-en-scooter-125-afecta-estabilidad", "baul en scooter 125 afecta estabilidad", "Cómo Afecta un Baúl Grande a la Estabilidad y Dirección de un Scooter 125cc", ["Givi B32N Bold", "Shad SH34"]],
  ["baules-top-case-traseros", "mantenimiento-bisagras-tapa-baul-expandible", "mantenimiento baul expandible shad sh58x", "Mantenimiento del Mecanismo de Expansión y Bisagras en Baúles Extensibles", ["Shad SH58X Expandable", "Shad SH59X Expandable"]],
  ["baules-top-case-traseros", "como-evitar-que-baul-salte-baches-pistas", "baul moto salta en baches pistas off road", "Cómo Evitar que el Baúl se Suelte o Raje el Subchasis en Pistas Bacheadas", ["Givi Trekker Outback EVO 42", "Kriega US-20 Drypack"]],
  ["baules-top-case-traseros", "amarrar-carga-encima-tapa-baul-limites-peso", "llevar equipaje encima del baul moto", "Llevar Saco o Esterilla Encima de la Tapa del Baúl: Límites y Amarre", ["Givi S150", "ROK Straps 12-42\""]],
  ["baules-top-case-traseros", "diferencia-cerradura-security-lock-vs-estandar", "cerradura security lock givi ventajas", "Cerradura Estándar vs Security Lock de Givi y Terra Lock de SHAD", ["Givi SL102", "Shad Terra TR55"]],
  ["baules-top-case-traseros", "que-llevar-siempre-fijo-dentro-baul-ciudad", "que llevar siempre en baul moto ciudad", "Kit Diario de Supervivencia: Qué Llevar Siempre en el Baúl Urbano", ["Givi B32N Bold", "Shad SH40 Cargo"]],
  ["baules-top-case-traseros", "baul-aluminio-vs-baul-plastico-uso-diario", "baul aluminio vs plastico uso diario", "Baúl de Aluminio vs Polipropileno en Uso Diario y Viajes de Fin de Semana", ["Givi Trekker Outback EVO 58", "Shad SH58X Expandable"]],
  ["baules-top-case-traseros", "como-pintar-personalizar-tapa-baul-moto", "personalizar cambiar tapa color baul moto", "Cómo Cambiar o Personalizar las Sobretapas de Color de tu Baúl", ["Shad SH58X Expandable", "Givi V47NNT"]],
  ["baules-top-case-traseros", "puedo-usar-baul-monokey-en-parrilla-monolock", "usar baul monokey en parrilla monolock", "¿Se Puede Montar un Baúl Monokey en una Parrilla Monolock o Viceversa?", ["Givi E251", "Givi M5 Monokey"]],

  // ==================== CLUSTER 4: bolsas-sobredeposito-tank-bag (23 info) ====================
  ["bolsas-sobredeposito-tank-bag", "como-elegir-aro-anillo-tanklock-click-system-moto", "como saber que aro tanklock lleva mi moto", "Cómo Saber Qué Aro Metálico Tanklock, Click System o PRO Lleva tu Moto", ["Givi XS308 Tanklock", "Shad E09CL Click System"]],
  ["bolsas-sobredeposito-tank-bag", "imanes-bolsa-sobredeposito-rayan-pintura-tarjetas", "imanes bolsa deposito rayan moto tarjetas", "Imanes en Bolsas Sobredepósito: ¿Rayan la Pintura o Desmagnetizan Tarjetas?", ["Givi EA106B", "SW-Motech Legend Gear LT1"]],
  ["bolsas-sobredeposito-tank-bag", "bolsa-sobredeposito-toca-manillar-claxon-al-girar", "bolsa deposito toca manillar claxon solucion", "Cómo Evitar que la Bolsa Sobredepósito Pulse el Claxon o Limite el Giro", ["SW-Motech PRO Micro", "Givi ST611 Tanklock"]],
  ["bolsas-sobredeposito-tank-bag", "que-llevar-en-bolsa-sobredeposito-viaje-moto", "que llevar bolsa sobredeposito viaje moto", "Qué Llevar en la Bolsa Sobredepósito: Peajes, Documentación y Electrónica", ["Givi XS308 Tanklock", "Shad TR15CL Click System"]],
  ["bolsas-sobredeposito-tank-bag", "cargar-movil-powerbank-dentro-bolsa-sobredeposito", "cargar movil en bolsa sobredeposito moto", "Cómo Pasar Cable USB y Cargar Móvil o Intercom en la Bolsa Sobredepósito", ["SW-Motech PRO Daypack", "Givi ST611 Tanklock"]],
  ["bolsas-sobredeposito-tank-bag", "movil-sobrecalentamiento-funda-transparente-tank-bag", "movil se calienta funda transparente bolsa moto", "Por Qué se Sobrecalienta el Móvil Bajo el Plástico de la Bolsa de Depósito", ["Givi EA106B", "Shad E09CL Click System"]],
  ["bolsas-sobredeposito-tank-bag", "repostar-gasolina-con-bolsa-sobredeposito-trucos", "repostar gasolina bolsa deposito moto", "Cómo Repostar Gasolina en Segundos sin Desmontar Correas de Depósito", ["Shad E09CL Click System", "SW-Motech PRO Daypack"]],
  ["bolsas-sobredeposito-tank-bag", "cuanto-peso-poner-bolsa-sobredeposito-conduccion", "peso maximo bolsa sobredeposito moto", "Cuánto Peso Conviene Poner en la Bolsa Sobredepósito para Ganar Aplomo", ["Givi XS308 Tanklock", "SW-Motech PRO GS"]],
  ["bolsas-sobredeposito-tank-bag", "instalar-anillo-deposito-sin-perder-tornillos-tanque", "instalar aro tanklock tornillos deposito", "Guía Paso a Paso para Instalar el Aro del Depósito sin Que Caigan Tornillos", ["Givi ST611 Tanklock", "SW-Motech PRO Daypack"]],
  ["bolsas-sobredeposito-tank-bag", "bolsa-deposito-conduccion-de-pie-off-road-trail", "bolsa deposito molesta conducir pie trail", "Bolsa Sobredepósito en Conducción de Pie (Off-Road): Forma y Altura Ideal", ["Nelson-Rigg Trails End", "SW-Motech PRO Enduro WP"]],
  ["bolsas-sobredeposito-tank-bag", "como-instalar-bolsa-tunel-scooter-sin-rayar", "como colocar bolsa tunel central scooter", "Cómo Sujetar una Bolsa de Túnel Central en Scooter sin Rayar Plásticos", ["Givi EA135", "Shad SC25"]],
  ["bolsas-sobredeposito-tank-bag", "bolsa-sobredeposito-tapa-cuadro-instrumentos-gps", "bolsa deposito tapa pantalla velocimetro", "Cómo Elegir la Altura de Bolsa Sobredepósito para No Tapar el Cuadro TFT", ["SW-Motech PRO Micro", "Shad E03CL Click System"]],
  ["bolsas-sobredeposito-tank-bag", "bolsa-deposito-correas-en-motos-sin-anillo-compatible", "como amarrar bolsa deposito con correas", "Cómo Amarrar Correctamente una Bolsa de Depósito con Correas Universales", ["Nelson-Rigg Trails End", "Rhinowalk Bolsa Depósito"]],
  ["bolsas-sobredeposito-tank-bag", "limpieza-imanes-virutas-metalicas-bolsa-deposito", "limpiar imanes bolsa sobredeposito virutas", "Por Qué Debes Limpiar las Virutas de los Imanes Antes de Cada Salida", ["Givi EA106B", "Oxford M15R"]],
  ["bolsas-sobredeposito-tank-bag", "proteger-llave-keyless-proximidad-bolsa-deposito", "llave keyless moto bolsa deposito imanes", "Llave Keyless de Proximidad e Imanes de Bolsa Sobredepósito: ¿Interfieren?", ["Shad E09CL Click System", "SW-Motech PRO Daypack"]],
  ["bolsas-sobredeposito-tank-bag", "bolsa-sobredeposito-como-bolsa-hombro-turismo", "usar bolsa deposito como bandolera turismo", "Ventajas de Llevar la Bolsa Sobredepósito como Bandolera al Bajar de la Moto", ["Givi ST611 Tanklock", "SW-Motech PRO Daypack"]],
  ["bolsas-sobredeposito-tank-bag", "impermeabilizar-bolsa-deposito-tormenta-funda", "impermeabilizar bolsa deposito lluvia fuerte", "Cómo Mantener Seca la Electrónica en tu Bolsa Sobredepósito bajo Diluvio", ["SW-Motech PRO Enduro WP", "Shad TR15CL Click System"]],
  ["bolsas-sobredeposito-tank-bag", "diferencia-tanklock-vs-tanklocked-cerradura", "diferencia givi tanklock y tanklocked", "Givi Tanklock vs TanklockED: Qué Aporta la Cerradura con Llave al Anillo", ["Givi ST611 Tanklock", "Givi XS308 Tanklock"]],
  ["bolsas-sobredeposito-tank-bag", "bolsa-deposito-falso-tanque-honda-nc750x-bmw", "bolsa deposito falso tanque moto nc750x", "Soluciones de Equipaje Delantero en Motos con Falso Depósito o Cofre", ["Givi EA115BK 40L", "Givi EA139"]],
  ["bolsas-sobredeposito-tank-bag", "como-llevar-camara-fotografica-bolsa-deposito", "llevar camara fotos bolsa deposito moto", "Cómo Proteger tu Cámara Mirrorless o Réflex Dentro de una Bolsa de Depósito", ["Givi XS308 Tanklock", "SW-Motech PRO GS"]],
  ["bolsas-sobredeposito-tank-bag", "que-capacidad-bolsa-deposito-elegir-5l-vs-15l-vs-20l", "capacidad ideal bolsa sobredeposito moto", "5L vs 12L vs 20L en Bolsa Sobredepósito: Qué Cabe Realmente en Cada Una", ["SW-Motech PRO Micro", "Givi XS308 Tanklock"]],
  ["bolsas-sobredeposito-tank-bag", "ajuste-guia-deslizante-sw-motech-pro-tank-ring", "ajustar riel bolsa deposito sw motech pro", "Cómo Regular el Riel Deslizante de una Bolsa SW-Motech PRO en tu Depósito", ["SW-Motech PRO Daypack", "SW-Motech PRO GS"]],
  ["bolsas-sobredeposito-tank-bag", "bolsa-tunel-scooter-vs-baul-trasero-reparto-peso", "bolsa tunel scooter vs baul estabilidad", "Bolsa de Túnel Central vs Baúl en Scooter: Impacto en el Centro de Gravedad", ["Shad SC25", "Givi EA135"]],

  // ==================== CLUSTER 5: bolsas-sillin-rulos-estancos (23 info) ====================
  ["bolsas-sillin-rulos-estancos", "como-amarrar-rulo-petate-asiento-moto-seguridad", "como amarrar rulo impermeable moto", "Cómo Amarrar un Rulo Impermeable al Sillín sin que Se Mueva a 120 km/h", ["Givi EA115BK 40L", "ROK Straps Heavy Duty"]],
  ["bolsas-sillin-rulos-estancos", "rulo-transversal-vs-longitudinal-asiento-moto", "colocar rulo moto transversal o longitudinal", "Rulo en Posición Transversal vs Longitudinal: Aerodinámica y Normativa", ["SW-Motech Drybag 350", "Oxford Aqua T-50"]],
  ["bolsas-sillin-rulos-estancos", "cuantas-vueltas-dar-cierre-roll-top-estanqueidad", "como cerrar bien bolsa estanca roll top", "Cómo Cerrar un Petate Roll-Top (Regla de las 3 Vueltas) para Estanqueidad IPX6", ["Givi EA115BK 40L", "Lomo Dry Bag 40L"]],
  ["bolsas-sillin-rulos-estancos", "como-apilar-bolsas-modulares-kriega-rhinowalk", "como unir bolsas modulares moto kriega", "Cómo Apilar y Combinar Bolsas de Sillín Modulares (20L + 10L + 10L)", ["Kriega US-20 Drypack", "Rhinowalk MT21610 20L"]],
  ["bolsas-sillin-rulos-estancos", "bolsa-sillin-sin-subchasis-largo-motos-deportivas", "poner bolsa trasera moto deportiva colin", "Cómo Instalar una Bolsa de Sillín en Motos Deportivas con Colín Afilado", ["Kriega US-20 Drypack", "Nelson-Rigg Commuter Lite"]],
  ["bolsas-sillin-rulos-estancos", "como-subir-bajar-moto-con-rulo-grande-detras", "como subir moto con rulo trasero alto", "Técnica Segura para Subir y Bajar de la Moto con un Petate Alto Atrás", ["Givi EA115BK 40L", "SW-Motech Drybag 600"]],
  ["bolsas-sillin-rulos-estancos", "que-llevar-en-bolsas-defensas-motor-crash-bars", "que llevar bolsas defensas motor moto", "Qué Llevar en las Bolsas de Defensas del Motor sin Afectar la Refrigeración", ["Rhinowalk Crash Bar 8L", "Kriega OS-6"]],
  ["bolsas-sillin-rulos-estancos", "bolsas-defensas-moto-protegen-caida-en-parado", "bolsas defensas moto protegen caida", "¿Protegen las Bolsas de Defensas ante Caídas en Parado o se Rompen?", ["Rhinowalk Crash Bar 8L", "Kriega OS-6"]],
  ["bolsas-sillin-rulos-estancos", "como-amarrar-tienda-campana-esterilla-sobre-rulo", "amarrar tienda campana moto", "Cómo Amarrar Tienda de Campaña y Esterilla Sobre el Rulo o las Maletas", ["ROK Straps 18-60\" Heavy Duty", "SW-Motech Drybag 600"]],
  ["bolsas-sillin-rulos-estancos", "valvula-purga-aire-bolsas-estancas-como-comprimir", "valvula aire bolsas estancas moto", "Válvula de Purga de Aire en Rulos Estancos: Cómo Reducir un 30% el Volumen", ["Rhinowalk Rulo 40L", "SW-Motech Drybag 350"]],
  ["bolsas-sillin-rulos-estancos", "rulo-40l-vs-60l-cual-es-limite-seguro-moto", "rulo moto 40l vs 60l cual elegir", "Petate de 40L vs 60L en Moto: Cuándo Sobresale Demasiado por los Lados", ["Givi EA115BK 40L", "Oxford Aqua T-50"]],
  ["bolsas-sillin-rulos-estancos", "cargar-bolsa-sillin-como-respaldo-lumbar-piloto", "usar bolsa sillin respaldo piloto moto", "Truco Motoviajero: Colocar la Bolsa de Sillín como Apoyo Lumbar en Ruta", ["Givi EA115BK 40L", "SW-Motech Drybag 350"]],
  ["bolsas-sillin-rulos-estancos", "como-anclar-lazos-subchasis-kriega-bajo-asiento", "instalar lazos subchasis kriega moto", "Cómo Instalar los Lazos de Subchasis Bajo el Asiento sin Pisar Cables", ["Kriega US-20 Drypack", "Kriega US-30 Drypack"]],
  ["bolsas-sillin-rulos-estancos", "bolsa-sillin-expandible-vs-rulo-cilindrico", "bolsa sillin expandible vs rulo estanco", "Bolsa de Sillín Estructurada vs Rulo Cilíndrico: Acceso Rápido vs Estanqueidad", ["Kemimoto Tail Bag EVA 30L", "Givi EA115BK 40L"]],
  ["bolsas-sillin-rulos-estancos", "como-organizar-rulo-estanco-sin-sacar-todo", "como organizar ropa dentro rulo moto", "Cómo Organizar un Rulo Estanco por Bolsas de Color para No Vaciarlo Todo", ["Sea to Summit Ultra-Sil Dry Sack", "Oxford Aqua T-50"]],
  ["bolsas-sillin-rulos-estancos", "peso-maximo-bolsas-manillar-horquilla-direccion", "peso maximo bolsa manillar moto direccion", "Peso Máximo en Bolsas de Manillar y Horquilla para No Endurecer la Dirección", ["Kemimoto Bolsa Manillar", "Rhinowalk Bolsa Manillar"]],
  ["bolsas-sillin-rulos-estancos", "como-evitar-que-correas-sueltas-metan-cadena", "correas sueltas equipaje moto cadena rueda", "Peligro de Correas Sueltas en la Cadena o Rueda: Cómo Recoger Cada Extremo", ["ROK Straps Heavy Duty", "Kriega US-20 Drypack"]],
  ["bolsas-sillin-rulos-estancos", "bolsa-sissy-bar-moto-custom-amarre-respaldo", "como sujetar bolsa sissy bar moto custom", "Cómo Fijar una Bolsa Sissy Bar en Respaldo Custom sin Desequilibrar", ["Kemimoto Sissy Bar Bag", "SW-Motech Legend Gear LR2"]],
  ["bolsas-sillin-rulos-estancos", "impermeabilidad-ipx5-vs-ipx6-vs-ipx7-equipaje-moto", "diferencia ipx5 ipx6 ipx7 bolsas moto", "IPX5 vs IPX6 vs IPX7 en Equipaje de Moto: Qué Significa Bajo Lluvia Real", ["Kriega US-20 Drypack", "Rhinowalk Rulo 40L"]],
  ["bolsas-sillin-rulos-estancos", "convertir-bolsa-sillin-en-mochila-turismo-pie", "bolsa sillin convertible mochila moto", "Bolsas de Sillín Convertibles en Mochila: Cuándo Merece la Pena el Sistema", ["Rhinowalk MT21610 20L", "Kemimoto Tail Bag EVA 30L"]],
  ["bolsas-sillin-rulos-estancos", "bolsas-defensas-en-motos-con-radiador-lateral", "bolsas defensas moto tapan radiador calor", "Bolsas en Defensas y Flujo de Aire al Radiador: Cómo Evitar Sobrecalentamiento", ["Rhinowalk Crash Bar 8L", "Kriega OS-6"]],
  ["bolsas-sillin-rulos-estancos", "rulo-impermeable-sobre-maletas-laterales-sujecion", "poner bolsa estanca encima maletas laterales", "Cómo Amarrar Bolsas Estancas Auxiliares Sobre las Tapas de Maletas Laterales", ["ROK Straps 12-42\"", "Kriega US-10 Drypack"]],
  ["bolsas-sillin-rulos-estancos", "como-detectar-fugas-agua-costuras-bolsa-sillin", "probar estanqueidad bolsa moto antes viajar", "Prueba de la Ducha y Papel: Cómo Testar tu Equipaje Estanco Antes de Viajar", ["Givi EA115BK 40L", "Lomo Dry Bag 40L"]],

  // ==================== CLUSTER 6: soportes-herrajes-fijacion (23 info) ====================
  ["soportes-herrajes-fijacion", "como-instalar-soportes-laterales-moto-par-apriete", "instalar soportes maletas moto loctite par apriete", "Cómo Instalar Soportes Laterales y Parrilla Usando Fijador de Roscas", ["Givi M8A Aluminio", "Shad 4P System"]],
  ["soportes-herrajes-fijacion", "fijador-roscas-azul-loctite-243-tornillos-herrajes", "loctite 243 tornillos herrajes maletas moto", "Por Qué el Fijador de Roscas Azul (Loctite 243) Es Obligatorio en Herrajes", ["Givi E251", "Loctite 243"]],
  ["soportes-herrajes-fijacion", "como-unificar-bombines-una-llave-maletas-baul", "unificar bombines una sola llave givi shad", "Cómo Unificar Bombines para Usar Una Sola Llave en Baúl y Maletas", ["Givi SL103", "Givi SL102"]],
  ["soportes-herrajes-fijacion", "soportes-desmontables-rapidos-vs-fijos-moto", "soportes maletas desmontables vs fijos", "Herrajes Desmontables Rápidos (PLR / PRO) vs Fijos: Estética y Rigidez", ["SW-Motech PRO Side Carrier", "Givi PLR"]],
  ["soportes-herrajes-fijacion", "peligro-pulpos-ganchos-metalicos-moto-alternativas", "peligro pulpos ganchos metalicos moto", "Por Qué los Pulpos con Ganchos Metálicos Son Peligrosos en Moto y Alternativas", ["ROK Straps Heavy Duty", "Oxford Monster Cargo Net"]],
  ["soportes-herrajes-fijacion", "como-tensar-correas-rok-straps-sin-sobrecargar", "como usar correas rok straps correctamente", "Cómo Colocar y Tensar Correas ROK Straps para Sujeción Inamovible", ["ROK Straps 18-60\" Heavy Duty", "ROK Straps 12-42\""]],
  ["soportes-herrajes-fijacion", "herrajes-acero-vs-aluminio-en-parrillas-traseras", "parrilla trasera acero vs aluminio moto", "Parrillas Traseras de Acero vs Aluminio: Fatiga por Vibraciones y Roturas", ["Givi M8A Aluminio", "SW-Motech ADVENTURE-RACK"]],
  ["soportes-herrajes-fijacion", "como-evitar-oxido-corrosion-herrajes-moto-invierno", "evitar oxido soportes maletas moto sal", "Cómo Prevenir el Óxido en Soportes Metálicos Tras Rutas de Lluvia y Sal", ["WD-40 Especialista", "Shad 4P System"]],
  ["soportes-herrajes-fijacion", "compatibilidad-soportes-maletas-escape-aftermarket", "soportes maletas con escape akrapovic arrow", "Soportes de Maletas con Escape Aftermarket (Akrapovič, Arrow, Mivv): Qué Revisar", ["Giant Loop Hot Springs Heat Shield", "Givi Trekker Outback EVO"]],
  ["soportes-herrajes-fijacion", "circular-con-herrajes-vacios-sin-maletas-itv", "pasar itv con herrajes maletas vacios", "¿Se Pasa la ITV con los Herrajes Laterales y Parrilla Montados sin Maletas?", ["Shad 3P System", "Givi M5 Monokey"]],
  ["soportes-herrajes-fijacion", "nudos-esenciales-motoviajero-emergencia-equipaje", "nudos amarrar equipaje moto emergencia", "3 Nudos Imprescindibles para Amarrar Equipaje en Moto si Se Rompe una Hebilla", ["ROK Straps 18-60\" Heavy Duty", "Oxford Monster Cargo Net"]],
  ["soportes-herrajes-fijacion", "rotura-subchasis-trasero-por-exceso-carga-senales", "rotura subchasis moto por baul pesado", "Fatiga y Grietas en el Subchasis por Baúl Sobrecargado: Cómo Prevenirlo", ["Givi M8A Aluminio", "Rhinowalk MT1448 48L"]],
  ["soportes-herrajes-fijacion", "como-montar-parrilla-universal-e251-en-moto-trail", "instalar parrilla universal givi e251", "Cómo Montar una Parrilla Universal Monokey (E251) sobre la Parrilla de Serie", ["Givi E251", "Givi M5 Monokey"]],
  ["soportes-herrajes-fijacion", "herrajes-cam-side-vs-monokey-clasico-diferencias", "diferencia soportes givi cam side vs monokey", "Givi Cam-Side vs Monokey Clásico: Qué Soporte Necesitan las Maletas Outback", ["Givi Trekker Outback EVO", "Givi Trekker Alaska"]],
  ["soportes-herrajes-fijacion", "instalar-escape-deflector-calor-en-colector-trail", "instalar protector calor escape moto alforjas", "Cómo Instalar un Deflector Térmico en el Escape en 10 Minutos", ["Giant Loop Hot Springs Heat Shield", "Kemimoto Escudo Térmico Escape"]],
  ["soportes-herrajes-fijacion", "es-legal-llevar-bidon-gasolina-auxiliar-maleta-moto", "es legal llevar bidon gasolina en moto", "¿Es Legal Llevar Bidón de Gasolina Homologado en las Maletas de Moto?", ["Givi E162 + TAN01", "SW-Motech TRAX Bottle Kit"]],
  ["soportes-herrajes-fijacion", "reapriete-tornilleria-herrajes-primeros-500-km", "revisar tornillos soportes maletas viaje", "Checklist de Reapriete de Herrajes a los 500 km de Instalar Maletas", ["Givi M8A Aluminio", "Shad 4P System"]],
  ["soportes-herrajes-fijacion", "anclajes-rapidos-antirrobo-para-herrajes-pro", "tornillos antirrobo soportes maletas moto", "Kits Antirrobo para Herrajes Desmontables: Cómo Evitar el Robo del Soporte", ["SW-Motech PRO Side Carrier", "Abus Combiflex"]],
  ["soportes-herrajes-fijacion", "adaptar-maletas-givi-en-soportes-sw-motech", "poner maletas givi en soportes sw motech", "Cómo Montar Maletas Givi o SHAD en Soportes SW-Motech con Kits Adaptadores", ["SW-Motech PRO Side Carrier", "Givi Trekker Outback EVO"]],
  ["soportes-herrajes-fijacion", "red-elastica-moto-cuando-usarla-y-cuando-no", "cuando usar red elastica pulpo moto", "Red Elástica Portaequipajes: Para Qué Sirve y Qué Jamás Debes Sujetar con Ella", ["Oxford Monster Cargo Net", "ROK Straps 12-42\""]],
  ["soportes-herrajes-fijacion", "instalar-parrilla-superior-tapa-baul-estanco", "instalar parrilla encima baul moto sellar", "Cómo Instalar una Parrilla Superior en la Tapa del Baúl sin Perder Estanqueidad", ["Givi S150", "ROK Straps 12-42\""]],
  ["soportes-herrajes-fijacion", "diferencia-soportes-slc-vs-pro-sw-motech", "diferencia soportes sw motech slc y pro", "Soportes SLC vs PRO Side Carrier de SW-Motech: Diferencias de Carga y Uso", ["SW-Motech Legend Gear LC2", "SW-Motech TRAX ADV"]],
  ["soportes-herrajes-fijacion", "como-transportar-bicicleta-o-equipaje-voluminoso-moto", "objetos largos moto normativa sujecion", "Cómo Sujetar Trípodes, Cañas o Bastones de Trekking en Moto Legalmente", ["ROK Straps 18-60\" Heavy Duty", "Givi S150"]],

  // ==================== CLUSTER 7: mochilas-perneras-organizacion (23 info) ====================
  ["mochilas-perneras-organizacion", "mochila-en-espalda-en-moto-riesgos-fatiga-caida", "es peligroso llevar mochila en moto", "Llevar Mochila a la Espalda en Moto: Riesgos en Caída, Fatiga y Cuándo Usarla", ["Kriega R20", "OGIO No Drag Mach 5"]],
  ["mochilas-perneras-organizacion", "como-transportar-portatil-camara-dron-moto-vibraciones", "llevar portatil camara dron en moto vibraciones", "Cómo Transportar Portátil, Cámara o Dron en Moto Protegiéndolos de Vibraciones", ["OGIO No Drag Mach 5", "Kriega R20"]],
  ["mochilas-perneras-organizacion", "bolsas-interiores-maletas-por-que-cambian-el-viaje", "para que sirven bolsas interiores maletas moto", "Por Qué las Bolsas Interiores a Medida Son el Mejor Upgrade para Maletas", ["Kemimoto Bolsas Interiores GS", "Givi T512"]],
  ["mochilas-perneras-organizacion", "como-doblar-ropa-enrollada-cubos-compresion-moto", "como doblar ropa viaje en moto ahorrar espacio", "Método del Enrollado y Cubos de Compresión: Cabe el Doble en tus Maletas", ["Gonex Cubos Compresión", "Sea to Summit Ultra-Sil Dry Sack"]],
  ["mochilas-perneras-organizacion", "pernera-moto-vs-rinonera-vs-bolsa-deposito", "pernera moto vs bolsa deposito ventajas", "Pernera (Muslera) vs Riñonera vs Bolsa Sobredepósito: Qué Es Más Cómodo", ["Givi EA139", "Alpinestars Access Thigh Bag"]],
  ["mochilas-perneras-organizacion", "como-ajustar-arnes-quadloc-mochila-moto-hombros", "ajustar mochila moto no duelan hombros", "Cómo Ajustar el Arnés de Pecho de tu Mochila Motera para Cero Fatiga Cervical", ["Kriega R20", "OGIO No Drag Mach 5"]],
  ["mochilas-perneras-organizacion", "mochila-hidratacion-camelbak-moto-trail-verano", "mochila hidratacion moto trail enduro", "Mochila de Hidratación en Moto en Verano: Litros, Limpieza y Tubo Térmico", ["Kriega Trail 18", "Rhinowalk Mochila Hidratación"]],
  ["mochilas-perneras-organizacion", "que-llevar-en-pernera-moto-viaje-peajes-fronteras", "que llevar en pernera muslera moto", "Qué Llevar en una Pernera de Moto en Ruta: Peajes, Pasaporte y Llaves", ["Givi EA139", "Rockbros Pernera Moto"]],
  ["mochilas-perneras-organizacion", "proteger-estabilizador-ois-movil-camara-vibraciones-moto", "vibraciones moto rompen camara movil ois", "Por Qué las Vibraciones de la Moto Dañan el Estabilizador OIS y Cómo Evitarlo", ["OGIO No Drag Mach 5", "Givi ST611 Tanklock"]],
  ["mochilas-perneras-organizacion", "como-lavar-ropa-en-ruta-viajes-largos-moto", "lavar ropa viaje largo moto secado rapido", "Cómo Lavar y Secar Ropa Técnica en Hoteles para Viajar 15 Días con 40 Litros", ["Sea to Summit Ultra-Sil Dry Sack", "Gonex Cubos Compresión"]],
  ["mochilas-perneras-organizacion", "ropa-tecnica-merino-vs-algodon-ahorrar-espacio-moto", "ropa lana merino viaje moto ahorrar espacio", "Lana Merino vs Algodón en Viajes en Moto: Menos Olor y Mitad de Volumen", ["Gonex Cubos Compresión", "Kriega US-20 Drypack"]],
  ["mochilas-perneras-organizacion", "como-guardar-segundo-calzado-botas-en-maleta-moto", "donde guardar zapatillas en maleta moto", "Cómo Empacar Zapatillas de Paseo en una Maleta de Moto sin Desperdiciar Litros", ["Givi T512", "Kemimoto Bolsas Interiores GS"]],
  ["mochilas-perneras-organizacion", "organizacion-botiquin-moto-compacto-imprescindibles", "botiquin primeros auxilios moto viaje", "Botiquín Compacto para Viajar en Moto: Qué Llevar en Menos de 1 Litro", ["Rhinowalk Crash Bar 8L", "Givi EA139"]],
  ["mochilas-perneras-organizacion", "como-llevar-traje-agua-acceso-rapido-moto", "donde guardar traje lluvia moto acceso rapido", "Dónde Guardar el Traje de Agua para Ponértelo en 60 Segundos sin Vaciar Maletas", ["Givi XS308 Tanklock", "SW-Motech TRAX Lid Net"]],
  ["mochilas-perneras-organizacion", "organizar-cables-cargadores-powerbank-viaje-moto", "organizador electronica cargadores viaje moto", "Kit Electrónico del Motoviajero: Cargador GaN, Intercom y Powerbank en Orden", ["Givi ST611 Tanklock", "OGIO No Drag Mach 5"]],
  ["mochilas-perneras-organizacion", "como-evitar-que-cremallera-mochila-abra-viento", "cremallera mochila moto se abre velocidad", "Por Qué Se Abren las Cremalleras de Mochilas Normales a 120 km/h y Solución", ["OGIO No Drag Mach 5", "Alpinestars City Hunter"]],
  ["mochilas-perneras-organizacion", "que-no-llevar-nunca-en-mochila-espalda-moto", "que no llevar en mochila moto columna", "Objetos que Jamás Debes Llevar en la Mochila de Espalda (Candados y Herramientas)", ["Rhinowalk Crash Bar 8L", "Kriega R20"]],
  ["mochilas-perneras-organizacion", "bolsas-vacio-manuales-vs-cubos-compresion-moto", "bolsas al vacio manuales viaje moto", "Bolsas de Vacío Enrollables vs Cubos de Compresión para Alforjas de Moto", ["Gonex Cubos Compresión", "Sea to Summit Ultra-Sil Dry Sack"]],
  ["mochilas-perneras-organizacion", "como-limpiar-interior-bolsas-maletas-mal-olor", "quitar mal olor humedad maletas moto", "Cómo Eliminar el Olor a Humedad y Sudor en Maletas, Alforjas y Mochilas", ["Givi T512", "Oxford Aqua T-50"]],
  ["mochilas-perneras-organizacion", "bolsas-interiores-impermeables-vs-textiles-estandar", "bolsas interiores impermeables maletas moto", "Bolsas Interiores Estancas vs Textiles Simples: Cuándo Merece la Pena el Extra", ["Kemimoto Bolsas Interiores GS", "Givi T512"]],
  ["mochilas-perneras-organizacion", "como-llevar-documentacion-copia-seguridad-fronteras", "documentacion viaje moto extranjero bolsa", "Cómo Organizar Documentación, Carta Verde y Duplicado de Llave en Viaje", ["Givi EA139", "Shad E09CL Click System"]],
  ["mochilas-perneras-organizacion", "organizador-tapa-maleta-que-poner-arriba", "que guardar organizador tapa maleta moto", "Qué Guardar en las Redes y Organizadores de Tapa de Maletas sin Exceder Peso", ["SW-Motech TRAX Lid Net", "Kemimoto Organizador Tapa Aluminio"]],
  ["mochilas-perneras-organizacion", "como-proteger-gafas-pantalla-casco-repuesto-maleta", "como llevar visera casco repuesto maleta moto", "Cómo Transportar una Pantalla de Casco de Repuesto sin Rayarla ni Romperla", ["Givi T512", "OGIO No Drag Mach 5"]],

  // ==================== CLUSTER 8: equipaje-por-moto-rutas (22 info) ====================
  ["equipaje-por-moto-rutas", "normativa-dgt-itv-maletas-baul-alforjas-espana", "normativa dgt maletas moto itv medidas", "Normativa DGT e ITV para Maletas, Baúles y Alforjas en España (50 cm y 25 cm)", ["Shad SH58X Expandable", "Givi Trekker Outback EVO"]],
  ["equipaje-por-moto-rutas", "normativa-equipaje-moto-mexico-colombia-chile-argentina-peru", "normativa equipaje maletas moto latinoamerica", "Normativa de Maletas y Carga en Moto en México, Colombia, Chile, Argentina y Perú", ["Rhinowalk MT1448 48L", "Shad SH45"]],
  ["equipaje-por-moto-rutas", "como-repartir-pesos-moto-viaje-centro-gravedad", "como repartir peso equipaje en moto", "Cómo Repartir los Pesos en la Moto (Regla 40-40-20) para Mantener el Equilibrio", ["Givi GRT720 Canyon", "Givi XS308 Tanklock"]],
  ["equipaje-por-moto-rutas", "como-calcular-mma-carga-util-real-moto-ficha-tecnica", "como calcular carga maxima moto mma", "Cómo Calcular la Carga Útil Real (MMA) de tu Moto con Pasajero y Maletas", ["Givi Trekker Outback EVO", "Rhinowalk MT1448 48L"]],
  ["equipaje-por-moto-rutas", "ajustar-precarga-amortiguador-presion-neumaticos-moto-cargada", "ajustar suspension presion ruedas moto cargada", "Cómo Ajustar Precarga del Amortiguador y Presión de Neumáticos con Equipaje", ["Shad SH36", "SW-Motech TRAX ADV"]],
  ["equipaje-por-moto-rutas", "lista-equipaje-viaje-moto-3-dias-fin-de-semana", "que llevar viaje en moto 3 dias lista", "Lista Completa de Equipaje para un Viaje en Moto de 3 Días (Fin de Semana)", ["Kriega US-20 Drypack", "Givi ST611 Tanklock"]],
  ["equipaje-por-moto-rutas", "lista-equipaje-viaje-moto-7-dias-una-semana", "que llevar viaje en moto 7 dias lista", "Checklist de Equipaje para una Ruta en Moto de 7 Días sin Llevar Nada de Más", ["Shad SH58X Expandable", "Givi EA115BK 40L"]],
  ["equipaje-por-moto-rutas", "lista-equipaje-gran-viaje-moto-15-dias-mas", "equipaje gran viaje en moto 15 dias", "Cómo Preparar el Equipaje para un Gran Viaje en Moto de 15 Días o Más", ["SW-Motech TRAX ADV", "Givi GRT720 Canyon"]],
  ["equipaje-por-moto-rutas", "como-viajar-en-moto-en-pareja-con-3-maletas", "viajar en moto en pareja equipaje trucos", "Viajar en Moto en Pareja (A Dúo): Cómo Repartir 3 Maletas sin Discusiones", ["Shad SH58X Expandable", "Shad SH36"]],
  ["equipaje-por-moto-rutas", "iniciacion-motocamping-tienda-saco-esterilla-moto", "motocamping equipo tienda campana moto", "Guía de Motocamping: Cómo Elegir Tienda Corta, Saco y Esterilla para Maletas", ["Givi EA115BK 40L", "ROK Straps 18-60\" Heavy Duty"]],
  ["equipaje-por-moto-rutas", "cocina-minimalista-en-moto-hornillo-gas-seguridad", "cocinar en viaje moto hornillo cartucho gas", "Cocina Compacta en Ruta de Moto: Transporte Seguro de Hornillo y Cartucho de Gas", ["Givi GRT720 Canyon", "Rhinowalk Crash Bar 8L"]],
  ["equipaje-por-moto-rutas", "equipaje-transpirenaica-picos-europa-en-moto", "equipaje ruta transpirenaica en moto", "Cómo Preparar el Equipaje para la Transpirenaica y Picos de Europa en Moto", ["Givi GRT720 Canyon", "Kriega US-20 Drypack"]],
  ["equipaje-por-moto-rutas", "equipaje-viaje-alpes-paso-stelvio-moto", "equipaje viajar alpes en moto", "Equipaje Ideal para Cruzar los Alpes y el Paso Stelvio en Moto (Clima Cambiante)", ["Shad SH58X Expandable", "Shad SH36"]],
  ["equipaje-por-moto-rutas", "equipaje-viaje-cabo-norte-nordkapp-en-moto", "equipaje viajar cabo norte en moto", "Preparación de Equipaje para Cabo Norte (Nordkapp) en Moto: Lluvia y Frío", ["SW-Motech TRAX ADV", "Givi Trekker Outback EVO 58"]],
  ["equipaje-por-moto-rutas", "equipaje-carretera-austral-ruta-40-patagonia-moto", "equipaje ruta 40 carretera austral moto", "Equipaje para la Ruta 40 y Carretera Austral en Moto: Ripio, Viento y Estanqueidad", ["Nelson-Rigg Hurricane SE-4050", "Givi GRT720 Canyon"]],
  ["equipaje-por-moto-rutas", "equipaje-ruta-n2-portugal-ruta-de-la-plata-moto", "equipaje ruta n2 portugal ruta plata moto", "Equipaje Ligero para la Ruta N2 de Portugal y la Ruta de la Plata en Moto", ["Shad SH58X Expandable", "Givi ST611 Tanklock"]],
  ["equipaje-por-moto-rutas", "viajar-en-moto-125cc-carnet-a2-equipaje-ligero", "viajar en moto 125cc equipaje trucos", "Viajar en Moto de 125cc o Carnet A2: Cómo Equiparla sin Ahogar el Motor", ["Givi B32N Bold", "Rhinowalk MT1428 28L"]],
  ["equipaje-por-moto-rutas", "como-levantar-moto-cargada-equipaje-sin-lesion", "como levantar moto caida cargada equipaje", "Cómo Levantar una Moto Trail Caída con 40 kg de Equipaje sin Lesionarte", ["Givi GRT720 Canyon", "Rhinowalk MT1448 48L"]],
  ["equipaje-por-moto-rutas", "embarcar-moto-con-maletas-en-ferry-amarre-consejos", "llevar moto con maletas en ferry consejos", "Embarcar tu Moto con Maletas en un Ferry: Qué Dejar Puesto y Qué Subir a Cabina", ["Kemimoto Bolsas Interiores GS", "Givi T512"]],
  ["equipaje-por-moto-rutas", "viajar-moto-invierno-pinguinos-aislamiento-equipaje", "equipaje viajar moto invierno frio pinguinos", "Equipaje para Viajar en Moto en Invierno (Pingüinos y Puertos con Escarcha)", ["Givi EA115BK 40L", "SW-Motech Drybag 600"]],
  ["equipaje-por-moto-rutas", "viajar-moto-ola-calor-verano-hidratacion-equipaje", "viajar moto ola de calor verano consejos", "Viajar en Moto en Ola de Calor: Proteger Electrónica, Agua y Equipaje del Sol", ["Kriega Trail 18", "Givi Trekker Outback EVO 58"]],
  ["equipaje-por-moto-rutas", "herramientas-basicas-kit-pinchazos-viaje-moto", "herramientas basicas llevar viaje moto", "Kit de Herramientas, Compresor y Repara-Pinchazos Imprescindible en Moto", ["Rhinowalk Crash Bar 8L", "Kemimoto Bolsa Manillar"]],
];

function addDays(isoDate, days) {
  const [y, m, d] = isoDate.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  return dt.toISOString().slice(0, 10);
}

function trimMeta(text, max = 155) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  const clean = (lastSpace > 100 ? cut.slice(0, lastSpace) : cut).replace(/[.,;:\s-]+$/, "");
  return `${clean}.`;
}

function buildPlan() {
  if (TX_ITEMS.length !== 180) {
    throw new Error(`Expected 180 TX_ITEMS, got ${TX_ITEMS.length}`);
  }
  if (INFO_ITEMS.length !== 180) {
    throw new Error(`Expected 180 INFO_ITEMS, got ${INFO_ITEMS.length}`);
  }

  // Group by cluster
  const txByCluster = Object.fromEntries(CLUSTERS.map((c) => [c, []]));
  const infoByCluster = Object.fromEntries(CLUSTERS.map((c) => [c, []]));

  for (const row of TX_ITEMS) txByCluster[row[0]].push(row);
  for (const row of INFO_ITEMS) infoByCluster[row[0]].push(row);

  // Build Day-1 Active (72 items = 9 per cluster: 5 tx + 4 info)
  // First ensure ALL 20 IMAGE_BRIEFS items are picked in Day-1!
  const day1Tx = [];
  const vaultTxByCluster = Object.fromEntries(CLUSTERS.map((c) => [c, []]));

  for (const c of CLUSTERS) {
    const list = txByCluster[c];
    const withImg = list.filter((r) => Boolean(IMAGE_BRIEFS[r[2]]));
    const noImg = list.filter((r) => !IMAGE_BRIEFS[r[2]]);
    // Prioritize top-ranking & brand & flagship single-product for remaining Day-1 slots
    const priorityOrder = { "top-ranking": 0, "single-product": 1, brand: 2, "vs-comparison": 3, "product-type": 4 };
    noImg.sort((a, b) => (priorityOrder[a[1]] ?? 9) - (priorityOrder[b[1]] ?? 9));

    const needMore = Math.max(0, 5 - withImg.length);
    const picked = [...withImg, ...noImg.slice(0, needMore)];
    const rest = noImg.slice(needMore);
    day1Tx.push(...picked);
    vaultTxByCluster[c] = rest;
  }

  const day1Info = [];
  const vaultInfoByCluster = Object.fromEntries(CLUSTERS.map((c) => [c, []]));
  for (const c of CLUSTERS) {
    const list = infoByCluster[c];
    day1Info.push(...list.slice(0, 4));
    vaultInfoByCluster[c] = list.slice(4);
  }

  // Balance Day-1 to exact 72 (40 tx + 32 info)
  if (day1Tx.length !== 40) {
    throw new Error(`Expected 40 Day-1 tx, got ${day1Tx.length}`);
  }
  if (day1Info.length !== 32) {
    throw new Error(`Expected 32 Day-1 info, got ${day1Info.length}`);
  }

  // Build Round-Robin Vault Queue (288 items: 140 tx + 148 info)
  const vaultQueue = [];
  let hasMore = true;
  let turnTx = true;
  while (hasMore) {
    hasMore = false;
    for (const c of CLUSTERS) {
      if (turnTx) {
        if (vaultTxByCluster[c].length > 0) {
          vaultQueue.push({ kind: "tx", row: vaultTxByCluster[c].shift() });
          hasMore = true;
        } else if (vaultInfoByCluster[c].length > 0) {
          vaultQueue.push({ kind: "info", row: vaultInfoByCluster[c].shift() });
          hasMore = true;
        }
      } else {
        if (vaultInfoByCluster[c].length > 0) {
          vaultQueue.push({ kind: "info", row: vaultInfoByCluster[c].shift() });
          hasMore = true;
        } else if (vaultTxByCluster[c].length > 0) {
          vaultQueue.push({ kind: "tx", row: vaultTxByCluster[c].shift() });
          hasMore = true;
        }
      }
    }
    turnTx = !turnTx;
  }

  if (vaultQueue.length !== 288) {
    throw new Error(`Expected 288 vault items, got ${vaultQueue.length}`);
  }

  // Assign uniform daily dates over 120 days (pattern [2, 3, 2, 3, 2] = 12 every 5 days -> 288 in 120 days)
  const DAILY_PATTERN = [2, 3, 2, 3, 2];
  const vaultDates = [];
  for (let dayOffset = 1; dayOffset <= 120; dayOffset++) {
    const quota = DAILY_PATTERN[(dayOffset - 1) % DAILY_PATTERN.length];
    const dateStr = addDays(LAUNCH_DATE, dayOffset);
    for (let k = 0; k < quota; k++) vaultDates.push(dateStr);
  }
  if (vaultDates.length !== 288) {
    throw new Error(`Expected 288 vaultDates, got ${vaultDates.length}`);
  }

  // Collect Day-1 pillar slugs per cluster for safe contextual linking (releaseAt <= own)
  const day1SlugsByCluster = Object.fromEntries(CLUSTERS.map((c) => [c, []]));
  for (const r of day1Tx) day1SlugsByCluster[r[0]].push(r[2]);
  for (const r of day1Info) day1SlugsByCluster[r[0]].push(r[2]);

  const entries = [];
  let idCounter = 1;

  const makeTxEntry = (row, seoStatus, releaseAt) => {
    const [cluster, subtype, slug, primaryKeyword, title, models] = row;
    const reqImg = Boolean(IMAGE_BRIEFS[slug]);
    const metaDesc =
      subtype === "single-product"
        ? `Análisis de ${models[0]}: capacidad, anclaje, impermeabilidad, pros, contras y comparativa frente a ${models[1] || "rivales"} en Amazon ES y USA.`
        : subtype === "vs-comparison"
          ? `Comparativa directa ${models[0]} vs ${models[1]}: diferencias reales de capacidad, peso, herrajes, estanqueidad y cuál comprar en Amazon.`
          : `Guía de ${primaryKeyword}: comparamos ${models[0]}, ${models[1] || "modelos líderes"} y las mejores opciones en Amazon España y USA.`;

    const sameClusterPillars = day1SlugsByCluster[cluster].filter((s) => s !== slug).slice(0, 4);
    const crossPillar =
      cluster === "equipaje-por-moto-rutas"
        ? "mejores-alforjas-moto-calidad-precio"
        : "mejores-kits-equipaje-viajar-en-moto";

    return {
      id: idCounter++,
      type: "transactional",
      transactionalSubtype: subtype,
      cluster,
      slug,
      primaryKeyword,
      secondaryKeywords: [
        ...models.slice(0, 3).map((m) => m.toLowerCase()),
        "equipaje moto amazon",
        "alforjas y maletas moto",
      ],
      searchIntentSummary: `Intención comercial (${subtype}) centrada en ${primaryKeyword} con modelos reales en Amazon`,
      title,
      metaDescription: trimMeta(metaDesc, 155),
      relatedClusterSlugs: [...sameClusterPillars, crossPillar].filter((s) => s !== slug).slice(0, 5),
      amazonBrandsModels: models,
      minWords: 1100,
      targetWords: "1200-1800",
      requiresImage: reqImg,
      uniqueVisualBrief: reqImg ? IMAGE_BRIEFS[slug] : null,
      seoStatus,
      releaseAt,
      status: "pending",
    };
  };

  const makeInfoEntry = (row, seoStatus, releaseAt) => {
    const [cluster, slug, primaryKeyword, title, models] = row;
    const sameClusterPillars = day1SlugsByCluster[cluster].filter((s) => s !== slug).slice(0, 4);
    const crossPillar = "mejores-kits-equipaje-viajar-en-moto";
    const metaDesc = `Guía práctica sobre ${primaryKeyword}: datos reales, tabla técnica, normativa, consejos de ruta y recomendaciones de equipaje en Amazon.`;

    return {
      id: idCounter++,
      type: "informational",
      transactionalSubtype: null,
      cluster,
      slug,
      primaryKeyword,
      secondaryKeywords: [
        primaryKeyword,
        ...models.slice(0, 2).map((m) => m.toLowerCase()),
        "viajar en moto",
        "mototurismo",
      ],
      searchIntentSummary: `Intención informativa basada en tendencias de búsqueda sobre ${primaryKeyword}`,
      title,
      metaDescription: trimMeta(metaDesc, 155),
      relatedClusterSlugs: [...sameClusterPillars, crossPillar].filter((s) => s !== slug).slice(0, 5),
      amazonBrandsModels: models,
      minWords: 850,
      targetWords: "900-1300",
      requiresImage: false,
      uniqueVisualBrief: null,
      seoStatus,
      releaseAt,
      status: "pending",
    };
  };

  // Order: 1) First the 20 requiresImage Day-1 tx, 2) remaining 20 Day-1 tx, 3) 32 Day-1 info, 4) 288 Vault in chronological order
  const day1ImgTx = day1Tx.filter((r) => Boolean(IMAGE_BRIEFS[r[2]]));
  const day1NoImgTx = day1Tx.filter((r) => !IMAGE_BRIEFS[r[2]]);

  for (const r of day1ImgTx) entries.push(makeTxEntry(r, "indexed", LAUNCH_DATE));
  for (const r of day1NoImgTx) entries.push(makeTxEntry(r, "indexed", LAUNCH_DATE));
  for (const r of day1Info) entries.push(makeInfoEntry(r, "indexed", LAUNCH_DATE));

  vaultQueue.forEach((v, idx) => {
    const d = vaultDates[idx];
    if (v.kind === "tx") entries.push(makeTxEntry(v.row, "vault", d));
    else entries.push(makeInfoEntry(v.row, "vault", d));
  });

  fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
  const compact = "[\n" + entries.map((x) => JSON.stringify(x)).join(",\n") + "\n]\n";
  fs.writeFileSync(OUT_PATH, compact, "utf8");
  console.log(`Generated ${entries.length} SEO plan entries -> data/seo-plan.json`);
}

buildPlan();
