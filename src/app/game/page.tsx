import type { Metadata } from "next";
import Shell from "@/components/layout/Shell";
import MovedPage, { movedMetadata } from "@/components/layout/MovedPage";

// Retired 2026-11-30: the site is sales-only. NUUK Game (EN) points to the English home page.
export const metadata: Metadata = movedMetadata("en", "/");

export default function GameMoved() {
  return (
    <Shell locale="en">
      <MovedPage locale="en" target="/" />
    </Shell>
  );
}
