import { ImageResponse } from "next/og";

export const dynamic = "force-static";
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
          background: "linear-gradient(135deg, #fff6f8 0%, #fff0f3 50%, #fbcfe0 100%)",
          color: "#5d3a45",
          padding: "56px",
          fontFamily: "Outfit, Figtree, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: 34,
            fontWeight: 700,
          }}
        >
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "#e06c88",
              color: "#fff",
              fontSize: 24,
            }}
          >
            S
          </div>
          SereneMind CBT
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.05, maxWidth: "1020px" }}>
            CBT for women. Space for you.
          </div>
          <div style={{ fontSize: 30, color: "#6c4c58", maxWidth: "980px", lineHeight: 1.35 }}>
            Anxiety check-ins, mood tracking and cycle-aware reflections.
            No account needed. Your entries stay on your device.
          </div>
        </div>

        <div style={{ fontSize: 24, color: "#8e6e79" }}>serenemindcbt.com</div>
      </div>
    ),
    { ...size }
  );
}
