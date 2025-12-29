import { teamMembers } from "@/lib/team-data"
import Image from "next/image"

export function TeamSection() {
  return (
    <section className="py-20 bg-background" id="tim">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-accent font-medium text-sm uppercase tracking-wider">Anggota KKM Unggulan</span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mt-2 text-balance">
            Struktur Organisasi
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <div
              key={member.id}
              className="group flex flex-col items-center"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Circular photo container */}
              <div className="relative w-48 h-48 mb-4">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-accent/20 to-primary/20 blur-xl group-hover:blur-2xl transition-all duration-500" />
                <div className="relative w-full h-full rounded-full overflow-hidden ring-4 ring-border/50 group-hover:ring-accent/50 transition-all duration-500 group-hover:scale-105 shadow-xl">
                  <Image
                    src={member.photo || "/placeholder.svg"}
                    alt={member.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                {/* Position badge */}
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-500 transform group-hover:translate-y-0 translate-y-2">
                  <span className="inline-block px-4 py-1.5 text-xs font-semibold bg-accent text-accent-foreground rounded-full shadow-lg whitespace-nowrap">
                    {member.position}
                  </span>
                </div>
              </div>

              {/* Info section */}
              <div className="text-center space-y-1">
                <h3 className="font-heading font-semibold text-foreground text-lg group-hover:text-accent transition-colors duration-300">
                  {member.name}
                </h3>
                <p className="text-sm text-muted-foreground">{member.nim}</p>
                <p className="text-sm text-muted-foreground">{member.prodi}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
