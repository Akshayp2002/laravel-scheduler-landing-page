"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

const GITHUB_URL = "https://github.com/Akshayp2002/scheduler-list-laravel";
const PACKAGIST_URL = "https://packagist.org/packages/devakshay/scheduler-list-laravel";

// --- Icons ---
function GitHubIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

// --- Copy Button ---
function CopyBtn({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      className="copy-btn"
      onClick={() => {
        navigator.clipboard.writeText(text).then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        });
      }}
    >
      {copied ? (
        <>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="20 6 9 17 4 12" />
          </svg>
          Copied!
        </>
      ) : (
        <>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
          </svg>
          Copy
        </>
      )}
    </button>
  );
}

// --- Code Block ---
function CodeBlock({ language, children }: { language: string; children: string }) {
  return (
    <div className="code-block">
      <div className="code-block-header">
        <span className="code-lang">{language}</span>
        <CopyBtn text={children} />
      </div>
      <pre className="code-pre"><code>{children}</code></pre>
    </div>
  );
}

// --- Section Anchor ---
function SectionAnchor({ id }: { id: string }) {
  return <span id={id} className="section-anchor" />;
}

// --- Nav items ---
const NAV_SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "installation", label: "Installation" },
  { id: "configuration", label: "Configuration" },
  { id: "security", label: "Security" },
  { id: "usage", label: "Usage" },
  { id: "testing", label: "Testing" },
];

