import type { Metadata } from "next";
import Shell from "@/components/layout/Shell";
import MovedPage, { movedMetadata } from "@/components/layout/MovedPage";

// Retired 2026-11-30: the site is sales-only. NUUK Game (TR) points to the Turkish home page.
export const metadata: Metadata = movedMetadata("tr", "/tr/");

export default function AntrenmanMoved() {
  return (
    <Shell locale="tr">
      <MovedPage locale="tr" target="/tr/" />
    </Shell>
  );
}
