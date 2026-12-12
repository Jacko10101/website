"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";

export interface ProductImageProps {
  src: string; width: number; height: number; alt: string; caption: string; preload?: boolean;
}

/** Complete, uncropped screens. Native dialog contains keyboard focus. */
export function ProductImage({ src, width, height, alt, caption, preload = false }: ProductImageProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const [zoomed, setZoomed] = useState(false);
  const [failed, setFailed] = useState(false);
  const title = useId();
  function close() { dialog.current?.close(); }
  return <figure className="product-image">
    <button ref={opener} type="button" className="product-image-open" aria-label={`Enlarge image: ${alt}`} onClick={() => { setZoomed(false); dialog.current?.showModal(); }}>
      <Image src={src} width={width} height={height} alt={alt} sizes="(min-width: 1320px) 1200px, 92vw" preload={preload} onError={() => setFailed(true)} />
      <span className="image-affordance">{failed ? "Open image" : "Enlarge"} <span aria-hidden>↗</span></span>
    </button>
    <figcaption>{caption}</figcaption>
    <dialog ref={dialog} className="image-dialog" aria-labelledby={title} onClose={() => opener.current?.focus()} onClick={event => { if (event.target === event.currentTarget) close(); }}>
      <div className="image-dialog-bar"><p id={title}>{alt}</p><button type="button" aria-pressed={zoomed} onClick={() => setZoomed(!zoomed)}>{zoomed ? "Fit image" : "Full size"}</button><button type="button" onClick={close} autoFocus>Close <span aria-hidden>×</span></button></div>
      <div className="image-dialog-scroll" tabIndex={0} aria-label="Image; scroll to explore at full size" data-zoomed={zoomed}>
        <Image src={src} width={width} height={height} alt={alt} unoptimized />
      </div>
      <p className="image-dialog-caption">{caption} <a href={src} target="_blank" rel="noopener noreferrer">Open original ↗</a></p>
    </dialog>
  </figure>;
}
