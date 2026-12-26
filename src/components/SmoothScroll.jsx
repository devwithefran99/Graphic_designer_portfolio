"use client";

import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";

const options = {
  // Lower = softer and slower, higher = snappier.
  lerp: 0.1,
  // Animates #links. The navbar offset comes from `scroll-padding-top` in
  // globals.css, which Lenis already respects.
  anchors: true,
  // Lets inner scroll areas (e.g. a long contact message) scroll normally.
  allowNestedScroll: true,
  // The mobile menu and project pop-up lock the page with overflow: hidden.
  // Step aside while they are open so only their own content scrolls.
  prevent: () => document.body.style.overflow === "hidden",
};

/** Smooth wheel scrolling for the public site. Off for reduced-motion users. */
export default function SmoothScroll() {
  return <ReactLenis root options={options} />;
}
