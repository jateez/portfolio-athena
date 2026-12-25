import { readFile } from "node:fs/promises";
import path from "node:path";

import { ImageResponse } from "next/og";

import { site } from "@/data/site";

export const OG_SIZE = { width: 1200, height: 630 } as const;
export const OG_CONTENT_TYPE = "image/png";

type OgCardOptions = {
  eyebrow: string;
  title: string;
  subtitle: string;
  pathLabel?: string;
};

let cachedAvatarDataUrl: Promise<string> | null = null;

function getAvatarDataUrl(): Promise<string> {
  if (!cachedAvatarDataUrl) {
    cachedAvatarDataUrl = readFile(path.join(process.cwd(), "public", "avatar.jpg")).then(
      (buf) => `data:image/jpeg;base64,${buf.toString("base64")}`,
    );
  }
  return cachedAvatarDataUrl;
}

export async function renderOgCard({ eyebrow, title, subtitle, pathLabel }: OgCardOptions) {
  const avatarSrc = await getAvatarDataUrl();
  const hostLabel = pathLabel
    ? `${site.url.replace(/^https?:\/\//, "")}${pathLabel}`
    : site.url.replace(/^https?:\/\//, "");

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#faf8f5",
        backgroundImage: "radial-gradient(rgba(24, 24, 27, 0.12) 1.5px, transparent 1.5px)",
        backgroundSize: "28px 28px",
        padding: "48px",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          backgroundColor: "#ffffff",
          border: "4px solid #18181b",
          borderRadius: "24px",
          boxShadow: "12px 12px 0 0 #2563eb",
          padding: "56px 60px",
          gap: "48px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            flex: 1,
            height: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                backgroundColor: "#18181b",
                color: "#faf8f5",
                padding: "8px 18px",
                borderRadius: "10px",
                fontSize: "24px",
                fontWeight: 800,
                letterSpacing: "-0.02em",
              }}
            >
              {site.handle}
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                backgroundColor: "#f3f1ec",
                border: "2px solid #18181b",
                borderRadius: "10px",
                padding: "7px 14px",
                fontSize: "18px",
                fontWeight: 700,
                color: "#18181b",
              }}
            >
              <div
                style={{
                  width: "10px",
                  height: "10px",
                  borderRadius: "3px",
                  backgroundColor: "#2563eb",
                }}
              />
              <span>{eyebrow}</span>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div
              style={{
                display: "flex",
                fontSize: "58px",
                fontWeight: 800,
                lineHeight: 1.08,
                letterSpacing: "-0.03em",
                color: "#111113",
              }}
            >
              {title}
            </div>
            <div
              style={{
                display: "flex",
                fontSize: "25px",
                lineHeight: 1.4,
                color: "#52525b",
                maxWidth: "600px",
              }}
            >
              {subtitle}
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                backgroundColor: "#2563eb",
                color: "#ffffff",
                border: "2px solid #18181b",
                borderRadius: "10px",
                padding: "8px 18px",
                fontSize: "20px",
                fontWeight: 700,
                boxShadow: "4px 4px 0 0 #18181b",
              }}
            >
              {hostLabel}
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            width: "320px",
            height: "320px",
            flexShrink: 0,
            borderRadius: "28px",
            border: "4px solid #18181b",
            boxShadow: "8px 8px 0 0 #18181b",
            overflow: "hidden",
            backgroundColor: "#faf8f5",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={avatarSrc}
            alt={site.name}
            width={320}
            height={320}
            style={{ width: "320px", height: "320px", objectFit: "cover" }}
          />
        </div>
      </div>
    </div>,
    OG_SIZE,
  );
}
