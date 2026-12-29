import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { getPosts } from "@/lib/blog";
import { products } from "@/components/products/products-data";

export default function sitemap(): MetadataRoute.Sitemap {
    const paths = [
        "",
        "/about",
        "/work",
        "/services",
        "/products",
        "/contact",
        "/privacy",
        ...products.filter((p) => p.privacyPolicy).map((p) => `/products/${p.id}/privacy`),
        "/tools/drive-or-ride",
        "/tools/mermaid-on-steroids",
    ];
    const posts = getPosts();
    const blog = posts.length
        ? [
              { url: `${SITE_URL}/blog` },
              ...posts.map((post) => ({ url: `${SITE_URL}/blog/${post.slug}`, lastModified: post.updated ?? post.date })),
          ]
        : [];
    return [...paths.map((path) => ({ url: `${SITE_URL}${path}` })), ...blog];
}
