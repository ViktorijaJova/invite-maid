"use client";

import { useState, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import dynamic from "next/dynamic";

// Dynamic imports — avoid SSR for client-only animation components
const Envelope = dynamic(() => import("@/components/Envelope"), { ssr: false });
const LetterSection = dynamic(() => import("@/components/LetterSection"), { ssr: false });
const ThankYou = dynamic(() => import("@/components/ThankYou"), { ssr: false });

type Stage = "envelope" | "letter" | "thankyou";

export default function Home() {
  const [stage, setStage] = useState<Stage>("envelope");
  const [response, setResponse] = useState<"yes" | "no" | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  const handleEnvelopeOpen = () => {
    // Music starts after user interaction (envelope click)
    audioRef.current?.play().catch(() => {});
    setStage("letter");
  };

  const handleResponse = (answer: "yes" | "no") => {
    setResponse(answer);
    setStage("thankyou");
  };

  return (
    <>
      {/* Background music — drop your file at public/music/background.mp3 */}
      <audio ref={audioRef} loop preload="auto">
        <source src="/music/background.mp3" type="audio/mpeg" />
      </audio>

      <AnimatePresence mode="wait">
        {stage === "envelope" && (
          <motion.div
            key="envelope"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.6 }}
            style={{ position: "fixed", inset: 0 }}
          >
            <Envelope onOpen={handleEnvelopeOpen} />
          </motion.div>
        )}

        {stage === "letter" && (
          <motion.div
            key="letter"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          >
            <LetterSection onResponse={handleResponse} />
          </motion.div>
        )}

        {stage === "thankyou" && (
          <motion.div
            key="thankyou"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            style={{ position: "fixed", inset: 0 }}
          >
            <ThankYou response={response} onBack={() => setStage("letter")} />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
