import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { Card, CardTitle } from "@/components/ui/card"

interface ListCardProps {
    title: string
    href: string
    /** For cover pictures, which are about twice as wide as they are tall */
    wideImages?: boolean
    rows: { key: string; href: string; image?: string; title: string; note: string }[]
}

/** A home card with a heading and a short list of links */
export function ListCard({ title, href, rows, wideImages }: ListCardProps) {
    return (
        <Card className="h-full flex flex-col p-4 sm:p-6 sm:pb-8 lg:min-h-[20rem] hover:border-neutral-300 dark:hover:border-neutral-700 transition-colors">
            <div className="flex items-center justify-between gap-3 mb-4">
                <CardTitle className="whitespace-nowrap text-lg sm:text-2xl">{title}</CardTitle>
                <Link href={href} className="shrink-0 whitespace-nowrap text-sm border border-neutral-200 dark:border-neutral-800 rounded-full px-3 py-1 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors flex items-center gap-1">
                    View All <ArrowRight className="w-3 h-3" />
                </Link>
            </div>
            <ul className="flex flex-1 flex-col justify-center gap-2">
                {rows.map((row) => (
                    <li key={row.key}>
                        <Link href={row.href} className="group -mx-2 flex items-center gap-3 lg:gap-4 rounded-xl p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800/60 transition-colors">
                            {row.image && (
                                <span className={`shrink-0 overflow-hidden rounded-lg border border-neutral-200 dark:border-neutral-800 ${wideImages ? "w-20 lg:w-36 aspect-[1200/630]" : "h-14 w-14 lg:h-[4.5rem] lg:w-[4.5rem]"}`}>
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img src={row.image} alt="" loading="lazy" className="h-full w-full object-cover" />
                                </span>
                            )}
                            <span className="min-w-0 flex-1">
                                <span className="text-sm lg:text-base font-semibold leading-snug line-clamp-2">{row.title}</span>
                                <span className="block mt-0.5 lg:mt-1 text-xs lg:text-sm text-neutral-500 dark:text-neutral-400">{row.note}</span>
                            </span>
                            <ArrowUpRight className="w-4 h-4 shrink-0 text-neutral-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </Link>
                    </li>
                ))}
            </ul>
        </Card>
    )
}
