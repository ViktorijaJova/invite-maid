"use client";

import { motion } from "framer-motion";
import { FallingFlowers } from "./FloatingFlowers";

interface Props {
  response: "yes" | "no" | null;
  onBack: () => void;
}

export default function ThankYou({ response, onBack }: Props) {
  const isYes = response === "yes";

  return (
    <motion.div
      className="thankyou-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      {/* Falling flowers only for YES */}
      {isYes && <FallingFlowers />}

      <motion.div
        style={{ position: "relative", zIndex: 10, maxWidth: 480, textAlign: "center" }}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
      >
        {/* Big emoji */}
        <motion.p
          style={{ fontSize: "4rem", marginBottom: "20px" }}
          animate={{ scale: [1, 1.12, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          {isYes ? "🌸" : "💕"}
        </motion.p>

        <h2 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "clamp(2rem, 6vw, 3rem)",
          fontWeight: 400,
          color: "var(--plum)",
          marginBottom: "16px",
          lineHeight: 1.2,
        }}>
          {isYes ? "She said YES!" : "I love you no matter what"}
        </h2>

        <p style={{
          fontFamily: "'Jost', sans-serif",
          fontWeight: 300,
          fontSize: "1rem",
          color: "#7A4E63",
          lineHeight: 1.8,
          marginBottom: "32px",
        }}>
          {isYes
            ? "I am beyond excited and I already cannot stop smiling. You have just made me the happiest girl in the world. This is going to be so magical with you by my side. 💌"
            : "Whatever you decide, our friendship means absolutely everything to me. I will always be here for you, no matter what. Thank you for being honest and for being you. 🌷"}
        </p>

        {/* Decorative dots */}
        <div style={{ display: "flex", justifyContent: "center", gap: "8px", marginBottom: "40px" }}>
          {[0, 0.15, 0.3].map((delay, i) => (
            <motion.div
              key={i}
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: "var(--rose)",
              }}
              animate={{ scale: [1, 1.4, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ delay, duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            />
          ))}
        </div>

        {/* Back button */}
        <button
          onClick={onBack}
          style={{
            background: "none",
            border: "none",
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "0.95rem",
            fontStyle: "italic",
            color: "var(--mauve)",
            cursor: "pointer",
            opacity: 0.7,
            letterSpacing: "0.05em",
            padding: "4px 0",
            borderBottom: "1px solid var(--rose)",
            transition: "opacity 0.2s",
          }}
          onMouseEnter={e => (e.currentTarget.style.opacity = "1")}
          onMouseLeave={e => (e.currentTarget.style.opacity = "0.7")}
        >
          ← read it again
        </button>
      </motion.div>
    </motion.div>
  );
}
