"use client"

import { useState } from "react"
import { Check, Link2 } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CopyLink() {
    const [copied, setCopied] = useState(false)

    const copy = () => {
        navigator.clipboard?.writeText(window.location.href.split("#")[0]).then(() => {
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        })
    }

    return (
        <Button variant="outline" size="sm" className="rounded-full" onClick={copy}>
            {copied ? <Check className="h-4 w-4 mr-2" /> : <Link2 className="h-4 w-4 mr-2" />}
            {copied ? "Link copied" : "Copy link"}
        </Button>
    )
}
