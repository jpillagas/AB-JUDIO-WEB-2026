import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { site, ecuadorLanding } from "@/lib/site";
import { media } from "@/lib/media";
import PortraitFrame from "@/components/cinematic/PortraitFrame";

export default function CinematicHero() {
  return (
    <div className="bg-black">
      <section
        aria-labelledby="hero-usa-heading"
        className="relative flex min-h-[100svh] flex-col overflow-hidden bg-black text-white"
      >
        <div className="absolute inset-0" aria-hidden>
          <Image
            src={media.hero.background}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/88 via-black/70 to-black/45" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80" />
        </div>

        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 -top-32 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(201,168,106,0.22)_0%,transparent_68%)]"
        />

        <div className="container-x relative z-10 flex flex-1 flex-col justify-center pb-14 pt-24 md:pb-16 md:pt-28 lg:pt-32">
          <div className="grid items-center gap-6 md:grid-cols-12 md:gap-6 lg:gap-10">
            <div className="md:col-span-6">
              <p className="font-display text-sm font-medium uppercase tracking-[0.28em] text-gold">
                Estados Unidos
              </p>
              <h1 id="hero-usa-heading" className="mt-4">
                <span className="block font-display text-4xl font-semibold leading-[1.05] sm:text-5xl lg:text-6xl">
                  El Abogado Judío
                </span>
                <span className="mt-4 flex items-center gap-3 font-display text-sm font-medium uppercase tracking-[0.28em] text-gold sm:text-base">
                  <span className="h-px w-6 bg-gold/80" />
                  {site.legalName}
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg md:mt-8">
                Defensa legal experta para la comunidad hispana. Protegemos tus
                derechos en casos de Inmigración, Lesiones y Bienes Raíces en
                NY, NJ y CT.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4 md:mt-10">
                <Link href={site.bookingSectionHref} className="btn-primary">
                  Agendar Cita Gratis <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/servicios" className="btn-secondary">
                  Ver Servicios
                </Link>
              </div>
            </div>

            <div className="mx-auto w-full max-w-[260px] md:col-span-6 md:mx-0 md:flex md:max-w-none md:justify-center">
              <PortraitFrame
                src={media.hero.portrait}
                alt="Mark Neuhauser – Abogado, Neuhauser Law"
                priority
                className="w-full max-w-[220px] sm:max-w-[260px] md:max-w-[320px] lg:max-w-[380px]"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="relative z-20 bg-black">
        <p className="container-x flex items-center gap-4 py-4 sm:py-5">
          <span
            aria-hidden
            className="h-px flex-1 bg-gradient-to-r from-transparent via-gold/70 to-gold"
          />
          <span className="shrink-0 text-center font-display text-[11px] font-medium uppercase tracking-[0.28em] text-gold sm:text-xs">
            LATAM – Cuenca, Ecuador
          </span>
          <span
            aria-hidden
            className="h-px flex-1 bg-gradient-to-l from-transparent via-gold/70 to-gold"
          />
        </p>
      </div>

      <section
        aria-labelledby="hero-ecuador-heading"
        className="relative flex min-h-[72svh] flex-col overflow-hidden bg-black text-white lg:min-h-[40rem] xl:min-h-[44rem]"
      >
        <div className="absolute inset-0" aria-hidden>
          <Image
            src={media.sections.ecuadorOffice}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-[center_42%]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-black/10" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/80" />
        </div>

        <div className="container-x relative z-10 flex flex-1 flex-col justify-end pb-16 pt-12 sm:pb-28 md:pt-16">
          <div className="relative max-w-xl lg:max-w-2xl">
            <div
              aria-hidden
              className="absolute -inset-y-6 -left-3 right-0 bg-gradient-to-r from-black/80 via-black/55 to-transparent sm:-left-4 sm:via-black/40"
            />
            <div className="relative border-l border-gold/60 pl-6 sm:pl-8">
              <h2
                id="hero-ecuador-heading"
                className="font-display text-4xl font-semibold leading-[1.05] sm:text-5xl lg:text-6xl"
              >
                Misma marca.
                <br />
                <span className="text-gold">También en Ecuador.</span>
              </h2>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
                El Abogado Judío abre presencia en Cuenca para acompañarte con
                la misma seriedad y cercanía, ahora desde Ecuador.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <Link
                  href={ecuadorLanding.path}
                  className="btn-primary justify-center whitespace-nowrap px-4 text-[10px] tracking-[0.12em] min-[380px]:px-5 min-[380px]:text-[11px] min-[380px]:tracking-[0.14em] sm:px-7 sm:text-sm sm:tracking-widest"
                >
                  Conoce Abogado Judío Ecuador{" "}
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </Link>
                <Link
                  href={site.bookingSectionHref}
                  className="btn-secondary justify-center"
                >
                  Agendar Cita
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
