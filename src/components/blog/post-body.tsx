import Image from "next/image";
import Link from "next/link";
import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import { postImage } from "@/lib/blog";

const heading = "scroll-mt-28 font-bold tracking-tight text-neutral-900 dark:text-neutral-50";

/** The article text: Markdown dressed in the portfolio's typography */
export function PostBody({ slug, content }: { slug: string; content: string }) {
    const components: Components = {
        // The page title is the only h1, so a "#" inside an article becomes an h2
        h1: ({ id, children }) => <h2 id={id} className={`${heading} text-2xl md:text-3xl mt-14 mb-4`}>{children}</h2>,
        h2: ({ id, children }) => <h2 id={id} className={`${heading} text-2xl md:text-3xl mt-14 mb-4`}>{children}</h2>,
        h3: ({ id, children }) => <h3 id={id} className={`${heading} text-xl md:text-2xl mt-10 mb-3`}>{children}</h3>,
        h4: ({ id, children }) => <h4 id={id} className={`${heading} text-lg mt-8 mb-2`}>{children}</h4>,
        // An image on its own line is a figure, which may not sit inside a paragraph
        p: ({ node, children }) =>
            node?.children.length === 1 && node.children[0].type === "element" && node.children[0].tagName === "img"
                ? <>{children}</>
                : <p className="my-6">{children}</p>,
        a: ({ href = "", children }) => {
            const style = "font-medium text-neutral-900 dark:text-neutral-50 underline underline-offset-4 decoration-neutral-400 dark:decoration-neutral-600 hover:decoration-current";
            if (href.startsWith("/")) return <Link href={href} className={style}>{children}</Link>;
            if (href.startsWith("#")) return <a href={href} className={style}>{children}</a>;
            return <a href={href} target="_blank" rel="noopener noreferrer" className={style}>{children}</a>;
        },
        // ![description](photo.jpg "optional caption")
        img: ({ src, alt = "", title }) => {
            if (typeof src !== "string") return null;
            const local = !/^https?:\/\//.test(src);
            const image = local ? postImage(slug, decodeURIComponent(src)) : null;
            const style = "mx-auto max-w-full h-auto rounded-2xl border border-neutral-200 dark:border-neutral-800";
            return (
                <figure className="my-10">
                    {image ? (
                        <Image
                            {...image}
                            alt={alt}
                            unoptimized={/\.(svg|gif)$/i.test(image.src)}
                            sizes="(min-width: 768px) 720px, 100vw"
                            className={style}
                        />
                    ) : (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={src} alt={alt} loading="lazy" className={style} />
                    )}
                    {title && <figcaption className="mt-3 text-center text-sm text-neutral-500">{title}</figcaption>}
                </figure>
            );
        },
        ul: ({ className, children }) => <ul className={`my-6 space-y-2 pl-6 ${className?.includes("contains-task-list") ? "list-none" : "list-disc"} marker:text-neutral-400`}>{children}</ul>,
        ol: ({ start, children }) => <ol start={start} className="my-6 space-y-2 pl-6 list-decimal marker:text-neutral-400">{children}</ol>,
        blockquote: ({ children }) => <blockquote className="my-8 border-l-2 border-neutral-300 dark:border-neutral-700 pl-5 text-neutral-500 dark:text-neutral-400">{children}</blockquote>,
        pre: ({ children }) => (
            <pre className="my-8 overflow-x-auto rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 text-sm leading-6 [&>code]:bg-transparent [&>code]:p-0 [&>code]:text-[1em]">
                {children}
            </pre>
        ),
        code: ({ children }) => <code className="font-mono text-[0.875em] rounded-md bg-neutral-200/70 dark:bg-neutral-800 px-1.5 py-0.5">{children}</code>,
        table: ({ children }) => (
            <div className="my-8 overflow-x-auto rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900">
                <table className="w-full text-sm leading-6">{children}</table>
            </div>
        ),
        th: ({ style, children }) => <th style={style} className="border-b border-neutral-200 dark:border-neutral-800 px-4 py-3 text-left font-semibold text-neutral-900 dark:text-neutral-50">{children}</th>,
        td: ({ style, children }) => <td style={style} className="border-b border-neutral-100 dark:border-neutral-800 px-4 py-3 align-top">{children}</td>,
        hr: () => <hr className="my-12 border-neutral-200 dark:border-neutral-800" />,
    };

    return (
        <div className="text-base md:text-lg leading-8 text-neutral-700 dark:text-neutral-300 break-words [&>:first-child]:mt-0">
            <Markdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeSlug]} components={components}>
                {content}
            </Markdown>
        </div>
    );
}
