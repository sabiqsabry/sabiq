import { products } from "@/components/products/products-data"
import { ListCard } from "./list-card"

export function ProductsCard() {
    const rows = products
        .filter((p) => p.id === "buddi" || p.id === "blankr")
        .map((p) => ({ key: p.id, href: "/products", image: p.icon, title: p.name, note: p.tagline }))

    return <ListCard title="Apps I've built" href="/products" rows={rows} />
}
