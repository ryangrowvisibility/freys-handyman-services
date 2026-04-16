export default function AboutSection() {
  return (
    <section
      id="about"
      style={{ background: "var(--surface)", padding: "96px 24px" }}
      aria-labelledby="about-heading"
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1.2fr 1fr",
          gap: "80px",
          alignItems: "center",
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
              marginBottom: "12px",
            }}
          >
            About Robert
          </p>
          <h2
            id="about-heading"
            style={{
              fontFamily: "var(--font-schibsted), sans-serif",
              fontWeight: 900,
              fontSize: "clamp(1.875rem, 3.5vw, 2.75rem)",
              letterSpacing: "-0.035em",
              color: "var(--text)",
              lineHeight: 1.08,
              marginBottom: "24px",
            }}
          >
            He Tells You
            <br />
            What He&apos;s Doing.
            <br />
            And Why.
          </h2>
          <p
            style={{
              fontFamily: "var(--font-young), serif",
              color: "var(--text-muted)",
              fontSize: "1rem",
              lineHeight: 1.75,
              marginBottom: "18px",
              maxWidth: "480px",
            }}
          >
            Robert Frey is a veteran who brings the same discipline to home
            repair that he brought to his service — show up on time, be honest
            about what&apos;s needed, and leave the job done right. No surprise
            bills. No runaround.
          </p>
          <p
            style={{
              fontFamily: "var(--font-young), serif",
              color: "var(--text-muted)",
              fontSize: "1rem",
              lineHeight: 1.75,
              maxWidth: "480px",
            }}
          >
            He&apos;s active in the Merced community — you&apos;ll find him
            recommended by name in local Facebook groups — and his customers
            keep coming back because he builds long-term relationships, not
            just jobs.
          </p>
        </div>

        {/* Right: credential blocks */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {[
            {
              top: "Veteran-Owned",
              bot: "Military discipline and integrity in every job",
            },
            {
              top: "4.8★ / 44 Reviews",
              bot: "One of Merced's highest-rated handymen on Google",
            },
            {
              top: "Honest Pricing",
              bot: "He explains what work involves and what it costs — before starting",
            },
            {
              top: "Same-Day Available",
              bot: "Often responds and arrives within hours of your call",
            },
            {
              top: "Mon–Sat 7am–8pm",
              bot: "Sunday hours: 10am–5pm",
            },
          ].map((item) => (
            <div
              key={item.top}
              style={{
                background: "var(--bg)",
                borderRadius: "10px",
                padding: "18px 22px",
                display: "flex",
                gap: "16px",
                alignItems: "flex-start",
              }}
            >
              <div
                style={{
                  width: "8px",
                  height: "8px",
                  minWidth: "8px",
                  borderRadius: "50%",
                  background: "var(--accent)",
                  marginTop: "6px",
                }}
              />
              <div>
                <div
                  style={{
                    fontFamily: "var(--font-schibsted), sans-serif",
                    fontWeight: 700,
                    fontSize: "0.9375rem",
                    color: "var(--text)",
                    letterSpacing: "-0.01em",
                    marginBottom: "3px",
                  }}
                >
                  {item.top}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-young), serif",
                    color: "var(--text-muted)",
                    fontSize: "0.875rem",
                    lineHeight: 1.5,
                  }}
                >
                  {item.bot}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
