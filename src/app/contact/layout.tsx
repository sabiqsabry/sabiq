import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/contact", "Contact | Sabiq Sabry", "Get in touch with Sabiq Sabry about AI, web and mobile projects, or hybrid and remote roles.");

export default function ContactLayout({ children }: { children: React.ReactNode }) {
    return children;
}
