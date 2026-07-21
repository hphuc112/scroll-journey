import { ImageResponse } from "next/og";

export const alt = "Scroll Journey — an abstract scroll-driven visual piece";
export const size = { width: 1200, height: 630 };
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
          alignItems: "center",
          justifyContent: "center",
          background: "radial-gradient(120% 120% at 50% 40%, hsl(280 90% 55%) 0%, hsl(260 70% 18%) 45%, #0a0a0c 100%)",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            width: 80,
            height: 80,
            borderRadius: "50%",
            background: "radial-gradient(circle, hsl(280 100% 95%) 0%, hsl(280 90% 70%) 40%, transparent 70%)",
            boxShadow: "0 0 80px 30px hsl(280 90% 60% / 0.5)",
            marginBottom: 48,
          }}
        />
        <div
          style={{
            fontSize: 72,
            fontWeight: 600,
            color: "#e9e7e2",
            letterSpacing: "-0.03em",
          }}
        >
          Scroll Journey
        </div>
        <div
          style={{
            fontSize: 24,
            color: "rgba(233, 231, 226, 0.6)",
            marginTop: 16,
          }}
        >
          Color · Shape · Typography
        </div>
      </div>
    ),
    { ...size },
  );
}
