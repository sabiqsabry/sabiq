import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";
import { imageSize } from "image-size";

// Every article is a folder in blog-posts/ holding post.md and its images.
// See blog-posts/README.md. Server only: this reads the disk at build time.

const BLOG_DIR = join(process.cwd(), "blog-posts");
export const IMAGE_FILE = /\.(jpe?g|png|webp|avif|gif|svg)$/i;

export interface Post {
    slug: string;
    title: string;
    description: string;
    /** Optional wording for search results, when it should differ from the page */
    seoTitle?: string;
    metaDescription?: string;
    /** YYYY-MM-DD */
    date: string;
    updated?: string;
    tags: string[];
    cover?: { src: string; alt: string; width: number; height: number };
    readingMinutes: number;
    content: string;
}

/** Address and real size of an image sitting next to a post */
export function postImage(slug: string, file: string) {
    const name = file.replace(/^\.\//, "");
    const { width, height, orientation } = imageSize(readFileSync(join(BLOG_DIR, slug, name)));
    // Phone photos can be stored sideways, with a flag to turn them
    const turned = (orientation ?? 1) >= 5;
    return {
        src: `/blog/${slug}/${encodeURIComponent(name)}`,
        width: turned ? height : width,
        height: turned ? width : height,
    };
}

export function postImageFiles(slug: string): string[] {
    return readdirSync(join(BLOG_DIR, slug)).filter((file) => IMAGE_FILE.test(file));
}

export function readImageFile(slug: string, file: string): Buffer {
    return readFileSync(join(BLOG_DIR, slug, file));
}

function toDay(value: unknown, field: string, slug: string): string {
    const date = new Date(value as string);
    if (!value || Number.isNaN(date.getTime())) {
        throw new Error(`blog-posts/${slug}/post.md: "${field}" must be a date like 2026-01-31`);
    }
    return date.toISOString().slice(0, 10);
}

function readPost(slug: string): Post & { draft: boolean } {
    const { data, content } = matter(readFileSync(join(BLOG_DIR, slug, "post.md"), "utf8"));
    for (const field of ["title", "description"]) {
        if (!data[field]) throw new Error(`blog-posts/${slug}/post.md: "${field}" is missing`);
    }
    return {
        slug,
        title: String(data.title),
        description: String(data.description),
        seoTitle: data.seoTitle ? String(data.seoTitle) : undefined,
        metaDescription: data.metaDescription ? String(data.metaDescription) : undefined,
        date: toDay(data.date, "date", slug),
        updated: data.updated ? toDay(data.updated, "updated", slug) : undefined,
        tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
        cover: data.cover
            ? { ...postImage(slug, String(data.cover)), alt: String(data.coverAlt ?? data.title) }
            : undefined,
        readingMinutes: Math.max(1, Math.round(content.split(/\s+/).filter(Boolean).length / 220)),
        content,
        draft: data.draft === true,
    };
}

/** Published articles, newest first. Drafts show only while running `npm run dev`. */
export function getPosts(): Post[] {
    if (!existsSync(BLOG_DIR)) return [];
    return readdirSync(BLOG_DIR, { withFileTypes: true })
        .filter((entry) => entry.isDirectory() && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(entry.name))
        .filter((entry) => existsSync(join(BLOG_DIR, entry.name, "post.md")))
        .map((entry) => readPost(entry.name))
        .filter((post) => !post.draft || process.env.NODE_ENV !== "production")
        .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

export function getPost(slug: string): Post | undefined {
    return getPosts().find((post) => post.slug === slug);
}

export function formatDate(day: string): string {
    return new Date(day).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}
