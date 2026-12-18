export type Platform = "mac" | "windows" | "ios" | "android" | "web" | "devtool" | "diagramming";

export interface DownloadLink {
    platform: Platform;
    url: string;
    label: string;
    /** If true, this is an external store link (App Store / Play Store) — opens in new tab */
    external?: boolean;
    /** If true, navigates within the site (same tab, no download) — for hosted tools */
    internal?: boolean;
    /** If true, the button is rendered as "Coming Soon" with no link */
    comingSoon?: boolean;
}

export interface Screenshot {
    /** Path without the "-light.jpg" / "-dark.jpg" ending */
    src: string;
    alt: string;
    /** Where the enlarged view starts on a narrow screen: 0 = left edge, 1 = right */
    focus?: number;
}

export interface Product {
    id: string;
    name: string;
    tagline: string;
    description: string;
    icon: string;
    /** Describes the screenshot at /products/<id>/preview-{light,dark}.jpg */
    previewAlt: string;
    /** Where the enlarged screenshot starts on a narrow screen: 0 = left edge, 1 = right */
    previewFocus: number;
    /** Extra screenshots shown after the preview, as a carousel */
    gallery?: Screenshot[];
    features: string[];
    platforms: Platform[];
    downloads: DownloadLink[];
    developer: string;
    badge?: string; // e.g. "New", "Beta", "Coming Soon"
    comingSoon?: string; // text for upcoming platforms
    privacyPolicy?: string; // detailed privacy policy text
}

