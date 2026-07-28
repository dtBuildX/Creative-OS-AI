export function ProgressBar({ value, tone = "iris" }: { value: number; tone?: "iris" | "gold" | "success" }) {
  const toneClass = { iris: "bg-iris", gold: "bg-gold", success: "bg-success" }[tone];
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-3">
      <div className={`h-full rounded-full ${toneClass} transition-all duration-500`} style={{ width: `${Math.min(100, value)}%` }} />
    </div>
  );
}

export function ProgressRing({ value, size = 44, stroke = 4, color = "rgb(var(--c-iris))" }: { value: number; size?: number; stroke?: number; color?: string }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (value / 100) * c;
  return (
    <svg width={size} height={size} className="-rotate-90">
      <circle cx={size / 2} cy={size / 2} r={r} stroke="rgb(var(--c-surface-3))" strokeWidth={stroke} fill="none" />
      <circle
        cx={size / 2} cy={size / 2} r={r} stroke={color} strokeWidth={stroke} fill="none"
        strokeDasharray={c} strokeDashoffset={offset} strokeLinecap="round"
        className="transition-all duration-700 ease-out"
      />
    </svg>
  );
}
