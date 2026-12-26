"use client";

import { useEffect } from "react";

// Module-level, so one page load is one view even if the component remounts.
let sent = false;

/** Tells /api/track that the public page was opened. Renders nothing. */
export default function VisitTracker() {
  useEffect(() => {
    if (sent) return;
    sent = true;

    fetch("/api/track", { method: "POST", keepalive: true }).catch(() => {});
  }, []);

  return null;
}
