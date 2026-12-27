import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#cfdce3",
          padding: 64,
          color: "#0b1220",
        }}
      >
        <div style={{ fontSize: 28, fontWeight: 700 }}>PLOTINNAVIMUMBAI</div>
        <div style={{ fontSize: 62, fontWeight: 600, maxWidth: 950, letterSpacing: -1 }}>
          Your own land in Navi Mumbai — with confidence.
        </div>
        <div style={{ fontSize: 22 }}>Ulwe · Kharghar · Panvel · Taloja · Dronagiri</div>
      </div>
    ),
    size,
  );
}
