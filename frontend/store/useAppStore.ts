import { create } from "zustand";

type Role = "farmer" | "buyer" | null;

interface AppState {
  role: Role;
  setRole: (role: Role) => void;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
  // Notifications
  notifications: any[];
  addNotification: (notification: any) => void;
  clearNotifications: () => void;
  // Theme
  theme: "light" | "dark";
  toggleTheme: () => void;
  initTheme: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  role: typeof window !== "undefined" ? (localStorage.getItem("role") as Role) : null,
  setRole: (role) => {
    if (typeof window !== "undefined") {
      if (role) {
        localStorage.setItem("role", role);
      } else {
        localStorage.removeItem("role");
      }
    }
    set({ role });
  },
  isLoading: false,
  setIsLoading: (isLoading) => set({ isLoading }),
  
  notifications: [],
  addNotification: (notification) =>
    set((state) => ({ notifications: [notification, ...state.notifications] })),
  clearNotifications: () => set({ notifications: [] }),

  theme: "light",
  toggleTheme: () => set((state) => {
    const newTheme = state.theme === "light" ? "dark" : "light";
    if (typeof window !== "undefined") {
      localStorage.setItem("theme", newTheme);
      document.documentElement.classList.toggle("dark", newTheme === "dark");
    }
    return { theme: newTheme };
  }),
  initTheme: () => set((state) => {
    if (typeof window !== "undefined") {
      const savedTheme = (localStorage.getItem("theme") as "light" | "dark") || "light";
      document.documentElement.classList.toggle("dark", savedTheme === "dark");
      return { theme: savedTheme };
    }
    return state;
  }),
}));
