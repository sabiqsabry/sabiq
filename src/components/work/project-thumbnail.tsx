import {
    Bot,
    Brain,
    Code,
    Globe,
    Monitor,
    Puzzle,
    Route,
    Smartphone,
    type LucideIcon,
} from "lucide-react"
import type { CSSProperties, ReactNode } from "react"

// Default icon per category, used when a project doesn't set its own
const CATEGORY_ICONS: Record<string, LucideIcon> = {
    "AI & ML": Brain,
    "Web App": Globe,
    "Mobile App": Smartphone,
    "Desktop App": Monitor,
    "Browser Extension": Puzzle,
    Robotics: Bot,
    Algorithms: Route,
}

const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` })
const v = (name: string, value: string | number, delay = 0): CSSProperties => ({ [name]: value, animationDelay: `${delay}s` } as CSSProperties)

/* ------------------------------------------------------------------ */
/* Scenes. Each is drawn in a 400 x 192 box, in the current text colour. */
/* The icon tile covers the middle, so the detail sits towards the edges. */
/* ------------------------------------------------------------------ */

// Neural network: signals run along the links, nodes light up in turn
function NetworkScene() {
    const layers = [
        { x: 56, ys: [52, 96, 140] },
        { x: 124, ys: [34, 74, 118, 158] },
        { x: 276, ys: [34, 74, 118, 158] },
        { x: 344, ys: [52, 96, 140] },
    ]
    const links: ReactNode[] = []
    layers.forEach((layer, li) => {
        const next = layers[li + 1]
        if (!next || li === 1) return
        layer.ys.forEach((y1, a) =>
            next.ys.forEach((y2, b) =>
                links.push(<line key={`${li}-${a}-${b}`} x1={layer.x} y1={y1} x2={next.x} y2={y2} className="pt-a-flow" style={d(((a + b) % 4) * 0.25)} opacity={0.35} />)
            )
        )
    })
    return (
        <>
            <g stroke="currentColor" strokeWidth="1" fill="none">
                {links}
                {layers[1].ys.map((y, i) => <line key={`l${i}`} x1={124} y1={y} x2={200} y2={96} className="pt-a-flow" style={d(i * 0.2)} opacity={0.3} />)}
                {layers[2].ys.map((y, i) => <line key={`r${i}`} x1={276} y1={y} x2={200} y2={96} className="pt-a-flow" style={d(i * 0.2 + 0.4)} opacity={0.3} />)}
            </g>
            <g fill="currentColor">
                {layers.flatMap((layer, li) =>
                    layer.ys.map((y, i) => <circle key={`${li}-${i}`} cx={layer.x} cy={y} r={4.5} className="pt-a-pulse" style={d(li * 0.45 + i * 0.3)} />)
                )}
            </g>
        </>
    )
}

// Browser page that keeps loading in
function WebScene() {
    const rows = [
        { y: 62, w: 96 }, { y: 80, w: 72 }, { y: 98, w: 108 }, { y: 116, w: 60 }, { y: 134, w: 84 },
    ]
    return (
        <>
            <rect x="34" y="22" width="332" height="150" rx="10" fill="none" stroke="currentColor" opacity={0.35} />
            <line x1="34" y1="44" x2="366" y2="44" stroke="currentColor" opacity={0.25} />
            {[50, 62, 74].map((x) => <circle key={x} cx={x} cy={33} r={2.6} fill="currentColor" opacity={0.4} />)}
            <rect x="104" y="28" width="150" height="10" rx="5" fill="currentColor" opacity={0.12} />
            {rows.map((r, i) => (
                <g key={i}>
                    <rect x="50" y={r.y} width={r.w} height="7" rx="3.5" fill="currentColor" opacity={0.5} className="pt-a-fill" style={d(i * 0.35)} />
                    <rect x={350 - rows[(i + 2) % 5].w} y={r.y} width={rows[(i + 2) % 5].w} height="7" rx="3.5" fill="currentColor" opacity={0.5} className="pt-a-fill" style={d(i * 0.35 + 0.9)} />
                </g>
            ))}
        </>
    )
}

// Two phones with a feed scrolling inside
function PhoneScene() {
    const phone = (x: number, delay: number) => (
        <g key={x}>
            <clipPath id={`pt-phone-${x}`}><rect x={x + 6} y="26" width="68" height="140" rx="8" /></clipPath>
            <rect x={x} y="18" width="80" height="156" rx="14" fill="none" stroke="currentColor" opacity={0.4} />
            <rect x={x + 28} y="22" width="24" height="4" rx="2" fill="currentColor" opacity={0.3} />
            <g clipPath={`url(#pt-phone-${x})`}>
                <g className="pt-a-scroll" style={d(delay)}>
                    {Array.from({ length: 9 }, (_, i) => (
                        <g key={i} opacity={0.5}>
                            <circle cx={x + 18} cy={44 + i * 24} r={5} fill="currentColor" opacity={0.7} />
                            <rect x={x + 28} y={38 + i * 24} width={30 + ((i * 11) % 18)} height="5" rx="2.5" fill="currentColor" />
                            <rect x={x + 28} y={47 + i * 24} width={20 + ((i * 7) % 14)} height="4" rx="2" fill="currentColor" opacity={0.5} />
                        </g>
                    ))}
                </g>
            </g>
        </g>
    )
    return <>{phone(34, 0)}{phone(286, -1.8)}</>
}

