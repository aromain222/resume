import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

// "AR" monogram in the site's stage and purple colors.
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
          background: "#161320",
          color: "#b49ae0",
          fontSize: 28,
          fontWeight: 800,
          letterSpacing: -1,
          fontFamily: "sans-serif",
          borderRadius: 10,
        }}
      >
        AR
      </div>
    ),
    size,
  );
}
