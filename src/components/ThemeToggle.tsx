import { Sun, Moon } from "lucide-react";
import type { Theme } from "../hooks/useTheme";

interface ThemeToggleProps {
  theme: Theme;
  onToggle: () => void;
  className?: string;
  showLabels?: boolean;
}

export default function ThemeToggle({
  theme,
  onToggle,
  className = "",
  showLabels = true,
}: ThemeToggleProps) {
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={onToggle}
      className={`inline-flex items-center gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-all ${className}`}
      aria-label={isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
      title={isDark ? "Modo claro" : "Modo oscuro"}
    >
      <span
        className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
          !isDark
            ? "bg-white dark:bg-slate-700 text-blue-600 dark:text-cyan-400 shadow-sm"
            : "text-slate-500 dark:text-slate-400"
        }`}
      >
        <Sun className="w-4 h-4" />
        {showLabels && <span>Claro</span>}
      </span>
      <span
        className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
          isDark
            ? "bg-slate-800 text-cyan-400 shadow-sm"
            : "text-slate-500"
        }`}
      >
        <Moon className="w-4 h-4" />
        {showLabels && <span>Oscuro</span>}
      </span>
    </button>
  );
}
