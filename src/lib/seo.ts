import type { Metadata } from "next";

export const SITE_URL = "https://sabiq.dev";
const SHARE_IMAGE = { url: "/opengraph-image", width: 1200, height: 630, alt: "Sabiq Sabry, Forward Deployed Engineer" };

/** Title, description, canonical address and share card for one page */
export function pageMetadata(path: string, title: string, description: string): Metadata {
    return {
        title,
        description,
        alternates: { canonical: path },
        openGraph: {
            title,
            description,
            url: path,
            siteName: "Sabiq Sabry",
            locale: "en_US",
            type: "website",
            images: [SHARE_IMAGE],
        },
        twitter: { card: "summary_large_image", title, description, images: [SHARE_IMAGE] },
    };
}
