import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name} · ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** A static frame for link previews: paper, dot grid, a cobalt selection. */
export default function OpenGraphImage() {
  const handle = {
    position: "absolute" as const,
    width: 14,
    height: 14,
    background: "#f4f1ea",
    border: "2px solid #2440ff",
  };
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        background: "#f4f1ea",
        backgroundImage: "radial-gradient(#cfc9bb 2px, transparent 2px)",
        backgroundSize: "36px 36px",
        color: "#141412",
        fontFamily: "Helvetica, Arial, sans-serif",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 72,
          top: 150,
          right: 72,
          bottom: 120,
          border: "2px solid #2440ff",
          display: "flex",
        }}
      >
        <div style={{ ...handle, left: -8, top: -8 }} />
        <div style={{ ...handle, right: -8, top: -8 }} />
        <div style={{ ...handle, left: -8, bottom: -8 }} />
        <div style={{ ...handle, right: -8, bottom: -8 }} />
        <div
          style={{
            position: "absolute",
            left: -2,
            top: -40,
            background: "#2440ff",
            color: "#f4f1ea",
            fontSize: 18,
            letterSpacing: 3,
            padding: "8px 14px",
            textTransform: "uppercase",
            display: "flex",
          }}
        >
          Hero · 1056 × 360
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: 104,
          top: 186,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            fontSize: 20,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#6e6a62",
            display: "flex",
          }}
        >
          {`${site.role} · ${site.location}`}
        </div>
        <div
          style={{
            fontSize: 132,
            lineHeight: 0.92,
            marginTop: 22,
            letterSpacing: -6,
            fontWeight: 700,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <span>{site.firstName}</span>
          <span style={{ paddingLeft: 90 }}>{site.lastName}</span>
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: 72,
          bottom: 60,
          fontSize: 20,
          color: "#6e6a62",
          display: "flex",
        }}
      >
        Founding Designer → Head of Product at Creatr · Lead UX at Stride · Forbes India
        30 Under 30
      </div>
    </div>,
    size,
  );
}
