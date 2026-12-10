"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ecuadorLanding, site } from "@/lib/site";
import { media } from "@/lib/media";
import { useReducedMotion } from "@/lib/animations/useReducedMotion";

const ease = [0.22, 1, 0.36, 1] as const;

const cuenca = site.offices.find((office) => office.id === "cuenca");
const cuencaHours = site.hoursEcuador.filter((slot) => slot.hours !== "Cerrado");

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold";

export default function HomeEcuador() {
  const reduced = useReducedMotion();
  const rise = (delay = 0) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-80px" },
          transition: { duration: 0.7, delay, ease },
        };

  return (
    <section
      aria-labelledby="ecuador-heading"
      className="bg-bone py-16 text-ink sm:py-20 lg:py-24"
    >
      <div className="container-x grid items-center gap-10 lg:grid-cols-2 lg:gap-16 xl:gap-20">
        <motion.div className="hero-rise order-1 lg:order-2" {...rise(0.08)}>
          <figure className="relative overflow-hidden rounded-2xl bg-bone-200 shadow-[0_22px_50px_rgba(10,10,10,0.1)] ring-1 ring-ink/10">
            <div className="relative aspect-[3/2] w-full">
              <Image
                src={media.sections.ecuadorOffice}
                alt="Equipo de El Abogado Judío en la oficina de Cuenca, Ecuador"
                fill
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover object-[center_42%]"
              />
            </div>
            <span aria-hidden className="absolute inset-x-0 top-0 h-0.5 bg-gold" />
          </figure>
        </motion.div>

        <motion.div className="hero-rise order-2 lg:order-1" {...rise(0)}>
          <p className="eyebrow">
            <span aria-hidden className="h-px w-8 bg-gold" />
            LATAM · Cuenca, Ecuador
          </p>
          <h2 id="ecuador-heading" className="display-2 mt-4 max-w-xl">
            Misma marca.{" "}
            <span className="text-gold-dark">También en Ecuador.</span>
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-700 sm:text-lg">
            El Abogado Judío abre presencia en Cuenca para acompañarte con la
            misma seriedad y cercanía, ahora desde Ecuador.
          </p>

          <dl className="mt-8 max-w-xl space-y-4 border-t border-ink/10 pt-6">
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-dark">
                Oficina
              </dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-ink">
                {cuenca?.address ?? "Cuenca, Ecuador"}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-dark">
                Horario
              </dt>
              <dd className="mt-1.5 space-y-1 text-sm leading-relaxed text-ink">
                {cuencaHours.map((slot) => (
                  <p key={slot.day}>
                    {slot.day}
                    <span className="text-ink-600"> · {slot.hours}</span>
                  </p>
                ))}
              </dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Link
              href={ecuadorLanding.path}
              className={`btn-primary group max-w-full justify-center text-center ${focusRing}`}
            >
              <span className="leading-tight">Conoce Abogado Judío Ecuador</span>
              <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transform-none" />
            </Link>
            <Link
              href={site.bookingSectionHref}
              className={`inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 bg-white px-7 py-3.5 text-sm font-medium uppercase tracking-widest text-ink transition hover:border-gold hover:text-gold-dark ${focusRing}`}
            >
              Agendar Cita
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
