"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

interface Props {
  onResponse: (answer: "yes" | "no") => void;
}

/* Decorative flower divider */
function FlowerDivider() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "12px", justifyContent: "center" }}>
      <div className="rose-divider" style={{ width: 80 }} />
      <svg width="28" height="28" viewBox="0 0 40 40" fill="none">
        <g transform="translate(20,20)">
          {[0, 72, 144, 216, 288].map((angle) => (
            <ellipse
              key={angle}
              cx="0"
              cy="-8"
              rx="4"
              ry="7"
              fill="#E8A4B0"
              transform={`rotate(${angle})`}
            />
          ))}
          <circle cx="0" cy="0" r="3.5" fill="#FBDDE4" />
        </g>
      </svg>
      <div className="rose-divider" style={{ width: 80 }} />
    </div>
  );
}

/* Gold ornament */
function GoldOrnament() {
  return (
    <svg width="120" height="24" viewBox="0 0 120 24" fill="none">
      <path d="M0 12 Q30 4 60 12 Q90 20 120 12" stroke="#C9A96E" strokeWidth="1" fill="none" opacity="0.6" />
      <path d="M0 12 Q30 20 60 12 Q90 4 120 12" stroke="#C9A96E" strokeWidth="1" fill="none" opacity="0.4" />
      <circle cx="60" cy="12" r="3" fill="#C9A96E" opacity="0.7" />
      <circle cx="20" cy="12" r="1.5" fill="#C9A96E" opacity="0.5" />
      <circle cx="100" cy="12" r="1.5" fill="#C9A96E" opacity="0.5" />
    </svg>
  );
}

/* Photo: shows real image if it exists at /images/us.jpg, else placeholder */
function Photo() {
  const [hasError, setHasError] = useState(false);

  if (!hasError) {
    return (
      <div style={{ display: "flex", justifyContent: "center" }}>
        <img
          src="/images/IMG_8228.JPG"
          alt="Us"
          className="photo-real"
          onError={() => setHasError(true)}
        />
      </div>
    );
  }

  return (
    <div style={{ display: "flex", justifyContent: "center" }}>
      <div className="photo-placeholder">
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" opacity="0.4">
          <circle cx="24" cy="18" r="8" stroke="#C9879A" strokeWidth="1.5" />
          <path d="M8 40 C8 32 40 32 40 40" stroke="#C9879A" strokeWidth="1.5" />
        </svg>
        <p style={{
          fontSize: "0.75rem",
          color: "var(--rose)",
          marginTop: "8px",
          fontFamily: "'Jost', sans-serif",
          fontWeight: 300,
          textAlign: "center",
          padding: "0 16px",
        }}>
          add your photo<br />
          <span style={{ opacity: 0.6 }}>public/images/us.jpg</span>
        </p>
      </div>
    </div>
  );
}

