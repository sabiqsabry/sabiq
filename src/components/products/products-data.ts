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

export interface ProductMedia {
    video?: {
        src: string;
        poster: string;
        label: string;
        /** Attribution line shown beside the video */
        credit?: string;
        creditUrl?: string;
    };
    /** Each shot has a light and a dark image; the one matching the site theme is shown */
    gallery?: { light: string; dark: string; alt: string; wide?: boolean }[];
}

export interface Product {
    id: string;
    name: string;
    tagline: string;
    description: string;
    icon: string;
    features: string[];
    platforms: Platform[];
    downloads: DownloadLink[];
    developer: string;
    badge?: string; // e.g. "New", "Beta", "Coming Soon"
    comingSoon?: string; // text for upcoming platforms
    /** Technology chips shown under Key Features */
    builtWith?: string[];
    /** Small print under the download buttons */
    downloadNote?: string;
    /** Video and screenshots shown under the features */
    media?: ProductMedia;
    /** A pointer to a sibling product */
    related?: { text: string; label: string; href: string };
    privacyPolicy?: string; // detailed privacy policy text
}

export const products: Product[] = [
    {
        id: "blankr",
        name: "blankr.",
        tagline: "Open it. Write. Close it.",
        description:
            "blankr. is a minimal, zero-distraction notes app for macOS and Windows, built around one idea: open it, write, close it. Tabs come back exactly as you left them, and every tab is saved for you, with no save dialog. Version 2 is a complete rewrite in Rust that uses each system's own controls, has a refined Liquid Glass look, and adds a panel in your menu bar or system tray: the same tools as buddi, built in.",
        icon: "/products/blankr/icon.png",
        features: [
            "Rewritten in Rust for macOS and Windows: each system's own controls, no bundled browser, a 2.5 MB macOS download",
            "Refined Liquid Glass look: Apple's Liquid Glass on macOS 26, a frosted blur on macOS 13 to 15, Windows' frosted material on Windows 11 (22H2 or later). Choose System, Light or Dark and set how much shows through",
            "A menu bar / system tray panel with Quick Notes, Clipboard History, a System Monitor, a Recorder and Keep Awake / Cleaning Mode: this is buddi, built in",
            "Record your screen (all of it, or an area) to an MP4, or your voice to an M4A, straight to your Desktop",
            "Browser-style tabs, restored exactly as you left them on next launch",
            "Auto-saves when you close a tab or quit: back to its file, or to your Desktop as <title>.txt (.rtf if it has formatting). Never overwrites a file",
            "Rendered Markdown, with a flip to the source; a code viewer for 80+ languages with syntax highlighting, line numbers, and find and replace",
            "Quiet formatting: bold, italic, underline, size, alignment, checklists and numbered lists; zoom, plus a separate reading zoom for Markdown and code",
            "Private: no account, no telemetry, no network connections of its own",
        ],
        builtWith: ["Rust", "AppKit (macOS)", "Win32 and Direct2D (Windows)", "SQLite", "ScreenCaptureKit", "Media Foundation"],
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
        downloadNote:
            "Free. macOS 13 or later (Apple silicon and Intel), or Windows 10 or 11 (x64). Not signed with a paid developer certificate, so your system warns once on first launch: on macOS choose Open Anyway in System Settings > Privacy & Security; on Windows click More info > Run anyway. A portable Windows zip is on the GitHub releases page. The buttons always fetch the latest release.",
        media: {
            video: {
                src: "/products/blankr/blankr-portfolio-promo.mp4",
                poster: "/products/blankr/blankr-portfolio-promo-poster.jpg",
                label: "blankr. promo video",
            },
            gallery: [
                {
                    light: "/products/blankr/blankr-editor-and-panel-light.jpg",
                    dark: "/products/blankr/blankr-editor-and-panel-dark.jpg",
                    alt: "The blankr. editor with its menu bar panel open beside it, on a macOS desktop",
                    wide: true,
                },
                {
                    light: "/products/blankr/blankr-panel-quick-notes-light.jpg",
                    dark: "/products/blankr/blankr-panel-quick-notes-dark.jpg",
                    alt: "Quick Notes in the blankr. panel: a note with a checklist, saved as you type",
                },
                {
                    light: "/products/blankr/blankr-panel-clipboard-history-light.jpg",
                    dark: "/products/blankr/blankr-panel-clipboard-history-dark.jpg",
                    alt: "Clipboard History in the blankr. panel: a searchable list of copied text, files and images",
                },
                {
                    light: "/products/blankr/blankr-panel-system-monitor-light.jpg",
                    dark: "/products/blankr/blankr-panel-system-monitor-dark.jpg",
                    alt: "System Monitor in the blankr. panel: processor, memory and disk gauges with a live chart",
                },
                {
                    light: "/products/blankr/blankr-panel-recorder-light.jpg",
                    dark: "/products/blankr/blankr-panel-recorder-dark.jpg",
                    alt: "Recorder tab in the blankr. panel set to Screen Recording, with a Record button",
                },
                {
                    light: "/products/blankr/blankr-windows-panel-system-monitor-light.jpg",
                    dark: "/products/blankr/blankr-windows-panel-system-monitor-dark.jpg",
                    alt: "System Monitor in the blankr. panel on Windows 11",
                    wide: true,
                },
            ],
        },
        related: {
            text: "Only want the panel? That's buddi, on its own.",
            label: "See buddi",
            href: "#buddi",
        },
        developer: "Sabiq Sabry - novusian",
    },
    {
        id: "buddi",
        name: "buddi",
        tagline: "A small companion in your menu bar.",
        description:
            "buddi keeps the few tools you actually reach for in one small place: click its icon and a panel opens, and stays open while you work in other windows. It works on its own, with no account and no editor to install, and the download is under 2 MB. It is the panel from blankr. as an app of its own, and it is still growing.",
        icon: "/products/buddi/icon.png",
        features: [
            "Quick Notes that save as you type",
            "Clipboard History: searchable history of text, images and files, with pins, limits and excluded apps. Off until you turn it on",
            "System Monitor: processor, memory, network, storage, graphics, battery, temperature and system details, with gauges and live charts. It reads the computer only while you are looking",
            "Recorder: screen (all of it or an area, up to 1440p, an MP4 on your Desktop) or audio (your microphone, an M4A on your Desktop), with pause, resume and stop",
            "Keep Awake stops the screen turning off and the computer sleeping; Cleaning Mode switches the keyboard off for up to five minutes while you wipe it",
            "Liquid Glass look with System, Light or Dark and a Glass slider, on macOS and Windows 11",
            "Light on resources: it uses no processor time while idle and reads the computer only while you look",
            "Private: everything stays on your computer; no account, no network connections",
            "Free downloads of 1.1 to 1.6 MB",
        ],
        builtWith: ["Rust", "AppKit (macOS)", "Win32 and Direct2D (Windows)", "SQLite", "ScreenCaptureKit", "Media Foundation"],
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
        downloadNote:
            "Free. macOS 13 or later (Apple silicon and Intel), or Windows 10 or 11 (x64). Not signed with a paid developer certificate, so your system warns once on first launch: on macOS choose Open Anyway in System Settings > Privacy & Security; on Windows click More info > Run anyway. A portable Windows zip is on the GitHub releases page. The buttons always fetch the latest release.",
        media: {
            video: {
                src: "/products/buddi/buddi-portfolio-promo.mp4",
                poster: "/products/buddi/buddi-portfolio-promo-poster.jpg",
                label: "buddi promo video",
                credit: "Music: \"Happy Beats / Business Moves Vol. 12\" by Sascha Ende, ende.app (CC BY 4.0).",
                creditUrl: "https://ende.app",
            },
            gallery: [
                {
                    light: "/products/buddi/buddi-desktop-panel-light.jpg",
                    dark: "/products/buddi/buddi-desktop-panel-dark.jpg",
                    alt: "The buddi panel open at the top right of a macOS desktop",
                    wide: true,
                },
                {
                    light: "/products/buddi/buddi-panel-quick-notes-light.jpg",
                    dark: "/products/buddi/buddi-panel-quick-notes-dark.jpg",
                    alt: "Quick Notes in the buddi panel: a note with a checklist, saved as you type",
                },
                {
                    light: "/products/buddi/buddi-panel-clipboard-history-light.jpg",
                    dark: "/products/buddi/buddi-panel-clipboard-history-dark.jpg",
                    alt: "Clipboard History in the buddi panel: a searchable list of copied text, files and images",
                },
                {
                    light: "/products/buddi/buddi-panel-system-monitor-light.jpg",
                    dark: "/products/buddi/buddi-panel-system-monitor-dark.jpg",
                    alt: "System Monitor in the buddi panel: processor, memory and disk gauges with a live chart",
                },
                {
                    light: "/products/buddi/buddi-panel-recorder-light.jpg",
                    dark: "/products/buddi/buddi-panel-recorder-dark.jpg",
                    alt: "Recorder tab in the buddi panel set to Screen Recording, with a Record button",
                },
                {
                    light: "/products/buddi/buddi-windows-panel-system-monitor-light.jpg",
                    dark: "/products/buddi/buddi-windows-panel-system-monitor-dark.jpg",
                    alt: "System Monitor in the buddi panel on Windows 11",
                    wide: true,
                },
            ],
        },
        related: {
            text: "If you also want a text editor, the same panel comes built into blankr. If you use blankr., you already have this panel inside it and don't need buddi.",
            label: "See blankr.",
            href: "#blankr",
        },
        developer: "Sabiq Sabry - novusian",
    },
    {
        id: "drive-or-ride",
        name: "Drive or Ride?",
        tagline: "Is it cheaper to drive there yourself, or take PickMe / Uber?",
        description:
            "Drive or Ride? answers one everyday question: for this trip, right now, is it cheaper to take your own vehicle or book a ride? Enter a start, a destination, and what you drive, and it compares your fuel cost against estimated PickMe and Uber fares for tuks, bikes, and cars.\n\nEstimates are adjusted for live traffic, time of day, and weather, using traffic-aware routing from Google Maps Platform. Sri Lanka is the main market; a few other countries work with fares you enter yourself.\n\nThe fare model is calibrated from real trips and keeps improving through anonymous quotes: enter the real fare you were offered and, if you choose to share it, a rounded, anonymous record helps tune future estimates. No names, place names, or device ids are ever stored.\n\nThe interface follows Apple's Liquid Glass style in light and dark themes, built with React, TypeScript, and Vite. Fares are modelled and clearly labelled as estimates.",
        icon: "/products/drive-or-ride/icon.png",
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
                label: "View Source",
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
                label: "View Source",
                external: true,
            },
        ],
        developer: "Sabiq Sabry",
    },
];
