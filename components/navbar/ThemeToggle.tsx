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
            {/* lucide leaves empty space inside its icons: the sizes make the drawing 26, the negative margin hides the space */}
            {/* absoluteStrokeWidth keeps the line at 2.2px whatever the size */}
            <Moon size={34} strokeWidth={2.2} absoluteStrokeWidth className="-m-1
                dark:hidden" />
            <Sun size={31} strokeWidth={2.2} absoluteStrokeWidth className="hidden -m-0.5
                dark:block" />
        </button>
    )
}
