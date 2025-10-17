"use client";

import { useEffect } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

const gradientColors = [
  "rgba(108, 92, 231, 0.45)",
  "rgba(0, 194, 168, 0.4)",
  "rgba(255, 184, 107, 0.45)",
];

export const AmbientBackground = () => {
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springX = useSpring(mouseX, { stiffness: 120, damping: 20, mass: 0.7 });
  const springY = useSpring(mouseY, { stiffness: 120, damping: 20, mass: 0.7 });

  const posX = useTransform(springX, (value) => `${value * 100}%`);
  const posY = useTransform(springY, (value) => `${value * 100}%`);

  const primaryGradient = useMotionTemplate`radial-gradient(circle at ${posX} ${posY}, ${gradientColors[0]}, transparent 60%)`;

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      const { innerWidth, innerHeight } = window;
      mouseX.set(event.clientX / innerWidth);
      mouseY.set(event.clientY / innerHeight);
    };

    window.addEventListener("pointermove", handlePointerMove);
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [mouseX, mouseY]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        aria-hidden
        className="absolute inset-0"
        style={{ backgroundImage: primaryGradient }}
      />
      <motion.div
        aria-hidden
        className="absolute inset-0"
        style={{
          backgroundImage: `radial-gradient(circle at 80% 20%, ${gradientColors[1]}, transparent 70%)`,
        }}
        animate={{ opacity: [0.4, 0.65, 0.4], rotate: [0, 2, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="absolute inset-0"
        style={{
          backgroundImage: `radial-gradient(circle at 50% 90%, ${gradientColors[2]}, transparent 70%)`,
        }}
        animate={{ opacity: [0.35, 0.55, 0.35], rotate: [0, -2, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="absolute -left-32 top-1/2 hidden h-[280px] w-[280px] rounded-full bg-accent/20 blur-[100px] md:block"
        animate={{ y: [0, -20, 0], opacity: [0.6, 0.85, 0.6] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="absolute -right-24 top-24 hidden h-[220px] w-[220px] rounded-full bg-secondary/25 blur-[90px] md:block"
        animate={{ y: [0, 18, 0], opacity: [0.45, 0.8, 0.45] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
};
