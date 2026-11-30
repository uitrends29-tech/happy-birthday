import React, { useEffect, useRef } from "react";

const WORDS = [
  "Hiral",
  "Vishwani",
  "Love",
  "Smiles",
  "Dentist",
  "Orthodontist",
  "સ્મિત",
  "स्माइल",
  "Sweet",
  "Vini"
];

const seededRandom = (seed) => {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);
const easeInOutCubic = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export default function HiralVishwaniPortrait({ onContinue }) {
  const canvasRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const ctx = canvas.getContext("2d");
    const photo = new Image();
    photo.src = "/couple.jpg";

    let animationId;
    let particles = [];
    let observer;
    let hasStarted = false;
    let disposed = false;
    let portraitHeight = 600;

    const W = 1280;
    const DURATION = 5000;

    const createPortrait = () => {
      if (!photo.naturalWidth) return;

      const H = Math.round((W * photo.naturalHeight) / photo.naturalWidth);
      portraitHeight = H;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const sample = document.createElement("canvas");
      sample.width = W;
      sample.height = H;
      const sCtx = sample.getContext("2d", { willReadFrequently: true });
      sCtx.drawImage(photo, 0, 0, W, H);
      const pixels = sCtx.getImageData(0, 0, W, H).data;

      // Build high-contrast luminance map
      const lumMap = new Float32Array(W * H);
      for (let i = 0; i < W * H; i++) {
        const p = i * 4;
        const rawLum =
          0.2126 * pixels[p] + 0.7152 * pixels[p + 1] + 0.0722 * pixels[p + 2];

        // Strong S-curve contrast so facial features, cheekbones & shadows stand out
        const norm = rawLum / 255;
        const sCurve =
          norm < 0.5
            ? 0.5 * Math.pow(norm * 2, 1.45)
            : 1 - 0.5 * Math.pow((1 - norm) * 2, 1.45);

        lumMap[i] = sCurve * 255;
      }

      const analyzeRegion = (rx, ry, rw, rh) => {
        const x0 = Math.max(0, Math.floor(rx));
        const y0 = Math.max(0, Math.floor(ry));
        const x1 = Math.min(W - 1, Math.floor(rx + rw));
        const y1 = Math.min(H - 1, Math.floor(ry + rh));

        let sum = 0;
        let sumSq = 0;
        let rSum = 0;
        let gSum = 0;
        let bSum = 0;
        let count = 0;

        for (let y = y0; y < y1; y += 2) {
          for (let x = x0; x < x1; x += 2) {
            const idx = y * W + x;
            const l = lumMap[idx];
            sum += l;
            sumSq += l * l;

            const p = idx * 4;
            rSum += pixels[p];
            gSum += pixels[p + 1];
            bSum += pixels[p + 2];
            count++;
          }
        }

        if (!count) return { mean: 128, std: 0, r: 128, g: 128, b: 128 };
        const mean = sum / count;
        const variance = Math.max(0, sumSq / count - mean * mean);
        return {
          mean,
          std: Math.sqrt(variance),
          r: rSum / count,
          g: gSum / count,
          b: bSum / count,
        };
      };

      const tiers = [
        { minH: 34, maxH: 48, edgeLimit: 12, density: 0.45 },
        { minH: 18, maxH: 26, edgeLimit: 20, density: 0.7 },
        { minH: 9.5, maxH: 13.5, edgeLimit: 34, density: 0.9 },
        { minH: 5, maxH: 7, edgeLimit: 999, density: 1.0 },
      ];

      const gridW = Math.ceil(W / 2);
      const gridH = Math.ceil(H / 2);
      const occupied = new Uint8Array(gridW * gridH);

      const isFree = (gx, gy, gw, gh) => {
        if (gx < 0 || gy < 0 || gx + gw >= gridW || gy + gh >= gridH)
          return false;
        for (let y = gy; y < gy + gh; y++) {
          const row = y * gridW;
          for (let x = gx; x < gx + gw; x++) {
            if (occupied[row + x]) return false;
          }
        }
        return true;
      };

      const markOccupied = (gx, gy, gw, gh) => {
        for (let y = gy; y < gy + gh; y++) {
          const row = y * gridW;
          for (let x = gx; x < gx + gw; x++) {
            occupied[row + x] = 1;
          }
        }
      };

      particles = [];
      let seed = 1;
      const centerX = W / 2;
      const centerY = H / 2;

      tiers.forEach((tier, tierIdx) => {
        const stepY = Math.max(3, Math.floor(tier.minH * 0.82));
        const stepX = Math.max(6, Math.floor(tier.minH * 1.35));

        for (let y = 2; y < H - tier.minH; y += stepY) {
          for (let x = 2; x < W - 16; x += stepX) {
            seed++;
            if (seededRandom(seed) > tier.density) continue;

            const fontSize =
              tier.minH + seededRandom(seed + 11) * (tier.maxH - tier.minH);
            const word =
              WORDS[Math.floor(seededRandom(seed + 23) * WORDS.length)];

            const isLarge = fontSize >= 16;
            const fontSpec = isLarge
              ? `700 ${fontSize.toFixed(1)}px Georgia, "Noto Sans Gujarati", "Noto Sans Devanagari", serif`
              : `600 ${fontSize.toFixed(1)}px Arial, "Noto Sans Gujarati", "Noto Sans Devanagari", sans-serif`;

            ctx.font = fontSpec;
            const measuredW = ctx.measureText(word).width;
            const boxW = Math.ceil(measuredW + 2);
            const boxH = Math.ceil(fontSize * 0.9);

            if (x + boxW >= W - 2 || y + boxH >= H - 2) continue;

            const gx = Math.floor(x / 2);
            const gy = Math.floor(y / 2);
            const gw = Math.max(1, Math.ceil(boxW / 2));
            const gh = Math.max(1, Math.ceil(boxH / 2));

            if (!isFree(gx, gy, gw, gh)) continue;

            const stats = analyzeRegion(x, y, boxW, boxH);
            if (stats.std > tier.edgeLimit) continue;

            markOccupied(gx, gy, gw, gh);

            // Stronger tonal range from dark shadows (45) to bright highlights (255)
            const lumNorm = stats.mean / 255;
            const tintStrength = 0.34;
            const tonalShade = 45 + Math.pow(lumNorm, 1.1) * 210;

            const cr = Math.min(
              255,
              Math.round(
                tonalShade * (1 - tintStrength) + stats.r * tintStrength,
              ),
            );
            const cg = Math.min(
              255,
              Math.round(
                tonalShade * (1 - tintStrength) + stats.g * tintStrength,
              ),
            );
            const cb = Math.min(
              255,
              Math.round(
                tonalShade * (1 - tintStrength) + stats.b * tintStrength,
              ),
            );

            const angle = seededRandom(seed + 101) * Math.PI * 2;
            const radius =
              120 + seededRandom(seed + 202) * Math.max(W, H) * 0.4;
            const startX = centerX + Math.cos(angle) * radius;
            const startY = centerY + Math.sin(angle) * radius;

            const distFromCenter = Math.hypot(x - centerX, y - centerY);
            const maxDist = Math.hypot(centerX, centerY) || 1;
            const delay = Math.min(
              0.4,
              (distFromCenter / maxDist) * 0.22 +
                seededRandom(seed + 303) * 0.16 +
                tierIdx * 0.02,
            );

            particles.push({
              x,
              y: y + boxH * 0.55,
              word,
              fontSpec,
              color: `rgb(${cr}, ${cg}, ${cb})`,
              lumNorm,
              startX,
              startY,
              delay,
              swirl: (seededRandom(seed + 404) - 0.5) * 28,
            });
          }
        }
      });

      draw(0);
    };

    const draw = (progress) => {
      if (!particles.length) return;

      ctx.fillStyle = "#101115";
      ctx.fillRect(0, 0, W, portraitHeight);

      ctx.textBaseline = "middle";

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const span = Math.max(0.25, 1 - p.delay);
        const rawLocal = Math.max(0, Math.min(1, (progress - p.delay) / span));
        if (rawLocal <= 0) continue;

        const posEase = easeOutQuart(rawLocal);
        const alphaEase = easeInOutCubic(Math.min(1, rawLocal * 1.4));

        const arc = Math.sin(rawLocal * Math.PI) * (1 - rawLocal) * p.swirl;
        const dx = p.x - p.startX;
        const dy = p.y - p.startY;
        const len = Math.hypot(dx, dy) || 1;

        const currentX = p.startX + dx * posEase + (-dy / len) * arc;
        const currentY = p.startY + dy * posEase + (dx / len) * arc;

        // Clearer contrast between dark shadows and bright highlights
        const targetAlpha = 0.22 + Math.pow(p.lumNorm, 0.9) * 0.78;
        ctx.globalAlpha = alphaEase * targetAlpha;
        ctx.font = p.fontSpec;
        ctx.fillStyle = p.color;
        ctx.fillText(p.word, currentX, currentY);
      }

      ctx.globalAlpha = 1;

      // Dual subtle shading pass so facial depth and likeness are clearly visible
      if (progress > 0.35) {
        const revealT = easeInOutCubic(Math.min(1, (progress - 0.35) / 0.65));

        ctx.save();
        ctx.globalCompositeOperation = "soft-light";
        ctx.globalAlpha = revealT * 0.45;
        ctx.drawImage(photo, 0, 0, W, portraitHeight);
        ctx.restore();

        ctx.save();
        ctx.globalCompositeOperation = "multiply";
        ctx.globalAlpha = revealT * 0.22;
        ctx.drawImage(photo, 0, 0, W, portraitHeight);
        ctx.restore();
      }
    };

    const animate = () => {
      if (disposed) return;
      const startTime = performance.now();

      const step = (now) => {
        if (disposed) return;
        const progress = Math.min((now - startTime) / DURATION, 1);
        draw(progress);

        if (progress < 1) {
          animationId = requestAnimationFrame(step);
        }
      };

      animationId = requestAnimationFrame(step);
    };

    const startAnimation = () => {
      if (hasStarted) return;
      hasStarted = true;
      animate();
    };

    photo.onload = () => {
      createPortrait();

      if (!("IntersectionObserver" in window)) {
        startAnimation();
        return;
      }

      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            startAnimation();
            observer.disconnect();
          }
        },
        { threshold: 0.2 },
      );

      observer.observe(section);
    };

    photo.onerror = () => {
      console.error("Unable to load /couple.jpg");
    };

    return () => {
      disposed = true;
      cancelAnimationFrame(animationId);
      if (observer) observer.disconnect();
    };
  }, []);

  return (
    <section ref={sectionRef} className="hv-word-portrait">
      <div className="hv-inner">
        <p className="hv-eyebrow">A little piece of us</p>

        <h1>
          Hiral <span>&</span> Vishwani
        </h1>

        <p className="hv-subtitle">
           You made one for me once… now it's my turn. Uno reverse! 😉
        </p>

        <div className="hv-art-frame">
          <canvas
            ref={canvasRef}
            aria-label="Hiral and Vishwani's photograph formed from meaningful words"
          />
        </div>

        <p className="hv-footer">Well, two individual portraits were never going to be enough. We needed one together too! 😂</p>
        <button className="hv-continue" onClick={onContinue}>
          There's more <span>→</span>
        </button>
      </div>

      <style>{`
        .hv-word-portrait {
          width: 100%;
          min-height: 100vh;
          box-sizing: border-box;
          padding: 65px 18px;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          color: #f7f0e8;
          background:
            radial-gradient(
              ellipse at 50% 30%,
              rgba(116, 77, 93, 0.2),
              transparent 60%
            ),
            #08090d;
          font-family: Georgia, serif;
        }

        .hv-inner {
          width: min(100%, 820px);
          text-align: center;
        }

        .hv-eyebrow {
          margin: 0 0 12px;
          color: #d9b7a9;
          font: 600 10px Arial, sans-serif;
          letter-spacing: .28em;
          text-transform: uppercase;
        }

        .hv-inner h1 {
          margin: 0;
          font-size: clamp(34px, 7vw, 62px);
          font-weight: 500;
          letter-spacing: -.04em;
        }

        .hv-inner h1 span {
          color: #d8a68f;
          font-style: italic;
        }

        .hv-subtitle {
          margin: 14px 0 28px;
          color: #b9a9a5;
          font: 13px/1.6 Arial, sans-serif;
          letter-spacing: .06em;
        }

        .hv-art-frame {
          width: min(100%, 720px);
          margin: auto;
          padding: 7px;
          border: 1px solid rgba(221,184,164,.35);
          background: #101115;
          box-shadow: 0 22px 70px rgba(0,0,0,.45);
        }

        .hv-art-frame canvas {
          display: block;
          width: 100%;
          height: auto;
        }

        .hv-footer {
          margin: 22px 0 0;
          color: #d8b4a5;
          font: 600 10px Arial, sans-serif;
          letter-spacing: .3em;
        }

        @media(max-width:520px) {
          .hv-word-portrait {
            padding: 45px 12px;
          }

          .hv-subtitle {
            font-size: 11px;
          }

          .hv-art-frame {
            padding: 4px;
          }
        }
      `}</style>
    </section>
  );
}
