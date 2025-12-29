"use client";

import Image from "next/image";
import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import GalleryModal from "./gallery-modal";
import { Pagination } from "./pagination";

const ITEMS_PER_PAGE = 30;

export type GalleryImage = {
  src: string;
  alt?: string;
  width?: number;
  height?: number;
  aspectRatio?: number;
};

type GalleryGridProps = {
  images: GalleryImage[];
};

export default function GalleryGrid({ images }: GalleryGridProps) {
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [shuffledImages, setShuffledImages] = useState<GalleryImage[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    // Shuffle hanya sekali saat mount untuk menghindari layout shift berulang
    const shuffled = [...images];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    setShuffledImages(shuffled);
    setIsHydrated(true);
  }, [images]);

  const totalPages = Math.ceil((shuffledImages.length || images.length) / ITEMS_PER_PAGE);
  
  const paginatedImages = useMemo(() => {
    // Gunakan images asli jika belum hydrated agar server-render match (opsional)
    // atau tunggu hydrated. Di sini kita tunggu hydrated agar shuffle konsisten.
    if (!isHydrated) return [];
    
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return shuffledImages.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [shuffledImages, currentPage, isHydrated]);

  // Loading State / Skeleton Sederhana untuk LCP
  if (!isHydrated) {
    return (
      <div className="w-full max-w-7xl columns-2 sm:columns-3 lg:columns-4 xl:columns-5 gap-3 sm:gap-4 mx-auto">
        {[...Array(10)].map((_, i) => (
          <div key={i} className="mb-4 break-inside-avoid rounded-lg bg-slate-200 animate-pulse h-48 w-full" />
        ))}
      </div>
    );
  }

  if (!images.length) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white/70 p-10 text-center text-sm text-muted-foreground">
        Belum ada foto di folder galeri.
      </div>
    );
  }

  const handleImageClick = (index: number) => {
    const actualIndex = (currentPage - 1) * ITEMS_PER_PAGE + index;
    setDirection(actualIndex > (selectedImageIndex ?? 0) ? 1 : -1);
    setSelectedImageIndex(actualIndex);
  };

  return (
    <>
      {/* Grid */}
      <div className="flex justify-center w-full min-h-screen">
        <motion.div 
          className="w-full max-w-7xl columns-2 sm:columns-3 lg:columns-4 xl:columns-5 gap-3 sm:gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <AnimatePresence mode="popLayout">
            {paginatedImages.map((image, index) => (
              <motion.figure
                key={`${image.src}-${currentPage}`} // Key unik agar animasi jalan saat pindah page
                className="break-inside-avoid group cursor-pointer overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:shadow-2xl hover:border-slate-400 hover:-translate-y-1 mb-3 sm:mb-4 relative z-0"
                onClick={() => handleImageClick(index)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                // OPTIMASI: Batasi delay maksimal 0.3s agar user tidak menunggu lama
                transition={{ delay: Math.min(index * 0.03, 0.3), duration: 0.3 }}
                whileHover={{ scale: 1.02, zIndex: 10 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="relative overflow-hidden bg-slate-100" style={{ aspectRatio: image.aspectRatio ?? 1 }}>
                  <Image
                    src={image.src}
                    alt={image.alt || `Dokumentasi KKM ${index + 1}`}
                    fill
                    // 🔥 MAGIC FIX: Prioritaskan 8 gambar pertama agar LCP ngebut
                    priority={index < 8}
                    sizes="(min-width: 1280px) 20vw, (min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  
                  {/* Overlay Hover */}
                  <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/20" />
                </div>
              </motion.figure>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={(page) => {
            setCurrentPage(page);
            // Scroll ke atas sedikit saat ganti halaman
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Modal */}
      {selectedImageIndex !== null && (
        <div 
          className="fixed inset-0 z-[999] flex items-center justify-center bg-black/95 backdrop-blur-md cursor-pointer"
          onClick={() => setSelectedImageIndex(null)}
        >
          <GalleryModal
            index={selectedImageIndex}
            images={shuffledImages}
            changePhotoId={setSelectedImageIndex}
            closeModal={() => setSelectedImageIndex(null)}
            navigation={true}
            direction={direction}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}