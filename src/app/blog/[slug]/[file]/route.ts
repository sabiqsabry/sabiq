import { getPosts, postImageFiles, readImageFile } from "@/lib/blog";

// Serves the images that live next to each post, as static files made at build time
export const dynamic = "force-static";
export const dynamicParams = false;

const TYPES: Record<string, string> = {
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    png: "image/png",
    webp: "image/webp",
    avif: "image/avif",
    gif: "image/gif",
    svg: "image/svg+xml",
};

export function generateStaticParams() {
    return getPosts().flatMap(({ slug }) => postImageFiles(slug).map((file) => ({ slug, file })));
}

export async function GET(_: Request, { params }: { params: Promise<{ slug: string; file: string }> }) {
    const { slug, file } = await params;
    const name = decodeURIComponent(file);
    return new Response(new Uint8Array(readImageFile(slug, name)), {
        headers: { "Content-Type": TYPES[name.split(".").pop()!.toLowerCase()] },
    });
}