export default function LetterSection({ onResponse }: Props) {
  const [selected, setSelected] = useState<"yes" | "no" | null>(null);
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async () => {
    if (!message.trim() || !selected || isSubmitting) return;
    setIsSubmitting(true);

    try {
      await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: message.trim(), response: selected }),
      });
    } catch {
      // Silently continue — don't stress the user if network fails
    }

    setSubmitted(true);
    setIsSubmitting(false);

    setTimeout(() => onResponse(selected), 1200);
  };

  return (
    <motion.div
      className="letter-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="letter-paper">

        {/* ── Top ornament ── */}
        <motion.div
          style={{ display: "flex", justifyContent: "center", marginBottom: "32px" }}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <GoldOrnament />
        </motion.div>

        {/* ── Main heading ── */}
        <motion.h1
          className="letter-heading"
          style={{ marginBottom: "10px" }}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
        >
          Will you be my
        </motion.h1>
        <motion.h1
          className="letter-heading letter-italic"
          style={{ marginBottom: "28px" }}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.7 }}
        >
          Maid of Honor?
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.65 }}
        >
          <FlowerDivider />
        </motion.div>

        {/* ── Photo ── */}
        <motion.div
          style={{ margin: "36px 0" }}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
        >
          <Photo />
        </motion.div>

        {/* ── Letter body ── */}
        <motion.div
          style={{ display: "flex", flexDirection: "column", gap: "18px" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.7 }}
        >
          <p className="letter-salutation">Dear Monika,</p>

          <p className="letter-body">
            It's funny how life works — we didn't grow up together, and we met at that
            one place that… let's just say didn't exactly turn out to be the best
            decision (hi, SOLS 😄). But somehow, something really good came out of it.
            What started as just <em>koleške</em> somehow turned into a friendship that
            means so much more to me — and honestly, I wouldn't change that for anything.
          </p>

          <p className="letter-body">
            In just a few years, we've managed to create so many memories, laughs, little
            moments, and "you had to be there" situations that I genuinely treasure. And
            the best part is, it all feels so easy and natural — like we've known each
            other way longer than we actually have.
          </p>

          <p className="letter-body">
            You're just… you. Kind without trying, always there, always ready to listen,
            give advice, or just exist in a way that makes everything feel a bit lighter.
            And I hope you know that doesn't go unnoticed — because it really, really
            doesn't.
          </p>

          <p className="letter-body">
            I know I've joked a lot about you being my Maid of Honor — like… probably
            enough times for you to question my seriousness 😄 But somewhere between all
            the teasing, it actually became a real thought.
          </p>

          <p className="letter-body">
            When I really sat down and imagined my big day, I realized it's not about
            choosing one person over everyone else — I want all my people around me. But
            I also knew I would love to have you right there next to me… just slightly
            more important than the others (we'll keep that between us 🤫).
          </p>

          <p className="letter-body">
            Same chaos, same laughs, same me being emotional for no reason — just with
            you having a little more responsibility and a slightly upgraded title.
          </p>

          <p className="letter-body" style={{ fontStyle: "italic", color: "var(--mauve)" }}>
            And I also kind of love that the people we're building our lives with get
            along so well — it just makes everything feel even more right, like it all
            fits the way it's supposed to.
          </p>

          <p className="letter-salutation" style={{ marginTop: "8px" }}>
            So, Monika… will you be my Maid of Honor?
          </p>

          <p className="letter-body">
            It would honestly mean so much to me (and also be a lot of fun, let's be
            real) to have you by my side on one of the most important days of my life. 💕
          </p>
        </motion.div>

        {/* ── Signature ── */}
        <motion.div
          style={{ marginTop: "32px", textAlign: "right" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
        >
          <p className="letter-body" style={{ marginBottom: "4px" }}>
            With so much love,
          </p>
          <p className="letter-signature">Viktorija 🌸</p>
        </motion.div>

        {/* ── Divider ── */}
        <motion.div
          style={{ margin: "40px 0" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
        >
          <FlowerDivider />
        </motion.div>

        {/* ── Response section ── */}
        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ delay: 1.2, duration: 0.6 }}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "20px",
                textAlign: "center",
              }}
            >
              <p style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "1.4rem",
                fontStyle: "italic",
                color: "var(--plum)",
              }}>
                So… what do you say? 🤍
              </p>

              {/* Yes / No buttons */}
              <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", justifyContent: "center" }}>
                <button
                  className={`btn-yes ${selected === "yes" ? "selected" : ""}`}
                  onClick={() => setSelected("yes")}
                >
                  Yes, I would love to! 🌸
                </button>
                <button
                  className={`btn-no ${selected === "no" ? "selected" : ""}`}
                  onClick={() => setSelected("no")}
                >
                  I need to think about it...
                </button>
              </div>

              {/* Name input — appears after selecting */}
              <AnimatePresence>
                {selected && (
                  <motion.div
                    key="name-form"
                    initial={{ opacity: 0, height: 0, y: 10 }}
                    animate={{ opacity: 1, height: "auto", y: 0 }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: "12px",
                      overflow: "hidden",
                    }}
                  >
                    <p style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: "0.88rem",
                      fontWeight: 300,
                      color: "var(--mauve)",
                      letterSpacing: "0.05em",
                    }}>
                      {selected === "yes"
                        ? "Leave me a little message 💕"
                        : "Leave me a little message ✨"}
                    </p>
                    <textarea
                      className="name-input"
                      placeholder="Write something..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      autoFocus
                      rows={3}
                      style={{ resize: "none" }}
                    />
                    <button
                      className="btn-submit"
                      onClick={handleSubmit}
                      disabled={isSubmitting || !message.trim()}
                    >
                      {isSubmitting ? "Sending..." : "Send my answer 💌"}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              key="submitted"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              style={{
                textAlign: "center",
                padding: "24px",
                background: "#FEF0F3",
                borderRadius: "12px",
                border: "1px solid var(--rose)",
              }}
            >
              <p style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "1.5rem",
                fontStyle: "italic",
                color: "var(--plum)",
              }}>
                {selected === "yes"
                  ? "She said YES! 🥹🌸"
                  : "Thank you for being honest, sweet one 💕"}
              </p>
              <p style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "0.85rem",
                fontWeight: 300,
                color: "var(--mauve)",
                marginTop: "8px",
              }}>
                Your answer has been sent...
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Bottom ornament ── */}
        <motion.div
          style={{ display: "flex", justifyContent: "center", marginTop: "48px" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
        >
          <GoldOrnament />
        </motion.div>
      </div>
    </motion.div>
  );
}
