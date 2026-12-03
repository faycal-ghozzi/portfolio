"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "@/contexts/lang-context";

const CV_FILES = {
  en: "/CV_Faycal_GHOZZI_EN.pdf",
  fr: "/CV_Faycal_GHOZZI_FR.pdf",
} as const;

export function CvDownload() {
  const { lang, DATA } = useLang();
  const s = DATA.sections;
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const options = [
    { key: "en" as const, label: s.cvEnglish, flag: "🇬🇧" },
    { key: "fr" as const, label: s.cvFrench, flag: "🇫🇷" },
  ].sort((a, b) => (a.key === lang ? -1 : b.key === lang ? 1 : 0));

  return (
    <div ref={rootRef} style={{ position: "relative", display: "inline-block" }}>
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        style={{
          background: "var(--pg-surface)",
          color: open ? "var(--pg-primary)" : "var(--pg-text)",
          padding: "15px 30px",
          borderRadius: "100px",
          fontWeight: 700,
          fontSize: "15px",
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
          border: `2px solid ${open ? "var(--pg-primary)" : "var(--pg-border)"}`,
          transition: "all 0.25s var(--pg-ease)",
          cursor: "pointer",
          fontFamily: "inherit",
        }}
      >
        {s.aboutResume}
        <span aria-hidden style={{ fontSize: "11px", transform: open ? "rotate(180deg)" : "none", transition: "transform 0.2s" }}>
          ▼
        </span>
      </button>

      {open && (
        <div
          role="menu"
          aria-label={s.cvChoose}
          style={{
            position: "absolute",
            top: "calc(100% + 10px)",
            left: 0,
            minWidth: "220px",
            background: "var(--pg-surface)",
            border: "1.5px solid var(--pg-border)",
            borderRadius: "18px",
            boxShadow: "var(--pg-shadow-lg)",
            padding: "8px",
            zIndex: 20,
          }}
        >
          <div
            style={{
              fontSize: "11px",
              fontWeight: 800,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "var(--pg-text3)",
              padding: "8px 12px 6px",
            }}
          >
            {s.cvChoose}
          </div>
          {options.map((o) => (
            <a
              key={o.key}
              role="menuitem"
              href={CV_FILES[o.key]}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "10px 12px",
                borderRadius: "12px",
                fontWeight: 700,
                fontSize: "14px",
                color: "var(--pg-text)",
                textDecoration: "none",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = "var(--pg-primary-bg)";
                (e.currentTarget as HTMLElement).style.color = "var(--pg-primary)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "transparent";
                (e.currentTarget as HTMLElement).style.color = "var(--pg-text)";
              }}
            >
              <span aria-hidden>{o.flag}</span>
              {o.label}
              <span style={{ marginLeft: "auto", fontSize: "12px", color: "var(--pg-text3)" }}>PDF</span>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
