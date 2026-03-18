export default function MapSection() {
  return (
    <section id="map" className="border-t-2 border-border">
      <div className="relative w-full h-[400px] md:h-[500px]">
        <iframe
          title="Jay Rockwell Entertainment Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3057.8!2d-75.1067!3d39.9923!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDU5JzMyLjMiTiA3NcKwMDYnMjQuMSJX!5e0!3m2!1sen!2sus!4v1700000000000"
          className="absolute inset-0 w-full h-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          style={{ filter: "invert(0.9) hue-rotate(180deg) saturate(0.3) brightness(0.8)" }}
        />
        {/* Overlay with address */}
        <div className="absolute bottom-6 left-6 bg-background border-2 border-primary p-4 md:p-6 z-10 max-w-sm">
          <span className="font-mono text-[10px] tracking-[0.2em] text-primary uppercase block mb-2">
            Location
          </span>
          <span className="font-display text-lg uppercase block mb-1">
            Triangle Building
          </span>
          <span className="font-mono text-xs text-muted-foreground block">
            1820 E Glenwood Ave, Philadelphia, PA 19134
          </span>
          <a
            href="https://maps.app.goo.gl/veYRANTyqE7B2fFr6"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[10px] tracking-[0.2em] uppercase text-primary mt-3 inline-block hover:underline"
          >
            Get Directions →
          </a>
        </div>
      </div>
    </section>
  );
}
