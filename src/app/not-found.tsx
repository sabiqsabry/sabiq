import Link from "next/link";
import type { Metadata } from "next";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
    title: "Page not found | Sabiq Sabry",
};

export default function NotFound() {
    return (
        <div className="max-w-7xl mx-auto px-6 pb-20">
            <section className="rounded-[2rem] border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 px-8 py-24 text-center space-y-6">
                <p className="text-sm font-semibold uppercase tracking-widest text-neutral-500">404</p>
                <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50">
                    This page doesn&apos;t exist
                </h1>
                <p className="text-neutral-500 dark:text-neutral-400 text-lg">
                    The link may be old, or the address has a typo.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                    <Button asChild size="lg" className="rounded-full px-8">
                        <Link href="/">Back home</Link>
                    </Button>
                    <Button asChild variant="outline" size="lg" className="rounded-full px-8">
                        <Link href="/work">View My Work</Link>
                    </Button>
                </div>
            </section>
        </div>
    );
}
