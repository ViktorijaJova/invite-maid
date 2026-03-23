"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

function FlowerSVG({ size = 24, color = "#F2C4CE", opacity = 0.7 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <g transform="translate(20,20)">
        {[0, 72, 144, 216, 288].map((angle) => (
          <ellipse
            key={angle}
            cx="0"
            cy="-9"
            rx="4.5"
            ry="8"
            fill={color}
            opacity={opacity}
            transform={`rotate(${angle})`}
          />
        ))}
        <circle cx="0" cy="0" r="4" fill="#FBDDE4" opacity={opacity + 0.1} />
      </g>
    </svg>
  );
}

const FLOWER_CONFIGS = [
  { x: "8%",  y: "12%", size: 22, delay: 0,    duration: 5,   color: "#F2C4CE" },
  { x: "85%", y: "8%",  size: 18, delay: 0.8,  duration: 6,   color: "#EBB3BC" },
  { x: "92%", y: "70%", size: 26, delay: 0.3,  duration: 4.5, color: "#F2C4CE" },
  { x: "5%",  y: "75%", size: 20, delay: 1.2,  duration: 5.5, color: "#EBB3BC" },
  { x: "50%", y: "5%",  size: 16, delay: 0.5,  duration: 7,   color: "#FBDDE4" },
  { x: "20%", y: "88%", size: 24, delay: 1.5,  duration: 5,   color: "#F2C4CE" },
  { x: "75%", y: "85%", size: 18, delay: 0.2,  duration: 6,   color: "#EBB3BC" },
  { x: "38%", y: "94%", size: 14, delay: 0.9,  duration: 4,   color: "#FBDDE4" },
  { x: "65%", y: "20%", size: 20, delay: 0.6,  duration: 5.5, color: "#F2C4CE" },
  { x: "15%", y: "45%", size: 16, delay: 1.8,  duration: 6.5, color: "#EBB3BC" },
];

export default function FloatingFlowers() {
  return (
    <>
      {FLOWER_CONFIGS.map((f, i) => (
        <motion.div
          key={i}
          className="floating-flower"
          style={{ left: f.x, top: f.y }}
          animate={{
            y: [0, -12, 0],
            rotate: [0, 8, -8, 0],
            opacity: [0.6, 0.9, 0.6],
          }}
          transition={{
            delay: f.delay,
            duration: f.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <FlowerSVG size={f.size} color={f.color} />
        </motion.div>
      ))}
    </>
  );
}

/* Falling flowers for the YES celebration */
export function FallingFlowers() {
  const flowers = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        delay: Math.random() * 3,
        duration: 3 + Math.random() * 3,
        size: 14 + Math.floor(Math.random() * 14),
        color: ["#F2C4CE", "#EBB3BC", "#FBDDE4", "#E8A4B0"][
          Math.floor(Math.random() * 4)
        ],
      })),
    []
  );

  return (
    <>
      {flowers.map((f) => (
        <motion.div
          key={f.id}
          style={{
            position: "fixed",
            left: `${f.x}vw`,
            top: -40,
            zIndex: 0,
            pointerEvents: "none",
          }}
          animate={{ y: "110vh", rotate: [0, 360], opacity: [1, 1, 0] }}
          transition={{
            delay: f.delay,
            duration: f.duration,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <FlowerSVG size={f.size} color={f.color} />
        </motion.div>
      ))}
    </>
  );
}
