import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/work", "Work: AI, Web and Mobile Projects | Sabiq Sabry", "Personal AI, web and mobile projects, plus client websites and apps delivered through novusian.");

export default function WorkLayout({ children }: { children: React.ReactNode }) {
    return children;
}
