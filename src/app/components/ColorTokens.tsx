import { primaryColors, secondaryColors, gradients, accentText, fonts, ink, sectionLabel, textStyles } from "../../lib/kp-tokens";

const tints = [100, 80, 60, 40, 20];

function mixWithWhite(hex: string, amount: number) {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  const mix = (c: number) => Math.round(c + (255 - c) * (1 - amount / 100));
  return `rgb(${mix(r)}, ${mix(g)}, ${mix(b)})`;
}

// White only where it reaches 4.5:1 on the tint: Midnight Black down to 60%, solid Cosmic Purple.
function tintText(hex: string, amount: number) {
  const lowest = hex === "#000000" ? 60 : 100;
  return amount >= lowest ? "#FFFFFF" : ink;
}

const contrastRules = [
  { wrong: "Black body text on Cosmic Purple", why: "Fails WCAG AA — always use white text on Cosmic Purple" },
  { wrong: "A bright accent as text on white", why: "Insufficient contrast — use the accent's dark text shade instead" },
  { wrong: "White text on Aqua Charge, Magenta Mist, Light Blue or Blazing Coral", why: "Fails WCAG AA — bright accents always take dark text" },
  { wrong: "Two secondary colours adjacent without Midnight Black or white separation", why: "Creates visual vibration — separate vibrant pairs with a neutral" },
];

export function ColorTokens() {
  return (
    <section id="color" className="mb-16">
      <p className="mb-3" style={sectionLabel}>Color System</p>
      <h2 className="mb-3" style={{ ...textStyles.heading2, color: "#0A0A0F" }}>
        Two primaries. Four accents. Total intent.
      </h2>
      <p className="mb-10 max-w-2xl" style={{ ...textStyles.body, color: "#6E6680" }}>
        Midnight Black and Cosmic Purple carry the brand's weight — depth, sophistication,
        motion. Aqua Charge, Magenta Mist, Light Blue, and Blazing Coral introduce energy
        and human warmth. Use the primaries first; bring in accents to add life.
      </p>

      {/* Primary colours */}
      <p className="mb-4" style={{ ...textStyles.label, color: "#0A0A0F" }}>Primary Colours</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        {primaryColors.map((c) => (
          <div key={c.hex} className="rounded-[10px] overflow-hidden" style={{ border: "1px solid rgba(0,0,0,0.08)" }}>
            <div
              className="flex flex-col justify-end p-5"
              style={{ background: c.hex, height: 140, color: c.textOn }}
            >
              <p style={{ ...textStyles.heading4, textTransform: "uppercase", letterSpacing: "0.04em" }}>
                {c.name}
              </p>
            </div>
            <div className="flex" style={{ height: 48 }}>
              {tints.map((t) => (
                <div key={t} className="flex-1 flex items-end justify-center pb-1" style={{ background: mixWithWhite(c.hex, t) }}>
                  <span style={{ ...textStyles.micro, fontFamily: fonts.mono, color: tintText(c.hex, t) }}>{t}%</span>
                </div>
              ))}
            </div>
            <div className="p-4 grid grid-cols-2 gap-1" style={{ background: "#FFFFFF" }}>
              <span style={{ ...textStyles.caption, fontFamily: fonts.mono, color: "#0A0A0F" }}>{c.hex}</span>
              <span style={{ ...textStyles.caption, fontFamily: fonts.mono, color: "#6E6680", textAlign: "right" }}>{c.pantone}</span>
              <span style={{ ...textStyles.caption, fontFamily: fonts.mono, color: "#6E6680" }}>{c.rgb}</span>
              <span style={{ ...textStyles.caption, fontFamily: fonts.mono, color: "#6E6680", textAlign: "right" }}>{c.cmyk}</span>
            </div>
            <p className="px-4 pb-4" style={{ ...textStyles.caption, color: "#6E6680" }}>{c.role}</p>
          </div>
        ))}
      </div>

      {/* Secondary colours */}
      <p className="mb-4" style={{ ...textStyles.label, color: "#0A0A0F" }}>Secondary Colours</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {secondaryColors.map((c) => (
          <div key={c.hex} className="rounded-[10px] overflow-hidden" style={{ border: "1px solid rgba(0,0,0,0.08)" }}>
            <div className="flex items-end p-3" style={{ background: c.hex, height: 92, color: c.textOn }}>
              <p style={{ ...textStyles.label, textTransform: "uppercase" }}>{c.name}</p>
            </div>
            <div className="flex" style={{ height: 32 }}>
              {tints.map((t) => (
                <div key={t} style={{ flex: 1, background: mixWithWhite(c.hex, t) }} />
              ))}
            </div>
            <div className="p-3">
              <p style={{ ...textStyles.caption, fontFamily: fonts.mono, color: "#0A0A0F" }}>{c.hex}</p>
              <p style={{ ...textStyles.micro, fontFamily: fonts.mono, color: "#6E6680" }}>{c.pantone}</p>
              <p style={{ ...textStyles.labelS, color: c.textOnWhite }}>Text on white: {c.textOnWhite}</p>
              <p className="mt-2" style={{ ...textStyles.caption, color: "#6E6680" }}>{c.role}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Gradients */}
      <p className="mb-4" style={{ ...textStyles.label, color: "#0A0A0F" }}>Signature Gradients</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
        {Object.entries(gradients).map(([name, value]) => (
          <div key={name} className="rounded-[10px] overflow-hidden" style={{ border: "1px solid rgba(0,0,0,0.08)" }}>
            <div style={{ height: 88, background: value }} />
            <div className="p-3">
              <p style={{ ...textStyles.label, color: "#0A0A0F", textTransform: "capitalize" }}>{name}</p>
              <p style={{ ...textStyles.micro, fontFamily: fonts.mono, color: "#6E6680", wordBreak: "break-all" }}>{value}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="mb-10 -mt-6" style={{ ...textStyles.bodyS, color: "#6E6680" }}>
        Gradients are reserved for hero backgrounds, brand illustration, and inverted logo
        treatments. Never apply a gradient to UI components, buttons, or text.
      </p>

      {/* Contrast rules */}
      <div className="p-6 rounded-[10px]" style={{ background: "#FFF1ED", border: "1px solid rgba(255,107,87,0.25)" }}>
        <p className="mb-4" style={{ ...textStyles.label, color: accentText.coral }}>Contrast Rules — Non-Negotiable</p>
        <div className="flex flex-col gap-3">
          {contrastRules.map((r) => (
            <div key={r.wrong} className="flex items-start gap-3">
              <span style={{ ...textStyles.label, color: accentText.coral }}>×</span>
              <div>
                <span style={{ ...textStyles.label, color: "#0A0A0F" }}>{r.wrong}</span>
                <span style={{ ...textStyles.bodyS, color: "#6E6680" }}> — {r.why}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
