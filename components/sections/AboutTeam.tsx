import TeamSection from "@/components/sections/TeamSection";
import { team } from "@/lib/site";

export default function AboutTeam() {
  return (
    <TeamSection
      eyebrow="+ Nuestro Team"
      title={
        <>
          Conoce A <span className="text-gold">Nuestro Equipo</span>
        </>
      }
      lead="Profesionales comprometidos con tu caso en nuestras oficinas de New York, New Jersey y Connecticut."
      people={team}
    />
  );
}
