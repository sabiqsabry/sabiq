export type Platform = "mac" | "windows" | "ios" | "android" | "web" | "devtool" | "diagramming" | "chrome" | "firefox";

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
    /** Main screenshot, without "-light.jpg" / "-dark.jpg". Default: /products/<id>/preview */
    preview?: string;
    /** Describes the main screenshot */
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
        id: "snipilo",
        name: "snipilo",
        tagline: "Screenshots and screen recording that stay on your computer.",
        description:
            "snipilo is a Chrome and Firefox extension that takes screenshots and records your screen, then keeps everything on your own computer. Capture a full page, an area or a single element, mark it up and redact what should stay private, or record a tab, window or camera and trim it afterwards. No account, no uploads, no subscription.",
        icon: "/products/snipilo/icon-full.png",
        preview: "/products/snipilo/capture-menu",
        previewAlt: "snipilo's capture menu: full page, area, element, screen or window",
        previewFocus: 0.5,
        gallery: [
            { src: "/products/snipilo/gallery/library", alt: "snipilo: Library of captures" },
            { src: "/products/snipilo/gallery/editor", alt: "snipilo: Editor with a box, an arrow and a redaction", focus: 0.3 },
        ],
        features: [
            "Full scrolling page, visible area, selected area or a single element",
            "Crop, arrows, shapes, text, numbered steps, blur and solid redaction",
            "Record a tab, screen or camera, with microphone and system audio",
            "Trim, cut, crop, change speed and compress recordings",
            "Export PNG, JPEG, WebP or PDF, and WebM or MP4 video",
            "Local library with folders and search - no account, no uploads",
        ],
        platforms: ["chrome", "firefox"],
        downloads: [
            { platform: "chrome", url: "https://chromewebstore.google.com/detail/snipilo-screenshot-screen/jjeiekdmphaccigjmpkndcfndcmpjdff", label: "Add to Chrome", external: true },
            { platform: "firefox", url: "https://addons.mozilla.org/en-GB/firefox/addon/snipilo-screenshot-screen-reco/", label: "Add to Firefox", external: true },
        ],
        comingSoon: "Safari coming soon",
        developer: "Sabiq Sabry - novusian",
        privacyPolicy: `## Summary
snipilo captures screenshots and records your screen, camera and microphone, only when you ask it to. Everything it captures stays on your device. Effective date: 30 December 2026.

This policy covers snipilo for Chrome, Firefox and Safari. Tab recording, tab or system audio and saving to a folder of your choice are available only in Chrome. Firefox and Safari can save copies to one fixed folder, described below.

## What snipilo handles
All of this is kept in the extension's storage on your device:

* Screenshots of web pages, windows or screens, when you start a capture
* Screen, camera, microphone and (in Chrome) tab or system audio recordings, while you record
* The title and address of the captured page, saved with each capture for naming and search
* Your settings and folder names, when you change them

## What snipilo does not do
It has no server, account, analytics, telemetry, advertising or remote code. It does not send your captures, browsing activity or any other data anywhere, and it does not sell or share data with third parties.

Files leave the extension only when you export them (download, copy, print, save to a folder, or create a backup), or through automatic copying to a folder, if you turn it on. What happens to them afterwards is up to you.

Where folder copies go:
* Chrome: the folder you choose.
* Firefox: a "snipilo" folder inside the folder Firefox downloads to (usually Downloads). Another folder cannot be chosen.
* Safari: ~/Downloads/snipilo, the "snipilo" folder inside your Mac account's Downloads folder. Another folder cannot be chosen. The extension hands the file to the snipilo app on your Mac, which writes it there; nothing is sent over a network.

Existing files are never overwritten. If the folder is synced by another service, such as iCloud Drive or Dropbox, that service will upload the copies.

## Retention and deletion
When you select an area on a page where snipilo cannot draw, such as a browser page or a PDF, it first saves a temporary picture of the visible part, which is deleted as soon as the cropping page opens. If that page never opens, the copy is removed at a later browser start.

Captures stay until you delete them. Deleting a capture removes it from extension storage. Uninstalling snipilo deletes its library, so back up or export anything you want to keep first.

An edited or redacted screenshot keeps its unedited original until you choose "Delete original", and backups include unedited originals.

If you turn on automatic copying to a folder, each new capture is copied there as soon as the open library sees it, before you can crop or redact it. snipilo never updates or removes those copies, and they stay when you delete the capture or uninstall snipilo.

snipilo is not available in Chrome's Incognito windows or Firefox's private windows. In Safari, it runs in Private Browsing only if you allow that in Safari's settings.

## Permissions

* activeTab: capture or record the tab you are on, after you click snipilo or press its shortcut.
* scripting: show the area and element selector, scroll the page for full-page captures and show recording controls.
* storage and unlimitedStorage: keep your settings and captures on your device.
* clipboardWrite: copy a screenshot when you ask.
* tabCapture (optional, Chrome): record the current tab with its audio.
* downloads (optional, Firefox): save copies of captures into the "snipilo" folder in your downloads folder. snipilo asks for it when you first turn on automatic copying or save to that folder.
* nativeMessaging (Safari): pass those copies to the snipilo app that contains the extension. It talks to no other program.
* Access to all sites (optional): let full-page and selected-area captures scroll content a page embeds from another site, capture several tabs at once and keep recording controls after navigation.

Optional permissions are requested only when a feature needs them, and you can revoke them in your browser at any time.

## Limited Use
In Chrome, snipilo's use of information received from Chrome APIs adheres to the Chrome Web Store User Data Policy, including the Limited Use requirements.

## Contact
Questions or problems: https://sabiq.dev/products#snipilo`,
    },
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
