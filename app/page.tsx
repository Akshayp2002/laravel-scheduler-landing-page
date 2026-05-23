"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

// --- GitHub Icon ---
function GitHubIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

// --- Terminal Preview ---
function TerminalPreview() {
  const lines = [
    { delay: 0,    color: "#64748b", text: "$ php artisan app:daily-sales-report" },
    { delay: 300,  color: "#a855f7", text: "  Running scheduled command..." },
    { delay: 700,  color: "#22c55e", text: "  ✔ Fetching orders from SP API..." },
    { delay: 1100, color: "#22c55e", text: "  ✔ Processing 1,482 records" },
    { delay: 1500, color: "#3b82f6", text: "  → Saving to database..." },
    { delay: 1900, color: "#22c55e", text: "  ✔ Done! 1,482 rows inserted." },
    { delay: 2300, color: "#f59e0b", text: "  ℹ  Execution time: 3.24s" },
  ];

  const [visible, setVisible] = useState<number>(0);

  useEffect(() => {
    setVisible(0);
    const timers = lines.map((l, i) =>
      setTimeout(() => setVisible((v) => Math.max(v, i + 1)), l.delay + 400)
    );
    const reset = setTimeout(() => setVisible(0), 4500);
    return () => { timers.forEach(clearTimeout); clearTimeout(reset); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const loop = setInterval(() => {
      setVisible(0);
      lines.forEach((l, i) => {
        setTimeout(() => setVisible((v) => Math.max(v, i + 1)), l.delay + 400);
      });
    }, 5500);
    return () => clearInterval(loop);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="terminal-box">
      <div className="terminal-header">
        <div className="terminal-dot" style={{ background: "#ef4444" }} />
        <div className="terminal-dot" style={{ background: "#f59e0b" }} />
        <div className="terminal-dot" style={{ background: "#22c55e" }} />
        <span className="terminal-title">scheduler — bash</span>
      </div>
      <div className="terminal-body">
        {lines.map((l, i) => (
          <div
            key={i}
            className="terminal-line"
            style={{
              color: l.color,
              opacity: visible > i ? 1 : 0,
              transform: visible > i ? "translateY(0)" : "translateY(6px)",
              transition: "opacity 0.3s ease, transform 0.3s ease",
            }}
          >
            {l.text}
          </div>
        ))}
        <div className="terminal-cursor" style={{ opacity: visible >= lines.length ? 1 : 0 }}>▋</div>
      </div>
    </div>
  );
}

// --- Task Row ---
function TaskRow({
  command,
  type,
  description,
  nextRun,
  onRun,
}: {
  command: string;
  type: string;
  description: string;
  nextRun: string;
  onRun: () => void;
}) {
  const typeColors: Record<string, string> = {
    ARTISAN: "#a855f7",
    SHELL: "#3b82f6",
    CALLBACK: "#f59e0b",
  };

  return (
    <div className="task-row">
      <div className="task-row-icon">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="4 17 10 11 4 5" />
          <line x1="12" y1="19" x2="20" y2="19" />
        </svg>
      </div>
      <div className="task-row-content">
        <div className="task-row-command">
          <span className="task-command-text">{command}</span>
          <span
            className="task-badge"
            style={{
              backgroundColor: typeColors[type] + "20",
              color: typeColors[type],
              borderColor: typeColors[type] + "40",
            }}
          >
            {type}
          </span>
        </div>
        <div className="task-description">{description}</div>
      </div>
      <div className="task-next-run">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
        {nextRun}
      </div>
      <button className="task-run-btn" onClick={onRun}>&#x25B6; Run</button>
    </div>
  );
}

// --- Feature Card ---
function FeatureCard({
  icon,
  title,
  description,
  accent,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  accent: string;
}) {
  return (
    <div className="feature-card" style={{ "--accent": accent } as React.CSSProperties}>
      <div className="feature-icon" style={{ color: accent, backgroundColor: accent + "15" }}>
        {icon}
      </div>
      <h3 className="feature-title">{title}</h3>
      <p className="feature-desc">{description}</p>
    </div>
  );
}

// --- Composer Block ---
function ComposerBlock() {
  const cmd = "composer require devakshay/scheduler-list-laravel";
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(cmd).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="composer-block">
      <div className="composer-block-header">
        <div className="composer-block-dots">
          <div className="composer-block-dot" style={{ background: "#ef4444" }} />
          <div className="composer-block-dot" style={{ background: "#f59e0b" }} />
          <div className="composer-block-dot" style={{ background: "#22c55e" }} />
        </div>
        <span className="composer-block-label">terminal</span>
      </div>
      <div className="composer-block-body">
        <div className="composer-cmd">
          <span className="composer-cmd-prefix">$</span>
          <span className="composer-cmd-text">{cmd}</span>
        </div>
        <button className="composer-copy-btn" onClick={handleCopy} title="Copy to clipboard">
          {copied ? "✔ Copied!" : "Copy"}
        </button>
      </div>
    </div>
  );
}

// --- Main ---
export default function Home() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [activeTask, setActiveTask] = useState<{ command: string; description: string } | null>(null);

  // Close modal on Escape key
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") setActiveTask(null); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const tasks = [
    { command: "php artisan app:hourly-product-sales-report", type: "ARTISAN", description: "SP: Request Hourly Order Sales Report (GET_FLAT_FILE_ALL_ORDERS)", nextRun: "42 minutes from now" },
    { command: "php artisan app:daily-sales-report", type: "ARTISAN", description: "SP: Request Daily Order Sales Report (All Marketplaces)", nextRun: "2 hours from now" },
    { command: "php artisan app:weekly-sales-report", type: "ARTISAN", description: "SP: Request Weekly Order Sales Report (All Marketplaces)", nextRun: "2 days from now" },
    { command: "php artisan queue:work --daemon", type: "ARTISAN", description: "Process background jobs from the default queue", nextRun: "5 minutes from now" },
    { command: "sh ./scripts/cleanup-logs.sh", type: "SHELL", description: "Purge old log files from storage/logs directory", nextRun: "1 day from now" },
  ];

  const filters = ["All", "Artisan", "Callbacks", "Shell"];
  const GITHUB_URL = "https://github.com/Akshayp2002/scheduler-list-laravel";

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --bg: #0b0d14;
          --bg2: #0f1120;
          --bg3: #141628;
          --border: rgba(255,255,255,0.07);
          --border-bright: rgba(168,85,247,0.3);
          --text: #e2e8f0;
          --text-muted: #64748b;
          --text-dim: #94a3b8;
          --purple: #a855f7;
          --purple-dim: #7c3aed;
          --purple-bright: #c084fc;
          --green: #22c55e;
          --blue: #3b82f6;
          --amber: #f59e0b;
        }

        html { scroll-behavior: smooth; overflow-x: hidden; }

        body {
          background-color: #030408;
          background-image: 
            radial-gradient(circle at 50% 0px, rgba(168, 85, 247, 0.12) 0%, transparent 50%),
            linear-gradient(rgba(255, 255, 255, 0.015) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.015) 1px, transparent 1px);
          background-size: 100% 100%, 56px 56px, 56px 56px;
          color: var(--text);
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          line-height: 1.6;
          overflow-x: hidden;
          max-width: 100vw;
        }

        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: var(--bg); }
        ::-webkit-scrollbar-thumb { background: var(--border-bright); border-radius: 3px; }

        /* ===== NAV ===== */
        .nav {
          position: relative;
          z-index: 10;
          padding: 0 4rem;
          height: 72px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }

        .nav-left {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .nav-logo {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          font-weight: 700;
          font-size: 1.1rem;
          color: var(--text);
          text-decoration: none;
        }

        .nav-logo-icon {
          width: 30px; height: 30px;
          background: linear-gradient(135deg, var(--purple-dim), var(--purple));
          border-radius: 7px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 14px rgba(168,85,247,0.35);
        }

        .beta-badge {
          background: rgba(168,85,247,0.14);
          border: 1px solid rgba(168,85,247,0.32);
          color: var(--purple-bright);
          font-size: 0.63rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          padding: 0.18rem 0.55rem;
          border-radius: 99px;
        }

        .github-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 38px;
          height: 38px;
          background: transparent;
          border: 1px solid rgba(255,255,255,0.1);
          color: #64748b;
          border-radius: 9px;
          cursor: pointer;
          transition: background 0.2s, border-color 0.2s, color 0.2s, box-shadow 0.2s;
          text-decoration: none;
          flex-shrink: 0;
        }

        .github-btn:hover {
          background: rgba(255,255,255,0.08);
          border-color: rgba(255,255,255,0.2);
          color: #f1f5f9;
          box-shadow: 0 0 0 3px rgba(255,255,255,0.04);
        }

        /* ===== HERO — Pulse split layout ===== */
        .hero {
          min-height: calc(100vh - 72px);
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 3rem 3rem 5rem;
          position: relative;
          overflow: hidden;
        }

        .hero-glow {
          position: absolute;
          top: -20%;
          left: 35%;
          width: 800px; height: 600px;
          background: radial-gradient(ellipse, rgba(109,40,217,0.1) 0%, transparent 65%);
          filter: blur(80px);
          pointer-events: none;
        }

        /* ===== AMBIENT ORBS (page-wide, very subtle like Pulse) ===== */
        .ambient-layer {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 0;
          overflow: hidden;
        }

        .orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(120px);
        }

        /* single large soft orb top-center — like Pulse */
        .orb-1 {
          width: min(800px, 120vw); height: min(600px, 90vw);
          top: -8%;
          left: 50%;
          transform: translateX(-50%);
          background: radial-gradient(ellipse, rgba(109,40,217,0.09) 0%, transparent 65%);
          animation: driftA 20s ease-in-out infinite alternate;
        }

        /* subtle right mid */
        .orb-2 {
          width: min(500px, 80vw); height: min(500px, 80vw);
          top: 40%;
          right: -5%;
          background: radial-gradient(ellipse, rgba(139,92,246,0.05) 0%, transparent 65%);
          animation: driftB 25s ease-in-out infinite alternate;
        }

        /* subtle left lower */
        .orb-3 {
          width: min(600px, 90vw); height: min(500px, 80vw);
          top: 65%;
          left: -5%;
          background: radial-gradient(ellipse, rgba(99,102,241,0.05) 0%, transparent 65%);
          animation: driftA 30s ease-in-out infinite alternate-reverse;
        }

        .orb-4 { display: none; }

        @keyframes driftA {
          from { transform: translate(0, 0) scale(1); }
          to   { transform: translate(30px, 20px) scale(1.06); }
        }

        @keyframes driftB {
          from { transform: translate(0, 0) scale(1); }
          to   { transform: translate(-20px, 30px) scale(1.04); }
        }

        /* The two-column split — Pulse uses ~55% left, ~45% right */
        .hero-inner {
          position: relative;
          display: grid;
          grid-template-columns: 55fr 45fr;
          gap: 5rem;
          align-items: center;
          max-width: 1200px;
          margin: 0 auto;
          width: 100%;
          overflow: hidden;
        }

        /* LEFT — giant heading */
        .hero-left { min-width: 0; }

        @keyframes textGradientMove {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .hero-title {
          font-family: 'Outfit', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: clamp(3.5rem, 7vw, 5.8rem);
          font-weight: 700;
          line-height: 1.05;
          letter-spacing: -0.02em;
        }

        /* gradient white — top: pure white, bottom: cool off-white, Pulse style */
        .hero-title-white {
          display: block;
          background: linear-gradient(135deg, #ffffff 0%, #cbd5e1 25%, #a855f7 50%, #c084fc 75%, #ffffff 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: textGradientMove 6s linear infinite;
        }

        /* dark muted — almost invisible like Pulse's "real-time" */
        .hero-title-muted {
          display: block;
          background: linear-gradient(135deg, #475569 0%, #64748b 25%, #1e293b 75%, #475569 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: textGradientMove 8s linear infinite;
        }

        /* RIGHT — badge + description + buttons */
        .hero-right {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .hero-github-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          background: rgba(34,197,94,0.12);
          border: 1px solid rgba(34,197,94,0.35);
          color: #4ade80;
          padding: 0.3rem 0.85rem;
          border-radius: 6px;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          width: fit-content;
          text-decoration: none;
          transition: background 0.2s;
        }

        .hero-github-badge:hover {
          background: rgba(34,197,94,0.18);
        }

        .hero-docs-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          background: rgba(168,85,247,0.12);
          border: 1px solid rgba(168,85,247,0.35);
          color: #c084fc;
          padding: 0.3rem 0.85rem;
          border-radius: 6px;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          width: fit-content;
          text-decoration: none;
          transition: background 0.2s;
        }

        .hero-docs-badge:hover {
          background: rgba(168,85,247,0.18);
        }

        .hero-desc {
          color: #94a3b8;
          font-size: 1rem;
          line-height: 1.75;
          max-width: 420px;
        }

        .hero-desc strong {
          color: #cbd5e1;
          font-weight: 500;
        }

        .hero-btns {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          flex-wrap: wrap;
        }

        .hero-btn-dark {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          color: #cbd5e1;
          padding: 0.75rem 1.6rem;
          border-radius: 9px;
          font-size: 0.9rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
          text-decoration: none;
          box-shadow: 0 1px 2px rgba(0,0,0,0.4), inset 0 1px 1px rgba(255,255,255,0.05);
        }

        .hero-btn-dark:hover {
          background: rgba(255, 255, 255, 0.07);
          border-color: rgba(168, 85, 247, 0.4);
          color: #ffffff;
          transform: translateY(-2px);
          box-shadow: 0 12px 24px -10px rgba(168, 85, 247, 0.25), inset 0 1px 1px rgba(255,255,255,0.05);
        }

        .hero-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: linear-gradient(135deg, var(--purple-dim), var(--purple));
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #ffffff;
          padding: 0.75rem 1.6rem;
          border-radius: 9px;
          font-size: 0.9rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
          text-decoration: none;
          box-shadow: 0 4px 14px rgba(168, 85, 247, 0.3), inset 0 1px 1px rgba(255,255,255,0.2);
        }

        .hero-btn-primary:hover {
          background: linear-gradient(135deg, #8b5cf6, #c084fc);
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(168, 85, 247, 0.55), inset 0 1px 1px rgba(255,255,255,0.3);
        }

        /* ===== SECTION ===== */
        .section {
          padding: 6rem 3rem;
          max-width: 1200px;
          margin: 0 auto;
          overflow: hidden;
        }

        .section-label {
          display: inline-block;
          background: rgba(168,85,247,0.1);
          border: 1px solid rgba(168,85,247,0.25);
          color: var(--purple-bright);
          padding: 0.3rem 0.9rem;
          border-radius: 99px;
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          margin-bottom: 1.25rem;
        }

        .section-title {
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 800;
          letter-spacing: -0.025em;
          line-height: 1.12;
          margin-bottom: 1rem;
        }

        .section-title span {
          background: linear-gradient(135deg, #c084fc, #a855f7);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .section-subtitle {
          color: var(--text-muted);
          font-size: 1rem;
          line-height: 1.75;
          max-width: 560px;
        }

        /* ===== FEATURES GRID ===== */
        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1.25rem;
          margin-top: 3.5rem;
        }

        .feature-card {
          background: rgba(15, 17, 32, 0.45);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          border: 1px solid rgba(255, 255, 255, 0.04);
          border-radius: 16px;
          padding: 2rem;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          position: relative;
          overflow: hidden;
        }

        .feature-card::before {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 0% 0%, var(--accent, #a855f7) 0%, transparent 60%);
          opacity: 0;
          transition: opacity 0.4s;
        }

        .feature-card:hover::before { opacity: 0.06; }

        .feature-card:hover {
          border-color: rgba(168, 85, 247, 0.3);
          transform: translateY(-4px);
          box-shadow: 0 20px 40px -15px rgba(0, 0, 0, 0.7), 0 0 20px rgba(168, 85, 247, 0.1);
        }

        .feature-icon {
          width: 44px; height: 44px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.25rem;
        }

        .feature-title {
          font-size: 1.05rem;
          font-weight: 700;
          margin-bottom: 0.6rem;
          color: var(--text);
        }

        .feature-desc {
          font-size: 0.9rem;
          color: var(--text-muted);
          line-height: 1.65;
        }

        @keyframes rowFadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .task-row {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 0.9rem 1.25rem;
          border-radius: 12px;
          border: 1px solid transparent;
          background: rgba(255, 255, 255, 0.01);
          transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
          margin-bottom: 0.6rem;
          animation: rowFadeIn 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .task-row:hover {
          background: rgba(255, 255, 255, 0.035);
          border-color: rgba(168, 85, 247, 0.2);
        }

        .task-row-icon {
          width: 32px; height: 32px;
          background: rgba(168,85,247,0.1);
          border: 1px solid rgba(168,85,247,0.2);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--purple);
          flex-shrink: 0;
        }

        .task-row-content { flex: 1; min-width: 0; overflow: hidden; }

        .task-row-command {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          flex-wrap: wrap;
          margin-bottom: 0.2rem;
        }

        .task-command-text {
          font-family: ui-monospace, monospace;
          font-size: 0.82rem;
          color: var(--text);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .task-badge {
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          padding: 0.15rem 0.5rem;
          border-radius: 4px;
          border: 1px solid;
          flex-shrink: 0;
        }

        .task-description {
          font-size: 0.78rem;
          color: var(--text-muted);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .task-next-run {
          font-size: 0.75rem;
          color: var(--text-muted);
          display: flex;
          align-items: center;
          gap: 0.3rem;
          white-space: nowrap;
          flex-shrink: 0;
        }

        .task-run-btn {
          background: rgba(139,92,246,0.1);
          color: #c4b5fd;
          border: 1px solid rgba(139,92,246,0.4);
          padding: 0.4rem 1rem;
          border-radius: 7px;
          font-size: 0.8rem;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s, border-color 0.2s, box-shadow 0.2s;
          flex-shrink: 0;
          letter-spacing: 0.01em;
        }

        .task-run-btn:hover {
          background: rgba(139,92,246,0.18);
          border-color: rgba(167,139,250,0.7);
          box-shadow: 0 0 12px rgba(139,92,246,0.25);
        }

        /* ===== FILTER TABS ===== */
        .filter-tabs {
          display: flex;
          gap: 0.25rem;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: 10px;
          padding: 0.25rem;
          width: fit-content;
          backdrop-filter: blur(8px);
        }

        .filter-tab {
          padding: 0.45rem 1.25rem;
          border-radius: 7px;
          font-size: 0.85rem;
          font-weight: 600;
          border: none;
          cursor: pointer;
          transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
          color: var(--text-dim);
          background: transparent;
        }

        .filter-tab:hover {
          color: var(--text);
        }

        .filter-tab.active {
          background: rgba(168, 85, 247, 0.15);
          border: 1px solid rgba(168, 85, 247, 0.3);
          color: #c084fc;
        }

        /* ===== TERMINAL ===== */
        .terminal-box {
          background: rgba(13, 13, 22, 0.75);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(168, 85, 247, 0.2);
          border-radius: 14px;
          overflow: hidden;
          box-shadow: 
            0 24px 64px rgba(0, 0, 0, 0.65), 
            0 0 40px -10px rgba(168, 85, 247, 0.15),
            inset 0 1px 1px rgba(255, 255, 255, 0.05);
        }

        .terminal-header {
          background: #13131f;
          border-bottom: 1px solid rgba(255,255,255,0.06);
          padding: 0.75rem 1.25rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .terminal-dot { width: 10px; height: 10px; border-radius: 50%; }

        .terminal-title {
          font-size: 0.78rem;
          color: var(--text-muted);
          margin-left: auto;
          font-family: ui-monospace, monospace;
        }

        .terminal-body {
          padding: 1.5rem;
          font-family: ui-monospace, monospace;
          font-size: 0.82rem;
          line-height: 1.9;
          min-height: 210px;
        }

        .terminal-line {
          display: block;
          white-space: pre;
        }

        .terminal-cursor {
          display: inline-block;
          color: var(--purple);
          animation: blink 1s step-end infinite;
          margin-top: 0.25rem;
        }

        @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }

        /* ===== SPLIT SECTION ===== */
        .split-section {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
        }

        /* ===== STRIPE BG ===== */
        .bg-stripe {
          background: linear-gradient(180deg, transparent, rgba(168,85,247,0.03), transparent);
          border-top: 1px solid var(--border);
          border-bottom: 1px solid var(--border);
          padding: 5rem 3rem;
        }

        .testimonials-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.25rem;
          margin-top: 3.5rem;
          max-width: 1200px;
          margin-left: auto;
          margin-right: auto;
        }

        .testimonial-card {
          background: rgba(15, 17, 32, 0.45);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          border: 1px solid rgba(255, 255, 255, 0.04);
          border-radius: 16px;
          padding: 1.75rem;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .testimonial-card:hover {
          border-color: rgba(168, 85, 247, 0.25);
          transform: translateY(-3px);
          box-shadow: 0 16px 36px -12px rgba(0, 0, 0, 0.6);
        }

        .testimonial-text {
          font-size: 0.92rem;
          color: var(--text-dim);
          line-height: 1.7;
          margin-bottom: 1.25rem;
        }

        .testimonial-text::before { content: '"'; color: var(--purple); }
        .testimonial-text::after  { content: '"'; color: var(--purple); }

        .testimonial-author { display: flex; align-items: center; gap: 0.75rem; }

        .author-avatar {
          width: 36px; height: 36px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.8rem;
          font-weight: 700;
          color: white;
        }

        .author-name { font-size: 0.9rem; font-weight: 600; color: var(--text); }
        .author-role { font-size: 0.78rem; color: var(--text-muted); }

        /* ===== COMPOSER BLOCK ===== */
        .composer-block {
          background: rgba(13, 15, 28, 0.75);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(168, 85, 247, 0.25);
          border-radius: 12px;
          overflow: hidden;
          text-align: left;
          box-shadow: 
            0 12px 40px rgba(0, 0, 0, 0.5), 
            0 0 30px -10px rgba(168, 85, 247, 0.15),
            inset 0 1px 1px rgba(255, 255, 255, 0.05);
          width: 100%;
          max-width: 480px;
          margin: 0 auto 2.5rem;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .composer-block:hover {
          border-color: rgba(168, 85, 247, 0.45);
          box-shadow: 
            0 16px 48px rgba(0, 0, 0, 0.6), 
            0 0 40px -5px rgba(168, 85, 247, 0.25),
            inset 0 1px 1px rgba(255, 255, 255, 0.08);
          transform: translateY(-2px);
        }

        .task-explorer-container {
          background: rgba(15, 17, 32, 0.4);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.04);
          border-radius: 18px;
          padding: 1.5rem;
          box-shadow: 
            0 32px 80px -20px rgba(0, 0, 0, 0.75),
            inset 0 1px 1px rgba(255, 255, 255, 0.02);
        }

        .task-search-bar {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.8rem 1.25rem;
          background: rgba(255, 255, 255, 0.015);
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: 10px;
          margin-bottom: 1.5rem;
          transition: all 0.2s ease;
        }

        .task-search-bar:focus-within {
          border-color: rgba(168, 85, 247, 0.4);
          background: rgba(255, 255, 255, 0.025);
          box-shadow: 0 0 15px rgba(168, 85, 247, 0.1);
        }

        .composer-block-header {
          background: #13131f;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          padding: 0.5rem 1rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.5rem;
        }

        .composer-block-label {
          font-size: 0.68rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #4b5563;
          font-family: ui-monospace, monospace;
        }

        .composer-block-dots {
          display: flex;
          gap: 5px;
        }

        .composer-block-dot {
          width: 9px;
          height: 9px;
          border-radius: 50%;
        }

        .composer-block-body {
          padding: 1rem 1.25rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
        }

        .composer-cmd {
          font-family: ui-monospace, monospace;
          font-size: 0.88rem;
          color: #e2e8f0;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          flex: 1;
          min-width: 0;
        }

        .composer-cmd-prefix {
          color: #a855f7;
          font-weight: 700;
          flex-shrink: 0;
        }

        .composer-cmd-text {
          color: #cbd5e1;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .composer-copy-btn {
          background: rgba(168,85,247,0.1);
          border: 1px solid rgba(168,85,247,0.3);
          border-radius: 7px;
          padding: 0.35rem 0.75rem;
          font-size: 0.75rem;
          font-weight: 600;
          color: #c084fc;
          cursor: pointer;
          transition: background 0.2s, border-color 0.2s, color 0.2s;
          flex-shrink: 0;
          letter-spacing: 0.02em;
          white-space: nowrap;
        }

        .composer-copy-btn:hover {
          background: rgba(168,85,247,0.2);
          border-color: rgba(168,85,247,0.55);
          color: #e9d5ff;
        }

        /* ===== CTA ===== */
        .cta-section {
          padding: 7rem 3rem;
          text-align: center;
          position: relative;
          overflow: hidden;
        }

        .cta-section::before {
          content: '';
          position: absolute;
          top: 50%; left: 50%;
          transform: translate(-50%, -50%);
          width: 600px; height: 300px;
          background: radial-gradient(ellipse, rgba(168,85,247,0.1) 0%, transparent 70%);
          filter: blur(40px);
          pointer-events: none;
        }

        .cta-inner { max-width: 600px; margin: 0 auto; position: relative; }

        .cta-title {
          font-size: clamp(2rem, 4vw, 3.25rem);
          font-weight: 800;
          letter-spacing: -0.025em;
          margin-bottom: 1.25rem;
          line-height: 1.15;
        }

        .cta-subtitle {
          color: var(--text-muted);
          font-size: 1rem;
          margin-bottom: 2.5rem;
          line-height: 1.75;
        }

        .cta-actions { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; }

        /* ===== FOOTER ===== */
        .footer-wrap {
          border-top: 1px solid var(--border);
          padding: 2.5rem 3rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          max-width: 1200px;
          margin: 0 auto;
        }

        .footer-logo { display: flex; align-items: center; gap: 0.5rem; font-weight: 700; color: var(--text); font-size: 0.95rem; }

        .footer-text { font-size: 0.82rem; color: var(--text-muted); text-align: right; line-height: 1.65; }

        /* ===== DIVIDER ===== */
        .divider {
          height: 1px;
          background: linear-gradient(90deg, transparent, var(--border), transparent);
          max-width: 1200px;
          margin: 0 auto;
        }

        /* ===== RESPONSIVE ===== */

        /* Tablet — ≤ 1024px */
        @media (max-width: 1024px) {
          .hero-inner { gap: 3.5rem; }
          .hero-title { font-size: clamp(3rem, 6vw, 5rem); }
          .section { padding: 5rem 2rem; }
          .features-grid { grid-template-columns: repeat(2, 1fr); }
        }

        /* Large mobile / small tablet — ≤ 860px */
        @media (max-width: 860px) {
          /* Nav */
          .nav { padding: 0 1.25rem; height: auto; min-height: 58px; }
          .nav-logo { font-size: 1rem; }

          /* Hero — stack vertically */
          .hero {
            padding: 2.5rem 1.25rem 4rem;
            min-height: auto;
          }
          .hero-inner {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }
          .hero-title { font-size: clamp(2.8rem, 9vw, 4rem); }
          .hero-desc { max-width: 100%; }

          /* Sections */
          .section { padding: 4rem 1.25rem; }
          .section-title { font-size: clamp(1.75rem, 5vw, 2.5rem); }
          .features-grid { grid-template-columns: 1fr; gap: 1rem; }
          .feature-card { padding: 1.5rem; }

          /* Tasks Card Layout for Mobile/Tablet */
          .task-row {
            display: grid !important;
            grid-template-columns: 32px 1fr !important;
            gap: 0.75rem 0.85rem !important;
            padding: 1.25rem !important;
            background: rgba(15, 17, 32, 0.45) !important;
            border: 1px solid rgba(255, 255, 255, 0.04) !important;
            border-radius: 14px !important;
            margin-bottom: 0.8rem !important;
            align-items: center !important;
            flex-wrap: nowrap !important;
          }
          .task-row-icon {
            grid-column: 1 !important;
            grid-row: 1 !important;
            align-self: start !important;
            margin-top: 2px !important;
          }
          .task-row-content {
            grid-column: 2 !important;
            grid-row: 1 !important;
            width: 100% !important;
          }
          .task-command-text {
            white-space: normal !important;
            word-break: break-all !important;
            font-size: 0.85rem !important;
            line-height: 1.4 !important;
          }
          .task-description {
            white-space: normal !important;
            font-size: 0.78rem !important;
            color: var(--text-dim) !important;
            margin-top: 0.35rem !important;
            line-height: 1.4 !important;
          }
          .task-next-run {
            grid-column: 1 / 3 !important;
            grid-row: 2 !important;
            display: flex !important;
            align-items: center !important;
            gap: 0.4rem !important;
            font-size: 0.78rem !important;
            color: var(--text-muted) !important;
            border-top: 1px solid rgba(255, 255, 255, 0.05) !important;
            padding-top: 0.65rem !important;
            margin-top: 0.25rem !important;
          }
          .task-run-btn {
            grid-column: 1 / 3 !important;
            grid-row: 3 !important;
            width: 100% !important;
            justify-content: center !important;
            text-align: center !important;
            display: flex !important;
            align-items: center !important;
            gap: 0.5rem !important;
            padding: 0.6rem 1rem !important;
            font-size: 0.8rem !important;
            font-weight: 600 !important;
          }

          /* Split section */
          .split-section { grid-template-columns: 1fr; gap: 2.5rem; }

          /* Footer */
          .footer-wrap { flex-direction: column; gap: 1.25rem; padding: 2rem 1.25rem; }
          .footer-text { text-align: center; }
          .footer-logo { justify-content: center; }

          /* CTA */
          .cta-section { padding: 5rem 1.25rem; }
          .cta-actions { flex-direction: column; align-items: center; }
          .cta-actions a { width: 100%; justify-content: center; }

          /* Modal */
          .modal-card { border-radius: 14px; }
        }

        /* Mobile — ≤ 560px */
        @media (max-width: 560px) {
          /* Nav */
          .nav { padding: 0 1rem; }
          .nav-logo-icon { width: 26px; height: 26px; }
          .beta-badge { font-size: 0.58rem; padding: 0.14rem 0.45rem; }
          .github-btn { font-size: 0.8rem; padding: 0.45rem 0.85rem; }

          /* Hero */
          .hero { padding: 2rem 1rem 3.5rem; }
          .hero-title { font-size: clamp(2.4rem, 11vw, 3.2rem); line-height: 0.97; }
          .hero-github-badge {
            font-size: 0.68rem;
            width: 100%;
            justify-content: center;
            display: inline-flex !important;
          }
          .hero-docs-badge {
            font-size: 0.68rem;
            width: 100%;
            justify-content: center;
            display: inline-flex !important;
          }
          .hero-desc { font-size: 0.92rem; }
          .hero-btns { flex-direction: column; width: 100%; gap: 0.75rem; }
          .hero-btn-dark { width: 100%; justify-content: center; text-align: center; }
          .hero-btn-primary { width: 100%; justify-content: center; text-align: center; }

          /* Sections */
          .section { padding: 3.5rem 1rem; }
          .section-label { font-size: 0.68rem; }
          .section-title { font-size: clamp(1.6rem, 7vw, 2rem); }
          .section-subtitle { font-size: 0.9rem; }

          /* Features */
          .features-grid { grid-template-columns: 1fr; gap: 0.875rem; }
          .feature-card { padding: 1.25rem; border-radius: 12px; }
          .feature-icon { width: 38px; height: 38px; margin-bottom: 1rem; }
          .feature-title { font-size: 0.95rem; }
          .feature-desc { font-size: 0.85rem; }

          /* Task explorer */
          .task-explorer-container {
            padding: 1rem !important;
          }
          .filter-tabs {
            width: 100% !important;
            display: flex !important;
            overflow-x: auto !important;
            white-space: nowrap !important;
            scrollbar-width: none !important;
            -ms-overflow-style: none !important;
            gap: 0.35rem !important;
          }
          .filter-tabs::-webkit-scrollbar {
            display: none !important;
          }
          .filter-tab {
            flex: 1 0 auto !important;
            text-align: center !important;
            padding: 0.4rem 0.9rem !important;
            font-size: 0.78rem !important;
          }
          .task-command-text {
            font-size: 0.8rem !important;
          }
          .task-run-btn {
            padding: 0.55rem 1rem !important;
            font-size: 0.78rem !important;
          }
          .task-badge {
            display: inline-block !important; /* Force keep visible */
            font-size: 0.62rem !important;
            padding: 0.1rem 0.4rem !important;
          }

          /* Terminal */
          .terminal-body { padding: 1rem; font-size: 0.75rem; min-height: 180px; }

          /* Divider */
          .divider { margin: 0 1rem; }

          /* CTA */
          .cta-section { padding: 4rem 1rem; }
          .cta-title { font-size: clamp(1.6rem, 7vw, 2.25rem); }
          .cta-subtitle { font-size: 0.9rem; }

          /* Footer */
          .footer-wrap { padding: 1.75rem 1rem; }

          /* Modal */
          .modal-overlay { padding: 0.75rem; align-items: flex-end; }
          .modal-card { border-radius: 16px 16px 12px 12px; max-width: 100%; }
          .modal-cmd { font-size: 0.72rem; }
        }

        .nav-docs-link {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          color: var(--text-muted);
          text-decoration: none;
          font-size: 0.85rem;
          font-weight: 500;
          padding: 0.4rem 0.9rem;
          border-radius: 7px;
          border: 1px solid transparent;
          transition: color 0.2s, border-color 0.2s, background 0.2s;
        }

        .nav-docs-link:hover {
          color: var(--text);
          border-color: var(--border);
          background: rgba(255,255,255,0.04);
        }

        /* ===== MODAL OVERLAY ===== */
        .modal-overlay {
          position: fixed;
          inset: 0;
          z-index: 1000;
          background: rgba(5,5,12,0.75);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
          animation: fadeIn 0.18s ease;
        }

        .modal-card {
          background: #0d0f1c;
          border: 1px solid rgba(168,85,247,0.25);
          border-radius: 18px;
          width: 100%;
          max-width: 680px;
          box-shadow:
            0 0 0 1px rgba(168,85,247,0.1),
            0 32px 80px rgba(0,0,0,0.7),
            0 0 60px rgba(139,92,246,0.12);
          overflow: hidden;
          animation: slideUp 0.22s cubic-bezier(0.16,1,0.3,1);
        }

        .modal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1rem 1.25rem;
          background: #0b0d18;
          border-bottom: 1px solid rgba(255,255,255,0.06);
        }

        .modal-cmd {
          font-family: ui-monospace, monospace;
          font-size: 0.8rem;
          color: #94a3b8;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: calc(100% - 48px);
        }

        .modal-cmd span {
          color: #c084fc;
          margin-right: 0.5rem;
        }

        .modal-close {
          width: 30px;
          height: 30px;
          border-radius: 7px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.09);
          color: #64748b;
          font-size: 1rem;
          line-height: 1;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          margin-left: 0.75rem;
          transition: background 0.15s, color 0.15s;
        }

        .modal-close:hover {
          background: rgba(255,255,255,0.1);
          color: #e2e8f0;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }

        @keyframes slideUp {
          from { opacity: 0; transform: translateY(24px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>

      {/* ===== AMBIENT BACKGROUND ORBS ===== */}
      <div className="ambient-layer">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
        <div className="orb orb-4" />
      </div>

      {/* ===== NAV ===== */}
      <nav className="nav">
        <div className="nav-left">
          <a href="#" className="nav-logo">
            <div className="nav-logo-icon">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                <polyline points="4 17 10 11 4 5" />
                <line x1="12" y1="19" x2="20" y2="19" />
              </svg>
            </div>
            Scheduler
          </a>
          <span className="beta-badge">Beta</span>
        </div>


        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="github-btn" aria-label="View on GitHub">
          <GitHubIcon size={18} />
        </a>
      </nav>

      {/* ===== HERO — Pulse-style split ===== */}
      <section className="hero">
        <div className="hero-glow" />

        <div className="hero-inner">
          {/* LEFT: giant heading */}
          <div className="hero-left">
            <h1 className="hero-title">
              <span className="hero-title-white">Your tasks,</span>
              <span className="hero-title-white">always</span>
              <span className="hero-title-muted">on time.</span>
            </h1>
          </div>

          {/* RIGHT: badge + description + buttons */}
          <div className="hero-right">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-github-badge"
            >
              <GitHubIcon size={13} />
              View on GitHub
            </a>

            <p className="hero-desc">
              A real-time dashboard for Laravel&apos;s task scheduler.
              Track every <strong>Artisan command</strong>, shell script, and callback —
              see what&apos;s running, what&apos;s next, and trigger tasks on demand.
              Echo output streams live into the built-in terminal.
            </p>

            <div className="hero-btns">
              <a href="#features" className="hero-btn-dark">
                See The Features
              </a>
              <Link
                href="/docs"
                className="hero-btn-primary"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: "0.2rem" }}>
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                </svg>
                Read the Docs
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section className="section" id="features">
        <div className="section-label">Features</div>
        <h2 className="section-title">
          Everything you need to<br /><span>run on schedule</span>
        </h2>
        <p className="section-subtitle">
          A powerful open-source dashboard for monitoring Laravel&apos;s task scheduler.
        </p>

        <div className="features-grid">
          <FeatureCard
            accent="#a855f7"
            icon={
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
              </svg>
            }
            title="Real-Time Task Monitoring"
            description="Watch your scheduled tasks execute live. See exactly what's running, what's queued, and when each task fires next — refreshed in real time."
          />
          <FeatureCard
            accent="#3b82f6"
            icon={
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="4 17 10 11 4 5" /><line x1="12" y1="19" x2="20" y2="19" />
              </svg>
            }
            title="Artisan, Shell & Callbacks"
            description="Support for all Laravel scheduler task types. Artisan commands, shell scripts, and PHP closures — visible in one unified, filterable view."
          />
          <FeatureCard
            accent="#0d9488"
            icon={
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
              </svg>
            }
            title="Smart Search & Filters"
            description="Instantly find tasks by command, cron expression, or description. Filter by task type to focus on exactly what matters."
          />
          <FeatureCard
            accent="#22c55e"
            icon={
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="4 17 10 11 4 5" />
                <rect x="2" y="2" width="20" height="20" rx="2" />
              </svg>
            }
            title="Live Echo in Terminal"
            description="Hit Run on any task and watch its echo output stream live in the built-in terminal panel — see exactly what your command prints, line by line."
          />
          <FeatureCard
            accent="#f59e0b"
            icon={
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            }
            title="Timezone Awareness"
            description="Every task displays its next run time in your system's timezone. No more confusion for distributed teams across the globe."
          />
          <FeatureCard
            accent="#ec4899"
            icon={
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
            }
            title="One-Click Manual Run"
            description="Trigger any scheduled task on demand. Perfect for testing logic, recovering from a missed window, or debugging command output instantly."
          />
        </div>
      </section>

      <div className="divider" />

      {/* ===== TASK EXPLORER ===== */}
      <section className="section" id="tasks">
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: "1.5rem", marginBottom: "2rem" }}>
          <div>
            <div className="section-label">Task Explorer</div>
            <h2 className="section-title">Your <span>schedule</span>,<br />at a glance</h2>
            <p className="section-subtitle" style={{ marginTop: "0.75rem" }}>
              Browse, search, and manually trigger any of your scheduled tasks.
            </p>
          </div>
          <div style={{ paddingTop: "1rem" }}>
            <div className="filter-tabs">
              {filters.map((f) => (
                <button
                  key={f}
                  className={`filter-tab ${activeFilter === f ? "active" : ""}`}
                  onClick={() => setActiveFilter(f)}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="task-explorer-container">
          <div className="task-search-bar">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2">
              <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
            </svg>
            <span style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>Search tasks by command, expression, or description...</span>
          </div>

          {tasks
            .filter((t) => activeFilter === "All" || t.type === activeFilter.toUpperCase())
            .map((task, i) => (
              <TaskRow key={i} {...task} onRun={() => setActiveTask({ command: task.command, description: task.description })} />
            ))}

          {tasks.filter((t) => activeFilter === "All" || t.type === activeFilter.toUpperCase()).length === 0 && (
            <div style={{ textAlign: "center", padding: "3rem", color: "var(--text-muted)" }}>
              No tasks of this type found.
            </div>
          )}
        </div>
      </section>

      <div className="divider" />

      {/* ===== LIVE ECHO ===== */}
      <section className="section" id="how-it-works">
        <div className="split-section">
          <div>
            <div className="section-label">Live Terminal Output</div>
            <h2 className="section-title">
              Run a task.<br />Watch it <span>echo live.</span>
            </h2>
            <p className="section-subtitle" style={{ marginTop: "1rem" }}>
              Click <strong>▶ Run </strong> on any task and the built-in terminal streams the
              command&apos;s echo output in real time — no SSH, no guessing.
              Every{" "}
              <code style={{ background: "rgba(168,85,247,0.1)", color: "var(--purple-bright)", padding: "0.1rem 0.4rem", borderRadius: "4px", fontSize: "0.85em" }}>
                echo
              </code>{" "}
              statement your Artisan command or shell script outputs appears instantly.
            </p>
            <ul style={{ marginTop: "1.5rem", display: "flex", flexDirection: "column", gap: "1rem", listStyle: "none" }}>
              {[
                { step: "01", text: "Click ▶ Run on any scheduled task" },
                { step: "02", text: "Terminal panel opens below the task" },
                { step: "03", text: "Echo output streams line-by-line, live" },
              ].map(({ step, text }) => (
                <li key={step} style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                  <span style={{ width: "36px", height: "36px", background: "rgba(168,85,247,0.1)", border: "1px solid rgba(168,85,247,0.2)", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.75rem", fontWeight: "700", color: "var(--purple-bright)", flexShrink: 0 }}>
                    {step}
                  </span>
                  <span style={{ color: "var(--text-dim)", fontSize: "0.95rem" }}>{text}</span>
                </li>
              ))}
            </ul>
          </div>

          <TerminalPreview />
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="cta-section" style={{ position: "relative", overflow: "hidden" }}>
        {/* left side glow */}
        <div style={{
          position: "absolute",
          top: "50%", left: "-80px",
          transform: "translateY(-50%)",
          width: "500px", height: "500px",
          background: "radial-gradient(ellipse, rgba(139,92,246,0.18) 0%, transparent 65%)",
          filter: "blur(60px)",
          pointerEvents: "none",
        }} />
        {/* right side glow */}
        <div style={{
          position: "absolute",
          top: "50%", right: "-80px",
          transform: "translateY(-50%)",
          width: "400px", height: "400px",
          background: "radial-gradient(ellipse, rgba(168,85,247,0.14) 0%, transparent 65%)",
          filter: "blur(60px)",
          pointerEvents: "none",
        }} />
        <div className="cta-inner">
          <h2 className="cta-title">
            Free, open source,<br />
            <span style={{ background: "linear-gradient(135deg, #c084fc, #a855f7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              and ready to deploy.
            </span>
          </h2>
          <p className="cta-subtitle" style={{ marginBottom: "1.75rem" }}>
            Get real-time visibility into every scheduled task in your Laravel app — install via Composer in seconds.
          </p>

          {/* ===== COMPOSER INSTALL BLOCK ===== */}
          <ComposerBlock />

          <div className="cta-actions">
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="hero-btn-dark" style={{ padding: "0.9rem 2rem", fontSize: "0.95rem", gap: "0.6rem" }}>
              <GitHubIcon size={18} />
              View on GitHub
            </a>
            <a href="#features" className="hero-btn-dark" style={{ padding: "0.9rem 2rem", fontSize: "0.95rem" }}>
              See The Features
            </a>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer>
        <div className="footer-wrap">
          <div className="footer-logo">
            <div className="nav-logo-icon" style={{ width: "26px", height: "26px" }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                <polyline points="4 17 10 11 4 5" /><line x1="12" y1="19" x2="20" y2="19" />
              </svg>
            </div>
            Scheduler
            <span className="beta-badge" style={{ marginLeft: "0.25rem" }}>Beta</span>
          </div>
          <div className="footer-text">
            <div>Built for Laravel teams who care about reliability.</div>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "var(--purple-bright)", textDecoration: "none" }}
            >
              github.com/Akshayp2002/scheduler-list-laravel
            </a>
          </div>
        </div>
      </footer>

      {/* ===== TERMINAL MODAL ===== */}
      {activeTask && (
        <div
          className="modal-overlay"
          onClick={() => setActiveTask(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal header */}
            <div className="modal-header">
              <div className="modal-cmd">
                <span>$</span>{activeTask.command}
              </div>
              <button
                className="modal-close"
                onClick={() => setActiveTask(null)}
                aria-label="Close terminal"
              >
                ✕
              </button>
            </div>

            {/* Terminal body — reuses TerminalPreview */}
            <TerminalPreview />
          </div>
        </div>
      )}
    </>
  );
}