// Desktop window with a board where one card moves across
function DesktopScene() {
    return (
        <>
            <rect x="30" y="20" width="340" height="152" rx="10" fill="none" stroke="currentColor" opacity={0.35} />
            <line x1="30" y1="40" x2="370" y2="40" stroke="currentColor" opacity={0.25} />
            {[44, 56, 68].map((x) => <circle key={x} cx={x} cy={30} r={2.6} fill="currentColor" opacity={0.4} />)}
            <line x1="92" y1="40" x2="92" y2="172" stroke="currentColor" opacity={0.2} />
            {[0, 1, 2, 3].map((i) => <rect key={i} x="44" y={54 + i * 22} width={30 - (i % 2) * 8} height="6" rx="3" fill="currentColor" className="pt-a-blink" style={d(i * 0.5)} opacity={0.5} />)}
            {[0, 1, 2].map((c) => (
                <g key={c}>
                    <rect x={108 + c * 86} y="52" width="40" height="5" rx="2.5" fill="currentColor" opacity={0.35} />
                    {[0, 1].map((r) => c === 0 && r === 0
                        ? <rect key={r} x={108} y={66} width="72" height="22" rx="5" fill="currentColor" opacity={0.28} className="pt-a-slide" style={v("--pt-dist", "86px", 0)} />
                        : <rect key={r} x={108 + c * 86} y={66 + r * 30} width="72" height="22" rx="5" fill="none" stroke="currentColor" opacity={0.3} />
                    )}
                </g>
            ))}
        </>
    )
}

// Ads slide in from the left and are stopped at a shield line
function ExtensionScene() {
    return (
        <>
            <line x1="150" y1="22" x2="150" y2="170" stroke="currentColor" strokeDasharray="3 6" opacity={0.4} className="pt-a-flow" />
            {[34, 70, 106, 142].map((y, i) => (
                <rect key={y} x="30" y={y} width="42" height="18" rx="4" fill="none" stroke="currentColor" strokeWidth="1.2" className="pt-a-cross" style={v("--pt-dist", "76px", i * 0.7)} opacity={0.7} />
            ))}
            {[46, 82, 118].map((y, i) => (
                <rect key={y} x="226" y={y} width={52 - i * 6} height="6" rx="3" fill="currentColor" className="pt-a-cross" style={v("--pt-dist", "100px", i * 0.9)} opacity={0.5} />
            ))}
        </>
    )
}

