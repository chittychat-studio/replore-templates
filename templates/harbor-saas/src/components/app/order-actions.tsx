"use client";

import { useState } from "react";
import { app } from "@/config/site";

/** Hold or release, and assign to a wave. UI only: the result shows in place and is not saved. */
export function OrderActions({ held }: { held: boolean }) {
  const a = app.order.actions;
  const [isHeld, setHeld] = useState(held);
  const [note, setNote] = useState("");

  return (
    <section className="ui-panel grid gap-2 p-5" aria-label="Actions">
      <button
        type="button"
        className={isHeld ? "btn btn-primary btn-sm" : "btn btn-quiet btn-sm"}
        onClick={() => {
          setHeld(!isHeld);
          setNote(isHeld ? "Released back to the queue (demo, not saved)." : "Held. The site supervisor is notified (demo, not saved).");
        }}
      >
        {isHeld ? a.release : a.hold}
      </button>
      <button type="button" className="btn btn-quiet btn-sm" onClick={() => setNote("Assigned to the next wave on its route (demo, not saved).")}>
        {a.assign}
      </button>
      <p role="status" aria-live="polite" className="min-h-[1.45em] text-[0.8125rem] text-muted">
        {note ? <span className="arrive block">{note}</span> : null}
      </p>
    </section>
  );
}
