"use client";

import { useEffect, useRef, useState } from "react";
import s from "./funnel.module.css";

type Geo = { w: number; h: number; x0: number; x1: number; yEnd: number; marks: { x: number; y: number }[] };

/**
 * Two thin blue rails that narrow from the first sector to the finish card, with an
 * S1–S4 marker on the start-side rail. Measured on the client; the server renders an
 * empty layer. Hidden at 1100px and below (CSS).
 */
export default function FunnelRails() {
  const ref = useRef<HTMLDivElement>(null);
  const [g, setG] = useState<Geo | null>(null);

  useEffect(() => {
    const layer = ref.current;
    const root = layer?.parentElement;
    if (!layer || !root) return;
    const draw = () => {
      const m = root.getBoundingClientRect();
      const top = root.querySelector("[data-rail-start]")?.getBoundingClientRect();
      const fin = root.querySelector("[data-rail-end]")?.getBoundingClientRect();
      if (!top || !fin || m.width === 0) return;
      const rtl = getComputedStyle(root).direction === "rtl";
      const x0 = top.left - m.left - 28;
      const x1 = fin.left - m.left + 8;
      const yEnd = fin.top - m.top + 40;
      const marks = [...root.querySelectorAll<HTMLElement>("[data-sector]")].map((el) => {
        const y = el.getBoundingClientRect().top - m.top + 120;
        const x = x0 + (x1 - x0) * (y / yEnd);
        return { x: rtl ? m.width - x : x, y };
      });
      setG({ w: m.width, h: m.height, x0, x1, yEnd, marks });
    };
    // ResizeObserver also fires once on observe, which does the first draw.
    const ro = new ResizeObserver(draw);
    ro.observe(root);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={ref} aria-hidden="true">
      <svg className={s.rails} viewBox={g ? `0 0 ${g.w} ${g.h}` : undefined} preserveAspectRatio="none">
        {g && (
          <>
            <line x1={g.x0} y1={0} x2={g.x1} y2={g.yEnd} />
            <line x1={g.w - g.x0} y1={0} x2={g.w - g.x1} y2={g.yEnd} />
          </>
        )}
      </svg>
      {g?.marks.map((p, i) => (
        <div key={i} className={s.marker} style={{ left: p.x, top: p.y }}>
          <b />S{i + 1}
        </div>
      ))}
    </div>
  );
}
