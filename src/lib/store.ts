import { create } from "zustand";

export type Toast = { id: string; title: string; description?: string; variant?: "success" | "error" | "info" };

interface UIState {
  theme: "dark" | "light";
  toggleTheme: () => void;

  sidebarCollapsed: boolean;
  toggleSidebar: () => void;

  commandOpen: boolean;
  setCommandOpen: (v: boolean) => void;

  toasts: Toast[];
  pushToast: (t: Omit<Toast, "id">) => void;
  dismissToast: (id: string) => void;

  notifOpen: boolean;
  setNotifOpen: (v: boolean) => void;
}

export const useUI = create<UIState>((set, get) => ({
  theme: "dark",
  toggleTheme: () => {
    const next = get().theme === "dark" ? "light" : "dark";
    document.documentElement.classList.toggle("light", next === "light");
    set({ theme: next });
  },

  sidebarCollapsed: false,
  toggleSidebar: () => set({ sidebarCollapsed: !get().sidebarCollapsed }),

  commandOpen: false,
  setCommandOpen: (v) => set({ commandOpen: v }),

  toasts: [],
  pushToast: (t) => {
    const id = Math.random().toString(36).slice(2);
    set({ toasts: [...get().toasts, { ...t, id }] });
    setTimeout(() => get().dismissToast(id), 4200);
  },
  dismissToast: (id) => set({ toasts: get().toasts.filter((t) => t.id !== id) }),

  notifOpen: false,
  setNotifOpen: (v) => set({ notifOpen: v }),
}));
