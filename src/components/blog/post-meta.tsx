import { formatDate, type Post } from "@/lib/blog";

export function PostMeta({ post, className = "" }: { post: Post; className?: string }) {
    return (
        <p className={`text-xs text-neutral-500 dark:text-neutral-400 ${className}`}>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span aria-hidden="true"> · </span>
            {post.readingMinutes} min read
        </p>
    );
}

export function PostTags({ tags }: { tags: string[] }) {
    if (tags.length === 0) return null;
    return (
        <p className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
            {tags.join(" · ")}
        </p>
    );
}
