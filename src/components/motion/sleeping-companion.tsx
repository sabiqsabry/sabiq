"use client"

import { useEffect, useRef } from "react"

/* A humpback whale calf that sleeps, breathes and notices the pointer. Stands for "it's handled".
   Brought to life by the living-page engine (VBASE), which bends the still picture
   on the graphics card. Positions are in picture pixels. */
const SIZE = [1100, 477]
const RIG = JSON.stringify({
    size: SIZE,
    parts: [
        { name: "body", does: "breathe", at: [480, 165], reach: [520, 170], pivot: [480, 165], amount: 0.012, every: 6, soft: 0.35 },
        { name: "flipper", does: "sway", at: [430, 340], reach: [130, 180], pivot: [370, 205], amount: 0.06, every: 6.5, soft: 0.3 },
        { name: "tail", does: "sway", at: [975, 125], reach: [160, 140], pivot: [830, 120], amount: 0.07, every: 7.5, soft: 0.3 },
    ],
    wake: { at: [270, 150], near: 200, hold: 2 },
})

type Engine = { mount: (root: HTMLElement) => { destroy: () => void } }
declare global {
    interface Window { Living?: Engine }
}

let loading: Promise<Engine> | null = null
const loadEngine = () =>
    (loading ??= new Promise<Engine>((resolve, reject) => {
        const script = document.createElement("script")
        script.src = "/vendor/living.js"
        script.onload = () => resolve(window.Living!)
        script.onerror = () => {
            loading = null
            script.remove()
            reject(new Error("living.js did not load"))
        }
        document.head.append(script)
    }))

export function SleepingCompanion() {
    const ref = useRef<HTMLDivElement>(null)
    useEffect(() => {
        const root = ref.current
        // With less motion asked for, the still picture is the whole thing
        if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

        let page: ReturnType<Engine["mount"]> | undefined
        let gone = false
        // Nothing is downloaded until the visitor is nearly there
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) return
                observer.disconnect()
                loadEngine()
                    .then((engine) => {
                        if (!gone) page = engine.mount(root)
                    })
                    .catch(() => {})
            },
            { rootMargin: "400px" }
        )
        observer.observe(root)

        return () => {
            gone = true
            observer.disconnect()
            page?.destroy()
        }
    }, [])

    return (
        <div ref={ref} className="drift w-full mx-auto max-w-[30rem]">
            <div data-photo={RIG} className="living-photo">
                {/* A plain img: the engine reads its pixels and draws over it */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/companion/whale.webp" width={SIZE[0]} height={SIZE[1]} loading="lazy" alt="A humpback whale calf asleep" />
            </div>
        </div>
    )
}
