"use client";

export default function ContactSection() {
  return (
    <section
      id="contact"
      style={{ background: "var(--hero-bg)", padding: "96px 24px" }}
      aria-labelledby="contact-heading"
    >
      {/* Subtle grid */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(oklch(1 0 0 / 0.025) 1px, transparent 1px), linear-gradient(90deg, oklch(1 0 0 / 0.025) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          maxWidth: "760px",
          margin: "0 auto",
          textAlign: "center",
          position: "relative",
          zIndex: 1,
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-schibsted), sans-serif",
            fontWeight: 700,
            fontSize: "0.8125rem",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "var(--accent)",
            marginBottom: "12px",
          }}
        >
          Free Estimate
        </p>
        <h2
          id="contact-heading"
          style={{
            fontFamily: "var(--font-schibsted), sans-serif",
            fontWeight: 900,
            fontSize: "clamp(2.25rem, 5vw, 3.5rem)",
            letterSpacing: "-0.035em",
            color: "white",
            lineHeight: 1.05,
            marginBottom: "16px",
          }}
        >
          Ready to Cross It Off
          <br />
          Your List?
        </h2>
        <p
          style={{
            fontFamily: "var(--font-young), serif",
            color: "oklch(0.72 0.018 225)",
            fontSize: "1.0625rem",
            lineHeight: 1.7,
            marginBottom: "40px",
            maxWidth: "440px",
            margin: "0 auto 40px",
          }}
        >
          Call Robert for a free estimate. He&apos;s available Monday through
          Saturday 7am–8pm, and Sundays 10am–5pm. Often same day.
        </p>
        <a
          href="tel:+12092914793"
          aria-label="Call Robert Frey at (209) 291-4793"
          style={{
            display: "inline-block",
            background: "var(--accent)",
            color: "var(--hero-bg)",
            padding: "20px 52px",
            borderRadius: "10px",
            fontSize: "1.25rem",
            fontWeight: 900,
            textDecoration: "none",
            fontFamily: "var(--font-schibsted), sans-serif",
            letterSpacing: "0.01em",
            transition: "background 0.2s ease, transform 0.16s ease",
            boxShadow: "0 4px 24px oklch(0.72 0.14 82 / 0.35)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "var(--accent-hover)";
            e.currentTarget.style.transform = "translateY(-2px)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "var(--accent)";
            e.currentTarget.style.transform = "translateY(0)";
          }}
          onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.97)")}
          onMouseUp={(e) => (e.currentTarget.style.transform = "translateY(-2px)")}
        >
          (209) 291-4793
        </a>
        <p
          style={{
            color: "oklch(0.55 0.02 225)",
            fontSize: "0.875rem",
            marginTop: "18px",
            fontWeight: 500,
          }}
        >
          Mon–Sat 7am–8pm · Sun 10am–5pm · Free estimates
        </p>
      </div>
    </section>
  );
}
