"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react"
import type { Screenshot } from "./products-data"

const themes = [
    { name: "light", className: "dark:hidden" },
    { name: "dark", className: "hidden dark:block" },
]

const arrowClass =
    "rounded-full bg-white/80 dark:bg-neutral-900/80 p-2 text-neutral-700 dark:text-neutral-200 backdrop-blur-md shadow-sm"
const hoverOnly =
    "transition-opacity [@media(hover:hover)]:opacity-0 group-hover:opacity-100 focus-visible:opacity-100"

/**
 * Product screenshots in one frame. With more than one, it swipes and has arrows.
 * Clicking opens the current one full size (Esc, backdrop or X closes).
 */
export function ProductScreenshot({ shots }: { shots: Screenshot[] }) {
    const dialogRef = useRef<HTMLDialogElement>(null)
    const trackRef = useRef<HTMLDivElement>(null)
    const panRef = useRef<HTMLDivElement>(null)
    const [index, setIndex] = useState(0)
    const many = shots.length > 1
    const current = shots[index]
    const wrap = (i: number) => (i + shots.length) % shots.length

    const show = (i: number, behavior: ScrollBehavior = "smooth") => {
        const track = trackRef.current
        // Jump rather than sweep past every slide when wrapping from one end to the other
        if (track) track.scrollTo({ left: wrap(i) * track.clientWidth, behavior: Math.abs(wrap(i) - index) > 1 ? "instant" : behavior })
        setIndex(wrap(i))
    }

    // Where the image is wider than the screen, start on the part that matters
    const centre = () => {
        const pan = panRef.current
        if (pan) pan.scrollLeft = (pan.scrollWidth - pan.clientWidth) * (shots[index].focus ?? 0.5)
    }

    const open = () => {
        dialogRef.current?.showModal()
        centre()
    }
    const close = () => dialogRef.current?.close()

    const step = (by: number) => (e: React.MouseEvent) => {
        e.stopPropagation()
        show(index + by)
    }

    return (
        <>
            <div className="group relative w-full aspect-[16/10] overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-800 shadow-sm">
                <div
                    ref={trackRef}
                    onScroll={(e) => {
                        const { scrollLeft, clientWidth } = e.currentTarget
                        if (clientWidth && !dialogRef.current?.open) setIndex(Math.round(scrollLeft / clientWidth))
                    }}
                    className="flex h-full overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                    {shots.map((shot, i) => (
                        <button
                            key={shot.src}
                            type="button"
                            onClick={open}
                            tabIndex={i === index ? 0 : -1}
                            aria-label={`Enlarge screenshot: ${shot.alt}`}
                            className="relative h-full w-full shrink-0 snap-center cursor-zoom-in"
                        >
                            {themes.map((theme) => (
                                <Image
                                    key={theme.name}
                                    src={`${shot.src}-${theme.name}.jpg`}
                                    alt={shot.alt}
                                    fill
                                    sizes="(min-width: 1280px) 660px, (min-width: 1024px) 55vw, 100vw"
                                    className={`object-cover ${theme.className}`}
                                />
                            ))}
                        </button>
                    ))}
                </div>

                <span className={`pointer-events-none absolute bottom-2 right-2 ${arrowClass} ${hoverOnly}`}>
                    <Maximize2 className="h-3.5 w-3.5" />
                </span>

                {many && (
                    <>
                        <button type="button" onClick={step(-1)} aria-label="Previous screenshot" className={`absolute left-2 top-1/2 -translate-y-1/2 ${arrowClass} ${hoverOnly}`}>
                            <ChevronLeft className="h-4 w-4" />
                        </button>
                        <button type="button" onClick={step(1)} aria-label="Next screenshot" className={`absolute right-2 top-1/2 -translate-y-1/2 ${arrowClass} ${hoverOnly}`}>
                            <ChevronRight className="h-4 w-4" />
                        </button>
                        <span className="pointer-events-none absolute bottom-2 left-2 rounded-full bg-white/80 dark:bg-neutral-900/80 px-2.5 py-1 text-[11px] font-medium tabular-nums text-neutral-700 dark:text-neutral-200 backdrop-blur-md">
                            {index + 1} / {shots.length}
                        </span>
                    </>
                )}
            </div>

            <dialog
                ref={dialogRef}
                aria-label={current.alt}
                onClick={close}
                onKeyDown={(e) => {
                    if (!many) return
                    if (e.key === "ArrowLeft") show(index - 1, "instant")
                    if (e.key === "ArrowRight") show(index + 1, "instant")
                }}
                className="m-auto w-full max-w-[min(95vw,1600px)] max-h-[90vh] bg-transparent p-0 backdrop:bg-neutral-950/80 backdrop:backdrop-blur-sm"
            >
                {/* On narrow screens the image stays tall and pans sideways, so it really is bigger */}
                <div ref={panRef} className="overflow-auto rounded-xl" onClick={(e) => e.stopPropagation()}>
                    {themes.map((theme) => (
                        <Image
                            key={`${current.src}-${theme.name}`}
                            src={`${current.src}-${theme.name}.jpg`}
                            alt={current.alt}
                            width={1600}
                            height={1000}
                            sizes="(max-width: 768px) 1000px, 95vw"
                            onLoad={centre}
                            className={`h-[65vh] w-auto max-w-none md:h-auto md:max-h-[82vh] md:w-full md:object-contain ${theme.className}`}
                        />
                    ))}
                </div>
                <button type="button" onClick={close} aria-label="Close" className={`fixed right-4 top-4 ${arrowClass}`}>
                    <X className="h-5 w-5" />
                </button>
                {many && (
                    <div className="fixed inset-x-0 bottom-4 flex items-center justify-center gap-4">
                        <button type="button" onClick={step(-1)} aria-label="Previous screenshot" className={arrowClass}>
                            <ChevronLeft className="h-5 w-5" />
                        </button>
                        <span className="text-sm font-medium tabular-nums text-white">
                            {index + 1} / {shots.length}
                        </span>
                        <button type="button" onClick={step(1)} aria-label="Next screenshot" className={arrowClass}>
                            <ChevronRight className="h-5 w-5" />
                        </button>
                    </div>
                )}
            </dialog>
        </>
    )
}
