import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Post } from "@/lib/blog";
import { PostMeta, PostTags } from "./post-meta";

/** One article on the blog page. `featured` is the wide card for the newest one. */
export function PostCard({ post, featured = false }: { post: Post; featured?: boolean }) {
    const wide = featured && post.cover;
    return (
        <Link
            href={`/blog/${post.slug}`}
            className={`group hover-lift h-full overflow-hidden rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-neutral-300 dark:hover:border-neutral-700 ${wide ? "grid grid-cols-1 lg:grid-cols-12" : "flex flex-col"}`}
        >
            {post.cover && (
                <div className={`relative aspect-[16/10] bg-neutral-100 dark:bg-neutral-950 ${wide ? "lg:col-span-7" : ""}`}>
                    <Image
                        src={post.cover.src}
                        alt={post.cover.alt}
                        fill
                        preload={featured}
                        unoptimized={/\.(svg|gif)$/i.test(post.cover.src)}
                        sizes={wide ? "(min-width: 1024px) 720px, 100vw" : "(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"}
                        className="object-cover"
                    />
                </div>
            )}
            <div className={`flex flex-col gap-3 flex-grow p-6 ${featured ? "sm:p-8 md:p-10 justify-center" : ""} ${wide ? "lg:col-span-5" : ""}`}>
                <PostTags tags={post.tags} />
                <h2 className={`font-bold leading-tight text-neutral-900 dark:text-neutral-50 ${featured ? "text-2xl md:text-3xl" : "text-xl"}`}>
                    {post.title}
                </h2>
                <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 line-clamp-3">
                    {post.description}
                </p>
                <div className={`flex items-center justify-between gap-4 pt-2 ${featured ? "" : "mt-auto"}`}>
                    <PostMeta post={post} />
                    <ArrowRight className="h-4 w-4 shrink-0 text-neutral-400 transition-transform group-hover:translate-x-1" />
                </div>
            </div>
        </Link>
    );
}