export const products: Product[] = [
    {
        id: "buddi",
        name: "buddi",
        tagline: "A small companion in your menu bar.",
        description:
            "buddi keeps the few tools you actually reach for in one small place: click its icon in your macOS menu bar or Windows system tray and a panel opens with quick notes, clipboard history, a screen and audio recorder, a system monitor, an app manager, a cleaner and a couple of utilities. No account, no editor to install. It is the panel from blankr. as an app of its own.",
        icon: "/products/buddi/icon.png",
        previewAlt: "buddi open from the macOS menu bar, showing quick notes",
        previewFocus: 0.87,
        gallery: [
            { src: "/products/buddi/gallery/clipboard-history", alt: "buddi: Clipboard history" },
            { src: "/products/buddi/gallery/recorder", alt: "buddi: Screen recorder" },
            { src: "/products/buddi/gallery/audio-recording", alt: "buddi: Audio recording", focus: 0.87 },
            { src: "/products/buddi/gallery/area-selection", alt: "buddi: Choosing an area to record" },
            { src: "/products/buddi/gallery/system-monitor", alt: "buddi: System monitor" },
            { src: "/products/buddi/gallery/other", alt: "buddi: Keep awake and cleaning mode" },
            { src: "/products/buddi/gallery/windows-quick-notes", alt: "buddi: Quick notes on Windows" },
            { src: "/products/buddi/gallery/windows-clipboard-history", alt: "buddi: Clipboard history on Windows" },
            { src: "/products/buddi/gallery/windows-recorder", alt: "buddi: Screen recorder on Windows" },
            { src: "/products/buddi/gallery/windows-system-monitor", alt: "buddi: System monitor on Windows" },
            { src: "/products/buddi/gallery/windows-other", alt: "buddi: Keep awake and cleaning mode on Windows" },
        ],
        features: [
            "Quick Notes that save as you type",
            "Clipboard History: search, pick an item and it is pasted for you",
            "Screen and audio recorder, saved straight to your Desktop",
            "System Monitor and App Manager to see what is running and quit it",
            "Cleaner for uninstalling apps and clearing clutter, plus Keep Awake and Cleaning Mode",
            "Private and light: no account, no network connections, a tiny download",
        ],
        platforms: ["mac", "windows"],
        downloads: [
            {
                platform: "mac",
                url: "https://github.com/sabiqsabry/buddi/releases/latest/download/buddi-macOS-universal.dmg",
                label: "Download for Mac",
            },
            {
                platform: "windows",
                url: "https://github.com/sabiqsabry/buddi/releases/latest/download/buddi-Windows-x64-Setup.exe",
                label: "Download for Windows",
            },
            {
                platform: "mac",
                url: "https://github.com/sabiqsabry/buddi",
                label: "View on GitHub",
                external: true,
            },
        ],
        developer: "Sabiq Sabry - novusian",
    },
    {
        id: "blankr",
        name: "blankr.",
        tagline: "Open it. Write. Close it.",
        description:
            "blankr. is a minimal, zero-distraction notes app for macOS and Windows, built around one idea: open it, write, close it. Tabs come back exactly as you left them, and every tab is saved for you, with no save dialog. Version 2 is a rewrite in Rust that adds Windows and a panel in your menu bar or system tray: the same tools as buddi, built in.",
        icon: "/products/blankr/icon.png",
        previewAlt: "The blankr. editor with its menu bar panel open behind it",
        previewFocus: 0.3,
        gallery: [
            { src: "/products/blankr/gallery/code", alt: "blankr: Code viewer" },
            { src: "/products/blankr/gallery/markdown", alt: "blankr: Rendered Markdown" },
            { src: "/products/blankr/gallery/quick-notes", alt: "blankr: Quick notes" },
            { src: "/products/blankr/gallery/clipboard-history", alt: "blankr: Clipboard history" },
            { src: "/products/blankr/gallery/recorder", alt: "blankr: Screen recorder" },
            { src: "/products/blankr/gallery/audio-recording", alt: "blankr: Audio recording", focus: 0.87 },
            { src: "/products/blankr/gallery/area-selection", alt: "blankr: Choosing an area to record" },
            { src: "/products/blankr/gallery/system-monitor", alt: "blankr: System monitor" },
            { src: "/products/blankr/gallery/other", alt: "blankr: Keep awake and cleaning mode" },
            { src: "/products/blankr/gallery/windows-quick-notes", alt: "blankr: Quick notes on Windows" },
            { src: "/products/blankr/gallery/windows-clipboard-history", alt: "blankr: Clipboard history on Windows" },
            { src: "/products/blankr/gallery/windows-recorder", alt: "blankr: Screen recorder on Windows" },
            { src: "/products/blankr/gallery/windows-system-monitor", alt: "blankr: System monitor on Windows" },
            { src: "/products/blankr/gallery/windows-other", alt: "blankr: Keep awake and cleaning mode on Windows" },
        ],
        features: [
            "Browser-style tabs, restored exactly as you left them",
            "Auto-saves every tab on close or quit - no save dialog, never overwrites a file",
            "Rendered Markdown and a code viewer for 80+ languages",
            "Minimal formatting with checklists and numbered lists",
            "Menu bar / system tray panel with notes, clipboard history, recorder, system monitor, app manager and cleaner",
            "Rewritten in Rust for macOS and Windows - fully offline, no account, no telemetry",
        ],
        platforms: ["mac", "windows"],
        downloads: [
            {
                platform: "mac",
                url: "https://github.com/sabiqsabry/blankr/releases/latest/download/blankr-macOS-universal.dmg",
                label: "Download for Mac",
            },
            {
                platform: "windows",
                url: "https://github.com/sabiqsabry/blankr/releases/latest/download/blankr-Windows-x64-Setup.exe",
                label: "Download for Windows",
            },
            {
                platform: "mac",
                url: "https://github.com/sabiqsabry/blankr",
                label: "View on GitHub",
                external: true,
            },
        ],
        developer: "Sabiq Sabry - novusian",
    },
    {
        id: "drive-or-ride",
        name: "Drive or Ride?",
        tagline: "Is it cheaper to drive there yourself, or take PickMe / Uber?",
        description:
            "Drive or Ride? answers one everyday question: for this trip, right now, is it cheaper to take your own vehicle or book a ride? Enter a start, a destination, and what you drive, and it compares your fuel cost against estimated PickMe and Uber fares for tuks, bikes, and cars.\n\nEstimates are adjusted for live traffic, time of day, and weather, using traffic-aware routing from Google Maps Platform. Sri Lanka is the main market; a few other countries work with fares you enter yourself.\n\nThe fare model is calibrated from real trips and keeps improving through anonymous quotes: enter the real fare you were offered and, if you choose to share it, a rounded, anonymous record helps tune future estimates. No names, place names, or device ids are ever stored.\n\nThe interface follows Apple's Liquid Glass style in light and dark themes, built with React, TypeScript, and Vite. Fares are modelled and clearly labelled as estimates.",
        icon: "/products/drive-or-ride/icon.png",
        previewAlt: "Drive or Ride comparing the cost of driving from Colombo Fort to Kandy with ride fares",
        previewFocus: 0.8,
        features: [
            "Fuel cost vs. PickMe / Uber fares for tuks, bikes, and cars",
            "Traffic-aware routing with live traffic, time of day, and weather",
            "Google Places search with a live route map",
            "Fare model calibrated from real trips",
            "Anonymous, opt-in fare quotes that improve future estimates",
            "Apple-style Liquid Glass UI with light and dark themes",
        ],
        platforms: ["web"],
        downloads: [
            {
                platform: "web",
                url: "/tools/drive-or-ride",
                label: "Open Project",
                external: true,
            },
            {
                platform: "web",
                url: "https://github.com/sabiqsabry/drive-or-ride",
                label: "View on GitHub",
                external: true,
            },
        ],
        developer: "Sabiq Sabry - novusian",
    },
    {
        id: "mermaid-on-steroids",
        name: "Mermaid on Steroids",
        tagline: "ELK-powered Mermaid diagram editor and export tool",
        description:
            "Mermaid on Steroids helps turn Mermaid code into cleaner, more readable diagrams using ELK layout, with high-quality SVG, PNG, and PDF exports plus an evolving bridge to Excalidraw for editable workflows.\n\nTurn Mermaid code into cleaner ELK-powered diagrams with polished exports and Excalidraw handoff support.",
        icon: "/products/mermaid-on-steroids/icon.png",
        previewAlt: "Mermaid on Steroids showing diagram code beside its rendered preview",
        previewFocus: 0.6,
        features: [
            "ELK-powered Mermaid rendering for cleaner graph layouts",
            "High-quality single-page SVG, PNG, and PDF exports",
            "Live preview with zoom, fullscreen, and inline label editing",
            "Faithful Excalidraw handoff for preserving rendered diagrams",
            "Experimental editable ELK export for Excalidraw workflows",
            "Built for large architecture, systems, and flow diagrams",
        ],
        platforms: ["web", "devtool", "diagramming"],
        downloads: [
            {
                platform: "web",
                url: "/tools/mermaid-on-steroids",
                label: "Open Project",
                external: true,
            },
            {
                platform: "web",
                url: "https://github.com/sabiqsabry/Mermaid-On-Steroids",
                label: "View on GitHub",
                external: true,
            },
        ],
        developer: "Sabiq Sabry",
    },
];
