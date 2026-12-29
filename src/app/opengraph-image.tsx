import { ImageResponse } from "next/og";

export const alt = "Multikon Erindotama: kitchen equipment, installation, and maintenance";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Gambar pratinjau saat tautan dibagikan di WhatsApp, LinkedIn, dan lainnya. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "#4f7390",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", width: 72, height: 6, background: "#f4a261", borderRadius: 3 }} />
        <div style={{ display: "flex", marginTop: 32, fontSize: 84, fontWeight: 700, lineHeight: 1.1 }}>
          Multikon Erindotama
        </div>
        <div style={{ display: "flex", marginTop: 24, fontSize: 36, maxWidth: 900, lineHeight: 1.3 }}>
          Kitchen equipment, installation, and maintenance
        </div>
      </div>
    ),
    { ...size },
  );
}
