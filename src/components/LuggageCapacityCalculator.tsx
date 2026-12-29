"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import AmazonButton from "@/components/AmazonButton";

interface LuggageCapacityCalculatorProps {
  compactTitle?: boolean;
}

type ClimateType = "verano" | "mixto" | "invierno";
type LodgingType = "hotel" | "motocamping";

export default function LuggageCapacityCalculator({
  compactTitle = false,
}: LuggageCapacityCalculatorProps) {
  const [days, setDays] = useState<number>(5);
  const [riders, setRiders] = useState<1 | 2>(1);
  const [lodging, setLodging] = useState<LodgingType>("hotel");
  const [climate, setClimate] = useState<ClimateType>("mixto");
  const [helmetsToStore, setHelmetsToStore] = useState<0 | 1 | 2>(1);
  const [carryTools, setCarryTools] = useState<boolean>(true);
  const [carryElectronics, setCarryElectronics] = useState<boolean>(false);
  const [carryRainSuit, setCarryRainSuit] = useState<boolean>(true);

  const calc = useMemo(() => {
    // Realistic base clothing + personal gear volume
    const effectiveDays = Math.min(days, 10) + Math.max(0, days - 10) * 0.35;
    const perRiderBase = 14 + effectiveDays * 4.5;
    const climateExtra = climate === "verano" ? 0 : climate === "mixto" ? 7 : 15;
    const lodgingExtra = lodging === "motocamping" ? 32 + (riders === 2 ? 12 : 0) : 0;
    const toolsExtra = carryTools ? 5 : 0;
    const elecExtra = carryElectronics ? 8 : 0;
    const rainExtra = carryRainSuit ? 4 * riders : 0;

    const rawLiters =
      (perRiderBase + climateExtra) * (riders === 2 ? 1.75 : 1) +
      lodgingExtra +
      toolsExtra +
      elecExtra +
      rainExtra;

    // 15% realistic packing dead-space margin
    const recommendedLiters = Math.max(
      helmetsToStore === 2 ? 56 : helmetsToStore === 1 ? 36 : 25,
      Math.round((rawLiters * 1.15) / 5) * 5
    );

    // Estimated luggage weight in kg (clothes + gear ~0.18 kg/L, tools heavier)
    const estimatedGearKg = Number(
      (
        recommendedLiters * 0.165 +
        (carryTools ? 2.5 : 0) +
        (lodging === "motocamping" ? 4.8 : 0) +
        (carryElectronics ? 2.2 : 0)
      ).toFixed(1)
    );

    // Weight distribution target (40% Left low / 40% Right low + Tank / 20% Top light)
    const sideEachKg = Number((estimatedGearKg * 0.36).toFixed(1));
    const tankKg = Number((estimatedGearKg * 0.14).toFixed(1));
    const topKg = Number((estimatedGearKg * 0.14).toFixed(1));

    const topCaseAlert =
      topKg > 5
        ? "Atención: supera los 3–5 kg recomendados en parrillas Monolock. Usa parrilla Monokey/Aluminio (hasta 10 kg) y baja el peso denso a las laterales."
        : "Carga superior controlada: minimizas el flaneo del manillar (shimmy) y proteges el subchasis.";

    const setups = [
      {
        title: "Setup Asfalto Rígido (Máxima Seguridad)",
        badge: recommendedLiters >= 95 ? "Gran Turismo" : "Asfalto & Ciudad",
        totalLiters: recommendedLiters >= 95 ? "130 L (58 + 36 + 36 L)" : "58 L Expandible",
        models:
          recommendedLiters >= 95
            ? "Shad SH58X Expandable + Laterales Shad SH36 (3P System)"
            : helmetsToStore === 2
              ? "Shad SH58X Expandable (46–58 L, 2 cascos integrales)"
              : "Givi V47NNT Monokey + Bolsa Depósito Tanklock ST611",
        queryES:
          recommendedLiters >= 95
            ? "Shad SH58X SH36 maletas moto"
            : "Shad SH58X Expandable baul moto",
        queryUS:
          recommendedLiters >= 95
            ? "Shad SH58X SH36 motorcycle luggage"
            : "Shad SH58X Expandable top case",
      },
      {
        title: "Setup Trail / Adventure Impermeable",
        badge: lodging === "motocamping" ? "Ideal Motocamping" : "Mixto On/Off",
        totalLiters: recommendedLiters >= 90 ? "90–108 L" : "50–70 L",
        models:
          recommendedLiters >= 90
            ? "Givi GRT720 Canyon (25+25 L) + Rulo Givi EA115BK (40 L) + Tanklock XS308"
            : "Givi GRT720 Canyon (50 L) + Kriega US-20 Drypack",
        queryES: "Givi GRT720 Canyon alforjas impermeables",
        queryUS: "Givi GRT720 Canyon waterproof saddlebags",
      },
      {
        title: "Setup Rackless Calidad-Precio (Sin Herrajes)",
        badge: "Ahorro Inteligente",
        totalLiters: recommendedLiters >= 85 ? "88 L (48 + 40 L)" : "48–68 L",
        models:
          recommendedLiters >= 85
            ? "Rhinowalk Alforjas 48L (MT1448) + Rulo Estanco 40L + Correas ROK Straps"
            : "Rhinowalk Alforjas Impermeables 48L + Bolsa Sillín Modular 20L",
        queryES: "Rhinowalk alforjas impermeables moto 48L",
        queryUS: "Rhinowalk waterproof motorcycle saddlebags 48L",
      },
    ];

    return {
      recommendedLiters,
      estimatedGearKg,
      sideEachKg,
      tankKg,
      topKg,
      topCaseAlert,
      setups,
    };
  }, [
    days,
    riders,
    lodging,
    climate,
    helmetsToStore,
    carryTools,
    carryElectronics,
    carryRainSuit,
  ]);

  return (
    <section
      id="calculadora"
      className="relative z-10 scroll-mt-24 border-t border-[#100d0c]/12 bg-[#ece0d8] py-16 sm:py-24"
    >
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full bg-[#0a2a9c] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
              Herramienta 02 · Litros, Kilogramos y Centro de Gravedad
            </span>
            {compactTitle ? (
              <h2 className="ravel-h mt-4 text-4xl sm:text-6xl">
                Calculadora de capacidad de almacenamiento.
              </h2>
            ) : (
              <h1 className="ravel-h mt-4 text-4xl sm:text-6xl">
                Calculadora de capacidad de equipaje para moto (Litros y Pesos).
              </h1>
            )}
            <p className="mt-4 text-base leading-relaxed text-[#100d0c]/80">
              Ajusta la duración de tu ruta, si viajas solo o a dúo, el alojamiento y el clima para
              calcular exactamente cuántos litros necesitas (con un 15% de margen real de empaque) y
              cómo repartir el peso sin afectar la estabilidad de la moto.
            </p>
          </div>
          {compactTitle && (
            <Link href="/calculadora-capacidad-equipaje/" className="more">
              Abrir calculadora dedicada
            </Link>
          )}
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Controls Column */}
          <div className="space-y-6 rounded-[2rem] border border-[#100d0c]/15 bg-white p-6 shadow-sm sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="calc-days"
                  className="font-mono text-xs font-bold uppercase tracking-wider text-[#100d0c]/75"
                >
                  Duración del viaje
                </label>
                <span className="rounded-full bg-[#c8101a] px-3 py-0.5 font-mono text-xs font-black text-white">
                  {days} {days === 1 ? "día" : "días"}
                </span>
              </div>
              <input
                id="calc-days"
                type="range"
                min={1}
                max={21}
                value={days}
                onChange={(e) => setDays(Number(e.target.value))}
                className="mt-3 w-full accent-[#c8101a]"
              />
              <div className="mt-1 flex justify-between font-mono text-[10px] text-[#100d0c]/55">
                <span>1 día</span>
                <span>7 días</span>
                <span>14 días</span>
                <span>21 días</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#100d0c]/70">
                  Ocupantes
                </p>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {([1, 2] as const).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRiders(r)}
                      className={`rounded-xl py-2.5 text-xs font-black transition-colors ${
                        riders === r
                          ? "bg-[#100d0c] text-white"
                          : "border border-[#100d0c]/15 bg-[#faf5f2] text-[#100d0c]"
                      }`}
                    >
                      {r === 1 ? "Solo" : "A dúo (2)"}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#100d0c]/70">
                  Alojamiento
                </p>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {(
                    [
                      { id: "hotel", label: "Hotel" },
                      { id: "motocamping", label: "Camping" },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setLodging(opt.id)}
                      className={`rounded-xl py-2.5 text-xs font-black transition-colors ${
                        lodging === opt.id
                          ? "bg-[#100d0c] text-white"
                          : "border border-[#100d0c]/15 bg-[#faf5f2] text-[#100d0c]"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#100d0c]/70">
                Clima previsto en ruta
              </p>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {(
                  [
                    { id: "verano", label: "Verano" },
                    { id: "mixto", label: "Mixto / Lluvia" },
                    { id: "invierno", label: "Invierno" },
                  ] as const
                ).map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setClimate(c.id)}
                    className={`rounded-xl py-2.5 text-xs font-black transition-colors ${
                      climate === c.id
                        ? "bg-[#0a2a9c] text-white"
                        : "border border-[#100d0c]/15 bg-[#faf5f2] text-[#100d0c]"
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#100d0c]/70">
                Guardar cascos integrales en paradas
              </p>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {([0, 1, 2] as const).map((h) => (
                  <button
                    key={h}
                    type="button"
                    onClick={() => setHelmetsToStore(h)}
                    className={`rounded-xl py-2.5 text-xs font-black transition-colors ${
                      helmetsToStore === h
                        ? "bg-[#c8101a] text-white"
                        : "border border-[#100d0c]/15 bg-[#faf5f2] text-[#100d0c]"
                    }`}
                  >
                    {h === 0 ? "No necesito" : h === 1 ? "1 casco" : "2 cascos"}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 border-t border-[#100d0c]/10 pt-4">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#100d0c]/70">
                Equipamiento adicional
              </p>
              <label className="flex cursor-pointer items-center gap-3 text-sm font-semibold">
                <input
                  type="checkbox"
                  checked={carryTools}
                  onChange={(e) => setCarryTools(e.target.checked)}
                  className="h-4 w-4 accent-[#c8101a]"
                />
                <span>Herramientas, compresor y kit pinchazos (+5 L / +2.5 kg)</span>
              </label>
              <label className="flex cursor-pointer items-center gap-3 text-sm font-semibold">
                <input
                  type="checkbox"
                  checked={carryRainSuit}
                  onChange={(e) => setCarryRainSuit(e.target.checked)}
                  className="h-4 w-4 accent-[#c8101a]"
                />
                <span>Traje impermeable completo (+{4 * riders} L)</span>
              </label>
              <label className="flex cursor-pointer items-center gap-3 text-sm font-semibold">
                <input
                  type="checkbox"
                  checked={carryElectronics}
                  onChange={(e) => setCarryElectronics(e.target.checked)}
                  className="h-4 w-4 accent-[#c8101a]"
                />
                <span>Portátil, cámara fotográfica o dron (+8 L / +2.2 kg)</span>
              </label>
            </div>
          </div>

          {/* Results Column */}
          <div className="space-y-6 lg:col-span-7">
            <div className="rounded-[2rem] bg-[#100d0c] p-6 text-[#ece0d8] sm:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-white/8 p-5">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#ff9da2]">
                    Capacidad Recomendada Total
                  </p>
                  <p className="mt-2 text-5xl font-black tracking-[-0.05em] text-white">
                    {calc.recommendedLiters} L
                  </p>
                  <p className="mt-1 text-xs text-[#ece0d8]/75">
                    Incluye +15% de margen real para volumen muerto y compras en ruta
                  </p>
                </div>

                <div className="rounded-2xl bg-white/8 p-5">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#ff9da2]">
                    Peso Estimado de Carga
                  </p>
                  <p className="mt-2 text-5xl font-black tracking-[-0.05em] text-white">
                    {calc.estimatedGearKg} kg
                  </p>
                  <p className="mt-1 text-xs text-[#ece0d8]/75">
                    (Sin contar el peso propio de las maletas y herrajes)
                  </p>
                </div>
              </div>

              {/* Weight Distribution Bar */}
              <div className="mt-6 rounded-2xl bg-white/6 p-5">
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#ece0d8]/80">
                  Reparto Dinámico Recomendado (Centro de Gravedad Bajo)
                </p>
                <div className="mt-3 flex h-4 overflow-hidden rounded-full bg-white/15">
                  <div className="w-[36%] bg-[#0a2a9c]" title="Lateral Izquierda" />
                  <div className="w-[36%] bg-[#7a4a00]" title="Lateral Derecha" />
                  <div className="w-[14%] bg-[#ece0d8]" title="Depósito" />
                  <div className="w-[14%] bg-[#c8101a]" title="Baúl Superior" />
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
                  <div>
                    <span className="font-bold text-white">Lat. Izq:</span> {calc.sideEachKg} kg
                  </div>
                  <div>
                    <span className="font-bold text-white">Lat. Der:</span> {calc.sideEachKg} kg
                  </div>
                  <div>
                    <span className="font-bold text-white">Depósito:</span> {calc.tankKg} kg
                  </div>
                  <div>
                    <span className="font-bold text-[#ff9da2]">Baúl (ligero):</span> {calc.topKg} kg
                  </div>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#ece0d8]/80">
                  {calc.topCaseAlert}
                </p>
              </div>
            </div>

            {/* 3 Ready-to-Buy Amazon Setups */}
            <div className="grid gap-4 sm:grid-cols-3">
              {calc.setups.map((setup) => (
                <div
                  key={setup.title}
                  className="flex flex-col justify-between rounded-3xl border border-[#100d0c]/15 bg-white p-5 shadow-sm"
                >
                  <div>
                    <span className="inline-flex rounded-full bg-[#c8101a]/12 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#c8101a]">
                      {setup.badge}
                    </span>
                    <h3 className="mt-2.5 text-lg font-black leading-snug tracking-tight text-[#100d0c]">
                      {setup.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs font-bold text-[#0a2a9c]">
                      {setup.totalLiters}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#100d0c]/80">{setup.models}</p>
                  </div>
                  <div className="mt-4">
                    <AmazonButton
                      queryES={setup.queryES}
                      queryUS={setup.queryUS}
                      label="Ver setup"
                      className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full bg-[#c8101a] px-4 py-2 text-xs font-black text-white transition-colors hover:bg-[#a90c15]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
