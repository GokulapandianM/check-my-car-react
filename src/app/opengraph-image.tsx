import { ImageResponse } from "next/og";

// The preview image shown when the site is shared on WhatsApp, Facebook,
// LinkedIn etc. (and used by Google in some results). Applies to every
// page that doesn't define its own.
export const alt = "Check My Car — Used Car Inspection & New Car PDI in Chennai";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#111827",
          color: "#fff",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", fontSize: 44, fontWeight: 800 }}>
          Check My Car
          <div style={{ width: 16, height: 16, borderRadius: 8, background: "#E8333A", marginLeft: 8, marginTop: 14 }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05 }}>Car Inspection</div>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, color: "#E8333A" }}>in Chennai</div>
          <div style={{ fontSize: 32, marginTop: 24, color: "#D1D5DB" }}>
            {/* The built-in image font has no ₹ glyph. */}
            Used car inspection from Rs. 2,000 · New car PDI from Rs. 2,500
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#9CA3AF" }}>
          At your location · Photo evidence · Instant PDF report · www.checkmycar.co.in
        </div>
      </div>
    ),
    size
  );
}
