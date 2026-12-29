"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"
import { Fragment } from "react"
import { DotField } from "@/components/motion/dot-field"
import { Lean } from "@/components/motion/lean"

const delay = (ms: number) => ({ "--arrive-delay": `${ms}ms` } as React.CSSProperties)

export function Hero() {
    return (
        <section className="relative w-full overflow-hidden rounded-[2rem] bg-white dark:bg-[#0a0a0a] border border-neutral-200 dark:border-neutral-800 p-8 md:p-12 lg:p-20 text-center">
            <DotField />

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center gap-8">

                {/* Profile Image */}
                <div className="arrive">
                    <Lean>
                        <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-white dark:border-neutral-800 shadow-xl">
                            <Image
                                src="/assets/sabiq-profile.png"
                                alt="Sabiq Sabry"
                                fill
                                className="object-cover"
                                style={{ objectPosition: '50% 30%' }}
                                priority
                                sizes="(max-width: 768px) 128px, 160px"
                            />
                        </div>
                    </Lean>
                </div>

                <div className="max-w-2xl space-y-4">
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-neutral-900 dark:text-white">
                        {"GTM Engineer".split(" ").map((word, i) => (
                            <Fragment key={word}>
                                <span className="arrive inline-block" style={delay(120 + i * 60)}>{word}</span>{" "}
                            </Fragment>
                        ))}
                    </h1>
                    <p className="arrive text-lg md:text-xl text-neutral-500 dark:text-neutral-400" style={delay(320)}>
                        I build the AI systems and tools that help businesses find, win and keep customers.
                    </p>
                </div>

                <div className="arrive flex gap-4 flex-wrap justify-center" style={delay(400)}>
                    <Button asChild size="lg" className="rounded-full px-8">
                        <Link href="/contact">Get in Touch</Link>
                    </Button>
                    <Button asChild variant="outline" size="lg" className="rounded-full px-8">
                        <Link href="/work">View My Work</Link>
                    </Button>
                    <Button asChild variant="outline" size="lg" className="rounded-full px-8">
                        <a href="/resume.pdf" download="Sabiq-Sabry-CV.pdf">Resume</a>
                    </Button>
                </div>
            </div>
        </section>
    )
}
