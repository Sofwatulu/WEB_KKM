import GalleryGrid, { type GalleryImage } from "@/components/gallery-grid";
import { GALLERY_IMAGES } from "@/lib/gallery-config";

const imageExtensions = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif"]);


async function getGalleryImagesFromFolder(): Promise<GalleryImage[]> {
  try {
    const fs = await import("fs/promises");
    const path = await import("path");
    const sharp = (await import("sharp")).default;

    const galleryDir = path.default.join(process.cwd(), "public", "galeri");

    try {
      await fs.stat(galleryDir);
    } catch {
      return [];
    }

    const files = await fs.readdir(galleryDir);
    const imageFiles = files
      .filter((file) => imageExtensions.has(path.default.extname(file).toLowerCase()))
      .sort((a, b) => a.localeCompare(b));

    const images: GalleryImage[] = [];

    for (const file of imageFiles) {
      const ext = path.default.extname(file);
      const baseName = path.default
        .basename(file, ext)
        .replace(/[-_]+/g, " ")
        .replace(/\s+/g, " ")
        .trim();

      let width = 1;
      let height = 1;

      try {
        const imagePath = path.default.join(galleryDir, file);
        const metadata = await sharp(imagePath).metadata();
        width = metadata.width || 1;
        height = metadata.height || 1;
      } catch (error) {
        console.warn(`Could not read dimensions for ${file}`);
      }

      images.push({
        src: `/galeri/${file}`,
        alt: baseName || "Foto kenangan",
        width,
        height,
        aspectRatio: width / height,
      });
    }

    return images;
  } catch (error) {
    console.error("Error reading gallery folder:", error);
    return [];
  }
}

export const metadata = {
  title: "Galeri | KKM Unggulan Fakultatif",
  description: "Kumpulan dokumentasi KKM Unggulan Fakultatif Sains dan Teknologi UIN Maulana Malik Ibrahim Malang.",
  keyword: ["Galeri", "Mahasiswa", "UIN Malang", "Sukodadi"],
};

export default async function GalleryPage() {

  const images = GALLERY_IMAGES;
  
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-100 dark:bg-gradient-to-b dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 py-16">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6">
        <section className="space-y-4 text-center">
          <span className="inline-flex mx-auto w-fit items-center rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
            Galeri Kenangan
          </span>
          <h1 className="text-3xl font-heading font-semibold text-slate-900 dark:text-white sm:text-4xl md:text-5xl">
            Sekilas Cerita Bersama
          </h1>
          <p className="max-w-2xl mx-auto text-base text-slate-600 dark:text-slate-300 sm:text-lg">
            Dokumentasi kenangan indah bersama
          </p>
          {images.length > 0 && (
            <div className="flex justify-center pt-2">
              <span className="inline-flex items-center rounded-full bg-blue-100 dark:bg-slate-800 border border-blue-300 dark:border-slate-700 px-4 py-2 text-sm font-semibold text-slate-900 dark:text-white">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-blue-300 dark:bg-slate-700 text-white text-xs font-bold mr-2">
                  {images.length}
                </span>
                Foto
              </span>
            </div>
          )}
        </section>

        <GalleryGrid images={images} />
      </div>
    </main>
  );
}
