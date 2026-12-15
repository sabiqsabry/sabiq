"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, Briefcase } from "lucide-react";

const regions = [
    { label: "Sri Lanka", count: 94, flag: "/flags/lk.svg" },
    { label: "UAE", count: 3, flag: "/flags/ae.svg" },
    { label: "United Kingdom", count: 2, flag: "/flags/gb.svg" },
];

function Counter({ to, className }: { to: number; className?: string }) {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, margin: "-60px" });
    const reduceMotion = useReducedMotion();

    useEffect(() => {
        const el = ref.current;
        if (!el || !inView) return;
        if (reduceMotion) {
            el.textContent = String(to);
            return;
        }
        const controls = animate(0, to, {
            duration: 1.8,
            ease: "easeOut",
            onUpdate: (v) => {
                el.textContent = String(Math.round(v));
            },
        });
        return () => controls.stop();
    }, [inView, to, reduceMotion]);

    return (
        <span ref={ref} className={className}>
            {to}
        </span>
    );
}

export function ClientWorkTeaser() {
    return (
        <section className="mt-20 rounded-[2rem] border border-neutral-200 dark:border-neutral-800 bg-neutral-950 text-white p-8 md:p-12">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
                <div className="space-y-4 max-w-xl">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-neutral-400">
                        <Briefcase size={14} />
                        Client work
                    </span>
                    <p className="text-neutral-400 leading-relaxed">
                        From Sri Lanka to the UAE and the UK, these are the brands I have had the pleasure of working with. A selection of the projects I can share is on my Work page.
                    </p>
                    <Link
                        href="/work#client-work"
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-neutral-950 px-6 py-3 text-sm font-semibold hover:bg-neutral-200 transition-colors"
                    >
                        View case studies
                        <ArrowRight size={16} />
                    </Link>
                </div>

                <div className="grid grid-cols-3 gap-6 md:gap-10 lg:min-w-[420px]">
                    {regions.map((r) => (
                        <div key={r.label} className="space-y-2 border-l border-neutral-800 pl-5">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={r.flag} alt="" width={28} height={18} className="h-[18px] w-7 rounded-[3px] object-cover ring-1 ring-white/15" />
                            <Counter to={r.count} className="block text-4xl md:text-5xl font-bold tabular-nums" />
                            <span className="block text-xs font-medium uppercase tracking-widest text-neutral-400">
                                {r.label}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
