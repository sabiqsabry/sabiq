"use client"

import { useEffect, useRef } from "react"

const GAP = 24
const REACH = 110
const STIFFNESS = 52
const DAMPING = 2 * 0.66 * Math.sqrt(STIFFNESS)

type Dot = { hx: number; hy: number; x: number; y: number; vx: number; vy: number; wait: number }

/** The hero's dot grid, made physical: scattered points settle into order,
 *  move out of the pointer's way and ripple when clicked. */
export function DotField() {
    const ref = useRef<HTMLCanvasElement>(null)

    useEffect(() => {
        const canvas = ref.current
        const host = canvas?.parentElement
        const ctx = canvas?.getContext("2d")
        if (!canvas || !host || !ctx) return

        const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        let dots: Dot[] = []
        let width = 0
        let height = 0
        let frame = 0
        let last = 0
        let pointer: { x: number; y: number } | null = null

        const draw = () => {
            const dark = document.documentElement.classList.contains("dark")
            ctx.clearRect(0, 0, width, height)
            for (const d of dots) {
                // Dots brighten and grow near the pointer
                const near = pointer ? Math.max(0, 1 - Math.hypot(d.x - pointer.x, d.y - pointer.y) / (REACH * 1.4)) : 0
                const alpha = (dark ? 0.16 : 0.2) + near * 0.45
                ctx.fillStyle = dark ? `rgba(237,237,237,${alpha})` : `rgba(23,23,23,${alpha})`
                ctx.beginPath()
                ctx.arc(d.x, d.y, 1 + near * 1.1, 0, Math.PI * 2)
                ctx.fill()
            }
        }

        const step = (now: number) => {
            const dt = Math.min((now - last) / 1000, 1 / 30)
            last = now
            let moving = false

            for (const d of dots) {
                if (d.wait > 0) {
                    d.wait -= dt
                    moving = true
                    continue
                }
                let tx = d.hx
                let ty = d.hy
                if (pointer) {
                    const dx = d.hx - pointer.x
                    const dy = d.hy - pointer.y
                    const dist = Math.hypot(dx, dy) || 1
                    if (dist < REACH) {
                        const push = (1 - dist / REACH) ** 2 * 26
                        tx += (dx / dist) * push
                        ty += (dy / dist) * push
                    }
                }
                d.vx += (-STIFFNESS * (d.x - tx) - DAMPING * d.vx) * dt
                d.vy += (-STIFFNESS * (d.y - ty) - DAMPING * d.vy) * dt
                d.x += d.vx * dt
                d.y += d.vy * dt
                if (Math.abs(d.vx) + Math.abs(d.vy) > 0.4 || Math.abs(d.x - tx) + Math.abs(d.y - ty) > 0.15) moving = true
            }

            draw()
            // Once everything has settled, stop using the processor
            frame = moving ? requestAnimationFrame(step) : 0
        }

        const wake = () => {
            if (frame || still) return
            last = performance.now()
            frame = requestAnimationFrame(step)
        }

        const build = (scatter: boolean) => {
            const ratio = window.devicePixelRatio || 1
            width = host.clientWidth
            height = host.clientHeight
            canvas.width = width * ratio
            canvas.height = height * ratio
            ctx.setTransform(ratio, 0, 0, ratio, 0, 0)

            dots = []
            for (let hy = GAP / 2; hy < height; hy += GAP) {
                for (let hx = GAP / 2; hx < width; hx += GAP) {
                    const angle = Math.random() * Math.PI * 2
                    const far = scatter ? 30 + Math.random() * 110 : 0
                    dots.push({
                        hx,
                        hy,
                        x: hx + Math.cos(angle) * far,
                        y: hy + Math.sin(angle) * far,
                        vx: 0,
                        vy: 0,
                        wait: scatter ? Math.random() * 0.5 : 0,
                    })
                }
            }
            draw()
            wake()
        }

        const locate = (e: PointerEvent) => {
            const box = canvas.getBoundingClientRect()
            return { x: e.clientX - box.left, y: e.clientY - box.top }
        }

        const move = (e: PointerEvent) => {
            if (still) return
            pointer = locate(e)
            wake()
        }

        const leave = () => {
            pointer = null
            wake()
        }

        const ripple = (e: PointerEvent) => {
            if (still) return
            const at = locate(e)
            for (const d of dots) {
                const dx = d.x - at.x
                const dy = d.y - at.y
                const dist = Math.hypot(dx, dy) || 1
                const kick = Math.max(0, 1 - dist / 260) * 260
                d.vx += (dx / dist) * kick
                d.vy += (dy / dist) * kick
            }
            wake()
        }

        build(!still)

        let size = `${width}x${height}`
        const resize = new ResizeObserver(() => {
            const next = `${host.clientWidth}x${host.clientHeight}`
            if (next === size) return
            size = next
            build(false)
        })
        resize.observe(host)

        const theme = new MutationObserver(draw)
        theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })

        host.addEventListener("pointermove", move)
        host.addEventListener("pointerdown", ripple)
        host.addEventListener("pointerleave", leave)
        host.addEventListener("pointercancel", leave)

        return () => {
            cancelAnimationFrame(frame)
            resize.disconnect()
            theme.disconnect()
            host.removeEventListener("pointermove", move)
            host.removeEventListener("pointerdown", ripple)
            host.removeEventListener("pointerleave", leave)
            host.removeEventListener("pointercancel", leave)
        }
    }, [])

    return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full pointer-events-none" />
}
