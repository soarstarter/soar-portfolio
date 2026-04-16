import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const alt = `${siteConfig.title} Open Graph Image`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        padding: "56px",
        background:
          "linear-gradient(135deg, #fafaf9 0%, #f5f5f4 45%, #e7e5e4 100%)",
        color: "#171717",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          border: "1px solid rgba(23,23,23,0.12)",
          borderRadius: "36px",
          padding: "44px",
          background: "rgba(255,255,255,0.72)",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 24,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "#525252",
          }}
        >
          Full Stack Web Developer
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              display: "flex",
              fontSize: 72,
              fontWeight: 700,
            }}
          >
            Leo
          </div>
          <div
            style={{
              display: "flex",
              maxWidth: "860px",
              fontSize: 28,
              lineHeight: 1.35,
              color: "#404040",
            }}
          >
            Building modern web applications and SaaS templates from Los
            Angeles.
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 24,
            color: "#525252",
          }}
        >
          <div style={{ display: "flex" }}>Portfolio</div>
          <div style={{ display: "flex" }}>{siteConfig.url}</div>
        </div>
      </div>
    </div>,
    size,
  );
}
