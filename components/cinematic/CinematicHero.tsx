"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { site, ecuadorLanding } from "@/lib/site";
import { media } from "@/lib/media";
import PortraitFrame from "@/components/cinematic/PortraitFrame";
import { useReducedMotion } from "@/lib/animations/useReducedMotion";

const ease = [0.22, 1, 0.36, 1] as const;

const usaCredentials = [
  site.serviceArea.filter((area) => area !== "Ecuador").join(" · "),
  `${site.stats[0].prefix}${site.stats[0].value} ${site.stats[0].label}`,
  `${site.stats[2].value} ${site.stats[2].label}`,
];

const ecuadorCredentials = [
  site.offices.find((office) => office.id === "cuenca")?.name ?? "Cuenca, Ecuador",
  ...site.hoursEcuador
    .filter((slot) => slot.hours !== "Cerrado")
    .map((slot) => `${slot.day} · ${slot.hours}`),
];

const ctaClass =
  "group focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold";

export default function CinematicHero() {
  const reduced = useReducedMotion();

  const rise = (delay = 0) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.75, delay, ease },
        };

  const riseInView = (delay = 0) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-80px" },
          transition: { duration: 0.75, delay, ease },
        };

  return (
    <div className="bg-black">
      <section
        aria-labelledby="hero-usa-heading"
        className="relative flex min-h-[100svh] flex-col overflow-hidden bg-black text-white"
      >
        <div className="absolute inset-0" aria-hidden>
          <div className="hero-drift absolute inset-0">
            <Image
              src={media.hero.background}
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(102deg,rgba(0,0,0,0.9)_0%,rgba(0,0,0,0.72)_34%,rgba(0,0,0,0.28)_66%,rgba(0,0,0,0.14)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.58)_0%,transparent_26%,transparent_64%,rgba(0,0,0,0.78)_100%)]" />
          <div className="absolute -left-24 -top-28 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(201,168,106,0.26)_0%,transparent_68%)]" />
          <div className="absolute -right-10 bottom-10 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(201,168,106,0.14)_0%,transparent_70%)]" />
        </div>

        <div className="container-x relative z-10 flex flex-1 flex-col justify-center pb-16 pt-24 md:pb-20 md:pt-28 lg:pt-32">
          <div className="grid items-center gap-8 md:grid-cols-12 lg:gap-10">
            <motion.div className="hero-rise md:col-span-6" {...rise(0.05)}>
              <div className="flex items-center gap-3">
                <span aria-hidden className="h-px w-8 bg-gold sm:w-10" />
                <p className="inline-flex items-center gap-2.5 rounded-full border border-gold/80 bg-ink px-3.5 py-1.5 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-gold-light shadow-[0_0_24px_rgba(201,168,106,0.22)] sm:text-sm sm:tracking-[0.2em]">
                  <span aria-hidden className="font-display text-[11px] text-gold sm:text-xs">
                    01
                  </span>
                  Estados Unidos
                </p>
              </div>

              <h1 id="hero-usa-heading" className="mt-5">
                <span className="block font-display text-4xl font-semibold leading-[1.05] sm:text-5xl lg:text-6xl">
                  El Abogado Judío
                </span>
                <span className="mt-4 flex items-center gap-3 font-display text-sm font-medium uppercase tracking-[0.28em] text-gold sm:text-base">
                  <span className="h-px w-8 bg-gold" />
                  {site.legalName}
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg md:mt-8">
                Defensa legal experta para la comunidad hispana. Protegemos tus
                derechos en casos de Inmigración, Lesiones y Bienes Raíces en
                NY, NJ y CT.
              </p>

              <CredentialRow items={usaCredentials} />

              <div className="mt-8 flex flex-wrap items-center gap-4 md:mt-10">
                <Link href={site.bookingSectionHref} className={`btn-primary ${ctaClass}`}>
                  Agendar Cita Gratis
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transform-none" />
                </Link>
                <Link href="/servicios" className={`btn-secondary ${ctaClass}`}>
                  Ver Servicios
                </Link>
              </div>
            </motion.div>

            <motion.div
              className="hero-rise relative mx-auto w-full max-w-[260px] md:col-span-6 md:mx-0 md:flex md:max-w-none md:justify-center"
              {...rise(0.18)}
            >
              <div
                aria-hidden
                className="absolute left-1/2 top-[38%] h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(201,168,106,0.22),transparent_68%)] blur-2xl"
              />
              <PortraitFrame
                src={media.hero.portrait}
                alt="Mark Neuhauser – Abogado, Neuhauser Law"
                priority
                className="relative w-full max-w-[220px] sm:max-w-[260px] md:max-w-[320px] lg:max-w-[380px]"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <div className="relative z-30 -mt-7 mb-[-1.65rem]">
        <div
          aria-hidden
          className="absolute left-[6%] right-[6%] top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-gold to-transparent sm:left-[10%] sm:right-[10%]"
        />
        <motion.p
          className="hero-rise relative mx-auto flex w-max max-w-[calc(100%-2.5rem)] items-center justify-center gap-3 rounded-full border border-gold/70 bg-ink px-4 py-2 text-center font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-light shadow-[0_12px_40px_rgba(0,0,0,0.55)] sm:gap-3.5 sm:px-5 sm:text-xs sm:tracking-[0.24em]"
          {...riseInView(0)}
        >
          <span aria-hidden className="h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" />
          <span aria-hidden className="font-display text-[11px] text-gold sm:text-xs">
            02
          </span>
          LATAM – Cuenca, Ecuador
          <span aria-hidden className="h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" />
        </motion.p>
      </div>

      <section
        aria-labelledby="hero-ecuador-heading"
        className="relative flex min-h-[72svh] flex-col overflow-hidden bg-black text-white lg:min-h-[40rem] xl:min-h-[44rem]"
      >
        <div className="absolute inset-0" aria-hidden>
          <div className="absolute inset-0 md:left-[46%] lg:left-[44%]">
            <Image
              src={media.sections.ecuadorOffice}
              alt=""
              fill
              sizes="(min-width: 768px) 60vw, 100vw"
              className="object-cover object-[center_32%] md:object-[58%_40%]"
            />
            <div className="absolute inset-y-0 left-0 hidden w-36 bg-gradient-to-r from-black via-black/75 to-transparent md:block lg:w-48" />
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_0%,transparent_40%,rgba(0,0,0,0.72)_76%,rgba(0,0,0,0.88)_100%)] md:hidden" />
          <div className="absolute inset-x-0 bottom-0 hidden h-24 bg-gradient-to-t from-black/80 to-transparent md:block" />
        </div>

        <div className="container-x relative z-10 grid flex-1 content-end pb-14 pt-16 md:content-center md:grid-cols-12 md:pb-16 md:pt-28">
          <motion.div
            className="hero-rise relative md:col-span-6 lg:col-span-5"
            {...riseInView(0.08)}
          >
            <div
              aria-hidden
              className="absolute -left-3 -right-2 -top-8 bottom-0 bg-[linear-gradient(180deg,transparent_0%,rgba(0,0,0,0.62)_22%,rgba(0,0,0,0.72)_100%)] md:hidden"
            />
            <div className="relative border-l border-gold/70 pl-6 sm:pl-8">
              <h2
                id="hero-ecuador-heading"
                className="font-display text-4xl font-semibold leading-[1.05] text-white [text-shadow:0_2px_18px_rgba(0,0,0,0.55)] sm:text-5xl lg:text-6xl"
              >
                Misma marca.
                <br />
                <span className="text-gold-light">También en Ecuador.</span>
              </h2>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-white/90 [text-shadow:0_2px_14px_rgba(0,0,0,0.6)] sm:text-lg">
                El Abogado Judío abre presencia en Cuenca para acompañarte con
                la misma seriedad y cercanía, ahora desde Ecuador.
              </p>
              <CredentialRow items={ecuadorCredentials} />
              <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <Link
                  href={ecuadorLanding.path}
                  className={`btn-primary ${ctaClass} max-w-full`}
                >
                  <span className="text-left leading-tight sm:hidden">
                    Conoce Abogado Judío
                    <span className="block">Ecuador</span>
                  </span>
                  <span className="hidden sm:inline">
                    Conoce Abogado Judío Ecuador
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transform-none" />
                </Link>
                <Link
                  href={site.bookingSectionHref}
                  className={`btn-secondary ${ctaClass}`}
                >
                  Agendar Cita
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

function CredentialRow({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 flex max-w-xl flex-wrap gap-x-5 gap-y-2">
      {items.map((item) => (
        <li
          key={item}
          className="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-white/85"
        >
          <span aria-hidden className="h-1 w-1 shrink-0 rounded-full bg-gold" />
          {item}
        </li>
      ))}
    </ul>
  );
}
