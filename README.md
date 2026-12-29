# MiAlforja.top

Guía especializada en español dirigida a motociclistas interesados en viajar y transportar equipaje con seguridad. Incluye una portada interactiva basada en **Ravel Scroll Film** adaptada al mototurismo (escenario fijado por scroll a 60fps con curva cúbica monótona de Hermite, riel rotatorio y correa roja SVG auto-dibujable), un **Buscador de Compatibilidad de Alforjas y Maleteros por Marca, Modelo y Año** (57 motocicletas reales), una **Calculadora Interactiva de Capacidad de Almacenamiento (Litros, Pesos y Centro de Gravedad)** y **360 artículos SEO verificados** con monetización geolocalizada en Amazon España (`charlielingan-21`) y Amazon USA/Latinoamérica (`charlielingan-20`).

## Arquitectura Técnica y Contenido
- **Framework:** Next.js 16 (App Router) + React 19 + Tailwind CSS v4 + Lenis + Vercel ISR (`revalidate = 86400`, capa `server-only`).
- **Buscador de Compatibilidad por Moto (`/buscador-compatibilidad-moto/` y Home `#compatibilidad`):** 57 motocicletas reales de 13 marcas (BMW, Yamaha, Honda, Kawasaki, Suzuki, KTM, Triumph, Royal Enfield, CFMoto, Voge, Benelli, Ducati, Harley-Davidson, Bajaj, Aprilia, Moto Guzzi y Kymco) detallando geometría de escape, carga útil máxima en parrilla, sistemas Givi (Monokey/Monolock/Tanklock), SHAD (Top Master/3P/4P/Click System), SW-Motech (PRO/SLC) y Rackless universal.
- **Calculadora de Capacidad de Equipaje (`/calculadora-capacidad-equipaje/` y Home `#calculadora`):** cálculo en tiempo real de volumen necesario en Litros (+15% de margen real), peso estimado en kg, alertas de parrilla Monolock vs Monokey/Aluminio, reparto dinámico 40-40-20 y 3 setups listos para Amazon.
- **360 Artículos Únicos (0% Canibalización · 8 Clusters):**
  - **180 artículos transaccionales** (`16 top-ranking`, `82 single-product`, `42 product-type`, `16 brand`, `24 vs-comparison`) con mínimo estricto de `1,100` palabras, tablas técnicas reales, pros/contras y tarjetas Amazon (`rel="nofollow sponsored"`).
  - **180 artículos informativos** basados en tendencias reales de búsqueda en español (normativa DGT/ITV 50 cm / 25 cm y Latinoamérica, cálculo de MMA, eliminación del *shimmy*, ajuste de precarga y presiones, técnicas de empaque e impermeabilización, motocamping, preparación de grandes rutas como Transpirenaica, Alpes, Cabo Norte, Ruta 40 y Carretera Austral, instalación con fijador de roscas y mantenimiento) con mínimo estricto de `850` palabras y `0` imágenes.
- **Imágenes WebP (`< 100 KB`):** exactamente **20 fotografías realistas** (`840×560`, `gpt-image-2.5-flare`, `quality: "low"`, `output_format: "webp"`) asignadas exclusivamente a los 20 artículos transaccionales estrella de la Ola Inicial para la galería visual de la Home.
- **Bóveda ISR en Vercel (`revalidate = 86400`, costo `$0 USD`):** **72 artículos activos el Día 1 (20%, 9 por cluster)** + **288 artículos en bóveda (80%)** liberándose automáticamente en goteo diario uniforme (`2–3/día`, `72/mes` = `20%` mensual) durante `120 días` en orden Round-Robin entre los 8 clusters.
- **Chat IA en Español (`gpt-4o-mini`) + Rastreo Global de Clics Amazon (`0 ms` bloqueo):** conectado a Supabase (`mialforja-chat`, `mialforja_chat_clicks`) y gestionable desde `charlielingan.com/es/admin`.
- **Google AdSense & Legal E-E-A-T:** Auto Ads limpio (`ca-pub-1070738569472471`), `public/ads.txt`, políticas legales completas, `/mapa-del-sitio/` y página de propietario `/carlos-eden-lingan-borja/`.

## Comandos Útiles
- `npm run build` — Compilación de producción Next.js 16 (Turbopack)
- `node scripts/validate-seo-plan.mjs` — Auditoría anti-canibalización y calendario de goteo de `data/seo-plan.json`
- `node scripts/validate-articles.mjs --require-all` — Validación SEO, extensión mínima, tablas, productos Amazon y 0 clichés en los 360 artículos
- `node scripts/audit-site.mjs` — Auditoría técnica completa (360 artículos, 20 WebP `< 100 KB`, Amazon, click tracker, AdSense, Footer, `/carlos-eden-lingan-borja/` y `server-only`)
- `node scripts/manage_vault.mjs status` — Estado de artículos activos vs bóveda y calendario mensual
- `node scripts/manage_vault.mjs release --count 10` — Adelantar manualmente un lote de bóveda
- `node scripts/generate-image.mjs --all-required` — Pipeline de imágenes con tope estricto de 20

Propiedad de **CARLOS EDEN LINGAN BORJA** (Lima, Peru · `info@charlielingan.com`).
