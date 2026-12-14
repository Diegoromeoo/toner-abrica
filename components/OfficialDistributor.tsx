import { Reveal } from "./Reveal";

/**
 * Franja ligera de marca: distribuidores oficiales de FUJIFILM.
 * Movimiento ambiental continuo: barrido de luz (.shine) y punto con pulso,
 * siguiendo la preferencia del dueno de que el sitio se vea vivo sin interaccion.
 */
export function OfficialDistributor() {
  return (
    <section aria-label="Distribuidor oficial FUJIFILM" className="bg-white py-10 sm:py-12">
      <div className="container-ta">
        <Reveal>
          <div className="shine rounded-3xl border border-periwinkle-100 bg-base-gray px-6 py-6 shadow-soft sm:px-10">
            <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:justify-between sm:text-left">
              <div>
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-magenta">
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-magenta-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-magenta" />
                  </span>
                  Distribuidor oficial
                </p>
                <p className="mt-2 text-lg font-bold text-navy sm:text-xl">
                  Somos distribuidores oficiales de FUJIFILM
                </p>
                <p className="mt-1 text-sm text-periwinkle">
                  Productos originales FUJIFILM, directo desde Guadalajara.
                </p>
              </div>

              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/fujifilm.svg"
                alt="FUJIFILM"
                width={254}
                height={43}
                className="h-8 w-auto shrink-0 sm:h-10"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
