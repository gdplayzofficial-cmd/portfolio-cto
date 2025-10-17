"use client";

import * as React from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

import { cn } from "@/lib/utils";

interface TiltCardProps extends React.HTMLAttributes<HTMLDivElement> {
  intensity?: number;
}

export const TiltCard = React.forwardRef<HTMLDivElement, TiltCardProps>(
  ({ className, children, intensity = 14, ...props }, ref) => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const springX = useSpring(x, { stiffness: 200, damping: 20, mass: 0.6 });
    const springY = useSpring(y, { stiffness: 200, damping: 20, mass: 0.6 });

    const rotateX = useTransform(springY, (value) => value * -1);
    const rotateY = useTransform(springX, (value) => value);

    const handleMouseMove = (event: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
      const bounds = event.currentTarget.getBoundingClientRect();
      const relativeX = event.clientX - bounds.left;
      const relativeY = event.clientY - bounds.top;

      const percentX = relativeX / bounds.width - 0.5;
      const percentY = relativeY / bounds.height - 0.5;

      x.set(percentX * intensity);
      y.set(percentY * intensity);
    };

    const handleMouseLeave = () => {
      x.set(0);
      y.set(0);
    };

    return (
      <motion.div
        ref={ref}
        className={cn("tilt-hover will-change-transform", className)}
        style={{ rotateX, rotateY }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        {...props}
      >
        {children}
      </motion.div>
    );
  },
);

TiltCard.displayName = "TiltCard";
