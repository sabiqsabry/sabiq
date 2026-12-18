import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { formatDate, getPost, getPosts, type Post } from "@/lib/blog";
import { pageMetadata, SITE_URL } from "@/lib/seo";
import { PostBody } from "@/components/blog/post-body";
import { PostMeta, PostTags } from "@/components/blog/post-meta";
import { CopyLink } from "@/components/blog/copy-link";
import { CtaSection } from "@/components/cta-section";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
    return getPosts().map(({ slug }) => ({ slug }));
}

/** The picture shown when the article is shared: its cover, or a title card */
function shareImage(post: Post) {
    return post.cover
        ? { url: post.cover.src, width: post.cover.width, height: post.cover.height, alt: post.cover.alt }
        : { url: `/blog/${post.slug}/card`, width: 1200, height: 630, alt: post.title };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const post = getPost((await params).slug);
    if (!post) return {};
    const description = post.metaDescription ?? post.description;
    const base = pageMetadata(`/blog/${post.slug}`, `${post.seoTitle ?? post.title} | Sabiq Sabry`, description);
    const image = shareImage(post);
    return {
        ...base,
        authors: [{ name: "Sabiq Sabry", url: SITE_URL }],
        openGraph: {
            ...base.openGraph,
            title: post.title,
            type: "article",
            publishedTime: post.date,
            modifiedTime: post.updated ?? post.date,
            authors: [SITE_URL],
            tags: post.tags,
            images: [image],
        },
        twitter: { card: "summary_large_image", title: post.title, description, images: [image] },
    };
}

export default async function BlogPostPage({ params }: Props) {
    const { slug } = await params;
    const posts = getPosts();
    const index = posts.findIndex((p) => p.slug === slug);
    const post = posts[index];
    if (!post) notFound();

    // The list is newest first
    const newer = posts[index - 1];
    const older = posts[index + 1];
    const url = `${SITE_URL}/blog/${post.slug}`;
    const author = { "@type": "Person", name: "Sabiq Sabry", url: SITE_URL };
    const structuredData = [
        {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.description,
            datePublished: post.date,
            dateModified: post.updated ?? post.date,
            image: `${SITE_URL}${shareImage(post).url}`,
            url,
            mainEntityOfPage: url,
            keywords: post.tags.join(", ") || undefined,
            author,
            publisher: author,
        },
        {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
                { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
                { "@type": "ListItem", position: 3, name: post.title, item: url },
            ],
        },
    ];

    return (
        <div className="max-w-7xl mx-auto px-6 pb-20">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
            />

            <article className="pt-6 md:pt-12">
                <header className="max-w-3xl mx-auto space-y-5">
                    <Link
                        href="/blog"
                        className="inline-flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-50 transition-colors"
                    >
                        <ArrowLeft className="h-4 w-4" /> All articles
                    </Link>
                    <PostTags tags={post.tags} />
                    <h1 className="text-3xl md:text-5xl font-bold tracking-tight leading-tight text-neutral-900 dark:text-neutral-50">
                        {post.title}
                    </h1>
                    <p className="text-lg md:text-xl leading-relaxed text-neutral-500 dark:text-neutral-400">
                        {post.description}
                    </p>
                    <div className="flex flex-wrap items-center justify-between gap-4 border-y border-neutral-200 dark:border-neutral-800 py-4">
                        <div className="space-y-1">
                            <p className="text-sm font-medium text-neutral-900 dark:text-neutral-50">Sabiq Sabry</p>
                            <PostMeta post={post} />
                            {post.updated && post.updated !== post.date && (
                                <p className="text-xs text-neutral-500">Updated {formatDate(post.updated)}</p>
                            )}
                        </div>
                        <CopyLink />
                    </div>
                </header>

                {post.cover && (
                    <div className="max-w-4xl mx-auto mt-10">
                        <Image
                            src={post.cover.src}
                            alt={post.cover.alt}
                            width={post.cover.width}
                            height={post.cover.height}
                            preload
                            unoptimized={/\.(svg|gif)$/i.test(post.cover.src)}
                            sizes="(min-width: 960px) 896px, 100vw"
                            className="w-full h-auto rounded-2xl border border-neutral-200 dark:border-neutral-800"
                        />
                    </div>
                )}

                <div className="max-w-3xl mx-auto mt-10 md:mt-14">
                    <PostBody slug={post.slug} content={post.content} />
                </div>
            </article>

            {(newer || older) && (
                <nav aria-label="More articles" className="max-w-3xl mx-auto mt-16 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                        { label: "Older", post: older },
                        { label: "Newer", post: newer },
                    ].map(({ label, post: other }) =>
                        other ? (
                            <Link
                                key={label}
                                href={`/blog/${other.slug}`}
                                className={`hover-lift rounded-2xl p-5 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 ${label === "Newer" ? "sm:col-start-2 sm:text-right" : ""}`}
                            >
                                <span className="block text-xs font-semibold uppercase tracking-widest text-neutral-500">{label}</span>
                                <span className="mt-2 block font-bold text-neutral-900 dark:text-neutral-50">{other.title}</span>
                            </Link>
                        ) : null,
                    )}
                </nav>
            )}

            <div className="mt-20">
                <CtaSection />
            </div>
        </div>
    );
}
