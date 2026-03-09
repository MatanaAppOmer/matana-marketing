import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "MATANA — Employee Experience Platform for HR Teams";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
          background: "#0f0a1e",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* ── Background glow blobs ── */}
        <div
          style={{
            position: "absolute",
            top: -180,
            right: -100,
            width: 700,
            height: 700,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(124,58,237,0.45) 0%, rgba(124,58,237,0) 70%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -200,
            left: -100,
            width: 600,
            height: 600,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(37,99,235,0.35) 0%, rgba(37,99,235,0) 70%)",
          }}
        />
        {/* Subtle centre glow */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 800,
            height: 400,
            borderRadius: "50%",
            background:
              "radial-gradient(ellipse, rgba(109,40,217,0.18) 0%, rgba(0,0,0,0) 70%)",
          }}
        />

        {/* ── Thin top accent line ── */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 3,
            background: "linear-gradient(90deg, #7c3aed 0%, #2563eb 100%)",
          }}
        />

        {/* ── Main content — left-aligned, vertically centred ── */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "0 100px",
            flex: 1,
          }}
        >
          {/* Logo row */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              marginBottom: 48,
            }}
          >
            {/* Icon */}
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 12,
                background: "linear-gradient(135deg, #7c3aed 0%, #2563eb 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 0 20px rgba(124,58,237,0.5)",
              }}
            >
              {/* M letterform */}
              <div
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.95)",
                }}
              />
            </div>
            <span
              style={{
                fontSize: 28,
                fontWeight: 800,
                color: "white",
                letterSpacing: "-0.5px",
              }}
            >
              MATANA
            </span>
          </div>

          {/* Badge */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 24,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 7,
                background: "rgba(124,58,237,0.2)",
                border: "1px solid rgba(124,58,237,0.5)",
                borderRadius: 99,
                padding: "6px 16px",
              }}
            >
              <div
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: "#a78bfa",
                }}
              />
              <span
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  color: "#c4b5fd",
                  letterSpacing: "0.5px",
                }}
              >
                Employee Experience Platform
              </span>
            </div>
          </div>

          {/* Headline */}
          <div
            style={{
              fontSize: 62,
              fontWeight: 800,
              color: "white",
              lineHeight: 1.08,
              letterSpacing: "-2px",
              marginBottom: 24,
              maxWidth: 780,
            }}
          >
            HR teams manage.
            <br />
            <span
              style={{
                background: "linear-gradient(90deg, #a78bfa 0%, #60a5fa 100%)",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              Employees love it.
            </span>
          </div>

          {/* Supporting line */}
          <div
            style={{
              fontSize: 22,
              color: "rgba(255,255,255,0.55)",
              lineHeight: 1.5,
              maxWidth: 620,
              marginBottom: 56,
            }}
          >
            Gifts, perks, events, and employee engagement in one platform.
          </div>

          {/* Bottom row — domain + feature pills */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            {/* Domain pill */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 7,
                background: "rgba(255,255,255,0.07)",
                border: "1px solid rgba(255,255,255,0.15)",
                borderRadius: 99,
                padding: "8px 18px",
              }}
            >
              <div
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  background: "#34d399",
                }}
              />
              <span
                style={{
                  fontSize: 15,
                  color: "rgba(255,255,255,0.7)",
                  fontWeight: 500,
                }}
              >
                matana-il.com
              </span>
            </div>

            {/* Feature chips */}
            {["Gifts & Perks", "Events", "Employee Wallet"].map((label) => (
              <div
                key={label}
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 99,
                  padding: "8px 16px",
                  fontSize: 14,
                  color: "rgba(255,255,255,0.5)",
                  fontWeight: 500,
                }}
              >
                {label}
              </div>
            ))}
          </div>
        </div>

        {/* ── Right decorative panel ── */}
        <div
          style={{
            width: 320,
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            gap: 16,
            padding: "60px 40px",
            borderLeft: "1px solid rgba(255,255,255,0.06)",
            flexShrink: 0,
          }}
        >
          {/* Stat cards */}
          {[
            { value: "92%", label: "Engagement rate" },
            { value: "5×", label: "Faster HR workflows" },
            { value: "1", label: "Unified platform" },
          ].map((stat) => (
            <div
              key={stat.label}
              style={{
                width: "100%",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.09)",
                borderRadius: 16,
                padding: "20px 24px",
                display: "flex",
                flexDirection: "column",
                gap: 4,
              }}
            >
              <span
                style={{
                  fontSize: 34,
                  fontWeight: 800,
                  color: "white",
                  letterSpacing: "-1px",
                  lineHeight: 1,
                }}
              >
                {stat.value}
              </span>
              <span
                style={{
                  fontSize: 13,
                  color: "rgba(255,255,255,0.45)",
                  fontWeight: 500,
                }}
              >
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
