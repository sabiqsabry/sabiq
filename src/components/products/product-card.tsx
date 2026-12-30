"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Reveal } from "@/components/motion/reveal"
import { Check, Chrome, Link2, Github, Globe, Monitor, ShieldCheck, Smartphone } from "lucide-react"
import { Product, Platform } from "./products-data"
import { ProductScreenshot } from "./product-screenshot"

type IconProps = { className?: string }

const AppleIcon = ({ className }: IconProps) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
    </svg>
)

const WindowsIcon = ({ className }: IconProps) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M0 0h11.377v11.372H0zm12.623 0H24v11.372H12.623zM0 12.623h11.377V24H0zm12.623 0H24V24H12.623" />
    </svg>
)

const platformConfig: Record<Platform, { label: string; color: string; Icon: React.ComponentType<IconProps> }> = {
    mac: {
        label: "macOS",
        color: "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900",
        Icon: AppleIcon,
    },
    windows: { label: "Windows", color: "bg-blue-600 text-white", Icon: WindowsIcon },
    ios: { label: "iOS", color: "bg-sky-500 text-white", Icon: AppleIcon },
    android: { label: "Android", color: "bg-green-600 text-white", Icon: Smartphone },
    web: { label: "Web", color: "bg-violet-600 text-white", Icon: Globe },
    chrome: { label: "Chrome", color: "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900", Icon: Chrome },
    firefox: { label: "Firefox", color: "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900", Icon: Globe },
    devtool: { label: "Developer Tool", color: "bg-amber-500 text-white", Icon: Monitor },
    diagramming: { label: "Diagramming", color: "bg-teal-600 text-white", Icon: Monitor },
}

interface ProductCardProps {
    product: Product
}

