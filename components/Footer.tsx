export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer
      style={{
        background: "oklch(0.15 0.045 237)",
        padding: "48px 24px",
        borderTop: "1px solid oklch(1 0 0 / 0.06)",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "24px",
        }}
      >
        <div>
          <div
            style={{
              fontFamily: "var(--font-schibsted), sans-serif",
              fontWeight: 900,
              fontSize: "1.0625rem",
              color: "white",
              letterSpacing: "-0.02em",
              marginBottom: "4px",
            }}
          >
            Frey&apos;s Handyman Services
          </div>
          <p style={{ color: "oklch(0.50 0.025 237)", fontSize: "0.8125rem" }}>
            Merced, CA · (209) 291-4793 · Veteran-Owned
          </p>
        </div>
        <nav aria-label="Footer navigation">
          <ul
            style={{
              display: "flex",
              gap: "24px",
              listStyle: "none",
              margin: 0,
              padding: 0,
            }}
          >
            {[
              ["Services", "#services"],
              ["About", "#about"],
              ["Reviews", "#reviews"],
              ["Contact", "#contact"],
            ].map(([label, href]) => (
              <li key={label}>
                <a
                  href={href}
                  style={{
                    color: "oklch(0.50 0.025 237)",
                    fontSize: "0.875rem",
                    textDecoration: "none",
                    fontWeight: 500,
                  }}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p style={{ color: "oklch(0.40 0.02 237)", fontSize: "0.8125rem" }}>
          © {year} Frey&apos;s Handyman Services · Veteran-Owned
        </p>
      </div>
    </footer>
  );
}
