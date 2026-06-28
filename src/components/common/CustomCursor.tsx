"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const mouseX = useRef(0);
  const mouseY = useRef(0);

  const dotX = useSpring(0, { stiffness: 900, damping: 50 });
  const dotY = useSpring(0, { stiffness: 900, damping: 50 });
  const ringX = useSpring(0, { stiffness: 120, damping: 22 });
  const ringY = useSpring(0, { stiffness: 120, damping: 22 });

  useEffect(() => {
    if (window.innerWidth < 768) return;

    const handleMove = (e: MouseEvent) => {
      mouseX.current = e.clientX;
      mouseY.current = e.clientY;
      dotX.set(e.clientX);
      dotY.set(e.clientY);
      ringX.set(e.clientX);
      ringY.set(e.clientY);
    };

    const handleEnter = () => setIsVisible(true);
    const handleLeave = () => setIsVisible(false);
    const handleDown = () => setIsClicking(true);
    const handleUp = () => setIsClicking(false);

    const handleHoverIn = (e: Event) => {
      if ((e.target as Element)?.closest("a,button,[data-cursor-hover]")) {
        setIsHovering(true);
      }
    };
    const handleHoverOut = (e: Event) => {
      if ((e.target as Element)?.closest("a,button,[data-cursor-hover]")) {
        setIsHovering(false);
      }
    };

    document.addEventListener("mousemove", handleMove);
    document.addEventListener("mouseenter", handleEnter);
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mousedown", handleDown);
    document.addEventListener("mouseup", handleUp);
    document.addEventListener("mouseover", handleHoverIn);
    document.addEventListener("mouseout", handleHoverOut);

    return () => {
      document.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseenter", handleEnter);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mousedown", handleDown);
      document.removeEventListener("mouseup", handleUp);
      document.removeEventListener("mouseover", handleHoverIn);
      document.removeEventListener("mouseout", handleHoverOut);
    };
  }, [dotX, dotY, ringX, ringY]);

  if (typeof window !== "undefined" && window.innerWidth < 768) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] hidden md:block">
      {/* Dot */}
      <motion.div
        style={{ x: dotX, y: dotY }}
        animate={{
          scale: isClicking ? 0.6 : isHovering ? 1.5 : 1,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{ duration: 0.15 }}
        className="absolute w-2 h-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white"
      />

      {/* Ring */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          scale: isClicking ? 0.8 : isHovering ? 1.8 : 1,
          opacity: isVisible ? 1 : 0,
          borderColor: isHovering ? "rgba(147,51,234,0.8)" : "rgba(255,255,255,0.4)",
        }}
        transition={{ duration: 0.25 }}
        className="absolute w-9 h-9 -translate-x-1/2 -translate-y-1/2 rounded-full border-2"
      />
    </div>
  );
}
