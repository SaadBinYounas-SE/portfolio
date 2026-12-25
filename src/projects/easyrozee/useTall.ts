"use client";

import { useEffect, useState, type RefObject } from "react";
import { TALL_BELOW } from "./data";

/** True when the scene's box is near square or taller. False on the server and on first render. */
export function useTall(ref: RefObject<Element | null>): boolean {
  const [tall, setTall] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (width > 0 && height > 0) setTall(width / height < TALL_BELOW);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);

  return tall;
}
