import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Heart, Sparkles, Gift, ArrowRight } from "lucide-react";

const confettiColors = [
  "#527eae",
  "#91b9e4",
  "#b9d2ed",
  "#f4a7c5",
  "#ffffff",
  "#376d0e",
];

export default function BirthdayReveal({ onContinue }) {
  const [showMessage, setShowMessage] = useState(false);
  const [cakeCut, setCakeCut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowMessage(true), 900);
    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.section
      className="birthday-reveal"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      {/* Background glow */}
      <div className="reveal-glow reveal-glow-one" />
      <div className="reveal-glow reveal-glow-two" />

      {/* Confetti */}
      <div className="confetti-container">
        {Array.from({ length: 90 }).map((_, index) => (
          <motion.span
            key={index}
            className="confetti-piece"
            style={{
              left: `${(index * 37) % 100}%`,
              backgroundColor: confettiColors[index % confettiColors.length],
              width: index % 3 === 0 ? "7px" : "5px",
              height: index % 2 === 0 ? "13px" : "7px",
            }}
            initial={{
              y: "-10vh",
              rotate: 0,
              opacity: 1,
            }}
            animate={{
              y: "110vh",
              rotate: 720 + index * 15,
              opacity: [1, 1, 0],
              x: [0, index % 2 === 0 ? 70 : -70, 20],
            }}
            transition={{
              duration: 4 + (index % 5),
              delay: (index % 15) * 0.08,
              ease: "linear",
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <div className="reveal-content">
        <motion.div
          className="reveal-gift"
          initial={{ scale: 0, rotate: -30 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{
            type: "spring",
            stiffness: 180,
            damping: 12,
            delay: 0.3,
          }}
        >
          <Gift size={38} strokeWidth={1.5} />
        </motion.div>

        <motion.div
          className="reveal-eyebrow"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <Sparkles size={16} />
          TODAY IS ALL ABOUT YOU
          <Sparkles size={16} />
        </motion.div>

        <motion.h1
          className="reveal-heading"
          initial={{ opacity: 0, scale: 0.65, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{
            type: "spring",
            stiffness: 100,
            damping: 12,
            delay: 1,
          }}
        >
          Happy Birthday
          <br />
          <span>Hiral Sir!</span>
        </motion.h1>

        <motion.div
          className="reveal-hearts"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.6 }}
        >
          <Heart size={17} fill="#e99abb" color="#e99abb" />
          <Heart size={25} fill="#e99abb" color="#e99abb" />
          <Heart size={17} fill="#e99abb" color="#e99abb" />
        </motion.div>

        {showMessage && (
          <motion.div
            className="reveal-message"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <p>
              To someone who makes the world
              <br />a little brighter just by being in it...
            </p>

            <h2>Today, we celebrate YOU.</h2>

            <p className="reveal-small-message">
              May your day be filled with smiles, happiness and everything your
              heart wishes for.
            </p>
          </motion.div>
        )}

        {showMessage && (
          <motion.button
            className="reveal-continue"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            onClick={onContinue}
          >
            There's something more for you
            <ArrowRight size={18} />
          </motion.button>
        )}
      </div>

      {/* Floating sparkles */}
      {Array.from({ length: 12 }).map((_, index) => (
        <motion.div
          key={`sparkle-${index}`}
          className="floating-sparkle"
          style={{
            left: `${(index * 31 + 10) % 100}%`,
            top: `${(index * 47 + 5) % 100}%`,
          }}
          animate={{
            opacity: [0.2, 1, 0.2],
            scale: [0.7, 1.3, 0.7],
            rotate: [0, 90, 180],
          }}
          transition={{
            duration: 2 + (index % 3),
            repeat: Infinity,
            delay: index * 0.2,
          }}
        >
          ✦
        </motion.div>
      ))}
    </motion.section>
  );
}
