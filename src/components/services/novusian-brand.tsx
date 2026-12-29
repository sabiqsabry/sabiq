import Image from "next/image";

/** Small pill saying client work is delivered under novusian */
export function NovusianBrand() {
    return (
        <p className="inline-flex items-center gap-2.5 rounded-full border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 py-1.5 pl-1.5 pr-4 text-sm text-neutral-500 dark:text-neutral-400">
            <Image src="/projects/novusian-logo.png" alt="" width={28} height={28} className="h-7 w-7 shrink-0 rounded-full object-cover" />
            <span>
                Delivered under <span className="font-semibold text-neutral-900 dark:text-neutral-50">novusian</span>
            </span>
        </p>
    );
}
