"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { ReactNode } from "react";
import ScrollReveal from "@/components/ScrollReveal";

export type TeamMember = {
  name: string;
  role: string;
  image: string | null;
};

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export default function TeamSection({
  eyebrow,
  title,
  lead,
  people,
}: {
  eyebrow: string;
  title: ReactNode;
  lead: string;
  people: readonly TeamMember[];
}) {
  return (
    <section className="bg-bone py-24 lg:py-32">
      <div className="container-x">
        <ScrollReveal className="text-center">
          <span className="eyebrow">{eyebrow}</span>
          <h2 className="display-2 mt-4">{title}</h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm text-ink-700">{lead}</p>
        </ScrollReveal>

        <div className="mt-16 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
          {people.map((person, i) => (
            <motion.div
              key={person.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: Math.min((i % 5) * 0.04, 0.16) }}
              className="group"
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-sm bg-ink-800">
                {person.image ? (
                  <Image
                    src={person.image}
                    alt={person.name}
                    fill
                    loading={i < 4 ? "eager" : "lazy"}
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                    className="object-cover object-top grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-ink-700 to-ink">
                    <span className="font-display text-3xl font-semibold tracking-wide text-gold/80 sm:text-4xl">
                      {initials(person.name)}
                    </span>
                  </div>
                )}
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/90 to-transparent" />
              </div>
              <div className="mt-4">
                <h3 className="font-medium">{person.name}</h3>
                <p className="text-xs text-ink-700">{person.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
