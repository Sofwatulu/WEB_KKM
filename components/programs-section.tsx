import { programs } from "@/lib/programs-data"
import { ProgramSearch } from "@/components/program-search"

export function ProgramsSection() {
  return (
    <section className="py-20 bg-secondary/30" id="program">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-accent font-medium text-sm uppercase tracking-wider">Program Kerja KKM Unggulan</span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mt-2 text-balance">
          Berbasis Riset Sederhana dan Teknologi
          </h2>
        </div>

        <ProgramSearch programs={programs} />
      </div>
    </section>
  )
}
