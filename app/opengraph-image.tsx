import { ImageResponse } from "next/og";

export const alt = "PACS-Ready — Paddy & Wheat Harvest Helper for Bihar";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#faf8f5",
          padding: "64px",
          border: "16px solid #14532d",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "9999px",
              backgroundColor: "#14532d",
              border: "8px solid #d97706",
            }}
          />
          <span
            style={{
              fontSize: "34px",
              fontWeight: 700,
              color: "#14532d",
            }}
          >
            PACS-Ready
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "58px",
              fontWeight: 800,
              color: "#0f172a",
              lineHeight: 1.15,
            }}
          >
            Should you dry your grain, go to PACS now, or sell locally?
          </div>
          <div
            style={{
              fontSize: "30px",
              color: "#334155",
              lineHeight: 1.4,
            }}
          >
            Simple, offline-friendly harvest helper for paddy and wheat farmers in Bihar.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "3px solid #cbd5e1",
            paddingTop: "24px",
            fontSize: "24px",
            color: "#14532d",
            fontWeight: 600,
          }}
        >
          <span>Works in all 38 Bihar districts</span>
          <span>Estimate only • Free & Private</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
