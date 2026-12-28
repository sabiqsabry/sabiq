"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Reveal } from "@/components/motion/reveal"
import { SleepingCompanion } from "@/components/motion/sleeping-companion"

export function CtaSection() {
    return (
        <section className="relative w-full overflow-hidden rounded-[2rem] bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-white px-8 pt-8 pb-4 md:px-12 md:pt-12 lg:px-20 lg:pt-20 text-center">
            <div className="relative z-10 flex flex-col items-center gap-6">
                <Reveal>
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
                        Let's work together
                    </h2>
                </Reveal>
                <Reveal delay={60}>
                    <p className="text-lg text-neutral-500 dark:text-neutral-400 max-w-2xl">
                        If you are interested in building a project together or if you have any questions, feel free to contact me.
                    </p>
                </Reveal>
                <Reveal delay={120}>
                    <Button asChild size="lg" className="rounded-full px-8">
                        <Link href="/contact">Get in Touch</Link>
                    </Button>
                </Reveal>
                <SleepingCompanion />
            </div>
        </section>
    )
}