// A pen path being drawn, with the arm base at the corner
function RoboticsScene() {
    const path = "M300 150 L300 60 L336 60 M300 100 L330 100 M60 150 L88 56 L116 150 M72 118 L104 118"
    return (
        <>
            <path d={path} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity={0.65} className="pt-a-draw" style={{ "--pt-len": 520 } as CSSProperties} />
            <path d={path} fill="none" stroke="currentColor" strokeWidth="1" opacity={0.15} />
            <circle cx="200" cy="176" r="5" fill="currentColor" opacity={0.4} />
            <line x1="200" y1="176" x2="262" y2="130" stroke="currentColor" strokeWidth="3" strokeLinecap="round" opacity={0.3} className="pt-a-sway" />
        </>
    )
}

// Graph where the shortest path lights up step by step
function GraphScene() {
    const pts: [number, number][] = [[50, 150], [110, 50], [150, 130], [250, 62], [290, 140], [350, 44]]
    const edges: [number, number][] = [[0, 1], [0, 2], [1, 2], [1, 3], [2, 4], [3, 4], [3, 5], [4, 5]]
    const route = [0, 1, 3, 5]
    return (
        <>
            <g stroke="currentColor" opacity={0.25}>
                {edges.map(([a, b]) => <line key={`${a}${b}`} x1={pts[a][0]} y1={pts[a][1]} x2={pts[b][0]} y2={pts[b][1]} />)}
            </g>
            <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                {route.slice(1).map((n, i) => {
                    const [x1, y1] = pts[route[i]]
                    const [x2, y2] = pts[n]
                    return <line key={n} x1={x1} y1={y1} x2={x2} y2={y2} className="pt-a-hop" style={d(i * 1.2)} />
                })}
            </g>
            <g fill="currentColor">
                {pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={5.5} opacity={route.includes(i) ? 0.8 : 0.35} className={route.includes(i) ? "pt-a-hop" : undefined} style={d(Math.max(route.indexOf(i), 0) * 1.2)} />)}
            </g>
        </>
    )
}

const SCENES: Record<string, () => ReactNode> = {
    "AI & ML": NetworkScene,
    "Web App": WebScene,
    "Mobile App": PhoneScene,
    "Desktop App": DesktopScene,
    "Browser Extension": ExtensionScene,
    Robotics: RoboticsScene,
    Algorithms: GraphScene,
}

interface ProjectThumbnailProps {
    category: string
    /** Optional project-specific icon; falls back to the category icon */
    icon?: LucideIcon
    /** Position in the project list, shown as 01, 02, ... */
    index?: number
    className?: string
}

export function ProjectThumbnail({ category, icon, index, className = "" }: ProjectThumbnailProps) {
    const Icon = icon ?? CATEGORY_ICONS[category] ?? Code
    const Scene = SCENES[category]

    return (
        <div
            className={`relative overflow-hidden bg-neutral-100 dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800 ${className}`}
            aria-hidden="true"
        >
            {Scene && (
                <svg
                    viewBox="0 0 400 192"
                    preserveAspectRatio="xMidYMid slice"
                    className="pt-scene absolute inset-0 h-full w-full text-neutral-400 dark:text-neutral-600"
                    fill="none"
                >
                    <Scene />
                </svg>
            )}

            {index !== undefined && (
                <span className="absolute left-5 top-4 text-[10px] font-semibold uppercase tracking-widest tabular-nums text-neutral-400 dark:text-neutral-500">
                    {String(index + 1).padStart(2, "0")}
                </span>
            )}

            <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex h-[72px] w-[72px] items-center justify-center rounded-2xl border border-neutral-200 bg-white shadow-sm transition-transform duration-500 group-hover:scale-110 dark:border-neutral-800 dark:bg-neutral-950">
                    <Icon className="h-9 w-9 text-neutral-900 dark:text-neutral-100" strokeWidth={1.25} />
                </div>
            </div>
        </div>
    )
}
