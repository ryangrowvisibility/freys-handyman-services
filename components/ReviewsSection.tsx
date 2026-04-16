const reviews = [
  {
    quote:
      "Robert spent hours helping me research affordable fence materials by phone and computer, then installed the fence within my budget. Never seen that level of dedication.",
    context: "Fence Installation",
    stars: 5,
  },
  {
    quote:
      "Called on a Sunday for a plumbing repair. Robert arrived within 2 hours and completed the job for a fraction of what any plumber would have charged.",
    context: "Sunday Plumbing Repair",
    stars: 5,
  },
  {
    quote:
      "He assembled a bed frame, installed a new thermostat, and replaced a doorknob — all in one visit. Fast, efficient, great price, went above and beyond.",
    context: "Multiple Tasks, One Visit",
    stars: 5,
  },
];

export default function ReviewsSection() {
  return (
    <section
      id="reviews"
      style={{ background: "var(--bg)", padding: "96px 24px" }}
      aria-labelledby="reviews-heading"
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            marginBottom: "48px",
            flexWrap: "wrap",
            gap: "24px",
          }}
        >
          <div>
            <p
              style={{
                fontFamily: "var(--font-schibsted), sans-serif",
                fontWeight: 700,
                fontSize: "0.8125rem",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "var(--accent)",
                marginBottom: "10px",
              }}
            >
              Customer Reviews
            </p>
            <h2
              id="reviews-heading"
              style={{
                fontFamily: "var(--font-schibsted), sans-serif",
                fontWeight: 900,
                fontSize: "clamp(1.875rem, 4vw, 2.75rem)",
                letterSpacing: "-0.035em",
                color: "var(--text)",
                lineHeight: 1.1,
              }}
            >
              44 Reasons
              <br />
              to Call Frey&apos;s
            </h2>
          </div>
          <div
            style={{
              textAlign: "right",
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-schibsted), sans-serif",
                fontWeight: 900,
                fontSize: "3.5rem",
                color: "var(--text)",
                letterSpacing: "-0.04em",
                lineHeight: 1,
              }}
            >
              4.8
            </div>
            <div
              style={{
                color: "var(--accent)",
                fontSize: "1.125rem",
                letterSpacing: "0.05em",
                marginTop: "4px",
              }}
              aria-label="4.8 out of 5 stars"
            >
              ★★★★★
            </div>
            <div
              style={{
                color: "var(--text-muted)",
                fontSize: "0.8125rem",
                fontWeight: 500,
                marginTop: "4px",
              }}
            >
              44 Google reviews
            </div>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: "20px",
          }}
        >
          {reviews.map((r, i) => (
            <blockquote
              key={i}
              style={{
                background: "var(--surface)",
                borderRadius: "12px",
                padding: "28px 30px",
                margin: 0,
              }}
            >
              <div
                style={{
                  color: "var(--accent)",
                  fontSize: "0.875rem",
                  letterSpacing: "0.08em",
                  marginBottom: "14px",
                }}
                aria-label={`${r.stars} out of 5 stars`}
              >
                {"★".repeat(r.stars)}
              </div>
              <p
                style={{
                  fontFamily: "var(--font-young), serif",
                  color: "var(--text)",
                  fontSize: "0.9375rem",
                  lineHeight: 1.7,
                  fontStyle: "italic",
                  marginBottom: "18px",
                }}
              >
                &ldquo;{r.quote}&rdquo;
              </p>
              <footer
                style={{
                  fontFamily: "var(--font-schibsted), sans-serif",
                  fontWeight: 600,
                  fontSize: "0.8125rem",
                  color: "var(--text-muted)",
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                }}
              >
                {r.context}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
