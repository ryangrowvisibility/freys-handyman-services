"use client";

export default function HeroSection() {
  return (
    <section
      style={{
        position: "relative",
        minHeight: "100dvh",
        background: "var(--hero-bg)",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
      }}
      aria-label="Hero"
    >
      {/* Decorative "4.8" — the rating as the hero element */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          right: "-0.06em",
          bottom: "-0.08em",
          fontFamily: "var(--font-schibsted), sans-serif",
          fontWeight: 900,
          fontSize: "clamp(260px, 34vw, 500px)",
          lineHeight: 1,
          color: "oklch(1 0 0 / 0.04)",
          userSelect: "none",
          letterSpacing: "-0.04em",
        }}
      >
        4.8
      </div>

      {/* Subtle diagonal grid pattern */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(oklch(1 0 0 / 0.03) 1px, transparent 1px), linear-gradient(90deg, oklch(1 0 0 / 0.03) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          zIndex: 0,
        }}
      />

      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "120px 24px 80px",
          position: "relative",
          zIndex: 1,
          width: "100%",
        }}
      >
        <div style={{ maxWidth: "680px" }}>
          {/* Veteran badge */}
          <div
            className="fade-in"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              background: "oklch(0.72 0.14 82 / 0.12)",
              border: "1px solid oklch(0.72 0.14 82 / 0.35)",
              borderRadius: "8px",
              padding: "8px 18px",
              marginBottom: "32px",
              animationDelay: "0.05s",
            }}
          >
            {/* US flag / veteran star SVG */}
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="var(--accent)"
              aria-hidden="true"
            >
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            <span
              style={{
                fontFamily: "var(--font-schibsted), sans-serif",
                fontWeight: 700,
                fontSize: "0.875rem",
                color: "var(--accent)",
                letterSpacing: "0.05em",
                textTransform: "uppercase",
              }}
            >
              Veteran-Owned Business
            </span>
          </div>

          <h1
            className="fade-up"
            style={{
              fontFamily: "var(--font-schibsted), sans-serif",
              fontWeight: 900,
              fontSize: "clamp(2.5rem, 6vw, 4.25rem)",
              lineHeight: 1.04,
              letterSpacing: "-0.035em",
              color: "white",
              marginBottom: "20px",
              animationDelay: "0.12s",
            }}
          >
            Honest Pricing.
            <br />
            <span style={{ color: "var(--accent)" }}>Done Right.</span>
          </h1>

          <p
            className="fade-up"
            style={{
              fontFamily: "var(--font-young), serif",
              color: "oklch(0.76 0.018 225)",
              fontSize: "1.125rem",
              lineHeight: 1.7,
              marginBottom: "36px",
              animationDelay: "0.2s",
              maxWidth: "500px",
            }}
          >
            Robert Frey brings military precision to every home repair. He
            explains what he&apos;s doing, why, and what it costs — no
            surprises.
          </p>

          {/* Stats strip */}
          <div
            className="fade-up"
            style={{
              display: "flex",
              gap: "36px",
              flexWrap: "wrap",
              marginBottom: "40px",
              animationDelay: "0.26s",
            }}
          >
            {[
              { v: "4.8★", l: "Google Rating" },
              { v: "44", l: "Five-Star Reviews" },
              { v: "Same Day", l: "Often Available" },
            ].map((s) => (
              <div key={s.l}>
                <div
                  style={{
                    fontFamily: "var(--font-schibsted), sans-serif",
                    fontWeight: 800,
                    fontSize: "1.5rem",
                    color: "var(--accent)",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {s.v}
                </div>
                <div
                  style={{
                    color: "oklch(0.60 0.02 225)",
                    fontSize: "0.8125rem",
                    fontWeight: 500,
                    marginTop: "2px",
                  }}
                >
                  {s.l}
                </div>
              </div>
            ))}
          </div>

          <div
            className="fade-up"
            style={{
              display: "flex",
              gap: "14px",
              flexWrap: "wrap",
              animationDelay: "0.32s",
            }}
          >
            <a
              href="tel:+12092914793"
              style={{
                background: "var(--accent)",
                color: "var(--hero-bg)",
                padding: "16px 36px",
                borderRadius: "8px",
                fontSize: "1.0625rem",
                fontWeight: 800,
                textDecoration: "none",
                fontFamily: "var(--font-schibsted), sans-serif",
                letterSpacing: "0.01em",
                transition: "background 0.2s ease, transform 0.16s ease",
                display: "inline-block",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "var(--accent-hover)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "var(--accent)")}
              onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.97)")}
              onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              Call Robert: (209) 291-4793
            </a>
            <a
              href="#services"
              style={{
                color: "oklch(0.82 0.015 220)",
                padding: "16px 28px",
                borderRadius: "8px",
                fontSize: "0.9375rem",
                fontWeight: 600,
                textDecoration: "none",
                border: "1px solid oklch(1 0 0 / 0.18)",
                transition: "border-color 0.2s ease, color 0.2s ease",
                display: "inline-block",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "oklch(1 0 0 / 0.4)";
                e.currentTarget.style.color = "white";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "oklch(1 0 0 / 0.18)";
                e.currentTarget.style.color = "oklch(0.82 0.015 220)";
              }}
            >
              See Services
            </a>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "100px",
          background: "linear-gradient(to bottom, transparent, var(--bg))",
          zIndex: 1,
        }}
      />
    </section>
  );
}
