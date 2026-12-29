import { Reveal } from "@/components/motion/reveal"
import { FeaturedProjectsCard } from "./cards/featured-projects-card"
import { LocationCard } from "./cards/location-card"
import { SocialsCard } from "./cards/socials-card"
import { CalendarCard } from "./cards/calendar-card"
import { AboutCard } from "./cards/about-card"
import { AwardsCard } from "./cards/awards-badge"
import { ProductsCard } from "./cards/products-card"
import { BlogCard } from "./cards/blog-card"

export function BentoGrid() {
    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[minmax(180px,auto)]">

            {/* Row 1 & 2 Left - Featured Projects (Large) */}
            <Reveal className="col-span-2 md:col-span-2 row-span-2" delay={0}>
                <FeaturedProjectsCard />
            </Reveal>

            {/* Row 1 & 2 Right - Location (Medium/Large) */}
            <Reveal className="col-span-2 md:col-span-2 row-span-2" delay={60}>
                <LocationCard />
            </Reveal>

            {/* Row 3 - Four Small Cards */}
            <Reveal className="col-span-1 md:col-span-1 row-span-1" delay={0}>
                <SocialsCard />
            </Reveal>

            <Reveal className="col-span-1 md:col-span-1 row-span-1" delay={60}>
                <CalendarCard />
            </Reveal>

            <Reveal className="col-span-1 md:col-span-1 row-span-1" delay={120}>
                <AboutCard />
            </Reveal>

            <Reveal className="col-span-1 md:col-span-1 row-span-1" delay={180}>
                <AwardsCard />
            </Reveal>

            {/* Row 4 - Products and Blog */}
            <Reveal className="col-span-2 md:col-span-2" delay={0}>
                <ProductsCard />
            </Reveal>

            <Reveal className="col-span-2 md:col-span-2" delay={60}>
                <BlogCard />
            </Reveal>

        </div>
    )
}
