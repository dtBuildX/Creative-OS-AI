import { motion } from "framer-motion";

/**
 * The IrisMark is CreativeOS AI's signature: a camera-aperture blade motif.
 * It stands in for the logo, animates open on load, and pulses gently
 * while the AI assistant is "thinking" — grounding the brand in the
 * lens-and-shutter world of the photographers/videographers who use it.
 */
export function IrisMark({ size = 28, animate = true, spinning = false }: { size?: number; animate?: boolean; spinning?: boolean }) {
  const blades = 6;
  const cx = 50, cy = 50, r = 34;
  return (
    <motion.svg
      width={size} height={size} viewBox="0 0 100 100"
      animate={spinning ? { rotate: 360 } : {}}
      transition={spinning ? { repeat: Infinity, duration: 3, ease: "linear" } : {}}
    >
      <circle cx={cx} cy={cy} r={44} fill="none" stroke="rgb(var(--c-border))" strokeWidth="1.5" />
      {Array.from({ length: blades }).map((_, i) => {
        const angle = (360 / blades) * i;
        return (
          <motion.path
            key={i}
            d={`M ${cx} ${cy} L ${cx + r} ${cy} A ${r} ${r} 0 0 1 ${cx + r * Math.cos((60 * Math.PI) / 180)} ${cy + r * Math.sin((60 * Math.PI) / 180)} Z`}
            fill="url(#irisGrad)"
            opacity={0.85}
            style={{ transformOrigin: "50px 50px" }}
            transform={`rotate(${angle})`}
            initial={animate ? { scale: 0.2, opacity: 0 } : false}
            animate={{ scale: 1, opacity: 0.85 }}
            transition={{ delay: i * 0.03, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          />
        );
      })}
      <circle cx={cx} cy={cy} r={14} fill="rgb(var(--c-base))" stroke="rgb(var(--c-iris))" strokeWidth="2" />
      <defs>
        <linearGradient id="irisGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="rgb(var(--c-iris))" />
          <stop offset="100%" stopColor="rgb(var(--c-gold))" />
        </linearGradient>
      </defs>
    </motion.svg>
  );
}
