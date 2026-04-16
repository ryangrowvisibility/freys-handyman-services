"use client";

const services = [
  {
    num: "01",
    name: "Fence Installation",
    desc: "Full wood and picket fence installation — Robert helps you source the right materials within your budget before a single post goes in.",
  },
  {
    num: "02",
    name: "Plumbing Repair",
    desc: "Same-day plumbing repairs at a fraction of what licensed plumbers charge. Available Sundays. He arrives within hours.",
  },
  {
    num: "03",
    name: "Carpentry",
    desc: "Custom shelves, cabinets, and finish carpentry. Solid work that holds.",
  },
  {
    num: "04",
    name: "Lock & Doorknob Installation",
    desc: "Smart thermostat installation, doorknob replacement, and lock upgrades. Often done alongside other tasks in the same visit.",
  },
  {
    num: "05",
    name: "Furniture Assembly",
    desc: "Bed frames, shelving, appliances — fast and efficient. Robert batches tasks so your time is never wasted.",
  },
  {
    num: "06",
    name: "General Home Repairs",
    desc: "Any repair your home needs. Robert handles multiple items per visit and explains everything as he goes.",
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      style={{ background: "var(--bg)", padding: "96px 24px" }}
      aria-labelledby="services-heading"
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 2fr",
            gap: "64px",
            marginBottom: "64px",
            alignItems: "end",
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
              Services
            </p>
            <h2
              id="services-heading"
              style={{
                fontFamily: "var(--font-schibsted), sans-serif",
                fontWeight: 900,
                fontSize: "clamp(2rem, 4vw, 3rem)",
                letterSpacing: "-0.035em",
                color: "var(--text)",
                lineHeight: 1.05,
              }}
            >
              What Robert
              <br />
              Gets Done
            </h2>
          </div>
          <p
            style={{
              fontFamily: "var(--font-young), serif",
              color: "var(--text-muted)",
              fontSize: "1rem",
              lineHeight: 1.75,
              maxWidth: "520px",
              paddingBottom: "4px",
            }}
          >
            Robert handles multiple tasks per visit to maximize value for you. If
            you have a list, bring it — he&apos;ll work through it efficiently and
            tell you exactly what everything costs before starting.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
            gap: "1px",
            background: "var(--border)",
            borderRadius: "12px",
            overflow: "hidden",
          }}
        >
          {services.map((svc) => (
            <ServiceItem key={svc.num} svc={svc} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceItem({ svc }: { svc: (typeof services)[0] }) {
  return (
    <div
      style={{
        background: "var(--bg)",
        padding: "28px 32px",
        transition: "background 0.2s ease",
      }}
      onMouseEnter={(e) =>
        ((e.currentTarget as HTMLDivElement).style.background = "var(--surface)")
      }
      onMouseLeave={(e) =>
        ((e.currentTarget as HTMLDivElement).style.background = "var(--bg)")
      }
    >
      <div
        style={{
          fontFamily: "var(--font-schibsted), sans-serif",
          fontWeight: 900,
          fontSize: "0.75rem",
          color: "var(--accent)",
          letterSpacing: "0.1em",
          marginBottom: "10px",
        }}
      >
        {svc.num}
      </div>
      <h3
        style={{
          fontFamily: "var(--font-schibsted), sans-serif",
          fontWeight: 700,
          fontSize: "1.0625rem",
          color: "var(--text)",
          letterSpacing: "-0.015em",
          marginBottom: "8px",
        }}
      >
        {svc.name}
      </h3>
      <p
        style={{
          fontFamily: "var(--font-young), serif",
          color: "var(--text-muted)",
          fontSize: "0.9375rem",
          lineHeight: 1.65,
        }}
      >
        {svc.desc}
      </p>
    </div>
  );
}
