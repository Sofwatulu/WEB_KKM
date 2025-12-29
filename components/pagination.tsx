"use client"

import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { motion } from "framer-motion"

interface PaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}

export function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  const getPageNumbers = (): (number | string)[] => {
    if (totalPages <= 3) {
      return Array.from({ length: totalPages }, (_, i) => i + 1)
    }

    const pages: (number | string)[] = [1]
    
    if (currentPage > 2) {
      pages.push("...")
    }

    if (currentPage > 1 && currentPage < totalPages) {
      pages.push(currentPage)
    }

    if (currentPage < totalPages - 1) {
      pages.push("...")
    }

    pages.push(totalPages)
    return pages
  }

  if (totalPages <= 1) return null

  const pages = getPageNumbers()

  return (
    <motion.div 
      className="flex justify-center items-center gap-3 mt-12 mb-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="h-10 w-10 p-0 rounded-lg border-2 border-slate-300 dark:border-slate-700 hover:bg-blue-50 dark:hover:bg-slate-800 hover:border-slate-400 dark:hover:border-slate-600 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          style={{ color: "#232f47" }}
        >
          <ChevronLeft className="h-5 w-5 dark:text-slate-300" />
        </Button>
      </motion.div>

      <div className="flex gap-2 px-2">
        {pages.map((page, index) => (
          page === "..." ? (
            <motion.div
              key={`dot-${index}`}
              className="px-2 text-muted-foreground dark:text-slate-500 text-sm font-medium"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              ...
            </motion.div>
          ) : (
            <motion.div
              key={page}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                variant={currentPage === page ? "default" : "outline"}
                size="sm"
                onClick={() => onPageChange(page as number)}
                className={`h-10 min-w-10 rounded-lg font-semibold transition-all duration-200 ${
                  currentPage === page
                    ? "bg-blue-100 dark:bg-slate-700 border-2 border-blue-300 dark:border-slate-600 shadow-sm text-slate-900 dark:text-white"
                    : "border-2 border-slate-300 dark:border-slate-700 hover:bg-blue-50 dark:hover:bg-slate-800 hover:border-slate-400 dark:hover:border-slate-600 text-slate-900 dark:text-slate-300"
                }`}
              >
                {page}
              </Button>
            </motion.div>
          )
        ))}
      </div>

      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="h-10 w-10 p-0 rounded-lg border-2 border-slate-300 dark:border-slate-700 hover:bg-blue-50 dark:hover:bg-slate-800 hover:border-slate-400 dark:hover:border-slate-600 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          style={{ color: "#232f47" }}
        >
          <ChevronRight className="h-5 w-5 dark:text-slate-300" />
        </Button>
      </motion.div>
    </motion.div>
  )
}
