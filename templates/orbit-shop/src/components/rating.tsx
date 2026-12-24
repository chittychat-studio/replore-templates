import { Star } from "@/components/icons";

/** Five stars filled to the rating, with the number for screen readers. */
export function Rating({ value, size = 16, className = "" }: { value: number; size?: number; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-0.5 text-ink ${className}`}>
      <span className="sr-only">Rated {value.toFixed(1)} out of 5</span>
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} size={size} fill={value - i} />
      ))}
    </span>
  );
}
