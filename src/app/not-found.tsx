import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-[#ece0d8] pb-24 pt-32">
      <div className="wrap max-w-3xl text-center">
        <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
          Error 404 · Ruta fuera de mapa
        </p>
        <h1 className="ravel-h mt-4 text-5xl sm:text-7xl">Página no encontrada.</h1>
        <p className="mt-5 text-base leading-relaxed text-[#100d0c]/80">
          La guía o comparativa que buscas no está disponible en esta dirección. Vuelve a la portada
          o usa nuestro buscador de compatibilidad por moto.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link href="/" className="btn">
            Volver a MiAlforja.top
          </Link>
          <Link href="/buscador-compatibilidad-moto/" className="more">
            Buscar mi moto
          </Link>
        </div>
      </div>
    </section>
  );
}
