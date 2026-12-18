"use client"

import { useRef } from "react"
import Image from "next/image"
import { Maximize2, X } from "lucide-react"

const themes = [
    { name: "light", className: "dark:hidden" },
    { name: "dark", className: "hidden dark:block" },
]

/** Product screenshot that opens full size in a dialog (Esc, backdrop or X closes) */
export function ProductScreenshot({ id, alt, focus = 0.5 }: { id: string; alt: string; focus?: number }) {
    const dialogRef = useRef<HTMLDialogElement>(null)
    const panRef = useRef<HTMLDivElement>(null)
    const close = () => dialogRef.current?.close()

    const open = () => {
        dialogRef.current?.showModal()
        const pan = panRef.current
        // Where the image is wider than the screen, start on the part that matters
        if (pan) pan.scrollLeft = (pan.scrollWidth - pan.clientWidth) * focus
    }

    return (
        <>
            <button
                type="button"
                onClick={open}
                aria-label={`Enlarge screenshot: ${alt}`}
                className="group relative block w-full aspect-[16/10] overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-800 shadow-sm cursor-zoom-in"
            >
                {themes.map((theme) => (
                    <Image
                        key={theme.name}
                        src={`/products/${id}/preview-${theme.name}.jpg`}
                        alt={alt}
                        fill
                        sizes="(min-width: 1280px) 660px, (min-width: 1024px) 55vw, 100vw"
                        className={`object-cover ${theme.className}`}
                    />
                ))}
                <span className="absolute bottom-2 right-2 rounded-full bg-white/80 dark:bg-neutral-900/80 p-2 text-neutral-700 dark:text-neutral-200 backdrop-blur-md transition-opacity [@media(hover:hover)]:opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <Maximize2 className="h-3.5 w-3.5" />
                </span>
            </button>

            <dialog
                ref={dialogRef}
                aria-label={alt}
                onClick={close}
                className="m-auto w-full max-w-[min(95vw,1600px)] max-h-[90vh] bg-transparent p-0 backdrop:bg-neutral-950/80 backdrop:backdrop-blur-sm"
            >
                {/* On narrow screens the image stays tall and pans sideways, so it really is bigger */}
                <div ref={panRef} className="overflow-auto rounded-xl" onClick={(e) => e.stopPropagation()}>
                    {themes.map((theme) => (
                        <Image
                            key={theme.name}
                            src={`/products/${id}/preview-${theme.name}.jpg`}
                            alt={alt}
                            width={1600}
                            height={1000}
                            sizes="(max-width: 768px) 1000px, 95vw"
                            className={`h-[65vh] w-auto max-w-none md:h-auto md:max-h-[90vh] md:w-full md:object-contain ${theme.className}`}
                        />
                    ))}
                </div>
                <button
                    type="button"
                    onClick={close}
                    aria-label="Close"
                    className="fixed right-4 top-4 rounded-full bg-white dark:bg-neutral-900 p-2 text-neutral-900 dark:text-neutral-50 shadow-lg"
                >
                    <X className="h-5 w-5" />
                </button>
            </dialog>
        </>
    )
}
