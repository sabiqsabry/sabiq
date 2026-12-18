"use client"

import * as React from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "@/hooks/use-theme"
import { Button } from "@/components/ui/button"
import { cn } from "@/components/ui/button"

export function ModeToggle() {
    const { setTheme, theme, mounted } = useTheme()

    // Use a safe theme value that won't cause hydration mismatch
    const safeTheme = mounted ? theme : "light"

    return (
        <div className="flex items-center gap-2 border border-neutral-200 dark:border-neutral-800 rounded-full p-1 bg-white dark:bg-neutral-900">
            <Button
                variant="ghost"
                size="icon"
                className={cn(
                    "h-8 w-8 rounded-full",
                    safeTheme === "light" && "bg-neutral-100 dark:bg-neutral-800"
                )}
                onClick={() => setTheme("light")}
                title="Light theme"
            >
                <Sun className="h-4 w-4" />
                <span className="sr-only">Light theme</span>
            </Button>
            <Button
                variant="ghost"
                size="icon"
                className={cn(
                    "h-8 w-8 rounded-full",
                    safeTheme === "dark" && "bg-neutral-100 dark:bg-neutral-800"
                )}
                onClick={() => setTheme("dark")}
                title="Dark theme"
            >
                <Moon className="h-4 w-4" />
                <span className="sr-only">Dark theme</span>
            </Button>
        </div>
    )
}

/** Single sun/moon button for the header; the icon follows the page's dark class */
export function ThemeButton() {
    const { setTheme, theme } = useTheme()

    return (
        <Button
            variant="outline"
            size="icon"
            className="rounded-full"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="Switch between light and dark theme"
            title="Switch theme"
        >
            <Moon className="h-4 w-4 dark:hidden" />
            <Sun className="hidden h-4 w-4 dark:block" />
        </Button>
    )
}
