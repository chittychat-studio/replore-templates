"use client";
/*
  The product story: the 3D set holds still on a sticky stage while five claims scroll past.
  As each claim reaches the middle of the screen, the set turns and the camera moves to the
  part it talks about (the engine's pinnedStory drives the steps; the scene eases between them).
  Without script, every step is shown in order and the stage shows the whole set.
*/
import { useEffect, useRef, useState } from "react";
import { ProductViewer } from "@/components/product-viewer";
import { home } from "@/config/store";
import { pinnedStory } from "@/engine/motion/pinned-story";
import { getColour, heroProduct } from "@/lib/catalog";

export function HomeStory() {
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const product = heroProduct();
  const colour = getColour(product, "celadon");

  useEffect(() => {
    if (!ref.current) return;
    return pinnedStory(ref.current, { onStep: (i) => setStep(i) });
  }, []);

  return (
    <section aria-labelledby="story-title" className="section-gap">
      <div className="shell">
        <h2 id="story-title" data-reveal>
          {home.story.title}
        </h2>
      </div>
      <div ref={ref} className="story pinned shell mt-(--space-xl)" data-pinned>
        <div className="pinned__stage">
          <ProductViewer
            mode="story"
            focus={step}
            ground="bg"
            className="h-full"
            controls={false}
            variant={{ glaze: colour.hex, collar: colour.trim, roughness: colour.roughness, scale: 1 }}
            label={`${product.name} in ${colour.name}, turning to show the feature described beside it.`}
          />
        </div>
        <ol role="list" className="pinned__steps">
          {home.story.steps.map((s) => (
            <li key={s.title} data-step>
              <h3 className="text-title leading-[1.05]">{s.title}</h3>
              <p className="mt-(--space-s) max-w-[36ch]">{s.body}</p>
              <p className="mt-(--space-m) font-heading text-intro font-semibold text-accent-text">{s.figure}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
