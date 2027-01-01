import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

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
          borderRadius: "40px",
          background: "#0b0b0d",
          color: "#d4f84a",
          fontSize: 92,
          fontWeight: 800,
        }}
      >
        T
      </div>
    ),
    { ...size }
  );
}
