import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const GALLERY_ITEMS = [
  { id: 1, label: "Sound System Setup", color: "from-primary/20 to-cyan/10" },
  { id: 2, label: "Lighting Rig", color: "from-cyan/20 to-primary/10" },
  { id: 3, label: "DJ Performance", color: "from-primary/15 to-background" },
  { id: 4, label: "Venue Design", color: "from-cyan/15 to-background" },
  { id: 5, label: "Club Atmosphere", color: "from-primary/20 to-cyan/5" },
  { id: 6, label: "Effects Lighting", color: "from-cyan/20 to-primary/5" },
];

export default function GallerySection() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  const openLightbox = (index: number) => setLightbox(index);
  const closeLightbox = () => setLightbox(null);
  const prev = () =>
    setLightbox((i) => (i !== null ? (i - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length : null));
  const next = () =>
    setLightbox((i) => (i !== null ? (i + 1) % GALLERY_ITEMS.length : null));

  return (
    <section id="gallery" className="py-32 md:py-48 section-pad">
      <div className="max-w-site mx-auto">
        <div className="flex items-start justify-between mb-20 border-b-2 border-border pb-8">
          <div>
            <span className="font-mono text-xs tracking-[0.3em] text-primary uppercase block mb-3">
              Visual
            </span>
            <h2 className="font-display text-4xl md:text-6xl lg:text-7xl uppercase">
              Gallery
            </h2>
          </div>
          <span className="font-mono text-xs text-muted-foreground tracking-wider hidden md:block mt-2">
            [PHOTO PLACEHOLDERS]
          </span>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[2px]">
          {GALLERY_ITEMS.map((item, index) => (
            <button
              key={item.id}
              onClick={() => openLightbox(index)}
              className={`aspect-[4/3] bg-gradient-to-br ${item.color} bg-secondary border-2 border-border flex items-end p-6 group hover:border-primary transition-all duration-150 relative overflow-hidden`}
            >
              {/* Grid overlay */}
              <div className="absolute inset-0 grid-overlay opacity-30" />
              <div className="relative z-10 text-left">
                <span className="font-mono text-[10px] tracking-[0.2em] text-primary uppercase block mb-1">
                  {String(item.id).padStart(2, "0")}
                </span>
                <span className="font-display text-lg uppercase group-hover:text-primary transition-colors">
                  {item.label}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div className="fixed inset-0 bg-background/95 z-[70] flex items-center justify-center">
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 text-foreground hover:text-primary transition-colors"
            aria-label="Close"
          >
            <X size={32} />
          </button>
          <button
            onClick={prev}
            className="absolute left-6 text-foreground hover:text-primary transition-colors"
            aria-label="Previous"
          >
            <ChevronLeft size={40} />
          </button>
          <button
            onClick={next}
            className="absolute right-6 text-foreground hover:text-primary transition-colors"
            aria-label="Next"
          >
            <ChevronRight size={40} />
          </button>

          <div className="max-w-4xl w-full mx-8">
            <div className={`aspect-[16/9] bg-gradient-to-br ${GALLERY_ITEMS[lightbox].color} bg-secondary border-2 border-primary flex items-center justify-center grid-overlay`}>
              <div className="text-center">
                <span className="font-display text-3xl md:text-5xl uppercase text-foreground block mb-2">
                  {GALLERY_ITEMS[lightbox].label}
                </span>
                <span className="font-mono text-xs text-muted-foreground tracking-wider">
                  [PLACEHOLDER — REAL PHOTOGRAPHY PENDING]
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
