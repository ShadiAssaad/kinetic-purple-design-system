import a01 from "../../assets/arrows/Kinetic-Purple-Arrows-01.svg?url";
import a02 from "../../assets/arrows/Kinetic-Purple-Arrows-02.svg?url";
import a03 from "../../assets/arrows/Kinetic-Purple-Arrows-03.svg?url";
import a04 from "../../assets/arrows/Kinetic-Purple-Arrows-04.svg?url";
import a05 from "../../assets/arrows/Kinetic-Purple-Arrows-05.svg?url";
import a06 from "../../assets/arrows/Kinetic-Purple-Arrows-06.svg?url";
import gradient1 from "../../assets/arrows/Kinetic-Purple-Arrows-08.svg?url";
import gradient2 from "../../assets/arrows/Kinetic-Purple-Arrows-13.svg?url";
import diamond1 from "../../assets/arrows/Kinetic-Purple-Arrows-20.svg?url";
import diamond2 from "../../assets/arrows/Kinetic-Purple-Arrows-21.svg?url";
import diamond3 from "../../assets/arrows/Kinetic-Purple-Arrows-22.svg?url";
import diamond4 from "../../assets/arrows/Kinetic-Purple-Arrows-23.svg?url";
import { fonts, sectionLabel } from "../../lib/kp-tokens";

const arrowColors = [
  { src: a05, name: "Cosmic Purple", bg: "#FAF9FC" },
  { src: a01, name: "Light Blue", bg: "#FAF9FC" },
  { src: a02, name: "Aqua Charge", bg: "#FAF9FC" },
  { src: a03, name: "Magenta Mist", bg: "#FAF9FC" },
  { src: a04, name: "Blazing Coral", bg: "#FAF9FC" },
  { src: a06, name: "Outline", bg: "#FAF9FC", invert: true },
];

const diamonds = [
  { src: diamond1, name: "Purple grid" },
  { src: diamond2, name: "Magenta diamond" },
  { src: diamond3, name: "Purple diamond" },
  { src: diamond4, name: "Aqua diamond" },
];

export function GraphicDeviceShowcase() {
  return (
    <section id="patterns" className="mb-16">
      <p className="mb-3" style={sectionLabel}>Graphic Device — Momentum K</p>
      <h2 className="mb-3" style={{ fontSize: 40, color: "#0A0A0F" }}>Thin to bold. Always moving forward.</h2>
      <p className="mb-10 max-w-2xl" style={{ fontSize: 16, fontFamily: fonts.body, fontWeight: 400, lineHeight: 1.6, color: "#6E6680" }}>
        The repeated arrow — moving from thin to bold — symbolises continuous progress and
        the evolving nature of customer engagement. It is the brand's single most flexible
        asset: use it as an icon, a section divider, a pattern, or a full-bleed background.
      </p>

      {/* Colour variations */}
      <p className="mb-4" style={{ ...sectionLabel, color: "#6E6680" }}>Arrow Mark — Colour Variations</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-10">
        {arrowColors.map((a) => (
          <div key={a.name} className="rounded-[10px] flex flex-col items-center gap-2 p-4" style={{ background: a.bg, border: "1px solid rgba(0,0,0,0.08)" }}>
            <img src={a.src} alt={a.name} style={{ width: "100%", filter: a.invert ? "none" : "none" }} />
            <p style={{ fontSize: 11, fontFamily: fonts.support, fontWeight: 700, letterSpacing: "0.06em", color: "#6E6680", textAlign: "center" }}>{a.name}</p>
          </div>
        ))}
      </div>

      {/* Gradient hero banners */}
      <p className="mb-4" style={{ ...sectionLabel, color: "#6E6680" }}>Gradient Banners</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
        <div className="relative rounded-[10px] overflow-hidden flex items-center" style={{ background: "#000000", minHeight: 200 }}>
          <img src={gradient1} alt="Cosmic Purple gradient arrow" className="absolute" style={{ right: "-10%", height: "130%", opacity: 0.95 }} />
          <p className="relative z-10 px-8" style={{ fontFamily: fonts.display, fontWeight: 900, fontSize: 28, color: "#FFFFFF", maxWidth: 220 }}>
            Guiding Data to Deeper Relationships.
          </p>
        </div>
        <div className="relative rounded-[10px] overflow-hidden flex items-center" style={{ background: "#000000", minHeight: 200 }}>
          <img src={gradient2} alt="Aqua Charge gradient arrow" className="absolute" style={{ left: "-15%", height: "130%", opacity: 0.95 }} />
          <p className="relative z-10 px-8 ml-auto text-right" style={{ fontFamily: fonts.display, fontWeight: 900, fontSize: 28, color: "#FFFFFF", maxWidth: 220 }}>
            Evolving Relationships Together.
          </p>
        </div>
      </div>

      {/* Diamond / relationship layer pattern */}
      <p className="mb-4" style={{ ...sectionLabel, color: "#6E6680" }}>Relationship Layers — Diamond Pattern</p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
        {diamonds.map((d) => (
          <div key={d.name} className="rounded-[10px] overflow-hidden flex items-center justify-center p-4" style={{ background: "#000000", minHeight: 140 }}>
            <img src={d.src} alt={d.name} style={{ width: "100%", height: "auto" }} />
          </div>
        ))}
      </div>

      {/* Usage notes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-[10px]" style={{ border: "1px solid rgba(0,0,0,0.08)" }}>
          <p className="mb-3" style={{ ...sectionLabel, color: "#6E6680" }}>Where to Use</p>
          <ul className="flex flex-col gap-2">
            {[
              "Section dividers and content transitions",
              "Loading and progress indicators",
              "Hero background accents at low opacity",
              "Iconography for momentum, progress, and direction",
            ].map((u) => (
              <li key={u} className="flex items-start gap-3">
                <span style={{ fontSize: 14, fontWeight: 700, color: "#3BE2CA" }}>✓</span>
                <span style={{ fontSize: 13, fontFamily: fonts.body, color: "#0A0A0F", lineHeight: 1.5 }}>{u}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="p-6 rounded-[10px]" style={{ background: "#FFF1ED", border: "1px solid rgba(255,107,87,0.25)" }}>
          <p className="mb-3" style={{ ...sectionLabel, color: "#E2492F" }}>Avoid</p>
          <ul className="flex flex-col gap-2">
            {[
              "Mixing more than two arrow colours in one composition",
              "Using the pattern at full opacity behind body text",
              "Distorting the arrow's aspect ratio",
            ].map((u) => (
              <li key={u} className="flex items-start gap-3">
                <span style={{ fontSize: 14, fontWeight: 700, color: "#E2492F" }}>×</span>
                <span style={{ fontSize: 13, fontFamily: fonts.body, color: "#0A0A0F", lineHeight: 1.5 }}>{u}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
