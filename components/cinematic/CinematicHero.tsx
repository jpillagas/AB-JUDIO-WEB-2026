"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { site } from "@/lib/site";
import { media } from "@/lib/media";
import PortraitFrame from "@/components/cinematic/PortraitFrame";
import { useReducedMotion } from "@/lib/animations/useReducedMotion";

const ease = [0.22, 1, 0.36, 1] as const;

const usaCredentials = [
  site.serviceArea.filter((area) => area !== "Ecuador").join(" · "),
  `${site.stats[0].prefix}${site.stats[0].value} ${site.stats[0].label}`,
  `${site.stats[2].value} ${site.stats[2].label}`,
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

  return (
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
                <p className="inline-flex items-center rounded-full border border-gold/80 bg-ink px-3.5 py-1.5 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-gold-light shadow-[0_0_24px_rgba(201,168,106,0.22)] sm:text-sm sm:tracking-[0.2em]">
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
