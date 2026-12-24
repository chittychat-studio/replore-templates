import { site } from "@/content/site";
import { cn } from "@/lib/cn";

/** The line that marks invented figures as sample content. Remove it once the figures are real. */
export function SampleNote({ className, text = site.sampleNote, onField = false }: { className?: string; text?: string; onField?: boolean }) {
  return <p className={cn("text-caption", onField ? "text-field-muted" : "text-muted", className)}>{text}</p>;
}
