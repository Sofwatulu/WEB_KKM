"use client"

import { useMemo, useState, useEffect } from "react"
import * as Icons from "lucide-react"
import type { Program } from "@/lib/programs-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SearchInput } from "@/components/search-input"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { motion } from "framer-motion"

interface ProgramSearchProps {
  programs: Program[]
}

export function ProgramSearch({ programs }: ProgramSearchProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [shuffledPrograms, setShuffledPrograms] = useState<Program[]>(programs)
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null)

  useEffect(() => {
    const shuffled = [...programs]
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
    }
    setShuffledPrograms(shuffled)
  }, [programs])

  const filteredPrograms = useMemo(() => {
    if (!searchQuery.trim()) return shuffledPrograms

    const query = searchQuery.toLowerCase()
    return programs.filter(
      (program) =>
        program.title.toLowerCase().includes(query) ||
        program.description.toLowerCase().includes(query),
    )
  }, [shuffledPrograms, searchQuery])

  return (
    <div>
      <div className="mb-12">
        <SearchInput placeholder="Cari program kerja..." onSearch={setSearchQuery} />
      </div>

      {filteredPrograms.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">Tidak ada program yang sesuai dengan pencarian.</p>
        </div>
      ) : (
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          layout
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          {filteredPrograms.map((program, index) => (
            <motion.div
              key={program.id}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ delay: index * 0.1, duration: 0.3 }}
            >
              <Card
                className="group relative hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-border/50 bg-card/80 backdrop-blur-sm overflow-hidden cursor-pointer"
                onClick={() => setSelectedProgram(program)}
              >
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-br from-accent/20 via-transparent to-accent/20 opacity-0 group-hover:opacity-100"
                  transition={{ duration: 0.5 }}
                />
                <motion.div 
                  className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent via-accent/50 to-transparent transform origin-left scale-x-0 group-hover:scale-x-100"
                  transition={{ duration: 0.7 }}
                />

                <CardHeader className="relative">
                  <motion.div 
                    className="text-5xl mb-4 w-16 h-16 flex items-center justify-center rounded-2xl bg-gradient-to-br from-accent/10 to-accent/5 group-hover:from-accent/20 group-hover:to-accent/10"
                    whileHover={{ scale: 1.15, rotate: 8 }}
                    transition={{ duration: 0.3 }}
                  >
                    {(() => {
                      const IconComponent = Icons[program.icon as keyof typeof Icons] as React.ComponentType<{ size: number; className: string }> | undefined
                      return IconComponent ? <IconComponent size={28} className="text-accent" /> : program.icon
                    })()}
                  </motion.div>
                  <motion.div whileHover={{ color: "var(--accent)" }}>
                    <CardTitle className="font-heading text-xl text-foreground transition-colors duration-300">
                      {program.title}
                    </CardTitle>
                  </motion.div>
                </CardHeader>
                <CardContent className="relative">
                  <p className="text-muted-foreground leading-relaxed line-clamp-2">
                    {program.description}
                  </p>
                  <p className="text-accent text-sm font-medium mt-2">Baca selengkapnya</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      )}

      <div className="text-center mt-8">
        <p className="text-sm text-muted-foreground">
          Menampilkan <span className="font-semibold text-foreground">{filteredPrograms.length}</span> dari{" "}
          <span className="font-semibold text-foreground">{programs.length}</span> program
        </p>
      </div>

      <Dialog open={!!selectedProgram} onOpenChange={() => setSelectedProgram(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <div className="flex items-center gap-4 mb-4">
              <div className="text-4xl w-12 h-12 flex items-center justify-center rounded-lg bg-accent/10">
                {(() => {
                  const IconComponent = Icons[selectedProgram?.icon as keyof typeof Icons] as React.ComponentType<{ size: number; className: string }> | undefined
                  return IconComponent ? <IconComponent size={24} className="text-accent" /> : selectedProgram?.icon
                })()}
              </div>
              <DialogTitle className="text-2xl">{selectedProgram?.title}</DialogTitle>
            </div>
          </DialogHeader>
          <div className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
            {selectedProgram?.description}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

