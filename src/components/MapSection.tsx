export default function MapSection() {
  return (
    <section id="map" className="border-t-2 border-border">
      <div className="relative w-full h-[400px] md:h-[500px]">
        <iframe
          title="Jay Rockwell Entertainment Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3649.287124635842!2d-75.1021481!3d40.001126899999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c6c846d77aa633%3A0x914621b5fba4a55a!2sJay%20Rockwell%20Entertainment%20Concepts%20In%20Lighting%20%26%20Sound!5e1!3m2!1sen!2sph!4v1773861027991!5m2!1sen!2sph"
          className="absolute inset-0 w-full h-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          style={{
            filter:
              "invert(0.9) hue-rotate(180deg) saturate(0.3) brightness(0.8)",
          }}
        />
        {/* Overlay with address */}
        <div className="absolute top-2 left-2  bg-background border-2 border-primary p-3 md:p-6 z-10 max-w-[200px] md:max-w-sm">
          <span className="font-mono text-[10px] tracking-[0.2em] text-primary uppercase block mb-2">
            Location
          </span>
          <span className="font-display text-sm md:text-lg uppercase block mb-1 leading-tight">
            Jay Rockwell Entertainment Concepts In Lighting & Sound
          </span>
          <span className="font-mono text-[10px] md:text-xs text-muted-foreground block">
            Triangle Building, 1820 E Glenwood Ave, Philadelphia, PA 19134, United States
          </span>
          <a
            href="https://maps.app.goo.gl/A7E4YuHswn7z9ogdA"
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
