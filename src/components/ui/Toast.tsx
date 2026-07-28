import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Info, XCircle, X } from "lucide-react";
import { useUI } from "../../lib/store";

const icons = { success: CheckCircle2, error: XCircle, info: Info };
const iconColor = { success: "text-success", error: "text-danger", info: "text-iris" };

export function ToastContainer() {
  const { toasts, dismissToast } = useUI();
  return (
    <div className="fixed bottom-5 right-5 z-[100] flex w-80 flex-col gap-2">
      <AnimatePresence>
        {toasts.map((t) => {
          const Icon = icons[t.variant ?? "info"];
          return (
            <motion.div
              key={t.id}
              layout
              initial={{ opacity: 0, x: 40, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 20, scale: 0.95 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-start gap-3 rounded-xl border border-border bg-surface-2 p-3.5 shadow-soft-lg"
            >
              <Icon className={`h-[18px] w-[18px] mt-0.5 shrink-0 ${iconColor[t.variant ?? "info"]}`} />
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-medium text-ink">{t.title}</p>
                {t.description && <p className="mt-0.5 text-[12px] text-ink-faint">{t.description}</p>}
              </div>
              <button onClick={() => dismissToast(t.id)} className="text-ink-faint hover:text-ink">
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
