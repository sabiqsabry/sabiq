import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Sabiq Sabry, Forward Deployed Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
    const photo = await readFile(join(process.cwd(), "public/assets/sabiq-profile.png"), "base64");

    return new ImageResponse(
        (
            <div style={{ width: "100%", height: "100%", display: "flex", background: "#f5f5f5", padding: 40 }}>
                <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "space-between", background: "#ffffff", border: "2px solid #e5e5e5", borderRadius: 48, padding: 72 }}>
                    <div style={{ display: "flex", flexDirection: "column", color: "#171717" }}>
                        <div style={{ fontSize: 30, letterSpacing: 6 }}>SABIQSABRY</div>
                        <div style={{ display: "flex", flexDirection: "column", fontSize: 76, marginTop: 40, lineHeight: 1.1 }}>
                            <span>Forward Deployed</span>
                            <span>Engineer</span>
                        </div>
                        <div style={{ fontSize: 32, color: "#737373", marginTop: 32 }}>sabiq.dev</div>
                    </div>
                    <img src={`data:image/png;base64,${photo}`} width={300} height={300} alt="" style={{ borderRadius: 150, objectFit: "cover", objectPosition: "50% 30%", border: "2px solid #e5e5e5" }} />
                </div>
            </div>
        ),
        size,
    );
}
