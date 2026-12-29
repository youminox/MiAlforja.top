"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  MOTO_BRANDS,
  MOTO_COMPATIBILITY_DB,
  type MotoCategory,
} from "@/lib/moto-compatibility-data";
import AmazonButton from "@/components/AmazonButton";
import { openChatWithPrompt } from "@/lib/chat-constants";

interface MotoCompatibilityFinderProps {
  publishedSlugs?: string[];
  compactTitle?: boolean;
}

const CATEGORIES: ("Todas" | MotoCategory)[] = [
  "Todas",
  "Trail / Adventure",
  "Sport-Touring",
  "Naked",
  "Custom / Cruiser",
  "Scooter / Maxiscooter",
  "Retro / Scrambler",
];

export default function MotoCompatibilityFinder({
  publishedSlugs = [],
  compactTitle = false,
}: MotoCompatibilityFinderProps) {
  const [selectedBrand, setSelectedBrand] = useState<string>("BMW");
  const [selectedCategory, setSelectedCategory] = useState<"Todas" | MotoCategory>("Todas");
  const [searchText, setSearchText] = useState<string>("");
  const [selectedMotoId, setSelectedMotoId] = useState<string>("bmw-r1250gs");

  const publishedSet = useMemo(() => new Set(publishedSlugs), [publishedSlugs]);

  const filteredMotos = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    return MOTO_COMPATIBILITY_DB.filter((m) => {
      if (q) {
        return `${m.brand} ${m.model} ${m.years} ${m.category}`.toLowerCase().includes(q);
      }
      const brandOk = selectedBrand === "Todas" || m.brand === selectedBrand;
      const catOk = selectedCategory === "Todas" || m.category === selectedCategory;
      return brandOk && catOk;
    });
  }, [selectedBrand, selectedCategory, searchText]);

  const activeMoto = useMemo(() => {
    return (
      filteredMotos.find((m) => m.id === selectedMotoId) ||
      filteredMotos[0] ||
      MOTO_COMPATIBILITY_DB[0]
    );
  }, [filteredMotos, selectedMotoId]);

  const handleBrandChange = (brand: string) => {
    setSelectedBrand(brand);
    setSearchText("");
    const first = MOTO_COMPATIBILITY_DB.find(
      (m) =>
        (brand === "Todas" || m.brand === brand) &&
        (selectedCategory === "Todas" || m.category === selectedCategory)
    );
    if (first) setSelectedMotoId(first.id);
  };

  return (
    <section
      id="compatibilidad"
      className="relative z-10 scroll-mt-24 border-t border-[#100d0c]/12 bg-[#f6eee9] py-16 sm:py-24"
    >
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
              Herramienta 01 · Base de {MOTO_COMPATIBILITY_DB.length} Motocicletas Reales
            </span>
            {compactTitle ? (
              <h2 className="ravel-h mt-4 text-4xl sm:text-6xl">
                Buscador de compatibilidad por moto.
              </h2>
            ) : (
              <h1 className="ravel-h mt-4 text-4xl sm:text-6xl">
                Buscador de compatibilidad de alforjas y baúles por moto.
              </h1>
            )}
            <p className="mt-4 text-base leading-relaxed text-[#100d0c]/80">
              Selecciona la marca, modelo y generación de tu moto para comprobar qué anclajes
              <strong> Givi (Monokey / Monolock / Tanklock)</strong>,{" "}
              <strong>SHAD (Top Master / 3P / 4P / Click System)</strong>,{" "}
              <strong>SW-Motech (PRO / SLC)</strong> o sistemas <strong>Rackless</strong> encajan
              sin quemar el escape ni sobrecargar el subchasis.
            </p>
          </div>
          {compactTitle && (
            <Link href="/buscador-compatibilidad-moto/" className="more">
              Abrir buscador a pantalla completa
            </Link>
          )}
        </div>

        {/* Filter Controls */}
        <div className="mt-8 rounded-[2rem] border border-[#100d0c]/15 bg-white p-6 shadow-sm sm:p-8">
          <div className="grid gap-4 md:grid-cols-12">
            <div className="md:col-span-4">
              <label
                htmlFor="moto-search"
                className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#100d0c]/65"
              >
                Buscar moto por nombre o año
              </label>
              <input
                id="moto-search"
                type="text"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Ej. Ténéré 700, V-Strom, Rebel 500, XMAX..."
                className="mt-2 w-full rounded-2xl border border-[#100d0c]/20 bg-[#faf5f2] px-4 py-3 text-sm font-semibold text-[#100d0c] placeholder:text-[#100d0c]/45 focus:border-[#c8101a] focus:outline-none"
              />
            </div>

            <div className="md:col-span-3">
              <label
                htmlFor="moto-brand"
                className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#100d0c]/65"
              >
                Marca
              </label>
              <select
                id="moto-brand"
                value={selectedBrand}
                onChange={(e) => handleBrandChange(e.target.value)}
                className="mt-2 w-full rounded-2xl border border-[#100d0c]/20 bg-[#faf5f2] px-4 py-3 text-sm font-bold text-[#100d0c] focus:border-[#c8101a] focus:outline-none"
              >
                <option value="Todas">Todas las marcas ({MOTO_COMPATIBILITY_DB.length})</option>
                {MOTO_BRANDS.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-5">
              <label
                htmlFor="moto-model"
                className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#100d0c]/65"
              >
                Modelo y Año / Generación ({filteredMotos.length} disponibles)
              </label>
              <select
                id="moto-model"
                value={activeMoto.id}
                onChange={(e) => setSelectedMotoId(e.target.value)}
                className="mt-2 w-full rounded-2xl border border-[#100d0c]/20 bg-[#faf5f2] px-4 py-3 text-sm font-bold text-[#100d0c] focus:border-[#c8101a] focus:outline-none"
              >
                {filteredMotos.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.brand} {m.model} ({m.years}) — {m.category}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setSelectedBrand("Todas");
                  setSearchText("");
                }}
                className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] font-bold transition-colors ${
                  selectedCategory === cat
                    ? "bg-[#100d0c] text-[#ece0d8]"
                    : "border border-[#100d0c]/15 bg-[#faf5f2] text-[#100d0c]/75 hover:border-[#c8101a] hover:text-[#c8101a]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Active Motorcycle Technical Compatibility Result */}
          <div className="mt-8 rounded-[1.75rem] bg-[#100d0c] p-6 text-[#ece0d8] sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/12 pb-6">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#c8101a] px-3 py-0.5 font-mono text-[11px] font-bold uppercase text-white">
                    {activeMoto.category}
                  </span>
                  <span className="rounded-full bg-white/12 px-3 py-0.5 font-mono text-[11px] font-bold text-[#ece0d8]">
                    Generación {activeMoto.years}
                  </span>
                </div>
                <h3 className="mt-3 text-3xl font-black tracking-[-0.04em] text-white sm:text-4xl">
                  {activeMoto.brand} {activeMoto.model}
                </h3>
              </div>

              <div className="rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-right">
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#ff9da2]">
                  Carga útil máx. en parrilla trasera
                </p>
                <p className="mt-0.5 text-2xl font-black text-white">
                  Hasta {activeMoto.rearRackMaxKg} kg
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl bg-white/6 p-4">
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#ff9da2]">
                  Geometría de escape y colín
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#ece0d8]/90">
                  {activeMoto.exhaustLayout}
                </p>
                <p className="mt-3 font-mono text-[11px] font-bold uppercase tracking-wider text-[#ff9da2]">
                  Depósito de combustible
                </p>
                <p className="mt-1 text-sm text-[#ece0d8]/90">{activeMoto.tankMaterial}</p>
              </div>

              <div className="rounded-2xl bg-white/6 p-4 space-y-2.5 text-sm">
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#ff9da2]">
                  Sistemas y Herrajes Compatibles
                </p>
                <p>
                  <strong className="text-white">GIVI:</strong>{" "}
                  <span className="text-[#ece0d8]/85">{activeMoto.giviSystem}</span>
                </p>
                <p>
                  <strong className="text-white">SHAD:</strong>{" "}
                  <span className="text-[#ece0d8]/85">{activeMoto.shadSystem}</span>
                </p>
                <p>
                  <strong className="text-white">SW-Motech:</strong>{" "}
                  <span className="text-[#ece0d8]/85">{activeMoto.swMotechSystem}</span>
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-[#c8101a]/45 bg-[#c8101a]/14 px-4 py-3 text-xs leading-relaxed text-[#ece0d8]">
              <strong className="text-white">Nota práctica de montaje / Rackless:</strong>{" "}
              {activeMoto.racklessNote}
            </div>

            {/* 3 Recommended Luggage Cards */}
            <div className="mt-6 grid gap-4 lg:grid-cols-3">
              {[
                { slot: "Baúl / Bolsa Trasera", item: activeMoto.recommendedTopCase },
                { slot: "Maletas Laterales / Alforjas", item: activeMoto.recommendedSideLuggage },
                { slot: "Bolsa Sobredepósito / Extra", item: activeMoto.recommendedTankBag },
              ].map(({ slot, item }) => (
                <div
                  key={slot}
                  className="flex flex-col justify-between rounded-2xl border border-white/12 bg-[#ece0d8] p-5 text-[#100d0c]"
                >
                  <div>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#c8101a]">
                      {slot}
                    </span>
                    <h4 className="mt-1.5 text-lg font-black leading-snug tracking-tight">
                      {item.name}
                    </h4>
                    <p className="mt-1 font-mono text-xs font-bold text-[#0a2a9c]">
                      Capacidad: {item.capacity}
                    </p>
                  </div>
                  <div className="mt-4 flex flex-col gap-2">
                    <AmazonButton
                      queryES={item.queryES}
                      queryUS={item.queryUS}
                      label="Ver en Amazon"
                      className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full bg-[#c8101a] px-4 py-2 text-xs font-black text-white transition-colors hover:bg-[#a90c15]"
                    />
                    {item.reviewSlug && publishedSet.has(item.reviewSlug) && (
                      <Link
                        href={`/${item.reviewSlug}/`}
                        className="text-center font-mono text-[11px] font-bold text-[#100d0c] underline hover:text-[#c8101a]"
                      >
                        Leer análisis técnico →
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/12 pt-4 text-xs text-[#ece0d8]/75">
              <span>
                ¿Tu moto es de un año especial o lleva escape aftermarket (Akrapovič, Arrow, SC
                Project)?
              </span>
              <button
                type="button"
                onClick={() =>
                  openChatWithPrompt(
                    `Necesito comprobar compatibilidad de alforjas y baúl para mi ${activeMoto.brand} ${activeMoto.model} (${activeMoto.years}).`
                  )
                }
                className="font-mono font-bold text-[#ff9da2] underline hover:text-white"
              >
                Preguntar al Asesor IA de MiAlforja →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
