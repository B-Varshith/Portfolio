"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "motion/react";

const subscribePointer = (onChange: () => void) => {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia("(pointer: fine)");
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
};
const pointerFine = () =>
  typeof window !== "undefined" && window.matchMedia("(pointer: fine)").matches;

/**
 * A single, very soft wash of light that trails the pointer — the "signal"
 * responding to the visitor. Replaces the old custom cursor: the native
 * cursor stays visible and usable, and the effect disappears entirely on
 * touch devices and under reduced-motion.
 */
export function CursorLight() {
  const reduce = useReducedMotion();
  const enabled = useSyncExternalStore(subscribePointer, pointerFine, () => false);
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const sx = useSpring(x, { stiffness: 90, damping: 22, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 90, damping: 22, mass: 0.6 });
  const background = useMotionTemplate`radial-gradient(560px circle at ${sx}px ${sy}px, rgba(217,164,65,0.055), rgba(127,143,168,0.035) 42%, transparent 68%)`;

  useEffect(() => {
    if (!enabled || reduce) return;
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };
    const leave = () => setVisible(false);
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [enabled, reduce, x, y]);

  if (!enabled || reduce) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[1]"
      style={{ background, opacity: visible ? 1 : 0, transition: "opacity 0.5s ease" }}
    />
  );
}
