"use client"

import { useSyncExternalStore } from "react"

type Theme = "light" | "dark"

// The <html> "dark" class is the single source of truth, so every control on the
// page sees the same theme. The inline script in layout.tsx sets it on load.
function subscribe(onChange: () => void) {
    const observer = new MutationObserver(onChange)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
    return () => observer.disconnect()
}

const getTheme = (): Theme => (document.documentElement.classList.contains("dark") ? "dark" : "light")

export function useTheme() {
    const theme = useSyncExternalStore(subscribe, getTheme, () => "light" as Theme)
    const mounted = useSyncExternalStore(subscribe, () => true, () => false)

    const setTheme = (newTheme: Theme) => {
        localStorage.setItem("theme", newTheme)
        document.documentElement.classList.toggle("dark", newTheme === "dark")
    }

    return { theme, setTheme, mounted }
}
