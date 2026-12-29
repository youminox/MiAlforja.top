export const CHAT_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/mialforja-chat";

export const OPEN_CHAT_EVENT = "mialforja-open-chat";

export function openChatWithPrompt(prompt?: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(OPEN_CHAT_EVENT, { detail: { prompt } }));
}

export function scrollToTools(targetId: "compatibilidad" | "calculadora" = "compatibilidad") {
  if (typeof window === "undefined") return;
  const el = document.getElementById(targetId);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    window.location.href =
      targetId === "compatibilidad"
        ? "/buscador-compatibilidad-moto/"
        : "/calculadora-capacidad-equipaje/";
  }
}
