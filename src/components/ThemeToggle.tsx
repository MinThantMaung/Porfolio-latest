import { Moon, Sun } from "lucide-react";
import { setTheme, useTheme } from "@/theme";
import { flushSync } from "react-dom";
import type { MouseEvent } from "react";
import { useTranslation } from "react-i18next";

export default function ThemeToggle() {
  const theme = useTheme();
  const { t } = useTranslation();
  const isDark = theme === "dark";
  const label = t(isDark ? "navigation.lightTheme" : "navigation.darkTheme");
  const iconClass = "col-start-1 row-start-1 size-[18px] motion-safe:transition-[opacity,rotate,scale] motion-safe:duration-300 motion-safe:ease-out";

  function handleToggle(event: MouseEvent<HTMLButtonElement>) {
    const root = document.documentElement;
    if (root.classList.contains("theme-transition")) return;

    const nextTheme = isDark ? "light" : "dark";
    if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTheme(nextTheme);
      return;
    }

    const button = event.currentTarget.getBoundingClientRect();
    const x = button.left + button.width / 2;
    const y = button.top + button.height / 2;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    root.style.setProperty("--theme-transition-origin", `${x}px ${y}px`);
    root.style.setProperty("--theme-transition-radius", `${radius}px`);
    root.classList.add("theme-transition");

    const transition = document.startViewTransition(() => {
      flushSync(() => setTheme(nextTheme));
    });

    const cleanup = () => {
      root.classList.remove("theme-transition");
      root.style.removeProperty("--theme-transition-origin");
      root.style.removeProperty("--theme-transition-radius");
    };
    void transition.finished.then(cleanup, cleanup);
  }

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={handleToggle}
      className="flex size-9 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      <span aria-hidden="true" className="grid place-items-center">
        <Sun className={`${iconClass} ${isDark ? "opacity-100" : "opacity-0 motion-safe:rotate-90 motion-safe:scale-50"}`} />
        <Moon className={`${iconClass} ${isDark ? "opacity-0 motion-safe:-rotate-90 motion-safe:scale-50" : "opacity-100"}`} />
      </span>
    </button>
  );
}
