"use client";

import { useEffect, useRef } from "react";
import { scrollToTools } from "@/lib/chat-constants";

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

export default function RavelMotoShowcaseSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const visual1Ref = useRef<HTMLDivElement | null>(null);
  const visual2Ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const path = pathRef.current;
    const svg = svgRef.current;
    if (!section || !path || !svg) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let totalLen = 0;
    let secTop = 0;
    let secHeight = 1;
    let rafId = 0;

    function buildThread() {
      if (!section || !path || !svg || !visual1Ref.current || !visual2Ref.current) return;
      const rect = section.getBoundingClientRect();
      const W = rect.width;
      const H = rect.height;
      secTop = rect.top + window.scrollY;
      secHeight = Math.max(1, H);

      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      const strokeW = Math.max(5, W * 0.0065);
      path.setAttribute("stroke-width", strokeW.toFixed(2));

      const isMobile = W <= 760;
      const startX = isMobile ? W - 9 : W - 26;

      const r1 = visual1Ref.current.getBoundingClientRect();
      const r2 = visual2Ref.current.getBoundingClientRect();
      const p1 = { x: r1.left - rect.left + r1.width / 2, y: r1.top - rect.top + r1.height / 2 };
      const p2 = { x: r2.left - rect.left + r2.width / 2, y: r2.top - rect.top + r2.height / 2 };

      const pts: { x: number; y: number }[] = isMobile
        ? [
            { x: startX, y: 0 },
            p1,
            { x: startX, y: p1.y + (p2.y - p1.y) * 0.45 },
            p2,
            { x: startX, y: H },
          ]
        : [
            { x: startX, y: 0 },
            p1,
            p2,
            { x: W * 0.5, y: H },
          ];

      let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1];
        const b = pts[i];
        const m = (b.y - a.y) * 0.55;
        d += ` C ${a.x.toFixed(1)} ${(a.y + m).toFixed(1)}, ${b.x.toFixed(1)} ${(b.y - m).toFixed(
          1
        )}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
      }

      path.setAttribute("d", d);
      totalLen = path.getTotalLength();
      path.style.strokeDasharray = `${totalLen}`;
      if (reducedMotion) {
        path.style.strokeDashoffset = "0";
      } else {
        updateDash();
      }
    }

    function updateDash() {
      if (!path || totalLen <= 0) return;
      if (reducedMotion) {
        path.style.strokeDashoffset = "0";
        return;
      }
      const prog = clamp((window.scrollY + window.innerHeight * 0.72 - secTop) / secHeight, 0, 1);
      path.style.strokeDashoffset = `${(totalLen * (1 - prog)).toFixed(1)}`;
    }

    function onScroll() {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateDash);
    }

    buildThread();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", buildThread, { passive: true });
    window.addEventListener("load", buildThread, { passive: true });
    document.fonts?.ready.then(buildThread).catch(() => {});

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", buildThread);
      window.removeEventListener("load", buildThread);
    };
  }, []);

  return (
    <section id="equipaje" ref={sectionRef}>
      {/* Self-drawing Continuous Crimson Touring Strap Thread */}
      <svg id="yarn" ref={svgRef} aria-hidden="true">
        <path
          ref={pathRef}
          fill="none"
          stroke="#c8101a"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div className="showcase-inner">
        <h2
          className="ravel-h"
          style={{ fontSize: "clamp(46px, 8.6vw, 160px)" }}
        >
          Dos mundos.
          <br />
          Una misma ruta.
        </h2>

        {/* Row 1: Hard Aluminum & Polymer Touring System */}
        <article id="rigido" className="row">
          <div ref={visual1Ref} className="row-visual">
            <svg
              viewBox="0 0 640 520"
              role="img"
              aria-label="Ilustración técnica de maletas rígidas de aluminio y baúl trasero con cerradura para moto"
              className="drop-shadow-[0_24px_45px_rgba(16,13,12,0.16)]"
            >
              <rect x="85" y="75" width="470" height="350" rx="34" fill="#100d0c" />
              <rect x="108" y="98" width="424" height="304" rx="22" fill="#d9cdc4" />
              {/* Ribbed aluminum reinforcements */}
              <line x1="138" y1="158" x2="502" y2="158" stroke="#100d0c" strokeWidth="8" strokeOpacity="0.22" />
              <line x1="138" y1="218" x2="502" y2="218" stroke="#100d0c" strokeWidth="8" strokeOpacity="0.22" />
              <line x1="138" y1="278" x2="502" y2="278" stroke="#100d0c" strokeWidth="8" strokeOpacity="0.22" />
              <line x1="138" y1="338" x2="502" y2="338" stroke="#100d0c" strokeWidth="8" strokeOpacity="0.22" />
              {/* Corner polymer bumpers */}
              <rect x="82" y="72" width="66" height="66" rx="18" fill="#100d0c" />
              <rect x="492" y="72" width="66" height="66" rx="18" fill="#100d0c" />
              <rect x="82" y="362" width="66" height="66" rx="18" fill="#100d0c" />
              <rect x="492" y="362" width="66" height="66" rx="18" fill="#100d0c" />
              {/* Top tie-down loops & red latch */}
              <rect x="235" y="42" width="170" height="34" rx="12" fill="#100d0c" />
              <rect x="275" y="102" width="90" height="44" rx="10" fill="#c8101a" />
              <circle cx="320" cy="124" r="9" fill="#ece0d8" />
              {/* Spec pill */}
              <rect x="175" y="446" width="290" height="38" rx="19" fill="#100d0c" />
              <text
                x="320"
                y="471"
                textAnchor="middle"
                fill="#ece0d8"
                fontSize="16"
                fontWeight="900"
                fontFamily="monospace"
              >
                ALUMINIO 1.5mm · MONOKEY / TERRA
              </text>
            </svg>
          </div>

          <div className="row-copy">
            <h3>El Rígido.</h3>
            <p>
              Aluminio forjado y polímeros con cerradura de llave única para asfalto, ciudad y
              grandes rutas con dos cascos integrales a buen recaudo: Givi Outback EVO, Shad SH58X,
              Terra TR55 y SW-Motech TRAX ADV.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => scrollToTools("compatibilidad")}
                className="btn"
              >
                Comprobar mi moto
              </button>
              <a href="/categoria/baules-top-case-traseros/" className="more">
                Ver baúles y aluminio
              </a>
            </div>
          </div>
        </article>

        {/* Row 2: Soft Waterproof & Rackless Adventure System */}
        <article id="blando" className="row">
          <div
            className="row-copy row-second-copy"
            style={{ paddingLeft: "clamp(0px, 5vw, 90px)" }}
          >
            <h3>El Blando.</h3>
            <p>
              Alforjas estancas termoselladas en TPU y PVC 500D, cierre enrollable IPX6 y sistemas
              rackless ultraligeros que absorben caídas en pistas off-road sin dañar tobillos ni
              subchasis: Givi Canyon, Shad TR40, Kriega OS y Rhinowalk.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => scrollToTools("calculadora")}
                className="btn"
              >
                Calcular mis litros
              </button>
              <a href="/categoria/alforjas-blandas-impermeables/" className="more">
                Ver alforjas impermeables
              </a>
            </div>
          </div>

          <div
            ref={visual2Ref}
            className="row-visual row-second-visual"
            style={{ order: 2 }}
          >
            <svg
              viewBox="0 0 640 520"
              role="img"
              aria-label="Ilustración técnica de alforjas blandas impermeables roll-top con correas de compresión para moto trail"
              className="drop-shadow-[0_24px_45px_rgba(10,42,156,0.2)]"
            >
              {/* Soft roll-top silhouette */}
              <path
                d="M140 120 Q320 96 500 120 L526 378 Q526 420 480 426 L160 426 Q114 420 114 378 Z"
                fill="#0a2a9c"
                stroke="#100d0c"
                strokeWidth="10"
              />
              {/* Roll-top collar */}
              <rect x="132" y="88" width="376" height="44" rx="18" fill="#100d0c" />
              <rect x="154" y="102" width="332" height="14" rx="7" fill="#c8101a" />
              {/* Vertical Hypalon / compression straps */}
              <rect x="206" y="132" width="32" height="292" fill="#100d0c" />
              <rect x="402" y="132" width="32" height="292" fill="#100d0c" />
              {/* Quick-release red buckles */}
              <rect x="198" y="240" width="48" height="36" rx="8" fill="#c8101a" />
              <rect x="394" y="240" width="48" height="36" rx="8" fill="#c8101a" />
              {/* MOLLE webbing center */}
              <line x1="274" y1="210" x2="366" y2="210" stroke="#ece0d8" strokeWidth="8" strokeLinecap="round" />
              <line x1="274" y1="258" x2="366" y2="258" stroke="#ece0d8" strokeWidth="8" strokeLinecap="round" />
              <line x1="274" y1="306" x2="366" y2="306" stroke="#ece0d8" strokeWidth="8" strokeLinecap="round" />
              <line x1="274" y1="354" x2="366" y2="354" stroke="#ece0d8" strokeWidth="8" strokeLinecap="round" />
              {/* Spec pill */}
              <rect x="165" y="446" width="310" height="38" rx="19" fill="#0a2a9c" />
              <text
                x="320"
                y="471"
                textAnchor="middle"
                fill="#ece0d8"
                fontSize="16"
                fontWeight="900"
                fontFamily="monospace"
              >
                ROLL-TOP IPX6 · TPU / RACKLESS
              </text>
            </svg>
          </div>
        </article>
      </div>
    </section>
  );
}
