import { useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "../../lib/utils";

export interface KanbanColumn<T> {
  id: string;
  title: string;
  items: T[];
  accent?: string;
}

export function Kanban<T extends { id: string }>({
  columns,
  onMove,
  renderCard,
}: {
  columns: KanbanColumn<T>[];
  onMove: (itemId: string, fromCol: string, toCol: string) => void;
  renderCard: (item: T) => ReactNode;
}) {
  const [dragItem, setDragItem] = useState<{ id: string; col: string } | null>(null);
  const [overCol, setOverCol] = useState<string | null>(null);

  return (
    <div className="flex gap-4 overflow-x-auto pb-4">
      {columns.map((col) => (
        <div
          key={col.id}
          onDragOver={(e) => { e.preventDefault(); setOverCol(col.id); }}
          onDragLeave={() => setOverCol((c) => (c === col.id ? null : c))}
          onDrop={() => {
            if (dragItem && dragItem.col !== col.id) onMove(dragItem.id, dragItem.col, col.id);
            setDragItem(null); setOverCol(null);
          }}
          className={cn(
            "flex w-72 shrink-0 flex-col rounded-xl border border-border-soft bg-surface-2/40 transition-colors",
            overCol === col.id && "bg-iris/5 border-iris/30"
          )}
        >
          <div className="flex items-center justify-between px-3.5 py-3">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: col.accent ?? "rgb(var(--c-ink-faint))" }} />
              <h4 className="text-[13px] font-semibold text-ink">{col.title}</h4>
            </div>
            <span className="rounded-full bg-surface-3 px-2 py-0.5 text-[11px] font-medium text-ink-faint">{col.items.length}</span>
          </div>
          <div className="flex flex-1 flex-col gap-2 px-2.5 pb-3">
            {col.items.map((item) => (
              <motion.div
                key={item.id}
                layout
                draggable
                onDragStart={() => setDragItem({ id: item.id, col: col.id })}
                onDragEnd={() => setDragItem(null)}
                whileHover={{ y: -2 }}
                className={cn(
                  "cursor-grab rounded-lg border border-border bg-surface p-3 shadow-soft active:cursor-grabbing",
                  dragItem?.id === item.id && "opacity-40"
                )}
              >
                {renderCard(item)}
              </motion.div>
            ))}
            {col.items.length === 0 && (
              <div className="rounded-lg border border-dashed border-border-soft py-6 text-center text-[12px] text-ink-faint">Drop here</div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
