import type { Metadata } from "next"
import { teamMembers } from "@/lib/team-data"
import { ContactSearch } from "@/components/contact-search"

export const metadata: Metadata = {
  title: "Kontak | KKM Unggulan Fakultatif",
  description: "Hubungi Tim KKM Unggulan Fakultatif Sains dan Teknologi UIN Maulana Malik Ibrahim Malang.",
  keywords: ["Kontak", "KKM Unggulan Fakultatif", "Sains dan Teknologi", "UIN Malang", "Sukodadi"],
}

export default function ContactPage() {
  return (
    <div className="py-20 bg-background min-h-screen">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span
            className="inline-block text-accent font-medium text-sm uppercase tracking-wider animate-fade-in-up opacity-0"
            style={{ animationDelay: "0ms", animationFillMode: "forwards" }}
          >
            Hubungi Kami
          </span>
          <h1
            className="font-heading text-3xl md:text-4xl font-bold text-foreground mt-2 text-balance animate-fade-in-up opacity-0"
            style={{ animationDelay: "100ms", animationFillMode: "forwards" }}
          >
            Kontak Tim KKM
          </h1>
          <p
            className="text-muted-foreground mt-4 max-w-2xl mx-auto animate-fade-in-up opacity-0"
            style={{ animationDelay: "200ms", animationFillMode: "forwards" }}
          >
            Jangan ragu untuk menghubungi anggota tim KKM kami
          </p>
        </div>

        <ContactSearch members={teamMembers} />
      </div>
    </div>
  )
}
