"use client"

import { useEffect } from "react"
import { MotionConfig } from "framer-motion"
import { markSettled } from "@/components/motion/reveal"

/** Drops movement animations for visitors with "reduce motion" switched on */
export function MotionProvider({ children }: { children: React.ReactNode }) {
    useEffect(() => {
        // A tick later, so every Reveal on the first page has already checked
        const timer = setTimeout(markSettled, 0)
        return () => clearTimeout(timer)
    }, [])

    return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}
