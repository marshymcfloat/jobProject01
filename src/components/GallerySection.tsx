import { useState, useEffect, useCallback } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useLockScroll } from "@/hooks/use-lock-scroll";

import gallery1 from "@/assets/gallery/gallery-1.jpg";
import gallery2 from "@/assets/gallery/gallery-2.jpg";
import gallery3 from "@/assets/gallery/gallery-3.jpg";
import gallery4 from "@/assets/gallery/gallery-4.jpg";
import gallery5 from "@/assets/gallery/gallery-5.jpg";
import gallery6 from "@/assets/gallery/gallery-6.jpg";
import gallery7 from "@/assets/gallery/gallery-7.jpg";
import gallery8 from "@/assets/gallery/gallery-8.jpg";
import gallery9 from "@/assets/gallery/gallery-9.jpg";
import gallery10 from "@/assets/gallery/gallery-10.jpg";
import gallery11 from "@/assets/gallery/gallery-11.jpg";
import gallery12 from "@/assets/gallery/gallery-12.jpg";
import gallery13 from "@/assets/gallery/gallery-13.jpg";
import gallery14 from "@/assets/gallery/gallery-14.jpg";
import gallery15 from "@/assets/gallery/gallery-15.jpg";
import gallery16 from "@/assets/gallery/gallery-16.jpg";
import gallery17 from "@/assets/gallery/gallery-17.jpg";
import gallery18 from "@/assets/gallery/gallery-18.jpg";
import gallery19 from "@/assets/gallery/gallery-19.jpg";
import gallery20 from "@/assets/gallery/gallery-20.jpg";

const ALL_IMAGES = [
  gallery1, gallery2, gallery3, gallery4, gallery5,
  gallery6, gallery7, gallery8, gallery9, gallery10,
  gallery11, gallery12, gallery13, gallery14, gallery15,
  gallery16, gallery17, gallery18, gallery19, gallery20,
];

/* Split into two rows: first 10 scroll left, last 10 scroll right */
const ROW_1 = ALL_IMAGES.slice(0, 10);
const ROW_2 = ALL_IMAGES.slice(10, 20);

function MarqueeRow({
  images,
  direction,
  onClickImage,
  indexOffset,
}: {
  images: string[];
  direction: "left" | "right";
  onClickImage: (index: number) => void;
  indexOffset: number;
}) {
  /* Duplicate images for seamless loop */
  const doubled = [...images, ...images];

  return (
    <div className="overflow-hidden">
      <div
        className={`flex gap-[2px] ${
          direction === "left"
            ? "animate-gallery-scroll-left"
            : "animate-gallery-scroll-right"
        }`}
        style={{ width: "max-content" }}
      >
        {doubled.map((src, i) => {
          const realIndex = indexOffset + (i % images.length);
          return (
            <button
              key={i}
              onClick={() => onClickImage(realIndex)}
              className="relative overflow-hidden group shrink-0 w-[280px] sm:w-[320px] md:w-[380px] lg:w-[420px] aspect-[4/3]"
            >
              <img
                src={src}
                alt={`Gallery photo ${realIndex + 1}`}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-background/0 group-hover:bg-background/30 transition-colors duration-200" />
              <div className="absolute bottom-0 inset-x-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <span className="font-mono text-[10px] tracking-[0.2em] text-primary uppercase">
                  {String(realIndex + 1).padStart(2, "0")}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function GallerySection() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  useLockScroll(lightbox !== null);

  const closeLightbox = useCallback(() => setLightbox(null), []);
  const prev = useCallback(
    () =>
      setLightbox((i) =>
        i !== null ? (i - 1 + ALL_IMAGES.length) % ALL_IMAGES.length : null
      ),
    []
  );
  const next = useCallback(
    () =>
      setLightbox((i) =>
        i !== null ? (i + 1) % ALL_IMAGES.length : null
      ),
    []
  );

  /* Keyboard navigation */
  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, closeLightbox, prev, next]);

  return (
    <section id="gallery" className="py-32 md:py-48">
      <div className="section-pad">
        <div className="max-w-site mx-auto flex items-start justify-between mb-16 md:mb-20 border-b-2 border-border pb-8">
          <div>
            <span className="font-mono text-xs tracking-[0.3em] text-primary uppercase block mb-3">
              Visual
            </span>
            <h2 className="font-display text-4xl md:text-6xl lg:text-7xl uppercase">
              Gallery
            </h2>
          </div>
          <span className="font-mono text-xs text-muted-foreground tracking-wider hidden md:block mt-2">
            [{ALL_IMAGES.length} PHOTOS]
          </span>
        </div>
      </div>

      {/* Double marquee — full bleed, no section-pad */}
      <div className="space-y-[2px]">
        <MarqueeRow
          images={ROW_1}
          direction="left"
          onClickImage={setLightbox}
          indexOffset={0}
        />
        <MarqueeRow
          images={ROW_2}
          direction="right"
          onClickImage={setLightbox}
          indexOffset={10}
        />
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          data-lenis-prevent
          className="fixed inset-0 bg-background/95 z-[70] flex items-center justify-center"
          onClick={closeLightbox}
          role="dialog"
          aria-label="Image lightbox"
        >
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 text-foreground hover:text-primary transition-colors z-10"
            aria-label="Close"
          >
            <X size={32} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); prev(); }}
            className="absolute left-6 text-foreground hover:text-primary transition-colors z-10"
            aria-label="Previous"
          >
            <ChevronLeft size={40} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); next(); }}
            className="absolute right-6 text-foreground hover:text-primary transition-colors z-10"
            aria-label="Next"
          >
            <ChevronRight size={40} />
          </button>

          <div
            className="max-w-5xl w-full mx-8"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={ALL_IMAGES[lightbox]}
              alt={`Gallery photo ${lightbox + 1}`}
              className="w-full h-auto max-h-[80vh] object-contain border-2 border-primary"
            />
            <div className="mt-4 flex items-center justify-between">
              <span className="font-mono text-xs tracking-[0.2em] text-muted-foreground">
                {String(lightbox + 1).padStart(2, "0")} / {ALL_IMAGES.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
