"use client";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export default function ThemeToggle() {
    // resolvedTheme is "light" or "dark", even when the theme follows the system
    const { resolvedTheme, setTheme } = useTheme();

    const handleToggle = () => {
        setTheme(resolvedTheme === "dark" ? "light" : "dark");
    };

    return (
        <button type="button" onClick={handleToggle} aria-label="Switch between light and dark theme"
            className="cursor-pointer
                hover:opacity-70">
            {/* moon in light, sun in dark: CSS picks the icon, so server and browser HTML match */}
            <Moon size={26} strokeWidth={2.2} className="dark:hidden" />
            <Sun size={26} strokeWidth={2.2} className="hidden
                dark:block" />
        </button>
    )
}
