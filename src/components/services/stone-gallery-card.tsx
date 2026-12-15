"use client";

import { ExternalLink, CheckCircle2 } from "lucide-react";
import Image from "next/image";

export function StoneGalleryCard() {
    return (
        <div className="w-full bg-white dark:bg-neutral-950 rounded-3xl overflow-hidden relative">
            <div className="flex flex-col lg:flex-row border-b border-neutral-200 dark:border-neutral-800">
                <div className="flex-1 p-8 lg:p-16 space-y-8 flex flex-col justify-center">
                    <div>
                        <div className="flex items-center gap-4 mb-6">
                            <div className="relative w-32 h-12">
                                <Image src="/projects/stone-gallery/logo.png" alt="The Stone Gallery Logo" fill className="object-contain object-left dark:hidden" />
                                <Image src="/projects/stone-gallery/logo-white.png" alt="The Stone Gallery Logo" fill className="object-contain object-left hidden dark:block" />
                            </div>
                            <span className="w-px h-4 bg-neutral-300 dark:bg-neutral-700" />
                            <div className="text-xs font-semibold tracking-widest uppercase text-neutral-500">
                                Case Study
                            </div>
                        </div>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-50">
                            The Stone Gallery
                        </h2>
                    </div>

                    <div className="grid grid-cols-2 lg:flex lg:flex-row gap-8 lg:gap-12 pt-6">
                        <div className="space-y-2">
                            <span className="text-xs font-medium uppercase tracking-wider text-neutral-500">Client</span>
                            <p className="text-neutral-900 dark:text-neutral-200 font-medium">The Stone Gallery</p>
                        </div>
                        <div className="space-y-2">
                            <span className="text-xs font-medium uppercase tracking-wider text-neutral-500">Industry</span>
                            <p className="text-neutral-900 dark:text-neutral-200 font-medium">Natural Stone / Interiors</p>
                        </div>
                        <div className="space-y-2">
                            <span className="text-xs font-medium uppercase tracking-wider text-neutral-500">Project Type</span>
                            <p className="text-neutral-900 dark:text-neutral-200 font-medium">Corporate Website &amp; Catalogue</p>
                        </div>
                    </div>
                </div>
                <div className="lg:w-[50%] bg-neutral-100 dark:bg-neutral-900 relative min-h-[300px] lg:min-h-auto lg:border-l border-neutral-200 dark:border-neutral-800 overflow-hidden">
                    <Image
                        src="/projects/stone-gallery/hero.jpg"
                        alt="The Stone Gallery website homepage"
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
                            The Stone Gallery is a Colombo showroom for marble, granite, quartz and engineered stone, supplying homes, contractors and architects. Its old website showed a handful of slab photos and little else: no way to browse by material, colour or use, nothing for trade customers, and no easy way to enquire. The brief was a catalogue-led site that makes the range easy to explore and turns browsing into enquiries.
                        </p>

                        <h3 className="text-xl md:text-2xl font-semibold text-neutral-900 dark:text-white pt-8">The Solution</h3>
                        <p className="text-lg leading-relaxed text-neutral-600 dark:text-neutral-400">
                            A fully static Astro site where every page is generated from four content files, so adding a stone, a project or a service updates the whole site at once.
                        </p>
                        <ul className="space-y-3 pt-2">
                            {[
                                "118 prerendered pages, including 76 stone pages, 12 category pages, 6 application pages and 5 service pages",
                                "Collections page with filters for material, colour, application and collection, a grid-size toggle, sorting and a site-wide stone search in the header",
                                "Residential and commercial project pages with photo galleries and muted videos",
                                "Dedicated Trade & Architects, Stone Care and FAQ pages",
                                "A homepage spotlight and its own category for the client's signature Turkish engineered marble, built from their product flyer",
                                "Enquiry form plus a WhatsApp button, so visitors can reach the showroom in one tap",
                                "Data-driven content: stones, categories, services and contact details each live in one file the team can edit",
                                "On-site SEO: sitemap, robots.txt, richer titles and structured data for the business, website, products and breadcrumbs",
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
                            I built it alone between September and November 2026 and it&apos;s live at thestonegallery.lk. The content sits in a few simple files with a README, so the client can add stones and projects without touching the design. The warm grey palette and the Fraunces and Inter Tight fonts keep the focus on the stone photography.
                        </p>
                    </div>
                </div>

                <div className="h-fit">
                    <div className="space-y-10">
                        <div>
                            <h4 className="text-xs uppercase tracking-widest text-neutral-500 font-semibold mb-3">Role</h4>
                            <p className="text-neutral-900 dark:text-neutral-200 font-medium">Solo Developer</p>
                            <p className="text-sm text-neutral-500 mt-1">Design and development</p>
                        </div>

                        <div>
                            <h4 className="text-xs uppercase tracking-widest text-neutral-500 font-semibold mb-4">Core Technology</h4>
                            <ul className="flex flex-col gap-3">
                                {[
                                    "Astro (static output)",
                                    "JavaScript + plain CSS",
                                    "WebP image pipeline",
                                    "Netlify hosting",
                                    "Structured data (schema.org)",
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
                                onClick={() => window.open("https://www.thestonegallery.lk", "_blank")}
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
