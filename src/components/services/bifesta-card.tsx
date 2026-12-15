"use client";

import { ExternalLink, CheckCircle2 } from "lucide-react";
import Image from "next/image";

export function BifestaCard() {
    return (
        <div className="w-full bg-white dark:bg-neutral-950 rounded-3xl overflow-hidden relative">
            <div className="flex flex-col lg:flex-row border-b border-neutral-200 dark:border-neutral-800">
                <div className="flex-1 p-8 lg:p-16 space-y-8 flex flex-col justify-center">
                    <div>
                        <div className="flex items-center gap-4 mb-6">
                            <div className="relative w-32 h-12">
                                <Image src="/projects/bifesta/logo.png" alt="Bifesta Sri Lanka Logo" fill className="object-contain object-left dark:hidden" />
                                <Image src="/projects/bifesta/logo-white.png" alt="Bifesta Sri Lanka Logo" fill className="object-contain object-left hidden dark:block" />
                            </div>
                            <span className="w-px h-4 bg-neutral-300 dark:bg-neutral-700" />
                            <div className="text-xs font-semibold tracking-widest uppercase text-neutral-500">
                                Case Study
                            </div>
                        </div>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-50">
                            Bifesta Sri Lanka
                        </h2>
                    </div>

                    <div className="grid grid-cols-2 lg:flex lg:flex-row gap-8 lg:gap-12 pt-6">
                        <div className="space-y-2">
                            <span className="text-xs font-medium uppercase tracking-wider text-neutral-500">Client</span>
                            <p className="text-neutral-900 dark:text-neutral-200 font-medium">Bifesta Sri Lanka</p>
                        </div>
                        <div className="space-y-2">
                            <span className="text-xs font-medium uppercase tracking-wider text-neutral-500">Industry</span>
                            <p className="text-neutral-900 dark:text-neutral-200 font-medium">Beauty / Skincare</p>
                        </div>
                        <div className="space-y-2">
                            <span className="text-xs font-medium uppercase tracking-wider text-neutral-500">Project Type</span>
                            <p className="text-neutral-900 dark:text-neutral-200 font-medium">E-commerce Website &amp; Dashboard</p>
                        </div>
                    </div>
                </div>
                <div className="lg:w-[50%] bg-neutral-100 dark:bg-neutral-900 relative min-h-[300px] lg:min-h-auto lg:border-l border-neutral-200 dark:border-neutral-800 overflow-hidden">
                    <Image
                        src="/projects/bifesta/hero.jpg"
                        alt="Bifesta Sri Lanka website homepage"
                        fill
                        className="object-cover object-top"
                    />
                </div>
            </div>

            <div className="p-8 lg:p-16 grid lg:grid-cols-[1fr_320px] gap-16 lg:gap-24">
                <div className="space-y-16">
                    <div className="space-y-6">
                        <h3 className="text-xl md:text-2xl font-semibold text-neutral-900 dark:text-white mt-0">The Problem</h3>
                        <p className="text-lg leading-relaxed text-neutral-600 dark:text-neutral-400">
                            Bifesta is a Japanese micellar cleansing brand: two cleansing waters and three cleansing sheets. Its Sri Lankan presence was an old WordPress site that could not sell, and nothing let the team keep products, stock and orders in one place. The brief was a storefront that looks as calm and clean as the packaging, takes orders in English, Sinhala and Tamil, and comes with a dashboard the team can run without a developer.
                        </p>

                        <h3 className="text-xl md:text-2xl font-semibold text-neutral-900 dark:text-white pt-8">The Solution</h3>
                        <p className="text-lg leading-relaxed text-neutral-600 dark:text-neutral-400">
                            A server-rendered Astro storefront and a separate dashboard, joined by a small public API, so a product added in the dashboard appears on the website within about a minute with no redeploy.
                        </p>
                        <ul className="space-y-3 pt-2">
                            {[
                                "Packaging-led home page: the five products shown in their own colours, with GSAP and Lenis motion and a guided \"Find yours\" picker by skin need",
                                "Website in English, Sinhala and Tamil; each order remembers the customer's language and so do their emails",
                                "Product pages with picture galleries, ingredients, how-to-cleanse guides, an authenticity page and a map of where Bifesta is sold",
                                "Cart and checkout with cash on delivery, Colombo and outside-Colombo delivery fees, and clear cancellation and refund terms",
                                "Every order arrives awaiting approval; approving it reserves the stock, dispatching removes it, and cancelling releases it, never counted twice",
                                "Dashboard for orders, customers, coupons, reviews, products, stock, suppliers, purchase orders, inventory reports, analytics and an activity log, with owner and staff roles",
                                "Customer emails for received, confirmed, paid, dispatched and cancelled orders, queued so none is ever sent twice",
                                "301 redirects from the old WordPress addresses, a cookie choice for Google Analytics, and a fallback to bundled data if the dashboard is unreachable",
                            ].map((item) => (
                                <li key={item} className="flex items-start gap-3 text-lg leading-relaxed text-neutral-600 dark:text-neutral-400">
                                    <CheckCircle2 className="w-6 h-6 text-neutral-400 dark:text-neutral-500 shrink-0 mt-0.5" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="space-y-6">
                        <h3 className="text-xl md:text-2xl font-semibold text-neutral-900 dark:text-white">Outcome</h3>
                        <p className="text-lg leading-relaxed text-neutral-600 dark:text-neutral-400">
                            Built solo in December 2026 and live at bifestasrilanka.com, with the dashboard on the same Vercel project. A short owner&apos;s guide and a screen-recorded how-to-order walkthrough (landscape and reel) were made for the client&apos;s team, so the shop can be run from day one.
                        </p>
                    </div>
                </div>

                <div className="h-fit">
                    <div className="space-y-10">
                        <div>
                            <h4 className="text-xs uppercase tracking-widest text-neutral-500 font-semibold mb-3">Role</h4>
                            <p className="text-neutral-900 dark:text-neutral-200 font-medium">Solo Developer</p>
                            <p className="text-sm text-neutral-500 mt-1">Design, storefront and dashboard</p>
                        </div>

                        <div>
                            <h4 className="text-xs uppercase tracking-widest text-neutral-500 font-semibold mb-4">Core Technology</h4>
                            <ul className="flex flex-col gap-3">
                                {[
                                    "Astro (server rendered on Vercel)",
                                    "TypeScript",
                                    "GSAP + Lenis",
                                    "Neon Postgres + public API",
                                    "Python + shell (image and video pipeline)",
                                ].map((tech) => (
                                    <li key={tech} className="text-sm font-medium text-neutral-800 dark:text-neutral-200 flex items-center gap-3">
                                        <div className="w-1.5 h-1.5 rounded-full bg-neutral-300 dark:bg-neutral-600 shrink-0" />
                                        {tech}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="pt-10 border-t border-neutral-200 dark:border-neutral-800">
                            <h4 className="text-xs uppercase tracking-widest text-neutral-500 font-semibold mb-6">Execution Details</h4>
                            <button
                                type="button"
                                onClick={() => window.open("https://bifestasrilanka.com", "_blank")}
                                className="w-full flex items-center justify-center gap-2 bg-neutral-900 hover:bg-black dark:bg-white dark:hover:bg-neutral-200 text-white dark:text-black text-sm font-medium py-4 px-6 rounded-2xl transition-all shadow-sm active:scale-95"
                            >
                                <ExternalLink size={16} /> Visit Website
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
