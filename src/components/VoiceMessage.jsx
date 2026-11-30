
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Heart,
  Headphones,
  Play,
  Pause,
  Sparkles,
  ArrowRight,
  Music2,
} from "lucide-react";

function VoiceMessage({ onContinue }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const audioSrc = "/audio/birthday-message.mp3";

  const toggleAudio = async () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch (error) {
        console.log("Add your audio file to public/audio/");
      }
    }
  };

  return (
    <section className="voice-screen">
      <div className="voice-glow voice-glow-one" />
      <div className="voice-glow voice-glow-two" />

      <motion.div
        className="voice-content"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          className="voice-icon"
          animate={{ y: [0, -7, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <Headphones size={30} strokeWidth={1.5} />
        </motion.div>

        <p className="voice-eyebrow">
          A LITTLE SOMETHING FROM MY HEART
        </p>

        <h1 className="voice-heading">
          If I could tell you
          <br />
          <span>one thing today...</span>
        </h1>

        <p className="voice-description">
          Some feelings are better heard than read.
          <br />
          So, here's a little message in my own voice,
          just for you.
        </p>

        <motion.div
          className="voice-player-card"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.7 }}
        >
          <div className="voice-card-top">
            <div className="voice-mini-icon">
              <Music2 size={20} />
            </div>

            <div className="voice-card-label">
              <span>A PERSONAL MESSAGE</span>
              <strong>Just for you, Hiral Sir</strong>
            </div>

            <Heart size={19} className="voice-heart" />
          </div>

          <div className="voice-wave">
            {Array.from({ length: 38 }).map((_, index) => (
              <motion.span
                key={index}
                animate={
                  isPlaying
                    ? {
                        scaleY: [
                          0.5,
                          Math.random() * 1.5 + 0.5,
                          0.5,
                        ],
                      }
                    : { scaleY: 0.35 + (index % 5) * 0.12 }
                }
                transition={{
                  duration: 0.6 + (index % 4) * 0.15,
                  repeat: isPlaying ? Infinity : 0,
                  ease: "easeInOut",
                }}
              />
            ))}
          </div>

          <div className="voice-player-controls">
            <button
              className="voice-play-btn"
              onClick={toggleAudio}
              aria-label={isPlaying ? "Pause audio" : "Play audio"}
            >
              {isPlaying ? (
                <Pause size={24} fill="currentColor" />
              ) : (
                <Play size={24} fill="currentColor" />
              )}
            </button>

            <div className="voice-player-info">
              <strong>
                {isPlaying ? "Playing your message..." : "A message with love"}
              </strong>
              <span>Recorded especially for you ♡</span>
            </div>
          </div>

          <audio
            ref={audioRef}
            src={audioSrc}
            onEnded={() => setIsPlaying(false)}
            onPause={() => setIsPlaying(false)}
            onPlay={() => setIsPlaying(true)}
          />
        </motion.div>

        <p className="voice-bottom-note">
          <Sparkles size={14} />
          A little piece of my heart, just for you.
        </p>

        <motion.button
          className="voice-continue-btn"
          onClick={onContinue}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
        >
          Let's revisit some memories
          <ArrowRight size={18} />
        </motion.button>

        <div className="voice-footer">
          Made with <Heart size={12} fill="currentColor" /> and lots of love
        </div>
      </motion.div>
    </section>
  );
}

export default VoiceMessage;
