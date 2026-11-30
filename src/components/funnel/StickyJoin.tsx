"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { buttonClass } from "@/components/ui/Button";
import s from "./funnel.module.css";

// Same key and event as components/Consent.tsx: while its bar is open the button sits above it.
const KEY = "nuuk-consent";
const EVENT = "nuuk-consent-change";
const GAP = 16;

function consentOpen(): boolean {
  try {
    const v = localStorage.getItem(KEY);
    return v !== "granted" && v !== "denied";
  } catch {
    return true;
  }
}
function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

/** Phone-only join button fixed to the bottom; hides once the finish band (#s5) is on screen. */
export default function StickyJoin({ href, label }: { href: string; label: string }) {
  const open = useSyncExternalStore(subscribe, consentOpen, () => null);
  // Until the consent bar is measured, keep well clear of it.
  const [bottom, setBottom] = useState(96);
  const [past, setPast] = useState(false);

  useEffect(() => {
    if (!open) return;
    let ro: ResizeObserver | undefined;
    const place = () => {
      const bar = document.querySelector<HTMLElement>('[role="dialog"][aria-live="polite"]');
      if (!bar) return;
      setBottom(window.innerHeight - bar.getBoundingClientRect().top + GAP);
      if (!ro) {
        ro = new ResizeObserver(place);
        ro.observe(bar);
      }
    };
    // The bar mounts in its own client render, so look again shortly after.
    const raf = requestAnimationFrame(place);
    const t = setTimeout(place, 300);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t);
      ro?.disconnect();
    };
  }, [open]);

  useEffect(() => {
    const end = document.getElementById("s5");
    if (!end) return;
    const io = new IntersectionObserver(([e]) => setPast(e.isIntersecting || e.boundingClientRect.top < 0));
    io.observe(end);
    return () => io.disconnect();
  }, []);

  if (open === null) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${buttonClass("primary")} ${s.mbar} ${past ? s.mbarHidden : ""}`}
      style={{ bottom: open ? bottom : GAP }}
      aria-hidden={past || undefined}
      tabIndex={past ? -1 : undefined}
      data-event="cta_click"
      data-label="sticky_join"
    >
      {label}
    </a>
  );
}
