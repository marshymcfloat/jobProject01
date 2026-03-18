export default function MarqueeStrip() {
  const text = "LIGHTING • SOUND • CONCEPTS • ";
  const repeated = text.repeat(8);

  return (
    <div className="bg-primary text-primary-foreground border-y-2 border-primary overflow-hidden py-4 select-none">
      <div className="animate-marquee whitespace-nowrap">
        <span className="font-display text-lg md:text-2xl tracking-[0.3em] uppercase">
          {repeated}
        </span>
      </div>
    </div>
  );
}
