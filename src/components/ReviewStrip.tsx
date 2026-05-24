const REVIEWS = [
  { name: "Kate Wheeler", stars: 5, time: "8 months ago" },
  { name: "Octavio Rodriguez", stars: 5, time: "7 years ago" },
];

function Stars({ count }: { count: number }) {
  return (
    <span className="text-primary text-[10px] tracking-wide">
      {"★".repeat(count)}
    </span>
  );
}

function ReviewChip({ review }: { review: (typeof REVIEWS)[number] }) {
  return (
    <div className="flex items-center gap-2.5">
      <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
        <span className="font-display text-[9px] text-primary uppercase">
          {review.name.charAt(0)}
        </span>
      </div>
      <div>
        <span className="font-display text-[11px] md:text-xs uppercase text-primary tracking-wide block leading-tight">
          {review.name}
        </span>
        <div className="flex items-center gap-1.5">
          <Stars count={review.stars} />
          <span className="font-mono text-[8px] text-primary/50">
            {review.time}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function ReviewStrip() {
  return (
    <div className="bg-background border-y-2 border-primary">
      <div className="max-w-site mx-auto section-pad flex flex-col sm:flex-row items-center sm:justify-between gap-4 sm:gap-4 md:gap-8 py-4 sm:py-3">
        {/* Prompt */}
        <span className="font-mono text-[10px] sm:text-[9px] md:text-[10px] tracking-[0.15em] uppercase text-primary/70 shrink-0 text-center sm:text-left">
          Satisfied with our services?
        </span>

        {/* Divider */}
        <div className="w-px h-5 bg-primary/20 shrink-0 hidden sm:block" />

        {/* Reviews inline */}
        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-5 md:gap-8 sm:flex-1 sm:justify-center">
          {REVIEWS.map((review) => (
            <ReviewChip key={review.name} review={review} />
          ))}
        </div>

        {/* Divider */}
        <div className="w-px h-5 bg-primary/20 shrink-0 hidden sm:block" />

        {/* CTA */}
        <a
          href="https://www.google.com/maps/place/Jay+Rockwell+Entertainment+Concepts+In+Lighting+%26+Sound/@40.0010169,-75.1031721,513m/data=!3m1!1e3!4m18!1m9!3m8!1s0x89c6c846d77aa633:0x914621b5fba4a55a!2sJay+Rockwell+Entertainment+Concepts+In+Lighting+%26+Sound!8m2!3d40.0011269!4d-75.1021481!9m1!1b1!16s%2Fg%2F1tgf8r8v!3m7!1s0x89c6c846d77aa633:0x914621b5fba4a55a!8m2!3d40.0011269!4d-75.1021481!9m1!1b1!16s%2Fg%2F1tgf8r8v?entry=ttu&g_ep=EgoyMDI2MDMxNS4wIKXMDSoASAFQAw%3D%3D"
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 font-mono text-[10px] sm:text-[9px] md:text-[10px] tracking-[0.15em] uppercase bg-primary text-background px-4 py-2 sm:px-3 sm:py-1.5 md:px-4 hover:bg-primary/90 transition-colors"
        >
          Leave a Review
        </a>
      </div>
    </div>
  );
}
