"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";
import {
  detectUserAmazonRegion,
  REGION_EVENT,
  type AmazonRegion,
} from "@/lib/amazon";

export interface ChatRecommendedProduct {
  name: string;
  title?: string | null;
  badge?: string | null;
  category?: string | null;
  asin?: string | null;
  image_url?: string | null;
  detail_page_url: string;
  region: "ES" | "US";
  live: boolean;
  price_display?: string | null;
  list_price_display?: string | null;
  savings_percentage?: number | null;
  in_stock?: boolean | null;
  is_out_of_stock?: boolean;
  fetched_at?: string | null;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  recommended_products?: ChatRecommendedProduct[];
}

const DEFAULT_WELCOME =
  "¡Hola! Soy el asesor especializado en equipaje para moto de MiAlforja.top. Dime tu marca, modelo y año de motocicleta o cuántos días vas a viajar, y te recomiendo alforjas, maletas laterales, baúl trasero o bolsas sobredepósito compatibles en Amazon además de resolver dudas de ITV, herrajes o reparto de pesos.";

const INITIAL_SUGGESTIONS = [
  "¿Qué baúl de 2 cascos recomiendas: Shad SH58X o Givi Trekker Outback EVO 58?",
  "¿Alforjas impermeables sin soportes (rackless) para una Yamaha Ténéré 700?",
  "¿Cuántos litros necesito para viajar 7 días en moto con pasajero?",
];

