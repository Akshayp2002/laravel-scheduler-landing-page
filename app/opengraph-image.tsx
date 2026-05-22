import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Scheduler — Real-time Laravel Task Monitoring";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          background: "#0b0d14",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "80px 100px",
          fontFamily: "sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Background glow */}
        <div
          style={{
            position: "absolute",
            top: -100,
            left: "50%",
            width: 800,
            height: 600,
            background:
              "radial-gradient(ellipse, rgba(109,40,217,0.25) 0%, transparent 65%)",
            filter: "blur(80px)",
            transform: "translateX(-50%)",
          }}
        />

        {/* Logo row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            marginBottom: 48,
          }}
        >
          <div
            style={{
              width: 48,
              height: 48,
              background: "linear-gradient(135deg, #7c3aed, #a855f7)",
              borderRadius: 11,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              stroke-width="2.5"
            >
              <polyline points="4 17 10 11 4 5" />
              <line x1="12" y1="19" x2="20" y2="19" />
            </svg>
          </div>
          <span
            style={{
              fontSize: 26,
              fontWeight: 700,
              color: "#e2e8f0",
              letterSpacing: "-0.02em",
            }}
          >
            Scheduler
          </span>
          <span
            style={{
              fontSize: 12,
              fontWeight: 700,
              color: "#c084fc",
              background: "rgba(168,85,247,0.14)",
              border: "1px solid rgba(168,85,247,0.32)",
              padding: "4px 10px",
              borderRadius: 99,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            BETA
          </span>
        </div>

        {/* Main heading */}
        <div
          style={{
            fontSize: 72,
            fontWeight: 800,
            lineHeight: 1.0,
            letterSpacing: "-0.04em",
            marginBottom: 28,
          }}
        >
          <span style={{ color: "#f8fafc" }}>Your tasks,</span>
          <br />
          <span style={{ color: "#2d3348" }}>on time.</span>
        </div>

        {/* Description */}
        <div
          style={{
            fontSize: 22,
            color: "#64748b",
            lineHeight: 1.6,
            maxWidth: 680,
            marginBottom: 48,
          }}
        >
          Real-time dashboard for Laravel&apos;s task scheduler. Monitor every
          Artisan command, trigger tasks on demand, and watch echo output stream
          live.
        </div>

        {/* Bottom badge row */}
        <div style={{ display: "flex", gap: 12 }}>
          {["Artisan Commands", "Live Echo Output", "Manual Run", "Open Source"].map(
            (label) => (
              <div
                key={label}
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  color: "#94a3b8",
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.09)",
                  padding: "8px 16px",
                  borderRadius: 8,
                }}
              >
                {label}
              </div>
            )
          )}
        </div>

        {/* GitHub URL */}
        <div
          style={{
            position: "absolute",
            bottom: 48,
            right: 100,
            fontSize: 16,
            color: "#475569",
          }}
        >
          github.com/Akshayp2002/scheduler-list-laravel
        </div>
      </div>
    ),
    { ...size }
  );
}
