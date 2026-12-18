import { ImageResponse } from "next/og";
import { getPost, getPosts } from "@/lib/blog";

// Share picture for an article without a cover: its title on a card
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
    return getPosts().map(({ slug }) => ({ slug }));
}

export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
    const post = getPost((await params).slug);
    if (!post) return new Response("Not found", { status: 404 });

    return new ImageResponse(
        (
            <div style={{ width: "100%", height: "100%", display: "flex", background: "#f5f5f5", padding: 40 }}>
                <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#ffffff", border: "2px solid #e5e5e5", borderRadius: 48, padding: 72, color: "#171717" }}>
                    <div style={{ fontSize: 30, letterSpacing: 6 }}>SABIQSABRY</div>
                    <div style={{ fontSize: post.title.length > 60 ? 54 : 68, lineHeight: 1.15 }}>{post.title}</div>
                    <div style={{ fontSize: 30, color: "#737373" }}>sabiq.dev/blog</div>
                </div>
            </div>
        ),
        { width: 1200, height: 630 },
    );
}
