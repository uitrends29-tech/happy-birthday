
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, ArrowRight, X, Sparkles } from "lucide-react";
import HiralVishwaniPortrait from "./HiralVishwaniPortrait";

const photos = [
  {
    src: "/images/our-photos/photo-1.jpeg",
    type: "A moment together",
  },
  {
    src: "/images/our-photos/photo-2.png",
    type: "Always a special memory",
  },
  {
    src: "/images/our-photos/photo-3.png",
    type: "A moment to remember",
  },
];

export default function PhotoMemories({ onContinue }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const nextPhoto = () => {
    setActiveIndex((prev) => (prev + 1) % photos.length);
  };

  const previousPhoto = () => {
    setActiveIndex((prev) =>
      (prev - 1 + photos.length) % photos.length
    );
  };

  const getPosition = (index) => {
    const diff = (index - activeIndex + photos.length) % photos.length;

    if (diff === 0) return "center";
    if (diff === 1) return "right";
    if (diff === photos.length - 1) return "left";

    return "hidden";
  };

  return (
    <section className="memories-screen">
      <div className="memories-glow memories-glow-one" />
      <div className="memories-glow memories-glow-two" />

      <div className="memories-content">
        <motion.div
          className="memories-heading"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="memories-eyebrow">
            <Sparkles size={14} />
            A LITTLE TRIP DOWN MEMORY LANE
          </span>

          <h1>
            Moments worth
            <br />
            <span>remembering</span>
          </h1>

          <p>
            A little collection of moments, smiles and memories
            that will always mean something.
          </p>
        </motion.div>

        <div className="memory-stack-area">
          <div className="memory-stack">
            {photos.map((photo, index) => {
              const position = getPosition(index);
              const isCenter = position === "center";

              return (
                <motion.div
                  key={photo.src}
                  className={`memory-stack-card ${position}`}
                  animate={{
                    x:
                      position === "left"
                        ? -105
                        : position === "right"
                        ? 105
                        : 0,
                    rotate:
                      position === "left"
                        ? -11
                        : position === "right"
                        ? 11
                        : 0,
                    scale: isCenter ? 1 : 0.84,
                    opacity: position === "hidden" ? 0 : 1,
                    zIndex: isCenter ? 3 : 1,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 25,
                  }}
                  drag={isCenter ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.2}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -50) nextPhoto();
                    if (info.offset.x > 50) previousPhoto();
                  }}
                  onClick={() => {
                    if (isCenter) setSelectedPhoto(photo);
                    else if (position === "left") previousPhoto();
                    else if (position === "right") nextPhoto();
                  }}
                  style={{
                    pointerEvents: position === "hidden" ? "none" : "auto",
                    cursor: isCenter ? "grab" : "pointer",
                  }}
                >
                  <div className="memory-stack-image">
                    <img src={photo.src} alt={photo.type} />
                  </div>

                  <span className="memory-stack-caption">
                    {photo.type}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="memory-stack-controls">
          <span className="memory-counter">
            {String(activeIndex + 1).padStart(2, "0")}
            <span> / </span>
            {String(photos.length).padStart(2, "0")}
          </span>

          <div className="memory-dots">
            {photos.map((_, index) => (
              <button
                key={index}
                className={activeIndex === index ? "active" : ""}
                onClick={() => setActiveIndex(index)}
                aria-label={`Show photo ${index + 1}`}
              />
            ))}
          </div>
        </div>

        <HiralVishwaniPortrait />

        <div className="memories-bottom">
          <span className="memories-hint">
            <Heart size={13} fill="currentColor" />
            Swipe to explore our memories
          </span>

          <button
            className="memories-continue"
            onClick={onContinue}
          >
            There's more <ArrowRight size={17} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            className="memory-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
          >
            <button
              className="memory-lightbox-close"
              onClick={() => setSelectedPhoto(null)}
              aria-label="Close photo"
            >
              <X size={22} />
            </button>

            <motion.div
              className="memory-lightbox-card"
              initial={{ scale: 0.8, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 20 }}
              onClick={(event) => event.stopPropagation()}
            >
              <img src={selectedPhoto.src} alt={selectedPhoto.type} />
              <p>{selectedPhoto.type}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
