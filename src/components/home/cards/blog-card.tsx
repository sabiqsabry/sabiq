import { formatDate, getPosts } from "@/lib/blog"
import { ListCard } from "./list-card"

/** Three newest published articles. Server only, as it reads the posts from disk. */
export function BlogCard() {
    const rows = getPosts()
        .slice(0, 3)
        .map((post) => ({
            key: post.slug,
            href: `/blog/${post.slug}`,
            image: post.cover?.src,
            title: post.title,
            note: formatDate(post.date),
        }))
    if (!rows.length) return null

    return <ListCard title="From the blog" href="/blog" rows={rows} wideImages />
}
