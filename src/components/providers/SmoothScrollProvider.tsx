"use client";
import { ReactLenis } from "lenis/react";

const options = {
  lerp: 0.1,
  duration: 1.2,
  syncTouch: false,
};

export default function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  return <ReactLenis root options={options}>{children}</ReactLenis>;
}
