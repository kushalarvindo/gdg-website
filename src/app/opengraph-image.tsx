import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "GDG on Campus · RV College of Engineering";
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
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#0D111A",
          backgroundImage:
            "radial-gradient(rgba(168, 199, 250, 0.14) 1.5px, transparent 1.5px)",
          backgroundSize: "28px 28px",
          color: "#E8EDF5",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Row: 4-dot badge + RVCE pill */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "12px 22px",
              borderRadius: "999px",
              backgroundColor: "rgba(26, 33, 48, 0.88)",
              border: "1px solid rgba(142, 149, 166, 0.28)",
            }}
          >
            <span
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "999px",
                backgroundColor: "#4285F4",
              }}
            />
            <span
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "999px",
                backgroundColor: "#EA4335",
              }}
            />
            <span
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "999px",
                backgroundColor: "#FBBC04",
              }}
            />
            <span
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "999px",
                backgroundColor: "#34A853",
              }}
            />
            <span
              style={{
                marginLeft: "8px",
                fontSize: "20px",
                fontWeight: 700,
                letterSpacing: "0.04em",
                color: "#E8EDF5",
              }}
            >
              GDG on Campus · RVCE
            </span>
          </div>

          <div
            style={{
              fontSize: "18px",
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#A8C7FA",
            }}
          >
            BENGALURU · 2026
          </div>
        </div>

        {/* Center Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "78px",
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.04em",
            }}
          >
            <span>Build Together.</span>
            <span style={{ color: "#A8C7FA" }}>Ship on Campus.</span>
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "#C4CDD9",
              maxWidth: "820px",
              lineHeight: 1.4,
            }}
          >
            Student-run developer community at RV College of Engineering —
            workshops, study jams, hackathons, and open-source nights.
          </div>
        </div>

        {/* Bottom 4-Track Spectrum Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(142, 149, 166, 0.25)",
            paddingTop: "24px",
            fontSize: "18px",
            fontWeight: 700,
            color: "#9AA5B8",
          }}
        >
          <span>Cloud · Web &amp; UI · AI &amp; ML · Android</span>
          <span style={{ color: "#E8EDF5" }}>gdg-rvce</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
