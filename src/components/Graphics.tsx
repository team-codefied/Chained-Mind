"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

/** Circuit-board traces with flowing light, echoing the book cover. */
export function CircuitBackground({ className = "" }: { className?: string }) {
  const paths = [
    "M0 120 H180 L230 170 H420 L470 120 H700",
    "M0 300 H120 L170 250 H360 L410 300 H560 L610 350 H900",
    "M120 600 H260 L310 550 H520 L570 600 H820",
    "M900 80 H760 L710 130 H540",
    "M1000 460 H820 L770 510 H600 L550 460 H400",
    "M0 720 H220 L270 670 H480",
  ];
  return (
    <svg
      aria-hidden
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      viewBox="0 0 1000 800"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
    >
      {paths.map((d, i) => (
        <g key={i}>
          <path d={d} stroke="#7893A6" strokeOpacity="0.18" strokeWidth="1.2" />
          <path
            d={d}
            stroke="#9fc0d6"
            strokeOpacity="0.7"
            strokeWidth="1.6"
            strokeDasharray="40 360"
            className="animate-flow"
            style={{ animationDuration: `${10 + i * 2.5}s`, animationDelay: `-${i * 2}s` }}
          />
          <circle cx={d.split(" ")[0].slice(1)} cy={d.split(" ")[1]} r="3" fill="#7893A6" fillOpacity="0.5" />
        </g>
      ))}
      {[
        [230, 170],
        [470, 120],
        [610, 350],
        [310, 550],
        [770, 510],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="4" fill="#9fc0d6" className="animate-pulse-soft" style={{ animationDelay: `${i}s` }} />
      ))}
    </svg>
  );
}

/** A hanging chain of links that sways gently. */
export function ChainLinks({ count = 9, className = "" }: { count?: number; className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none flex flex-col items-center ${className}`}>
      {Array.from({ length: count }).map((_, i) => (
        <motion.svg
          key={i}
          width="34"
          height={i % 2 ? 34 : 52}
          viewBox={i % 2 ? "0 0 34 34" : "0 0 34 52"}
          style={{ marginTop: -8, transformOrigin: "top center" }}
          animate={{ rotate: [-2.5, 2.5, -2.5] }}
          transition={{ duration: 6 + (i % 3), repeat: Infinity, ease: "easeInOut", delay: i * 0.15 }}
        >
          {i % 2 ? (
            <rect x="9" y="3" width="16" height="28" rx="8" stroke="#7893A6" strokeWidth="3" fill="none" opacity="0.7" />
          ) : (
            <rect x="3" y="3" width="28" height="46" rx="14" stroke="#F2EEE5" strokeWidth="3" fill="none" opacity="0.55" />
          )}
        </motion.svg>
      ))}
    </div>
  );
}

/** Slowly drifting soft light orbs. */
export function GlowOrbs() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-steel/20 blur-3xl"
        animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-24 bottom-0 h-[28rem] w-[28rem] rounded-full bg-teal/60 blur-3xl"
        animate={{ x: [0, -50, 0], y: [0, -30, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

/** Book cover with scroll parallax and a gentle float. */
export function ParallaxCover({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);
  return (
    <div ref={ref}>
      <motion.div style={{ y }}>
        <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}>
          {children}
        </motion.div>
      </motion.div>
    </div>
  );
}
