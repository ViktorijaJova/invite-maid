"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import FloatingFlowers from "./FloatingFlowers";

interface Props {
  onOpen: () => void;
}

function WaxSeal() {
  return (
    <svg width="44" height="44" viewBox="0 0 52 52" fill="none">
      <circle cx="26" cy="26" r="24" fill="#C9879A" opacity="0.9" />
      <circle cx="26" cy="26" r="20" fill="#B87490" opacity="0.7" />
      <path
        d="M26 34 C26 34 16 28 16 22 C16 19 18.5 17 21.5 17 C23.5 17 25 18.2 26 19.5 C27 18.2 28.5 17 30.5 17 C33.5 17 36 19 36 22 C36 28 26 34 26 34Z"
        fill="white"
        opacity="0.9"
      />
    </svg>
  );
}

export default function Envelope({ onOpen }: Props) {
  const [phase, setPhase] = useState<"idle" | "opening" | "risen">("idle");

  const handleClick = () => {
    if (phase !== "idle") return;
    setPhase("opening");
    // Flap finishes opening → letter starts rising
    setTimeout(() => setPhase("risen"), 1100);
    // Let the letter sit for a moment → go to full letter
    setTimeout(() => onOpen(), 2800);
  };

  const isOpening = phase !== "idle";
  const letterRisen = phase === "risen";

  return (
    <div className="envelope-scene" onClick={handleClick}>
      <FloatingFlowers />

      {/* Top label */}
      <motion.p
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "0.95rem",
          fontStyle: "italic",
          fontWeight: 300,
          color: "var(--mauve)",
          letterSpacing: "0.08em",
          marginBottom: "32px",
          position: "relative",
          zIndex: 20,
        }}
        animate={{ opacity: isOpening ? 0 : 1 }}
        transition={{ duration: 0.4 }}
      >
        a note just for you
      </motion.p>

      {/*
        Wrapper — same dimensions as the envelope.
        The letter card lives here as a sibling to the envelope,
        starting hidden BEHIND the envelope (z:5 < envelope z:10).
        When it rises above the envelope's top edge it becomes visible.
      */}
      <div style={{
        position: "relative",
        width: "min(380px, 88vw)",
        aspectRatio: "3 / 2",
      }}>

        {/* ── Letter card ── hidden behind envelope, rises above it on open */}
        <motion.div
          style={{
            position: "absolute",
            top: "6%",
            left: "10%",
            right: "10%",
            height: "86%",
            background: "#FFFAF8",
            borderRadius: "4px",
            boxShadow: "0 8px 32px rgba(92,52,71,0.13)",
            zIndex: letterRisen ? 15 : 5,  // rises in front of envelope (z:10) when opened
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            paddingTop: "16px",
            gap: "10px",
            overflow: "hidden",
          }}
          initial={{ y: 0 }}
          animate={letterRisen ? { y: "-56%" } : { y: 0 }}
          transition={{ duration: 1.0, ease: [0.33, 1, 0.68, 1] }}
        >
          {/* Only the portion that rises ABOVE the envelope is ever visible */}
          <p style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "0.9rem",
            fontStyle: "italic",
            color: "var(--mauve)",
            letterSpacing: "0.07em",
            textAlign: "center",
            padding: "0 16px",
            lineHeight: 1.6,
          }}>
            I just want to ask you<br />a quick question…
          </p>
          <WaxSeal />
        </motion.div>

        {/* ── Envelope — sits on top of the card (z:10 stacking context) ── */}
        <div style={{
          position: "absolute",
          inset: 0,
          perspective: "1400px",
          zIndex: 10,
        }}>
          <motion.div
            style={{
              position: "absolute",
              inset: 0,
              filter: "drop-shadow(0 24px 48px rgba(92,52,71,0.18))",
            }}
            animate={
              isOpening
                ? { scale: [1, 1.04, 1] }
                : { y: [0, -8, 0] }
            }
            transition={
              isOpening
                ? { duration: 0.4, times: [0, 0.5, 1] }
                : { duration: 3.2, repeat: Infinity, ease: "easeInOut" }
            }
          >
            <div className="envelope-body">

              {/* Bottom fold */}
              <div className="env-fold-bottom" />

              {/* Left fold */}
              <div className="env-fold-left" />

              {/* Right fold */}
              <div className="env-fold-right" />

              {/* Wax seal on envelope — fades out when opening */}
              <motion.div
                style={{
                  position: "absolute",
                  top: "40%",
                  left: "44%",
                  transform: "translate(-50%, -50%)",
                  zIndex: 5,
                }}
                animate={{
                  opacity: isOpening ? 0 : 1,
                  scale: isOpening ? 0.6 : 1,
                }}
                transition={{ duration: 0.3 }}
              >
                <WaxSeal />
              </motion.div>

              {/* Top flap — rotates open in 3D */}
              <motion.div
                className="env-flap-top"
                style={{ transformOrigin: "50% 0%", backfaceVisibility: "hidden" }}
                animate={{ rotateX: isOpening ? -165 : 0 }}
                transition={{ duration: 1.1, ease: [0.4, 0, 0.2, 1] }}
              />

            </div>
          </motion.div>
        </div>
      </div>

      {/* Click to open prompt */}
      <motion.p
        className="click-prompt"
        initial={{ opacity: 0.5 }}
        animate={isOpening
          ? { opacity: 0 }
          : { opacity: [0.5, 1, 0.5] }
        }
        transition={isOpening
          ? { duration: 0.3 }
          : { duration: 2.5, repeat: Infinity, ease: "easeInOut" }
        }
      >
        click to open
      </motion.p>
    </div>
  );
}
