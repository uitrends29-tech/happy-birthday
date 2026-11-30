
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";

const BIRTHDAY = new Date(2026, 11, 9, 0, 0, 0);

function getTimeLeft() {
  const difference = BIRTHDAY.getTime() - Date.now();

  if (difference <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      completed: true,
    };
  }

  return {
    days: Math.floor(difference / 86400000),
    hours: Math.floor((difference / 3600000) % 24),
    minutes: Math.floor((difference / 60000) % 60),
    seconds: Math.floor((difference / 1000) % 60),
    completed: false,
  };
}

function FlipCard({ value, label }) {
  const format = (number) => String(number).padStart(2, "0");

  const [current, setCurrent] = useState(format(value));
  const [previous, setPrevious] = useState(format(value));
  const [flipping, setFlipping] = useState(false);

  useEffect(() => {
    const next = format(value);

    if (next === current) return;

    setPrevious(current);
    setCurrent(next);
    setFlipping(true);

    const timeout = setTimeout(() => {
      setFlipping(false);
    }, 600);

    return () => clearTimeout(timeout);
  }, [value, current]);

  return (
    <div className="countdown-unit">
      <div className="flip-card">
        {/* Current upper half */}
        <div className="flip-half-static upper">
          <span>{current}</span>
        </div>

        {/* Current lower half */}
        <div className="flip-half-static lower">
          <span>{flipping ? previous : current}</span>
        </div>

        {flipping && (
          <>
            {/* Old number: upper flap */}
            <div
              key={`top-${current}`}
              className="flip-half-animated upper animated-top"
            >
              <span>{previous}</span>
            </div>

            {/* New number: lower flap */}
            <div
              key={`bottom-${current}`}
              className="flip-half-animated lower animated-bottom"
            >
              <span>{current}</span>
            </div>
          </>
        )}

        <div className="flip-divider" />
      </div>

      <span className="time-label">{label}</span>
    </div>
  );
}

export default function Countdown({ onContinue }) {
  const [time, setTime] = useState(getTimeLeft);

  useEffect(() => {
    // If birthday has already arrived, redirect immediately.
    if (getTimeLeft().completed) {
      onContinue?.();
      return;
    }

    const timer = setInterval(() => {
      const updatedTime = getTimeLeft();

      setTime(updatedTime);

      if (updatedTime.completed) {
        clearInterval(timer);
        onContinue?.();
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [onContinue]);

  return (
    <section className="countdown-section">
      <div className="glow glow-one" />
      <div className="glow glow-two" />

      {/* Floating particles */}
      {Array.from({ length: 25 }).map((_, index) => (
        <motion.span
          key={index}
          className="particle"
          style={{
            left: `${(index * 37) % 100}%`,
            top: `${(index * 53) % 100}%`,
          }}
          animate={{
            y: [0, -25, 0],
            opacity: [0.2, 0.8, 0.2],
          }}
          transition={{
            duration: 3 + (index % 4),
            repeat: Infinity,
            delay: index * 0.15,
          }}
        >
          ✦
        </motion.span>
      ))}

      <motion.div
        className="countdown-content"
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <motion.div
          className="heart-icon"
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <Heart size={27} fill="#ff6b9d" color="#ff6b9d" />
        </motion.div>

        <div className="eyebrow">
          <Sparkles size={15} />
          A LITTLE SURPRISE IS WAITING
          <Sparkles size={15} />
        </div>

        <h1 className="countdown-heading">
          A Beautiful Day
          <br />
          <span>Is Almost Here</span>
        </h1>

        <p className="countdown-description">
          Counting down to celebrate someone who makes
          life a little more special.
        </p>

        <div className="birthday-date">09 · 12 · 2026</div>

        <div className="countdown-grid">
          <FlipCard value={time.days} label="DAYS" />
          <FlipCard value={time.hours} label="HOURS" />
          <FlipCard value={time.minutes} label="MINUTES" />
          <FlipCard value={time.seconds} label="SECONDS" />
        </div>

        <div className="bottom-message">
          <Heart size={15} fill="#ff6b9d" color="#ff6b9d" />
          A little love, wrapped in a birthday surprise
          <Heart size={15} fill="#ff6b9d" color="#ff6b9d" />
        </div>
      </motion.div>
    </section>
  );
}
