import { cn } from "../../lib/utils";

const sizeMap = { xs: "h-6 w-6 text-[10px]", sm: "h-8 w-8 text-xs", md: "h-10 w-10 text-sm", lg: "h-14 w-14 text-base" };

export function Avatar({ initials, color, size = "md", className }: { initials: string; color: string; size?: keyof typeof sizeMap; className?: string }) {
  return (
    <div
      className={cn("flex shrink-0 items-center justify-center rounded-full font-semibold text-white ring-2 ring-surface", sizeMap[size], className)}
      style={{ backgroundColor: color }}
    >
      {initials}
    </div>
  );
}

export function AvatarStack({ items, size = "xs" }: { items: { initials: string; color: string }[]; size?: keyof typeof sizeMap }) {
  return (
    <div className="flex -space-x-2">
      {items.map((it, i) => (
        <Avatar key={i} initials={it.initials} color={it.color} size={size} />
      ))}
    </div>
  );
}