function ChatProductCard({
  product,
  activeRegion,
}: {
  product: ChatRecommendedProduct;
  activeRegion: AmazonRegion;
}) {
  const [imgErr, setImgErr] = useState(false);

  // Strict Hybrid Mode: live EUR pricing & stock ONLY when ES + live + price_display
  const showLivePrice =
    activeRegion === "ES" &&
    product.region === "ES" &&
    product.live === true &&
    Boolean(product.price_display);

  const showLiveImage =
    activeRegion === "ES" &&
    product.region === "ES" &&
    Boolean(product.image_url) &&
    !imgErr;

  const displayTitle = product.name || product.title || "Equipaje moto en Amazon";
  const storeTag =
    product.region === "ES" && activeRegion === "ES" ? "Amazon.es" : "Amazon";

  return (
    <div className="rounded-2xl border border-[#100d0c]/14 bg-white p-3 shadow-xs transition-colors hover:border-[#c8101a]/50">
      <div className="flex items-start gap-2.5">
        {showLiveImage && product.image_url && (
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-[#100d0c]/10 bg-white p-1.5">
            <img
              src={product.image_url}
              alt={displayTitle}
              loading="lazy"
              onError={() => setImgErr(true)}
              className="max-h-full max-w-full object-contain"
            />
          </div>
        )}

        <div className="min-w-0 flex-1">
          {product.badge && (
            <span className="inline-flex rounded-full bg-[#c8101a]/12 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-[#c8101a]">
              {product.badge}
            </span>
          )}
          <p className="mt-1 line-clamp-2 text-xs font-black leading-snug text-[#100d0c]">
            {displayTitle}
          </p>

          {showLivePrice && (
            <div className="mt-1.5 flex flex-wrap items-baseline gap-1.5">
              <span className="font-mono text-sm font-black text-[#100d0c]">
                {product.price_display}
              </span>
              {product.list_price_display &&
                product.list_price_display !== product.price_display && (
                  <span className="font-mono text-[10px] text-[#100d0c]/45 line-through">
                    {product.list_price_display}
                  </span>
                )}
              {typeof product.savings_percentage === "number" &&
                product.savings_percentage > 0 && (
                  <span className="rounded bg-emerald-600 px-1.5 py-0.5 font-mono text-[9px] font-bold text-white">
                    -{product.savings_percentage}%
                  </span>
                )}
              {product.is_out_of_stock ? (
                <span className="font-mono text-[10px] font-bold text-amber-800">
                  Sin stock
                </span>
              ) : product.in_stock ? (
                <span className="font-mono text-[10px] font-bold text-emerald-700">
                  ✓ En stock
                </span>
              ) : null}
            </div>
          )}

          <div className="mt-2">
            <a
              href={product.detail_page_url}
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#c8101a] px-3 py-1 text-[11px] font-black text-white transition-colors hover:bg-[#a90c15]"
            >
              <span>Ver en {storeTag}</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [region, setRegion] = useState<AmazonRegion>("ES");
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: DEFAULT_WELCOME },
  ]);
  const [suggestions, setSuggestions] = useState<string[]>(INITIAL_SUGGESTIONS);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [visitorId, setVisitorId] = useState<string>("mialforja-visitor");
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onRegion = (e: Event) => {
      const custom = e as CustomEvent<AmazonRegion>;
      if (custom.detail === "ES" || custom.detail === "US") {
        setRegion(custom.detail);
      }
    };
    window.addEventListener(REGION_EVENT, onRegion);

    try {
      let vid = localStorage.getItem("mialforja_visitor_id");
      if (!vid) {
        vid = `ma-${Math.random().toString(36).slice(2, 10)}`;
        localStorage.setItem("mialforja_visitor_id", vid);
      }
      setVisitorId(vid);
      const savedSess = localStorage.getItem("mialforja_chat_session_id");
      if (savedSess) setSessionId(savedSess);
    } catch {
      // ignore
    }

    fetch(CHAT_ENDPOINT)
      .then((r) => r.json())
      .then((d) => {
        if (d?.ok && d?.config?.welcome_message) {
          setMessages([{ role: "assistant", content: d.config.welcome_message }]);
        }
      })
      .catch(() => {});

    const onOpenEvent = (ev: Event) => {
      const custom = ev as CustomEvent<{ prompt?: string }>;
      setOpen(true);
      if (custom?.detail?.prompt) setInput(custom.detail.prompt);
    };
    window.addEventListener(OPEN_CHAT_EVENT, onOpenEvent);
    return () => {
      window.removeEventListener(REGION_EVENT, onRegion);
      window.removeEventListener(OPEN_CHAT_EVENT, onOpenEvent);
    };
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  async function sendMessage(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;

    const currentRegion = detectUserAmazonRegion();
    setRegion(currentRegion);
    setMessages((prev) => [...prev, { role: "user", content: clean }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          visitor_id: visitorId,
          session_id: sessionId,
          page_url: window.location.href,
          region: currentRegion,
          message: clean,
        }),
      });
      const data = await res.json();
      if (data?.ok) {
        if (data.session_id) {
          setSessionId(data.session_id);
          try {
            localStorage.setItem("mialforja_chat_session_id", data.session_id);
          } catch {
            // ignore
          }
        }
        const recs: ChatRecommendedProduct[] = Array.isArray(data.recommended_products)
          ? data.recommended_products
          : [];
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: data.reply,
            recommended_products: recs.length > 0 ? recs : undefined,
          },
        ]);
        if (Array.isArray(data.suggested_options) && data.suggested_options.length > 0) {
          setSuggestions(data.suggested_options);
        }
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              "No pude responder en este instante. Prueba de nuevo en unos segundos o usa nuestro Buscador de Compatibilidad en MiAlforja.top/buscador-compatibilidad-moto/.",
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Error temporal de conexión. Mientras tanto, prueba nuestro Buscador de Compatibilidad o la Calculadora de Capacidad de Equipaje en la portada de MiAlforja.top.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex h-14 items-center gap-2.5 rounded-full bg-[#100d0c] px-5 text-sm font-black text-[#ece0d8] shadow-2xl ring-2 ring-[#c8101a] transition-transform duration-300 hover:scale-105 hover:bg-[#c8101a] hover:text-white"
          aria-label="Abrir asesor experto en alforjas y equipaje para moto"
        >
          <span className="inline-block h-2.5 w-2.5 animate-pulse rounded-full bg-[#c8101a]" />
          <span>Asesor MiAlforja IA</span>
        </button>
      ) : (
        <div className="flex h-[540px] w-[min(92vw,405px)] flex-col overflow-hidden rounded-[1.75rem] border border-[#100d0c]/20 bg-[#ece0d8] shadow-2xl">
          <div className="flex items-center justify-between bg-[#100d0c] px-5 py-4 text-[#ece0d8]">
            <div>
              <p className="text-sm font-black tracking-tight text-white">
                Asesor Experto · MiAlforja.top
              </p>
              <p className="text-[11px] text-[#ece0d8]/70">
                Alforjas, maletas y baúles ·{" "}
                {region === "ES" ? "🇪🇸 Amazon.es" : "🌎 Amazon USA/Latam"}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-sm font-bold text-white hover:bg-[#c8101a]"
              aria-label="Cerrar chat"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
            {messages.map((m, idx) => {
              const hasLiveEsCard = Boolean(
                region === "ES" &&
                  m.recommended_products?.some(
                    (p) => p.region === "ES" && p.live && Boolean(p.price_display)
                  )
              );

              return (
                <div
                  key={idx}
                  className={`flex flex-col ${
                    m.role === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-4 py-2.5 leading-relaxed whitespace-pre-wrap ${
                      m.role === "user"
                        ? "bg-[#c8101a] text-white"
                        : "border border-[#100d0c]/10 bg-white text-[#100d0c]"
                    }`}
                  >
                    {m.content}
                  </div>

                  {m.role === "assistant" &&
                    m.recommended_products &&
                    m.recommended_products.length > 0 && (
                      <div className="mt-2 w-full max-w-[92%] space-y-2">
                        <p className="px-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#100d0c]/60">
                          Productos recomendados en Amazon
                        </p>
                        {m.recommended_products.map((prod, pIdx) => (
                          <ChatProductCard
                            key={`${prod.asin || prod.name}-${pIdx}`}
                            product={prod}
                            activeRegion={region}
                          />
                        ))}
                        {hasLiveEsCard && (
                          <p className="px-1 text-[10px] text-[#100d0c]/55">
                            Precios y stock de Amazon.es sujetos a cambios.
                          </p>
                        )}
                      </div>
                    )}
                </div>
              );
            })}
            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl border border-[#100d0c]/10 bg-white px-4 py-2 text-xs font-bold text-[#100d0c]/60">
                  Verificando compatibilidad de herrajes y modelos en Amazon...
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {suggestions.length > 0 && messages.length <= 2 && (
            <div className="flex flex-wrap gap-1.5 border-t border-[#100d0c]/10 bg-[#f6eee9] px-3 py-2">
              {suggestions.slice(0, 2).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => sendMessage(s)}
                  className="rounded-full border border-[#100d0c]/15 bg-white px-3 py-1 text-left text-[11px] font-bold text-[#100d0c] transition-colors hover:border-[#c8101a] hover:text-[#c8101a]"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-[#100d0c]/12 bg-white p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Consulta tu moto, baúl o capacidad en litros..."
              className="flex-1 rounded-full border border-[#100d0c]/15 bg-[#faf5f2] px-4 py-2 text-sm text-[#100d0c] placeholder:text-[#100d0c]/45 focus:border-[#c8101a] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="inline-flex h-10 items-center justify-center rounded-full bg-[#c8101a] px-4 text-xs font-black text-white transition-colors hover:bg-[#a90c15] disabled:opacity-40"
            >
              Enviar
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
