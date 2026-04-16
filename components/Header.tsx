"use client";
import { useEffect, useState } from "react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition: "background 0.3s ease, box-shadow 0.3s ease",
        background: scrolled
          ? "oklch(0.19 0.055 237 / 0.96)"
          : "oklch(0.19 0.055 237 / 0.0)",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        boxShadow: scrolled ? "0 1px 0 oklch(1 0 0 / 0.06)" : "none",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 24px",
          height: "64px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <a
          href="/"
          style={{
            fontFamily: "var(--font-schibsted), sans-serif",
            fontWeight: 900,
            fontSize: "1.125rem",
            color: "white",
            textDecoration: "none",
            letterSpacing: "-0.02em",
          }}
        >
          Frey&apos;s{" "}
          <span style={{ color: "var(--accent)", fontWeight: 700 }}>
            Handyman
          </span>
        </a>
        <nav style={{ display: "flex", alignItems: "center", gap: "1.75rem" }}>
          {[
            ["Services", "#services"],
            ["About", "#about"],
            ["Reviews", "#reviews"],
            ["Contact", "#contact"],
          ].map(([label, href]) => (
            <a
              key={label}
              href={href}
              style={{
                color: "oklch(0.78 0.015 220)",
                fontSize: "0.875rem",
                fontWeight: 500,
                textDecoration: "none",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "white")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "oklch(0.78 0.015 220)")}
            >
              {label}
            </a>
          ))}
          <a
            href="tel:+12092914793"
            style={{
              background: "var(--accent)",
              color: "var(--hero-bg)",
              padding: "8px 20px",
              borderRadius: "6px",
              fontSize: "0.875rem",
              fontWeight: 800,
              textDecoration: "none",
              transition: "background 0.2s ease, transform 0.16s ease",
              letterSpacing: "0.01em",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "var(--accent-hover)")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "var(--accent)")}
            onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.97)")}
            onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            (209) 291-4793
          </a>
        </nav>
      </div>
    </header>
  );
}
