"use client";
import { createContext, useContext, useEffect, useState } from "react";
type Mode = "system" | "dark" | "light";
const key = "rafayshhh-theme";
function apply(mode: Mode) {
  const dark =
    mode === "dark" ||
    (mode === "system" && matchMedia("(prefers-color-scheme:dark)").matches);
  const root = document.documentElement;
  root.classList.toggle("dark", dark);
  root.style.colorScheme = dark ? "dark" : "light";
  document
    .querySelector("meta[name=theme-color]")
    ?.setAttribute("content", dark ? "#090909" : "#f7f6f3");
  return dark ? "dark" : "light";
}
const Context = createContext({
  theme: "dark",
  mode: "system" as Mode,
  setTheme: (_mode: Mode) => {
    void _mode;
  },
  toggleTheme: () => {},
});
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, set] = useState<Mode>("system");
  const [theme, resolve] = useState("dark");
  function setTheme(next: Mode) {
    set(next);
    resolve(apply(next));
    try {
      localStorage.setItem(key, next);
    } catch {}
  }
  useEffect(() => {
    let initial: Mode = "system";
    try {
      const m = localStorage.getItem(key);
      if (m === "dark" || m === "light") initial = m;
    } catch {}
    set(initial);
    resolve(apply(initial));
  }, []);
  useEffect(() => {
    const media = matchMedia("(prefers-color-scheme:dark)");
    const update = () => resolve(apply(mode));
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [mode]);
  return (
    <Context.Provider
      value={{
        mode,
        theme,
        setTheme,
        toggleTheme: () => setTheme(theme === "dark" ? "light" : "dark"),
      }}
    >
      {children}
    </Context.Provider>
  );
}
export function useTheme() {
  return useContext(Context);
}
