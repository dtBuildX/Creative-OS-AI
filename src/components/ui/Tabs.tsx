import { cn } from "../../lib/utils";

export function Tabs({ tabs, active, onChange }: { tabs: string[]; active: string; onChange: (t: string) => void }) {
  return (
    <div className="flex items-center gap-1 border-b border-border">
      {tabs.map((t) => (
        <button
          key={t}
          onClick={() => onChange(t)}
          className={cn(
            "relative px-3.5 py-2.5 text-[13px] font-medium transition-colors",
            active === t ? "text-ink" : "text-ink-faint hover:text-ink-soft"
          )}
        >
          {t}
          {active === t && <span className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-iris" />}
        </button>
      ))}
    </div>
  );
}
