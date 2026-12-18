"use client"

import { MotionConfig } from "framer-motion"

/** Drops movement animations for visitors with "reduce motion" switched on */
export function MotionProvider({ children }: { children: React.ReactNode }) {
    return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}
