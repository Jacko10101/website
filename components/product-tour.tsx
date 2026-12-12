"use client";

import { useId, useState } from "react";
import { ProductImage } from "@/components/product-image";
import { SAMPLE_CAPTION, type Screen } from "@/lib/screens";

/** A few real screens of one product, one point each. Tabs are plain buttons. */
export function ProductTour({ label, screens, preload = false, tone = "paper" }: { label: string; screens: Screen[]; preload?: boolean; tone?: "paper" | "night" }) {
  const [selected, setSelected] = useState(0);
  const id = useId();
  const view = screens[selected];
  const total = String(screens.length).padStart(2, "0");
  return <div className="product-tour" data-tone={tone}>
    <div className="tour-toolbar"><span className="overline">{label}</span><div className="tour-controls" role="group" aria-label={`Choose a screen: ${label}`}>{screens.map((item, index) => <button key={item.label} type="button" aria-pressed={selected === index} aria-controls={id} onClick={() => setSelected(index)}>{item.label}</button>)}</div></div>
    <div id={id} className="tour-screen" style={{ ["--screen-ratio" as string]: `${view.width} / ${view.height}` }}><ProductImage key={view.src} src={view.src} width={view.width} height={view.height} alt={view.alt} caption={SAMPLE_CAPTION} preload={preload && selected === 0} /></div>
    <div className="tour-note" aria-live="polite"><span className="tour-note-number">{String(selected + 1).padStart(2, "0")} / {total}</span><strong>{view.title}</strong><p>{view.description}</p></div>
  </div>;
}
