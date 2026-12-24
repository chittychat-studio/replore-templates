"use client";
import { MinusIcon, PlusIcon } from "@/components/icons";
import { MAX_QTY } from "@/lib/pricing";

interface Props {
  value: number;
  onChange: (next: number) => void;
  /** What is being counted, for the button labels: "The Pleat set". */
  label: string;
  min?: number;
  max?: number;
  size?: "default" | "small";
}

export function QtyStepper({ value, onChange, label, min = 1, max = MAX_QTY, size = "default" }: Props) {
  const small = size === "small";
  return (
    <div className="qty" role="group" aria-label={`Quantity of ${label}`}>
      <button
        type="button"
        className={`icon-button ${small ? "h-10 w-10" : ""}`}
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        aria-label={`One fewer ${label}`}
      >
        <MinusIcon size={16} />
      </button>
      <output className="qty__value" aria-live="polite" aria-label={`Quantity ${value}`}>
        {value}
      </output>
      <button
        type="button"
        className={`icon-button ${small ? "h-10 w-10" : ""}`}
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
        aria-label={`One more ${label}`}
      >
        <PlusIcon size={16} />
      </button>
    </div>
  );
}