export function ProductCard({ product }: ProductCardProps) {
    const [copied, setCopied] = useState(false)

    const copyLink = (e: React.MouseEvent) => {
        e.preventDefault()
        const url = `${window.location.origin}/products#${product.id}`
        navigator.clipboard?.writeText(url).then(() => {
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        })
        window.history.replaceState(null, "", `#${product.id}`)
    }

    return (
        // The anchor sits on a plain wrapper, not on the animated element: a
        // browser scrolling to #id measures the rendered box, so the arrival
        // rise would land every deep link low or high by that much.
        <div
            id={product.id}
            className="scroll-mt-28 rounded-2xl target:ring-2 target:ring-neutral-400/60"
        >
        <Reveal>
        <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl overflow-hidden">
            {/* Top section: screenshot first on mobile, beside the details on desktop */}
            <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Screenshot */}
                <div className="flex items-center p-4 sm:p-6 lg:p-8 lg:order-2 lg:col-span-7 bg-neutral-50 dark:bg-neutral-950/60 border-b lg:border-b-0 lg:border-l border-neutral-100 dark:border-neutral-800">
                    <ProductScreenshot
                        shots={[
                            { src: product.preview ?? `/products/${product.id}/preview`, alt: product.previewAlt, focus: product.previewFocus },
                            ...(product.gallery ?? []),
                        ]}
                    />
                </div>

                <div className="p-6 sm:p-8 md:p-10 lg:col-span-5 flex flex-col gap-6">
                {/* Icon */}
                <div className="w-20 h-20 rounded-[22px] overflow-hidden shadow-sm border border-neutral-200 dark:border-neutral-800">
                    <Image
                        src={product.icon}
                        alt={`${product.name} icon`}
                        width={80}
                        height={80}
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Info */}
                <div className="space-y-4">
                    {/* Name + platforms */}
                    <div className="flex flex-col gap-1">
                        <div className="flex flex-wrap items-center gap-[15px]">
                            <div className="group/anchor flex items-center gap-2">
                                <h2 className="text-2xl md:text-3xl font-bold text-neutral-900 dark:text-neutral-50 leading-tight">
                                    {product.name}
                                </h2>
                                <a
                                    href={`#${product.id}`}
                                    onClick={copyLink}
                                    aria-label={`Copy link to ${product.name}`}
                                    title="Copy link"
                                    className="flex items-center gap-1 text-xs text-neutral-400 dark:text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-50 transition-colors"
                                >
                                    {copied ? <Check className="h-4 w-4" /> : <Link2 className="h-4 w-4" />}
                                    {copied && <span>Link copied</span>}
                                </a>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {product.platforms.map((p) => {
                                    const cfg = platformConfig[p]
                                    return (
                                        <span
                                            key={p}
                                            className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${cfg.color}`}
                                        >
                                            {cfg.label}
                                        </span>
                                    )
                                })}
                                {product.badge && (
                                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border border-neutral-300 dark:border-neutral-700 text-neutral-500 dark:text-neutral-400">
                                        {product.badge}
                                    </span>
                                )}
                            </div>
                        </div>
                        <p className="text-neutral-500 dark:text-neutral-400 text-base">
                            {product.tagline}
                        </p>
                    </div>

                    {/* Description */}
                    <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed whitespace-pre-line line-clamp-4 lg:line-clamp-none">
                        {product.description.split("\n\n")[0]}
                    </p>

                    {/* Download buttons */}
                    <div className="flex flex-wrap gap-3 pt-1">
                        {product.downloads.map((dl, idx) => {
                            const Icon = (dl.external && dl.url.includes("github.com")) ? Github : platformConfig[dl.platform].Icon
                            const key = `${dl.platform}-${idx}`

                            if (dl.comingSoon) {
                                return (
                                    <span
                                        key={key}
                                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-neutral-200 dark:border-neutral-700 text-neutral-500 dark:text-neutral-400 text-sm font-medium cursor-default"
                                    >
                                        <Icon className="h-3.5 w-3.5" />
                                        {dl.label}
                                    </span>
                                )
                            }

                            if (dl.internal) {
                                return (
                                    <Link
                                        key={key}
                                        href={dl.url}
                                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-neutral-900 dark:bg-neutral-50 text-white dark:text-neutral-900 text-sm font-medium hover:opacity-90 press"
                                    >
                                        <Icon className="h-3.5 w-3.5" />
                                        {dl.label}
                                    </Link>
                                )
                            }

                            return dl.external ? (
                                <Link
                                    key={key}
                                    href={dl.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-neutral-900 dark:bg-neutral-50 text-white dark:text-neutral-900 text-sm font-medium hover:opacity-90 press"
                                >
                                    <Icon className="h-3.5 w-3.5" />
                                    {dl.label}
                                </Link>
                            ) : (
                                <a
                                    key={key}
                                    href={dl.url}
                                    download
                                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-neutral-900 dark:bg-neutral-50 text-white dark:text-neutral-900 text-sm font-medium hover:opacity-90 press"
                                >
                                    <Icon className="h-3.5 w-3.5" />
                                    {dl.label}
                                </a>
                            )
                        })}
                        {product.comingSoon && (
                            <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-neutral-200 dark:border-neutral-700 text-neutral-500 dark:text-neutral-400 text-sm font-medium cursor-default">
                                <Monitor className="h-3.5 w-3.5" />
                                {product.comingSoon}
                            </span>
                        )}
                    </div>

                    {/* Developer + Privacy Policy */}
                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-neutral-50 dark:border-neutral-800/50">
                        <p className="text-xs text-neutral-400 dark:text-neutral-600">
                            by {product.developer}
                        </p>
                        {product.privacyPolicy && (
                            <Link
                                href={`/products/${product.id}/privacy`}
                                className="text-xs text-neutral-400 dark:text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-50 flex items-center gap-1.5 transition-colors group"
                            >
                                <ShieldCheck className="h-3.5 w-3.5 opacity-50 group-hover:opacity-100 transition-opacity" />
                                Privacy Policy
                            </Link>
                        )}
                    </div>
                </div>
                </div>
            </div>

            {/* Divider */}
            <div className="border-t border-neutral-100 dark:border-neutral-800" />

            {/* Features */}
            <div className="px-6 sm:px-8 md:px-10 py-6">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-neutral-400 dark:text-neutral-600 mb-4">
                    Key Features
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {product.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm text-neutral-600 dark:text-neutral-400">
                            <Check className="h-4 w-4 text-neutral-400 dark:text-neutral-600 flex-shrink-0 mt-0.5" />
                            {feature}
                        </li>
                    ))}
                </ul>
            </div>

        </div>
        </Reveal>
        </div>
    )
}
