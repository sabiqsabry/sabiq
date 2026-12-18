import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { products } from "@/components/products/products-data";

export default function sitemap(): MetadataRoute.Sitemap {
    const paths = [
        "",
        "/about",
        "/work",
        "/services",
        "/products",
        "/contact",
        ...products.filter((p) => p.privacyPolicy).map((p) => `/products/${p.id}/privacy`),
        "/tools/drive-or-ride",
        "/tools/mermaid-on-steroids",
    ];
    return paths.map((path) => ({ url: `${SITE_URL}${path}` }));
}
