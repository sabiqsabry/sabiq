"use client"

import { Card, CardTitle, CardDescription } from "@/components/ui/card"
import { motion, useReducedMotion } from "framer-motion"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import Image from "next/image"

// A few of the client projects shown in full on /work
const projects = [
    { title: "Bifesta Sri Lanka", category: "E-commerce & Dashboard", image: "/projects/bifesta/hero.jpg" },
    { title: "The Stone Gallery", category: "Corporate Website", image: "/projects/stone-gallery/hero.jpg" },
    { title: "Crysbro", category: "Corporate Website", image: "/projects/crysbro/hero.png" },
]

export function FeaturedProjectsCard() {
    const reduceMotion = useReducedMotion()

    return (
        <Card className="h-full flex flex-col overflow-hidden group hover:border-neutral-300 dark:hover:border-neutral-700 transition-colors">
            <div className="p-6 pb-4">
                <div className="flex justify-between items-center gap-3 mb-4">
                    <div className="flex items-center gap-3">
                        <Image src="/projects/novusian-logo.png" alt="" width={44} height={44} className="h-10 w-10 sm:h-11 sm:w-11 shrink-0 rounded-xl object-cover" />
                        <div className="space-y-1">
                            <CardTitle className="whitespace-nowrap text-lg sm:text-2xl">Featured Work</CardTitle>
                            <CardDescription>Under novusian</CardDescription>
                        </div>
                    </div>
                    <Link href="/work#client-work" className="shrink-0 whitespace-nowrap text-sm border border-neutral-200 dark:border-neutral-800 rounded-full px-3 py-1 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors flex items-center gap-1">
                        View All <ArrowRight className="w-3 h-3" />
                    </Link>
                </div>
            </div>

            {/* Projects Container - Animation with hidden scrollbar */}
            <div className="flex-1 flex items-center relative bg-neutral-50 dark:bg-neutral-900/50 p-4 overflow-hidden">
                {/* Gradients */}
                <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-neutral-50 to-transparent dark:from-neutral-900 dark:to-transparent z-10 pointer-events-none" />
                <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-neutral-50 to-transparent dark:from-neutral-900 dark:to-transparent z-10 pointer-events-none" />

                <div className="flex overflow-hidden w-full [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                    <motion.div
                        className="flex gap-4 px-2"
                        animate={reduceMotion ? undefined : { x: ["0%", "-50%"] }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        style={{ width: "fit-content" }}
                    >
                        {[...projects, ...projects].map((project, idx) => (
                            <div
                                key={`${project.title}-${idx}`}
                                className="w-72 h-48 md:w-80 md:h-52 lg:w-96 lg:h-56 rounded-xl overflow-hidden shadow-md border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-800 flex-shrink-0 flex flex-col group/item hover:scale-[1.02] transition-transform"
                            >
                                <div className="relative h-3/4 w-full">
                                    <Image src={project.image} alt="" fill sizes="384px" className="object-cover object-top" />
                                </div>
                                <div className="p-3 flex-1 flex flex-col justify-center bg-white dark:bg-neutral-800">
                                    <p className="font-semibold text-sm truncate">{project.title}</p>
                                    <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">{project.category}</p>
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </Card>
    )
}
