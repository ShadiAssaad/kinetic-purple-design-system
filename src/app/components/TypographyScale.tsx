import { fonts, sectionLabel } from "../../lib/kp-tokens";

const displayScale = [
  { label: "Display / 56", size: 56, weight: 900, sample: "Evolving Relationships" },
  { label: "H1 / 40", size: 40, weight: 900, sample: "Guiding data to deeper relationships" },
  { label: "H2 / 28", size: 28, weight: 900, sample: "Connect. Analyse. Empower. Expand." },
  { label: "H3 / 20", size: 20, weight: 700, sample: "Momentum K — relationship layers" },
];

const bodyScale = [
  { label: "Body Large / 18", size: 18, weight: 400, sample: "Kinetic Purple guides every interaction from first contact to lasting partnership." },
  { label: "Body / 16", size: 16, weight: 400, sample: "The combination of purple and black conveys depth, sophistication, and innovation." },
  { label: "Body Small / 14", size: 14, weight: 400, sample: "Use Gotham for interface copy, labels, and body paragraphs." },
  { label: "Caption / 12", size: 12, weight: 500, sample: "CAPTIONS, EYEBROWS & METADATA USE WIDE LETTER-SPACING" },
];

const families = [
  { name: "Nexa", role: "Display", weight: "Black 900", family: fonts.display, sample: "Kinetic Purple" },
  { name: "Gotham", role: "UI & Body", weight: "Book 400 / Bold 700 / Black 900", family: fonts.body, sample: "Guiding data to deeper relationships" },
  { name: "Montserrat", role: "Support & Data", weight: "Light–ExtraBold", family: fonts.support, sample: "Connect · Analyse · Empower · Expand" },
  { name: "TT Fors Trial", role: "Editorial Accent", weight: "Regular / Bold", family: fonts.accent, sample: "Evolving relationships together." },
];

export function TypographyScale() {
  return (
    <section id="typography" className="mb-16">
      <p className="mb-3" style={sectionLabel}>Typography</p>
      <h2 className="mb-3" style={{ fontSize: 40, color: "#0A0A0F" }}>A type system built for momentum.</h2>
      <p className="mb-10 max-w-2xl" style={{ fontSize: 16, fontFamily: fonts.body, fontWeight: 400, lineHeight: 1.6, color: "#6E6680" }}>
        Nexa Black drives headlines with bold, geometric confidence — echoing the logo's
        angular chevrons. Gotham carries the interface. Montserrat supports data and
        captions. TT Fors Trial adds editorial texture to brand storytelling.
      </p>

      {/* Font families */}
      <p className="mb-4" style={{ ...sectionLabel, color: "#6E6680" }}>Typefaces</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
        {families.map((f) => (
          <div key={f.name} className="p-5 rounded-[10px]" style={{ border: "1px solid rgba(0,0,0,0.08)" }}>
            <div className="flex items-baseline justify-between mb-3">
              <p style={{ fontSize: 14, fontFamily: fonts.body, fontWeight: 700, color: "#0A0A0F" }}>{f.name}</p>
              <p style={{ fontSize: 11, fontFamily: fonts.mono, color: "#7340FF", textTransform: "uppercase", letterSpacing: "0.1em" }}>{f.role}</p>
            </div>
            <p style={{ fontFamily: f.family, fontSize: 28, fontWeight: f.name === "Nexa" ? 900 : 400, color: "#0A0A0F", lineHeight: 1.3, marginBottom: 8 }}>
              {f.sample}
            </p>
            <p style={{ fontSize: 12, fontFamily: fonts.mono, color: "#6E6680" }}>Weights: {f.weight}</p>
          </div>
        ))}
      </div>

      {/* Display / heading scale */}
      <p className="mb-4" style={{ ...sectionLabel, color: "#6E6680" }}>Display &amp; Headings — Nexa</p>
      <div className="flex flex-col gap-6 mb-10">
        {displayScale.map((s) => (
          <div key={s.label} className="flex flex-col md:flex-row md:items-end md:gap-6 pb-5" style={{ borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
            <span style={{ width: 110, flexShrink: 0, fontSize: 12, fontFamily: fonts.mono, color: "#7340FF", marginBottom: 8 }}>{s.label}</span>
            <p style={{ fontFamily: fonts.display, fontWeight: s.weight, fontSize: s.size, lineHeight: 1.15, color: "#0A0A0F", margin: 0 }}>{s.sample}</p>
          </div>
        ))}
      </div>

      {/* Body scale */}
      <p className="mb-4" style={{ ...sectionLabel, color: "#6E6680" }}>Body &amp; UI Text — Gotham</p>
      <div className="flex flex-col gap-5">
        {bodyScale.map((s) => (
          <div key={s.label} className="flex flex-col md:flex-row md:items-start md:gap-6 pb-5" style={{ borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
            <span style={{ width: 110, flexShrink: 0, fontSize: 12, fontFamily: fonts.mono, color: "#7340FF", marginBottom: 6 }}>{s.label}</span>
            <p style={{
              fontFamily: fonts.body, fontWeight: s.weight, fontSize: s.size, lineHeight: 1.6, color: "#0A0A0F", margin: 0,
              letterSpacing: s.size === 12 ? "0.12em" : "normal",
              textTransform: s.size === 12 ? "uppercase" : "none",
            }}>{s.sample}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
