"use client"

import { useEffect, useRef } from "react"
import { motion, useReducedMotion, useSpring } from "framer-motion"

const PULL = { stiffness: 50, damping: 11 }

/** Leans its content a few pixels toward the mouse while it is over the section */
export function Lean({ children }: { children: React.ReactNode }) {
    const ref = useRef<HTMLDivElement>(null)
    const reduceMotion = useReducedMotion()
    const x = useSpring(0, PULL)
    const y = useSpring(0, PULL)

    useEffect(() => {
        const el = ref.current
        const section = el?.closest("section")
        if (!el || !section || reduceMotion) return

        const move = (e: PointerEvent) => {
            if (e.pointerType !== "mouse") return
            const box = section.getBoundingClientRect()
            x.set(((e.clientX - box.left) / box.width - 0.5) * 16)
            y.set(((e.clientY - box.top) / box.height - 0.5) * 12)
        }
        const leave = () => {
            x.set(0)
            y.set(0)
        }

        section.addEventListener("pointermove", move)
        section.addEventListener("pointerleave", leave)
        return () => {
            section.removeEventListener("pointermove", move)
            section.removeEventListener("pointerleave", leave)
        }
    }, [reduceMotion, x, y])

    return (
        <motion.div ref={ref} style={{ x, y }}>
            {children}
        </motion.div>
    )
}
