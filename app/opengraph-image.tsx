import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "MATANA — Employee Experience Platform";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Auto-generated Open Graph image for MATANA.
 * Served by Next.js at /opengraph-image (picked up automatically by the
 * App Router for OG meta tags).  Replace this file with a static design
 * once brand assets are finalised.
 */
export default function Image() {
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
          background: "linear-gradient(135deg, #6d28d9 0%, #7c3aed 40%, #2563eb 100%)",
          fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
          position: "relative",
        }}
      >
        {/* Subtle decorative circles */}
        <div
          style={{
            position: "absolute",
            top: -120,
            right: -120,
            width: 480,
            height: 480,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.06)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -80,
            left: -80,
            width: 360,
            height: 360,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.05)",
          }}
        />

        {/* Logo row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            marginBottom: 32,
          }}
        >
          {/* Icon square */}
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 16,
              background: "rgba(255,255,255,0.18)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "1.5px solid rgba(255,255,255,0.3)",
            }}
          >
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: "50%",
                background: "white",
                opacity: 0.9,
              }}
            />
          </div>

          {/* Wordmark */}
          <span
            style={{
              fontSize: 52,
              fontWeight: 800,
              color: "white",
              letterSpacing: "-1.5px",
            }}
          >
            MATANA
          </span>
        </div>

        {/* Headline */}
        <div
          style={{
            fontSize: 36,
            fontWeight: 600,
            color: "rgba(255,255,255,0.90)",
            letterSpacing: "-0.5px",
            marginBottom: 16,
            textAlign: "center",
            maxWidth: 760,
          }}
        >
          Employee Experience Platform
        </div>

        {/* Subline */}
        <div
          style={{
            fontSize: 22,
            color: "rgba(255,255,255,0.60)",
            textAlign: "center",
            maxWidth: 640,
            lineHeight: 1.5,
          }}
        >
          Managed by HR teams. Loved by every employee.
        </div>

        {/* Bottom pill */}
        <div
          style={{
            position: "absolute",
            bottom: 44,
            display: "flex",
            alignItems: "center",
            gap: 8,
            background: "rgba(255,255,255,0.14)",
            border: "1px solid rgba(255,255,255,0.25)",
            borderRadius: 99,
            padding: "10px 22px",
          }}
        >
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: "#34d399",
            }}
          />
          <span style={{ fontSize: 16, color: "rgba(255,255,255,0.85)", fontWeight: 500 }}>
            matana-il.com
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
