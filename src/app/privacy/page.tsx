import { pageMetadata } from "@/lib/seo";
import { CONTACT } from "@/lib/contact";

export const metadata = pageMetadata(
    "/privacy",
    "Privacy | Sabiq Sabry",
    "What sabiq.dev collects when you visit or send a message, and who handles it.",
);

const sections = [
    {
        title: "Messages you send",
        body: "The contact form sends your name, email address and message to me through FormSubmit (formsubmit.co), which delivers it to my inbox. I use it only to reply to you. If you message me on WhatsApp, email or phone instead, those services handle it under their own policies.",
    },
    {
        title: "Visit statistics",
        body: "I use Vercel Web Analytics to see which pages are visited. It does not use cookies. Vercel also hosts the site and processes technical details, such as your IP address, to deliver and protect it.",
    },
    {
        title: "Saved in your browser",
        body: "Your light or dark theme choice is stored in your browser, not sent to me.",
    },
    {
        title: "Other services",
        body: "The home page loads a Buy Me a Coffee button from buymeacoffee.com. The tools under /tools may save your work in your browser and contact outside services to function; Drive or Ride?, for example, sends the places you enter to map services. Those services have their own privacy policies.",
    },
    {
        title: "Your choices",
        body: "I do not sell your information. To see or delete a message you sent me, write to the address below.",
    },
];

export default function PrivacyPage() {
    return (
        <div className="max-w-3xl mx-auto px-6 py-12 md:py-20">
            <h1 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-neutral-50">Privacy</h1>
            <p className="mt-2 text-sm text-neutral-500">Last updated 28 December 2026</p>
            <div className="mt-12 space-y-10 leading-relaxed text-neutral-600 dark:text-neutral-400">
                {sections.map((s) => (
                    <section key={s.title} className="space-y-3">
                        <h2 className="text-xl font-bold text-neutral-900 dark:text-neutral-50">{s.title}</h2>
                        <p>{s.body}</p>
                    </section>
                ))}
                <p>
                    Questions:{" "}
                    <a href={`mailto:${CONTACT.email}`} className="underline">{CONTACT.email}</a>
                </p>
            </div>
        </div>
    );
}