export default function DocsPage() {
  const [activeSection, setActiveSection] = useState("overview");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );
    NAV_SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observerRef.current?.observe(el);
    });
    return () => observerRef.current?.disconnect();
  }, []);

  useEffect(() => {
    if (mobileNavOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileNavOpen]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileNavOpen(false);
  };

  return (
    <>
      <style>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --bg: #0b0d14;
          --bg2: #0f1120;
          --bg3: #141628;
          --bg4: #0d0f1c;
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
          --pink: #ec4899;
          --teal: #14b8a6;
          --sidebar-w: 260px;
        }

        html { scroll-behavior: smooth; }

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
        }

        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: #030408; }
        ::-webkit-scrollbar-thumb { background: rgba(168,85,247,0.3); border-radius: 3px; }

        /* ===== DOCS NAV (top) ===== */
        .docs-topnav {
          position: sticky;
          top: 0;
          z-index: 100;
          height: 60px;
          background: rgba(3, 4, 8, 0.7);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(255,255,255,0.05);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 2rem;
          gap: 1rem;
        }

        .docs-topnav-left {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .docs-logo {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          text-decoration: none;
          color: var(--text);
          font-weight: 700;
          font-size: 1rem;
        }

        .docs-logo-icon {
          width: 28px; height: 28px;
          background: linear-gradient(135deg, var(--purple-dim), var(--purple));
          border-radius: 7px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 12px rgba(168,85,247,0.3);
          flex-shrink: 0;
        }

        .docs-breadcrumb {
          color: var(--text-muted);
          font-size: 0.82rem;
          display: flex;
          align-items: center;
          gap: 0.4rem;
        }

        .docs-breadcrumb a {
          color: var(--text-muted);
          text-decoration: none;
          transition: color 0.2s;
        }

        .docs-breadcrumb a:hover { color: var(--text); }

        .docs-breadcrumb-sep { color: #374151; }

        .docs-topnav-right {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .topnav-link {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          color: var(--text-muted);
          text-decoration: none;
          font-size: 0.85rem;
          padding: 0.4rem 0.75rem;
          border-radius: 7px;
          border: 1px solid transparent;
          transition: color 0.2s, border-color 0.2s, background 0.2s;
        }

        .topnav-link:hover {
          color: var(--text);
          border-color: var(--border);
          background: rgba(255,255,255,0.04);
        }

        .version-badge {
          background: rgba(34,197,94,0.1);
          border: 1px solid rgba(34,197,94,0.3);
          color: #4ade80;
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.06em;
          padding: 0.2rem 0.55rem;
          border-radius: 99px;
        }

        .hamburger {
          display: none;
          background: transparent;
          border: 1px solid var(--border);
          color: var(--text-muted);
          border-radius: 7px;
          width: 36px;
          height: 36px;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }

        /* ===== LAYOUT ===== */
        .docs-layout {
          display: grid;
          grid-template-columns: var(--sidebar-w) 1fr;
          min-height: calc(100vh - 60px);
          max-width: 1380px;
          margin: 0 auto;
        }

        /* ===== SIDEBAR ===== */
        .docs-sidebar {
          position: sticky;
          top: 60px;
          align-self: start;
          width: var(--sidebar-w);
          min-width: var(--sidebar-w);
          max-width: var(--sidebar-w);
          border-right: 1px solid var(--border);
          padding: 2rem 0 4rem 0;
        }

        .sidebar-section-label {
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--text-muted);
          padding: 0 1.5rem;
          margin-bottom: 0.5rem;
          margin-top: 1.5rem;
        }

        .sidebar-section-label:first-child { margin-top: 0; }

        .sidebar-nav-item {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          padding: 0.45rem 1.5rem;
          font-size: 0.875rem;
          color: var(--text-muted);
          cursor: pointer;
          border-left: 2px solid transparent;
          transition: color 0.2s, background 0.2s, border-color 0.2s;
          text-decoration: none;
          border-radius: 0 6px 6px 0;
          margin-right: 0.75rem;
          position: relative;
          background: transparent;
          border-top: none;
          border-right: none;
          border-bottom: none;
          text-align: left;
          width: 100%;
        }

        .sidebar-nav-item:hover {
          color: var(--text);
          background: rgba(255,255,255,0.04);
        }

        .sidebar-nav-item.active {
          color: var(--purple-bright);
          border-left-color: var(--purple);
          background: rgba(168,85,247,0.07);
        }

        /* ===== MAIN CONTENT ===== */
        .docs-content {
          padding: 3.5rem 4rem 8rem 4rem;
          min-width: 0;
          max-width: 900px;
        }

        .section-anchor {
          display: block;
          position: relative;
          top: -80px;
          visibility: hidden;
        }

        /* ===== DOC SECTION ===== */
        .doc-section {
          margin-bottom: 5rem;
        }

        .doc-section-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1.5rem;
          padding-bottom: 0.875rem;
          border-bottom: 1px solid var(--border);
        }

        .doc-section-icon {
          width: 36px; height: 36px;
          border-radius: 9px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .doc-section-title {
          font-size: 1.65rem;
          font-weight: 800;
          letter-spacing: -0.025em;
          color: var(--text);
        }

        /* ===== TYPOGRAPHY ===== */
        .doc-p {
          color: var(--text-dim);
          line-height: 1.8;
          font-size: 0.975rem;
          margin-bottom: 1.25rem;
        }

        .doc-p:last-child { margin-bottom: 0; }

        .doc-p strong { color: var(--text); font-weight: 600; }

        .doc-p code, .inline-code {
          background: rgba(168,85,247,0.1);
          color: var(--purple-bright);
          padding: 0.1rem 0.4rem;
          border-radius: 4px;
          font-family: ui-monospace, 'JetBrains Mono', monospace;
          font-size: 0.875em;
          border: 1px solid rgba(168,85,247,0.15);
        }

        .doc-p a {
          color: var(--purple-bright);
          text-decoration: none;
          border-bottom: 1px solid rgba(192,132,252,0.3);
          transition: border-color 0.2s;
        }

        .doc-p a:hover { border-color: var(--purple-bright); }

        .doc-h3 {
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--text);
          margin: 2rem 0 0.75rem;
          letter-spacing: -0.015em;
        }

        .doc-h4 {
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--text-dim);
          margin: 1.5rem 0 0.5rem;
          letter-spacing: 0.01em;
          text-transform: uppercase;
          font-size: 0.78rem;
          letter-spacing: 0.08em;
        }

        /* ===== CODE BLOCK ===== */
        .code-block {
          background: var(--bg4);
          border: 1px solid var(--border);
          border-radius: 12px;
          overflow: hidden;
          margin: 1.25rem 0;
        }

        .code-block-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.6rem 1rem;
          background: #0a0b16;
          border-bottom: 1px solid var(--border);
        }

        .code-lang {
          font-size: 0.68rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--text-muted);
          font-family: ui-monospace, monospace;
        }

        .copy-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          background: rgba(255,255,255,0.04);
          border: 1px solid var(--border);
          color: var(--text-muted);
          font-size: 0.72rem;
          font-weight: 600;
          padding: 0.25rem 0.65rem;
          border-radius: 5px;
          cursor: pointer;
          transition: color 0.2s, background 0.2s, border-color 0.2s;
        }

        .copy-btn:hover {
          color: var(--text);
          background: rgba(255,255,255,0.07);
          border-color: rgba(255,255,255,0.15);
        }

        .code-pre {
          padding: 1.25rem 1.5rem;
          font-family: ui-monospace, 'JetBrains Mono', monospace;
          font-size: 0.85rem;
          line-height: 1.75;
          color: #e2e8f0;
          overflow-x: auto;
          white-space: pre;
        }

        .code-pre::-webkit-scrollbar { height: 4px; }
        .code-pre::-webkit-scrollbar-thumb { background: rgba(168,85,247,0.25); border-radius: 2px; }

        /* ===== CALLOUT ===== */
        .callout {
          border-radius: 10px;
          padding: 1rem 1.25rem;
          margin: 1.25rem 0;
          display: flex;
          gap: 0.875rem;
          font-size: 0.9rem;
          line-height: 1.65;
        }

        .callout-icon { flex-shrink: 0; margin-top: 1px; }

        .callout-info {
          background: rgba(59,130,246,0.08);
          border: 1px solid rgba(59,130,246,0.2);
          color: #93c5fd;
        }

        .callout-warning {
          background: rgba(245,158,11,0.08);
          border: 1px solid rgba(245,158,11,0.22);
          color: #fcd34d;
        }

        .callout-success {
          background: rgba(34,197,94,0.08);
          border: 1px solid rgba(34,197,94,0.2);
          color: #86efac;
        }

        .callout-tip {
          background: rgba(168,85,247,0.08);
          border: 1px solid rgba(168,85,247,0.2);
          color: #d8b4fe;
        }

        /* ===== FEATURE GRID ===== */
        .feature-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;
          margin: 1.5rem 0;
        }

        .feature-item {
          background: rgba(15, 17, 32, 0.45);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          border: 1px solid rgba(255, 255, 255, 0.04);
          border-radius: 12px;
          padding: 1.25rem;
          transition: border-color 0.25s;
        }

        .feature-item:hover { border-color: rgba(168,85,247,0.25); }

        .feature-item-icon {
          width: 36px; height: 36px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 0.75rem;
        }

        .feature-item-title {
          font-size: 0.9rem;
          font-weight: 700;
          color: var(--text);
          margin-bottom: 0.35rem;
        }

        .feature-item-desc {
          font-size: 0.82rem;
          color: var(--text-muted);
          line-height: 1.6;
        }

        /* ===== CONFIG TABLE ===== */
        .config-table {
          width: 100%;
          border-collapse: collapse;
          margin: 1.25rem 0;
          font-size: 0.875rem;
        }

        .config-table th {
          text-align: left;
          padding: 0.65rem 1rem;
          background: var(--bg3);
          border: 1px solid var(--border);
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--text-muted);
        }

        .config-table th:first-child { border-radius: 8px 0 0 0; }
        .config-table th:last-child  { border-radius: 0 8px 0 0; }

        .config-table td {
          padding: 0.75rem 1rem;
          border: 1px solid var(--border);
          color: var(--text-dim);
          vertical-align: top;
          line-height: 1.65;
        }

        .config-table tr:last-child td:first-child { border-radius: 0 0 0 8px; }
        .config-table tr:last-child td:last-child  { border-radius: 0 0 8px 0; }

        .config-table tr:hover td { background: rgba(255,255,255,0.015); }

        .config-table .key-cell {
          font-family: ui-monospace, monospace;
          font-size: 0.82rem;
          color: var(--purple-bright);
          white-space: nowrap;
        }

        .config-table .default-cell {
          font-family: ui-monospace, monospace;
          font-size: 0.82rem;
          color: var(--green);
        }

        /* ===== STEP LIST ===== */
        .step-list {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          margin: 1.5rem 0;
        }

        .step-item {
          display: flex;
          gap: 1.25rem;
          align-items: flex-start;
        }

        .step-num {
          width: 34px; height: 34px;
          background: rgba(168,85,247,0.1);
          border: 1px solid rgba(168,85,247,0.25);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--purple-bright);
          flex-shrink: 0;
          margin-top: 2px;
        }

        .step-content { flex: 1; }
        .step-title { font-weight: 600; color: var(--text); margin-bottom: 0.3rem; font-size: 0.95rem; }
        .step-desc { font-size: 0.875rem; color: var(--text-muted); line-height: 1.65; }

        /* ===== BADGE PILLS ===== */
        .badge-row { display: flex; flex-wrap: wrap; gap: 0.5rem; margin: 0.75rem 0; }

        .badge {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          padding: 0.25rem 0.75rem;
          border-radius: 99px;
          font-size: 0.75rem;
          font-weight: 600;
          border: 1px solid;
        }

        .badge-purple { background: rgba(168,85,247,0.12); color: var(--purple-bright); border-color: rgba(168,85,247,0.25); }
        .badge-green  { background: rgba(34,197,94,0.1);  color: #86efac;              border-color: rgba(34,197,94,0.25);  }
        .badge-blue   { background: rgba(59,130,246,0.1); color: #93c5fd;              border-color: rgba(59,130,246,0.25); }
        .badge-pink   { background: rgba(236,72,153,0.1); color: #f9a8d4;              border-color: rgba(236,72,153,0.25); }
        .badge-amber  { background: rgba(245,158,11,0.1); color: #fcd34d;              border-color: rgba(245,158,11,0.25); }

        /* ===== HERO INTRO ===== */
        .docs-hero {
          margin-bottom: 3.5rem;
          padding-bottom: 2.5rem;
          border-bottom: 1px solid var(--border);
        }

        .docs-hero-label {
          display: inline-block;
          background: rgba(168,85,247,0.1);
          border: 1px solid rgba(168,85,247,0.25);
          color: var(--purple-bright);
          padding: 0.25rem 0.8rem;
          border-radius: 99px;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          margin-bottom: 1rem;
        }

        .docs-hero-title {
          font-size: clamp(1.9rem, 4vw, 2.8rem);
          font-weight: 900;
          letter-spacing: -0.03em;
          line-height: 1.1;
          margin-bottom: 1rem;
          background: linear-gradient(180deg, #ffffff 0%, #c8cfe0 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .docs-hero-desc {
          font-size: 1rem;
          color: var(--text-dim);
          line-height: 1.8;
          max-width: 660px;
          margin-bottom: 1.5rem;
        }

        /* ===== QUICK LINKS ===== */
        .quick-links {
          display: flex;
          flex-wrap: wrap;
          gap: 0.65rem;
          margin-top: 1.25rem;
        }

        .quick-link {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          background: var(--bg2);
          border: 1px solid var(--border);
          color: var(--text-dim);
          padding: 0.5rem 1rem;
          border-radius: 8px;
          font-size: 0.85rem;
          text-decoration: none;
          transition: border-color 0.2s, color 0.2s, background 0.2s;
        }

        .quick-link:hover {
          border-color: rgba(168,85,247,0.3);
          color: var(--text);
          background: rgba(168,85,247,0.05);
        }

        /* ===== MOBILE OVERLAY ===== */
        .mobile-sidebar-overlay {
          display: none;
        }

        /* ===== RESPONSIVE ===== */
        @media (max-width: 900px) {
          .docs-layout { grid-template-columns: 1fr; }
          .docs-sidebar { display: none; position: fixed; top: 60px; left: 0; height: calc(100vh - 60px); width: var(--sidebar-w); background: var(--bg); z-index: 90; border-right: 1px solid var(--border); overflow-y: auto; padding: 2rem 0 6rem 0; }
          .docs-sidebar.open { display: block; }
          .mobile-sidebar-overlay { display: block; position: fixed; inset: 0; z-index: 89; background: rgba(5,5,12,0.6); backdrop-filter: blur(4px); }
          .docs-content { padding: 2rem 1.5rem 5rem; }
          .hamburger { display: flex; }
          .feature-grid { grid-template-columns: 1fr; }
          .topnav-link span { display: none; }
          .docs-breadcrumb { display: none; }
        }

        @media (max-width: 600px) {
          .docs-topnav { padding: 0 1rem; }
          .docs-content { padding: 1.75rem 1rem 5rem; }
          .config-table { font-size: 0.8rem; }
        }
      `}</style>

      {/* ===== TOP NAV ===== */}
      <nav className="docs-topnav">
        <div className="docs-topnav-left">
          <button className="hamburger" onClick={() => setMobileNavOpen(o => !o)} aria-label="Toggle sidebar">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>

          <Link href="/" className="docs-logo">
            <div className="docs-logo-icon">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                <polyline points="4 17 10 11 4 5" />
                <line x1="12" y1="19" x2="20" y2="19" />
              </svg>
            </div>
            Scheduler
          </Link>

          <div className="docs-breadcrumb">
            <span className="docs-breadcrumb-sep">/</span>
            <span style={{ color: "var(--text-dim)" }}>Documentation</span>
          </div>
        </div>

        <div className="docs-topnav-right">
          <span className="version-badge">v1.1.0</span>
          <a href={PACKAGIST_URL} target="_blank" rel="noopener noreferrer" className="topnav-link">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
            </svg>
            <span>Packagist</span>
          </a>
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="topnav-link">
            <GitHubIcon size={14} />
            <span>GitHub</span>
          </a>
        </div>
      </nav>

      {/* Mobile sidebar overlay */}
      {mobileNavOpen && (
        <div className="mobile-sidebar-overlay" onClick={() => setMobileNavOpen(false)} />
      )}

      <div className="docs-layout">
        {/* ===== SIDEBAR ===== */}
        <aside className={`docs-sidebar${mobileNavOpen ? " open" : ""}`}>
          <div className="sidebar-section-label">Getting Started</div>
          {["overview", "installation"].map(id => (
            <button
              key={id}
              className={`sidebar-nav-item${activeSection === id ? " active" : ""}`}
              onClick={() => scrollTo(id)}
            >
              {NAV_SECTIONS.find(s => s.id === id)?.label}
            </button>
          ))}

          <div className="sidebar-section-label">Configuration</div>
          {["configuration", "security"].map(id => (
            <button
              key={id}
              className={`sidebar-nav-item${activeSection === id ? " active" : ""}`}
              onClick={() => scrollTo(id)}
            >
              {NAV_SECTIONS.find(s => s.id === id)?.label}
            </button>
          ))}

          <div className="sidebar-section-label">Usage & Testing</div>
          {["usage", "testing"].map(id => (
            <button
              key={id}
              className={`sidebar-nav-item${activeSection === id ? " active" : ""}`}
              onClick={() => scrollTo(id)}
            >
              {NAV_SECTIONS.find(s => s.id === id)?.label}
            </button>
          ))}
        </aside>

        {/* ===== MAIN CONTENT ===== */}
        <main className="docs-content">

          {/* HERO */}
          <div className="docs-hero">
            <div className="docs-hero-label">Documentation</div>
            <h1 className="docs-hero-title">
              Laravel Scheduler<br />Control Center
            </h1>
            <p className="docs-hero-desc">
              A breathtaking, premium, real-time developer dashboard for monitoring, searching, filtering, and manually executing
              Laravel scheduled tasks in a single click — fully inspired by Laravel Pulse.
            </p>
            <div className="badge-row">
              <span className="badge badge-purple">PHP 8.4+</span>
              <span className="badge badge-green">Laravel 11 / 12 / 13</span>
              <span className="badge badge-blue">MIT License</span>
              <span className="badge badge-amber">v1.1.0</span>
            </div>
            <div className="quick-links">
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="quick-link">
                <GitHubIcon size={14} />
                View on GitHub
              </a>
              <a href={PACKAGIST_URL} target="_blank" rel="noopener noreferrer" className="quick-link">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                </svg>
                Packagist
              </a>
              <button className="quick-link" onClick={() => scrollTo("installation")}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="16 16 12 20 8 16" />
                  <line x1="12" y1="4" x2="12" y2="20" />
                </svg>
                Installation Guide
              </button>
            </div>

            <img
              width="100%"
              height="auto"
              src="https://github.com/user-attachments/assets/ec89d1c2-3db4-498e-8450-690665523b14"
              style={{ borderRadius: "12px", border: "1px solid var(--border)", marginTop: "2.5rem", boxShadow: "0 20px 48px rgba(0,0,0,0.5)" }}
              alt="Dashboard Screenshot"
            />
          </div>

          {/* ========== OVERVIEW ========== */}
          <div className="doc-section">
            <SectionAnchor id="overview" />
            <div className="doc-section-header">
              <div className="doc-section-icon" style={{ background: "rgba(168,85,247,0.1)", color: "var(--purple)" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
                </svg>
              </div>
              <h2 className="doc-section-title">Overview</h2>
            </div>

            <p className="doc-p">
              <strong>devakshay/scheduler-list-laravel </strong> is a zero-dependency Laravel package that provides a
              stunning, self-contained web dashboard for your application&apos;s task scheduler. Once installed, visit
              <code className="inline-code">/schedulers</code> in your browser to see every registered scheduled task
              with its next run time, cron expression, type, and constraints — all in real time.
            </p>

            <h3 className="doc-h3">✨ Package Features</h3>
            <div className="feature-grid">
              <div className="feature-item">
                <div className="feature-item-icon" style={{ background: "rgba(168,85,247,0.1)", color: "var(--purple)" }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <div className="feature-item-title">Pulse-Style Dashboard</div>
                <div className="feature-item-desc">
                  A premium user interface featuring fluid modern glassmorphism panels, HSL colors, and subtle micro-animations.
                </div>
              </div>

              <div className="feature-item">
                <div className="feature-item-icon" style={{ background: "rgba(20,184,166,0.1)", color: "var(--teal)" }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="4" /><path d="M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
                  </svg>
                </div>
                <div className="feature-item-title">Steady Toggle Theme</div>
                <div className="feature-item-desc">
                  Full Dark and Light theme adaptability with local storage persistence and transition controls.
                </div>
              </div>

              <div className="feature-item">
                <div className="feature-item-icon" style={{ background: "rgba(236,72,153,0.1)", color: "var(--pink)" }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                </div>
                <div className="feature-item-title">Controlled Manual Triggering</div>
                <div className="feature-item-desc">
                  Optionally trigger Artisan commands, Closure callbacks, and shell jobs directly from the UI when explicitly enabled.
                </div>
              </div>

              <div className="feature-item">
                <div className="feature-item-icon" style={{ background: "rgba(34,197,94,0.1)", color: "var(--green)" }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="4 17 10 11 4 5" /><line x1="12" y1="19" x2="20" y2="19" />
                  </svg>
                </div>
                <div className="feature-item-title">Beautiful Built-in Console</div>
                <div className="feature-item-desc">
                  Executes and streams terminal logs in real-time within an interactive overlay (custom-designed in Xcode-dark and DevTools-light styles).
                </div>
              </div>

              <div className="feature-item">
                <div className="feature-item-icon" style={{ background: "rgba(59,130,246,0.1)", color: "var(--blue)" }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                  </svg>
                </div>
                <div className="feature-item-title">Fuzzy Search & Filtering</div>
                <div className="feature-item-desc">
                  Instantly search by command name, expression, or description. Filter tasks by type (Artisan, Callbacks, Shell) with active badge indicators.
                </div>
              </div>

              <div className="feature-item">
                <div className="feature-item-icon" style={{ background: "rgba(245,158,11,0.1)", color: "var(--amber)" }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </div>
                <div className="feature-item-title">Smart Meta Indicators</div>
                <div className="feature-item-desc">
                  Real-time next run schedules (Carbon countdowns), timezone details, total task count, and task constraints (e.g. withoutOverlapping, onOneServer).
                </div>
              </div>
            </div>
          </div>

          {/* ========== INSTALLATION ========== */}
          <div className="doc-section">
            <SectionAnchor id="installation" />
            <div className="doc-section-header">
              <div className="doc-section-icon" style={{ background: "rgba(34,197,94,0.1)", color: "var(--green)" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="16 16 12 20 8 16" /><line x1="12" y1="4" x2="12" y2="20" />
                </svg>
              </div>
              <h2 className="doc-section-title">Installation</h2>
            </div>

            <h3 className="doc-h3">Step 1 — Install via Composer</h3>
            <CodeBlock language="bash">{`composer require devakshay/scheduler-list-laravel`}</CodeBlock>

            <h3 className="doc-h3">Step 2 — Publish the Config File</h3>
            <p className="doc-p">
              Publish the simplified, clean configuration file to your application&apos;s <code className="inline-code">config/</code> directory:
            </p>
            <CodeBlock language="bash">{`php artisan vendor:publish --tag="scheduler-list-laravel-config"`}</CodeBlock>
          </div>

          {/* ========== CONFIGURATION ========== */}
          <div className="doc-section">
            <SectionAnchor id="configuration" />
            <div className="doc-section-header">
              <div className="doc-section-icon" style={{ background: "rgba(245,158,11,0.1)", color: "var(--amber)" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="3" /><path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14" />
                </svg>
              </div>
              <h2 className="doc-section-title">Configuration</h2>
            </div>

            <p className="doc-p">
              The published config file at <code className="inline-code">config/scheduler-list.php</code> structure is as follows:
            </p>

            <CodeBlock language="php">{`<?php

return [
    /*
     * The path/URL where the scheduler dashboard will be accessible.
     */
    'path' => env('SCHEDULER_LIST_PATH', 'schedulers'),

    /*
     * The middleware applied to the scheduler dashboard routes.
     * Keep auth enabled in production and add any tenant/admin/IP middleware your app needs.
     */
    'middleware' => ['web', 'auth'],

    /*
     * Optional Gate ability used by the package. The default Gate only grants access
     * in local environments; production apps should define this ability explicitly.
     */
    'ability' => env('SCHEDULER_LIST_ABILITY', 'viewSchedulerList'),

    /*
     * Optional authorization callback. Return true to allow access.
     */
    'authorize' => null,

    /*
     * Whether the scheduler dashboard is enabled.
     */
    'enabled' => env('SCHEDULER_LIST_ENABLED', false),

    /*
     * Allow developers to run scheduled tasks manually from the dashboard.
     */
    'manual_execution' => env('SCHEDULER_LIST_MANUAL_EXECUTION', false),

    /*
     * Maximum number of output characters returned to the browser after a manual run.
     */
    'output_limit' => 12000,
];`}</CodeBlock>

            <h3 className="doc-h3">Configuration Options</h3>
            <table className="config-table">
              <thead>
                <tr>
                  <th>Key</th>
                  <th>Type</th>
                  <th>Default</th>
                  <th>Description</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="key-cell">path</td>
                  <td>string</td>
                  <td className="default-cell">&apos;schedulers&apos;</td>
                  <td>The URL path where the dashboard is mounted.</td>
                </tr>
                <tr>
                  <td className="key-cell">middleware</td>
                  <td>array</td>
                  <td className="default-cell">['web', 'auth']</td>
                  <td>Middleware array stack. Add custom admin/IP protection middlewares here.</td>
                </tr>
                <tr>
                  <td className="key-cell">ability</td>
                  <td>string</td>
                  <td className="default-cell">&apos;viewSchedulerList&apos;</td>
                  <td>Optional gate authorization check name.</td>
                </tr>
                <tr>
                  <td className="key-cell">authorize</td>
                  <td>Closure|null</td>
                  <td className="default-cell">null</td>
                  <td>Optional authorization callback (e.g. fn($req) =&gt; true).</td>
                </tr>
                <tr>
                  <td className="key-cell">enabled</td>
                  <td>boolean</td>
                  <td className="default-cell">false</td>
                  <td>Master toggle to enable or disable the dashboard.</td>
                </tr>
                <tr>
                  <td className="key-cell">manual_execution</td>
                  <td>boolean</td>
                  <td className="default-cell">false</td>
                  <td>Controls whether users can trigger tasks manually via the UI.</td>
                </tr>
                <tr>
                  <td className="key-cell">output_limit</td>
                  <td>integer</td>
                  <td className="default-cell">12000</td>
                  <td>Max character length captured and returned from console tasks.</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* ========== SECURITY ========== */}
          <div className="doc-section">
            <SectionAnchor id="security" />
            <div className="doc-section-header">
              <div className="doc-section-icon" style={{ background: "rgba(236,72,153,0.1)", color: "var(--pink)" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              <h2 className="doc-section-title">Production Security</h2>
            </div>

            <div className="callout callout-warning">
              <span className="callout-icon">⚠️</span>
              <span>
                <strong>Never expose the dashboard publicly in production.</strong> It allows users
                to trigger arbitrary shell and artisan codes on your host machines. Protect it deliberately.
              </span>
            </div>

            <p className="doc-p">
              The dashboard is <strong>disabled by default</strong>. To use it safely in production, configure your environment variables:
            </p>
            <CodeBlock language="env">{`SCHEDULER_LIST_ENABLED=true
SCHEDULER_LIST_MANUAL_EXECUTION=false`}</CodeBlock>

            <h3 className="doc-h3">Option A — Define an Access Gate</h3>
            <p className="doc-p">Define the Gate inside your application&apos;s service providers:</p>
            <CodeBlock language="php">{`use Illuminate\\Support\\Facades\\Gate;

Gate::define('viewSchedulerList', function ($user) {
    return $user->is_admin;
});`}</CodeBlock>

            <h3 className="doc-h3">Option B — Direct Authorization Callback</h3>
            <p className="doc-p">Publish the config and register an inline authorize check callback:</p>
            <CodeBlock language="php">{`'authorize' => fn (\\Illuminate\\Http\\Request $request) => $request->user()?->is_admin === true,`}</CodeBlock>
          </div>

          {/* ========== USAGE ========== */}
          <div className="doc-section">
            <SectionAnchor id="usage" />
            <div className="doc-section-header">
              <div className="doc-section-icon" style={{ background: "rgba(20,184,166,0.1)", color: "var(--teal)" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
              </div>
              <h2 className="doc-section-title">Usage</h2>
            </div>

            <p className="doc-p">
              Register your scheduled tasks in <code className="inline-code">routes/console.php</code> (Laravel 11+):
            </p>

            <CodeBlock language="php">{`use Illuminate\\Support\\Facades\\Schedule;

Schedule::command('inspire')
    ->everyMinute()
    ->description('Displays a random motivational quote.');

Schedule::call(function () {
    echo "Processing database backups...";
})->everyFiveMinutes()->description('Database Backup');`}</CodeBlock>

            <h3 className="doc-h3">Step 1 — Start the Local Server</h3>
            <CodeBlock language="bash">{`php artisan serve`}</CodeBlock>

            <h3 className="doc-h3">Step 2 — Enable the Dashboard</h3>
            <p className="doc-p">Add this environment variable inside your local config <code className="inline-code">.env</code>:</p>
            <CodeBlock language="env">{`SCHEDULER_LIST_ENABLED=true`}</CodeBlock>

            <h3 className="doc-h3">Step 3 — Access and Trigger</h3>
            <p className="doc-p">
              Open <strong>👉 http://localhost:8000/schedulers</strong>.
              To unlock manual runs via the UI buttons, set:
            </p>
            <CodeBlock language="env">{`SCHEDULER_LIST_MANUAL_EXECUTION=true`}</CodeBlock>
          </div>

          {/* ========== TESTING ========== */}
          <div className="doc-section">
            <SectionAnchor id="testing" />
            <div className="doc-section-header">
              <div className="doc-section-icon" style={{ background: "rgba(34,197,94,0.1)", color: "var(--green)" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="9 11 12 14 22 4" /><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                </svg>
              </div>
              <h2 className="doc-section-title">Testing</h2>
            </div>

            <p className="doc-p">
              The package includes a comprehensive feature test suite validating routes, manual triggers, standard output streaming, and security blocks:
            </p>
            <CodeBlock language="bash">{`composer test`}</CodeBlock>
          </div>

          {/* ========== CONTRIBUTING & LICENSE ========== */}
          <div className="doc-section">
            <div className="doc-section-header">
              <div className="doc-section-icon" style={{ background: "rgba(168,85,247,0.1)", color: "var(--purple)" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              </div>
              <h2 className="doc-section-title">Contributing & License</h2>
            </div>

            <h3 className="doc-h3">🤝 Contributing</h3>
            <p className="doc-p">
              Contributions are welcome! Please feel free to open a Pull Request or report bugs in the GitHub Issues page.
            </p>

            <h3 className="doc-h3">📄 License</h3>
            <p className="doc-p">
              The MIT License (MIT). Please see the License File for more details.
            </p>
          </div>

        </main>
      </div>
    </>
  );
}
