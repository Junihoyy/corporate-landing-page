import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

/** Ikon tab browser: lingkaran biru dengan huruf E, sama dengan logo di footer. */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#4f7390",
          color: "#ffffff",
          fontSize: 20,
          fontWeight: 700,
          borderRadius: 16,
        }}
      >
        E
      </div>
    ),
    { ...size },
  );
}
