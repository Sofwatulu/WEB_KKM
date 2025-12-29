"use client";

import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { useSwipeable } from "react-swipeable";
import { 
  variants, 
  variantsFade,
  variantsZoom,
  variantsSlide,
  variantsFlip,
  variantsBlur,
  range 
} from "@/lib/gallery-animations";
import type { GalleryImage } from "./gallery-grid";

const TRANSITION_STYLE = variantsBlur;

interface GalleryModalProps {
  index: number;
  images: GalleryImage[];
  changePhotoId: (id: number) => void;
  closeModal: () => void;
  navigation?: boolean;
  direction: number;
  onClick?: (e: React.MouseEvent) => void;
}

export default function GalleryModal({
  index,
  images,
  changePhotoId,
  closeModal,
  navigation = true,
  direction,
  onClick,
}: GalleryModalProps) {
  const [loaded, setLoaded] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [panX, setPanX] = useState(0);
  const [panY, setPanY] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const imageContainerRef = useRef<HTMLDivElement>(null);

  let filteredImages = images?.filter((_, i) =>
    range(index - 15, index + 15).includes(i),
  );

  const handlers = useSwipeable({
    onSwipedLeft: () => {
      if (index < images?.length - 1) {
        changePhotoId(index + 1);
      }
    },
    onSwipedRight: () => {
      if (index > 0) {
        changePhotoId(index - 1);
      }
    },
    trackMouse: true,
  });

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" && index < images.length - 1) {
        changePhotoId(index + 1);
      }
      if (e.key === "ArrowLeft" && index > 0) {
        changePhotoId(index - 1);
      }
      if (e.key === "Escape") {
        closeModal();
      }
      if (e.key === "0" || e.key === "r") {
        setZoom(1);
        setPanX(0);
        setPanY(0);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [index, images.length, changePhotoId, closeModal]);

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      
      const delta = e.deltaY > 0 ? 0.9 : 1.1;
      setZoom((prevZoom) => {
        const newZoom = Math.min(Math.max(prevZoom * delta, 1), 5);
        return newZoom;
      });
    };

    const container = imageContainerRef.current;
    if (container) {
      container.addEventListener("wheel", handleWheel, { passive: false });
      return () => container.removeEventListener("wheel", handleWheel);
    }
  }, []);

  useEffect(() => {
    setZoom(1);
    setPanX(0);
    setPanY(0);
  }, [index]);

  const handleDoubleClick = () => {
    if (zoom > 1.5) {
      setZoom(1);
      setPanX(0);
      setPanY(0);
    } else {
      setZoom(2.5);
    }
  };

  const currentImage = images ? images[index] : null;

  if (!currentImage) return null;

  return (
    <MotionConfig
      transition={{
        x: { type: "spring", stiffness: 400, damping: 40, mass: 1 },
        opacity: { duration: 0.3 },
        scale: { type: "spring", stiffness: 400, damping: 40 },
      }}
    >
      <div
        className="relative z-50 w-full h-screen max-w-full flex items-center justify-center overflow-hidden cursor-pointer"
        {...handlers}
        onClick={(e) => {
          const target = e.target as HTMLElement;
          if (
            target.closest('button') ||
            target.closest('a') ||
            target.closest('[data-no-close]')
          ) {
            return;
          }
          closeModal();
        }}
      >
        {/* Main image */}
        <div 
          ref={imageContainerRef} 
          className="w-full h-full flex items-center justify-center overflow-hidden relative cursor-pointer" 
          style={{ userSelect: 'none' }}
          onClick={(e) => {
            e.stopPropagation();
            closeModal();
          }}
          data-no-close="true"
        >
          <div className="relative w-full h-full flex items-center justify-center bg-black">
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={index}
                custom={direction}
                variants={TRANSITION_STYLE}
                initial="enter"
                animate="center"
                exit="exit"
                className="relative w-full h-full flex items-center justify-center cursor-pointer"
                style={{
                  transform: `scale(${zoom})`,
                  transition: "transform 0.2s ease-out",
                  cursor: zoom > 1 ? "zoom-out" : "zoom-in",
                }}
                onDoubleClick={handleDoubleClick}
                onClick={(e) => e.stopPropagation()}
              >
                <Image
                  src={currentImage.src}
                  fill
                  priority
                  alt={currentImage.alt}
                  onLoad={() => setLoaded(true)}
                  className="object-contain"
                  sizes="100vw"
                />
              </motion.div>
            </AnimatePresence>
          </div>
          
          {/* Zoom indicator and hint */}
          {zoom > 1 && (
            <div className="absolute top-4 left-4 z-20 flex gap-3 items-center">
              <div className="bg-black/60 text-white px-3 py-1 rounded-full text-sm">
                {(zoom * 100).toFixed(0)}%
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setZoom(1);
                  setPanX(0);
                  setPanY(0);
                }}
                className="bg-black/60 hover:bg-black/80 text-white px-3 py-1 rounded-full text-xs font-medium transition-colors"
                title="Reset zoom (press R)"
              >
                Reset
              </button>
            </div>
          )}
        </div>

        {/* Buttons + bottom nav bar */}
        <div className="absolute inset-0 mx-auto flex max-w-7xl items-center justify-center">
          
          {/* Bottom Nav bar */}
          {navigation && (
            <div className="fixed inset-x-0 bottom-0 z-40 overflow-hidden bg-gradient-to-b from-black/0 to-black/60">
              <motion.div
                initial={false}
                className="mx-auto mt-6 mb-6 flex aspect-[3/2] h-14"
              >
                <AnimatePresence initial={false}>
                  {filteredImages.map((img, id) => {
                    const actualIndex = images.indexOf(img);
                    return (
                      <motion.button
                        key={actualIndex}
                        initial={{
                          width: "0%",
                          x: `${Math.max((index - 1) * -100, 15 * -100)}%`,
                        }}
                        animate={{
                          scale: actualIndex === index ? 1.25 : 1,
                          width: "100%",
                          x: `${Math.max(index * -100, 15 * -100)}%`,
                        }}
                        exit={{ width: "0%" }}
                        onClick={(e) => {
                          e.stopPropagation();
                          changePhotoId(actualIndex);
                        }}
                        className={`${
                          actualIndex === index
                            ? "z-20 rounded-md shadow shadow-black/50"
                            : "z-10"
                        } ${actualIndex === 0 ? "rounded-l-md" : ""} ${
                          actualIndex === images.length - 1 ? "rounded-r-md" : ""
                        } relative inline-block w-full shrink-0 transform-gpu overflow-hidden focus:outline-none`}
                      >
                        <Image
                          alt={img.alt}
                          width={180}
                          height={120}
                          className={`${
                            actualIndex === index
                              ? "brightness-110 hover:brightness-110"
                              : "brightness-50 contrast-125 hover:brightness-75"
                          } h-full transform object-cover transition`}
                          src={img.src}
                        />
                      </motion.button>
                    );
                  })}
                </AnimatePresence>
              </motion.div>
            </div>
          )}
        </div>
      </div>
    </MotionConfig>
  );
}