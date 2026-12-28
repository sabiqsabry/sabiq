"use client"

import { useLayoutEffect, useRef } from "react"

// False during the first page load, so content the visitor can already see
// is never hidden and replayed. True for later client-side navigation.
let settled = false
export function markSettled() {
    settled = true
}

interface RevealProps {
    children: React.ReactNode
    className?: string
    /** Milliseconds to wait, for staggering neighbours */
    delay?: number
}

/** Lets its content arrive the first time it is scrolled into view.
 *  The server renders it visible, so nothing depends on JavaScript to be read. */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
    const ref = useRef<HTMLDivElement>(null)

    useLayoutEffect(() => {
        const el = ref.current
        if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

        const box = el.getBoundingClientRect()
        const onScreen = box.height > 0 && box.top < window.innerHeight
        if (!settled && onScreen) return

        el.dataset.reveal = "wait"
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) return
                el.dataset.reveal = "in"
                observer.disconnect()
            },
            { rootMargin: "0px 0px -40px 0px" }
        )
        observer.observe(el)

        // Leave no styles behind once it has arrived
        const done = (e: AnimationEvent) => {
            if (e.target === el) delete el.dataset.reveal
        }
        el.addEventListener("animationend", done)

        return () => {
            observer.disconnect()
            el.removeEventListener("animationend", done)
            delete el.dataset.reveal
        }
    }, [])

    return (
        <div ref={ref} className={className} style={{ "--arrive-delay": `${delay}ms` } as React.CSSProperties}>
            {children}
        </div>
    )
}
