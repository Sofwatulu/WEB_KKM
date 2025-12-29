"use client"

import { useMemo, useState } from "react"
import type { TeamMember } from "@/lib/team-data"
import Image from "next/image"
import Link from "next/link"
import { Instagram, Phone, Linkedin, Mail, X } from "lucide-react"
import { SearchInput } from "@/components/search-input"
import { motion, AnimatePresence } from "framer-motion"

interface ContactSearchProps {
  members: TeamMember[]
}

export function ContactSearch({ members }: ContactSearchProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null)

  const filteredMembers = useMemo(() => {
    if (!searchQuery.trim()) return members

    const query = searchQuery.toLowerCase()
    return members.filter(
      (member) =>
        member.name.toLowerCase().includes(query) ||
        member.position.toLowerCase().includes(query) ||
        member.prodi.toLowerCase().includes(query) ||
        member.nim.toLowerCase().includes(query),
    )
  }, [members, searchQuery])

  return (
    <div>
      <div className="mb-12">
        <SearchInput placeholder="Cari nama, posisi, atau program studi..." onSearch={setSearchQuery} />
      </div>

      {filteredMembers.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">Tidak ada anggota tim yang sesuai dengan pencarian.</p>
        </div>
      ) : (
        <motion.div 
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-8 md:gap-10"
          layout
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          {filteredMembers.map((member, index) => (
            <motion.div
              key={member.id}
              layout
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{ delay: index * 0.05, duration: 0.3 }}
              className="flex flex-col items-center text-center group cursor-pointer"
              onClick={() => setSelectedMember(member)}
            >
              {/* Circular photo container */}
              <motion.div 
                className="relative mb-4"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.3 }}
              >
                {/* Glow effect */}
                <motion.div 
                  className="absolute -inset-2 bg-gradient-to-r from-accent/30 to-primary/30 rounded-full blur-lg opacity-0 group-hover:opacity-100"
                  transition={{ duration: 0.5 }}
                />

                {/* Ring border */}
                <motion.div 
                  className="relative w-24 h-24 md:w-28 md:h-28 rounded-full p-1 bg-gradient-to-br from-border to-border group-hover:from-accent group-hover:to-primary transition-all duration-500"
                  whileHover={{ boxShadow: "0 0 20px rgba(59, 130, 246, 0.4)" }}
                >
                  <div className="w-full h-full rounded-full overflow-hidden bg-background">
                    <motion.div whileHover={{ scale: 1.1 }}>
                      <Image
                        src={member.photo || "/placeholder.svg"}
                        alt={member.name}
                        width={112}
                        height={112}
                        className="w-full h-full object-cover transition-transform duration-700"
                      />
                    </motion.div>
                  </div>
                </motion.div>
              </motion.div>

              {/* Name and info */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="w-full"
              >
                <h3 className="font-heading font-semibold text-sm text-foreground">{member.name}</h3>
                <p className="text-xs text-muted-foreground">{member.position}</p>
                <p className="text-xs text-muted-foreground mt-1">{member.prodi}</p>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      )}

      <div className="text-center mt-8">
        <p className="text-sm text-muted-foreground">
          Menampilkan <span className="font-semibold text-foreground">{filteredMembers.length}</span> dari{" "}
          <span className="font-semibold text-foreground">{members.length}</span> anggota tim
        </p>
      </div>

      {/* Social Media Dialog */}
      <AnimatePresence>
        {selectedMember && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedMember(null)}
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
            />
            
            {/* Dialog */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-sm"
            >
              <div className="bg-background border border-border rounded-2xl shadow-xl p-6 space-y-6 relative">
                {/* Close Button */}
                <motion.button
                  onClick={() => setSelectedMember(null)}
                  className="absolute top-[90%] left-1/2 -translate-x-1/2 -translate-y-1/8 p-2 rounded-full bg-foreground/10 hover:bg-foreground/20 backdrop-blur-md border border-border/50 transition-all duration-300 group"
                  aria-label="Close dialog"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 400 }}
                >
                  <motion.div whileHover={{ rotate: 90 }} transition={{ duration: 0.3 }}>
                    <X size={20} className="text-foreground group-hover:text-foreground transition-colors" />
                  </motion.div>
                </motion.button>

                {/* Profile Section */}
                <div className="text-center pt-4 space-y-3">
                  {/* Photo */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.1 }}
                    className="flex justify-center"
                  >
                    <div className="relative w-24 h-24 rounded-full p-1 bg-gradient-to-br from-accent to-primary">
                      <div className="w-full h-full rounded-full overflow-hidden bg-background">
                        <Image
                          src={selectedMember.photo || "/placeholder.svg"}
                          alt={selectedMember.name}
                          width={96}
                          height={96}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </motion.div>

                  {/* Info */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <h2 className="font-heading font-bold text-xl text-foreground">{selectedMember.name}</h2>
                    <p className="text-sm text-foreground font-medium">{selectedMember.position}</p>
                    <p className="text-xs text-muted-foreground">{selectedMember.prodi}</p>
                    {selectedMember.nim && (
                      <p className="text-xs text-muted-foreground mt-1">NIM: {selectedMember.nim}</p>
                    )}
                  </motion.div>
                </div>

                {/* Social Media Icons */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="border-t border-border pt-4"
                >
                  <p className="text-xs text-muted-foreground text-center mb-3 uppercase tracking-wider font-semibold">
                    Hubungi
                  </p>
                  
                  <div className="flex items-center justify-center gap-4 flex-wrap">
                    {selectedMember.instagram && (
                      <motion.div whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }}>
                        <Link
                          href={selectedMember.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-foreground/70 hover:text-foreground transition-colors duration-300"
                          aria-label={`Instagram ${selectedMember.name}`}
                          title="Instagram"
                        >
                          <Instagram size={20} />
                        </Link>
                      </motion.div>
                    )}
                    {selectedMember.whatsapp && (
                      <motion.div whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }}>
                        <Link
                          href={selectedMember.whatsapp}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-foreground/70 hover:text-foreground transition-colors duration-300"
                          aria-label={`WhatsApp ${selectedMember.name}`}
                          title="WhatsApp"
                        >
                          <Phone size={20} />
                        </Link>
                      </motion.div>
                    )}
                    {selectedMember.linkedin && (
                      <motion.div whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }}>
                        <Link
                          href={selectedMember.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-foreground/70 hover:text-foreground transition-colors duration-300"
                          aria-label={`LinkedIn ${selectedMember.name}`}
                          title="LinkedIn"
                        >
                          <Linkedin size={20} />
                        </Link>
                      </motion.div>
                    )}
                    {selectedMember.email && (
                      <motion.div whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }}>
                        <Link
                          href={`mailto:${selectedMember.email}`}
                          className="text-foreground/70 hover:text-foreground transition-colors duration-300"
                          aria-label={`Email ${selectedMember.name}`}
                          title="Email"
                        >
                          <Mail size={20} />
                        </Link>
                      </motion.div>
                    )}
                  </div>

                  {/* Message if no socials */}
                  {!selectedMember.instagram &&
                    !selectedMember.whatsapp &&
                    !selectedMember.linkedin &&
                    !selectedMember.email && (
                      <p className="text-center text-xs text-muted-foreground py-4">Informasi kontak tidak tersedia</p>
                    )}
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
