import { HeroSection } from "@/components/hero-section"
import { TeamSection } from "@/components/team-section"
import { ProgramsSection } from "@/components/programs-section"
import { MapSection } from "@/components/map-section"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProgramsSection />
      <TeamSection />
      <MapSection />
    </>
  )
}
