import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { getPosts } from "@/lib/blog";
import { PostCard } from "@/components/blog/post-card";
import { Reveal } from "@/components/motion/reveal";
import { CtaSection } from "@/components/cta-section";

export function generateMetadata(): Metadata {
    return {
        ...pageMetadata("/blog", "Blog | Sabiq Sabry", "Notes by Sabiq Sabry on building AI systems, web platforms and apps: what worked, what did not, and what was learned."),
        // An empty blog is not worth listing in search results yet
        robots: getPosts().length ? undefined : { index: false, follow: true },
    };
}

export default function BlogPage() {
    const [latest, ...rest] = getPosts();

    return (
        <div className="max-w-7xl mx-auto px-6 pb-20">
            <div className="py-12 md:py-20 text-center max-w-4xl mx-auto space-y-4">
                <h1 className="text-3xl md:text-5xl font-bold text-neutral-900 dark:text-neutral-50">
                    Blog
                </h1>
                <p className="text-neutral-500 dark:text-neutral-400 text-lg">
                    Notes on building software - what worked, what didn&apos;t, and what I learned along the way.
                </p>
            </div>

            {latest ? (
                <div className="space-y-6">
                    <Reveal>
                        <PostCard post={latest} featured />
                    </Reveal>
                    {rest.length > 0 && (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {rest.map((post, i) => (
                                <Reveal key={post.slug} delay={(i % 3) * 60}>
                                    <PostCard post={post} />
                                </Reveal>
                            ))}
                        </div>
                    )}
                </div>
            ) : (
                <div className="rounded-2xl border border-dashed border-neutral-300 dark:border-neutral-700 px-6 py-16 text-center">
                    <p className="text-neutral-500 dark:text-neutral-400">The first article is on its way.</p>
                </div>
            )}

            <div className="mt-20">
                <CtaSection />
            </div>
        </div>
    );
}
