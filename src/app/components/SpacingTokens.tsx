import { fonts, sectionLabel } from "../../lib/kp-tokens";

const spacing = [
  { name: "space-1", px: 4 },
  { name: "space-2", px: 8 },
  { name: "space-3", px: 12 },
  { name: "space-4", px: 16 },
  { name: "space-5", px: 24 },
  { name: "space-6", px: 32 },
  { name: "space-7", px: 48 },
  { name: "space-8", px: 64 },
];

const radii = [
  { name: "radius-sm", value: "calc(var(--radius) - 4px)", px: 6 },
  { name: "radius-md", value: "calc(var(--radius) - 2px)", px: 8 },
  { name: "radius-lg", value: "var(--radius)", px: 10 },
  { name: "radius-xl", value: "calc(var(--radius) + 4px)", px: 14 },
  { name: "radius-full", value: "9999px", px: 9999 },
];

export function SpacingTokens() {
  return (
    <section id="spacing" className="mb-16">
      <p className="mb-3" style={sectionLabel}>Spacing &amp; Radius</p>
      <h2 className="mb-3" style={{ fontSize: 40, color: "#0A0A0F" }}>An 8px rhythm, sharpened with angular accents.</h2>
      <p className="mb-10 max-w-2xl" style={{ fontSize: 16, fontFamily: fonts.body, fontWeight: 400, lineHeight: 1.6, color: "#6E6680" }}>
        Layouts are built on a 4/8px base scale. Corners stay soft on UI surfaces — radius
        is restrained so the angular Momentum K mark remains the system's sharpest shape.
      </p>

      <p className="mb-4" style={{ ...sectionLabel, color: "#6E6680" }}>Spacing Scale</p>
      <div className="flex flex-col gap-3 mb-10">
        {spacing.map((s) => (
          <div key={s.name} className="flex items-center gap-4">
            <span style={{ width: 90, fontSize: 12, fontFamily: fonts.mono, color: "#7340FF" }}>{s.name}</span>
            <div style={{ width: s.px, height: 16, background: "#7340FF", borderRadius: 2 }} />
            <span style={{ fontSize: 12, fontFamily: fonts.mono, color: "#6E6680" }}>{s.px}px</span>
          </div>
        ))}
      </div>

      <p className="mb-4" style={{ ...sectionLabel, color: "#6E6680" }}>Radius Scale</p>
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
        {radii.map((r) => (
          <div key={r.name} className="flex flex-col items-center gap-2">
            <div style={{ width: 64, height: 64, background: "#ECE3FF", borderRadius: r.value, border: "1px solid rgba(115,64,255,0.2)" }} />
            <span style={{ fontSize: 12, fontFamily: fonts.mono, color: "#0A0A0F" }}>{r.name}</span>
            <span style={{ fontSize: 11, fontFamily: fonts.mono, color: "#6E6680" }}>{r.name === "radius-full" ? "9999px" : r.value}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
