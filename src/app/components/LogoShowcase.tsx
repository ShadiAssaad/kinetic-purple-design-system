import logoBlack from "../../assets/logo/Kinetic-Purple-logo-03.svg?url";
import logoWhite from "../../assets/logo/Kinetic-Purple-logo-04.svg?url";
import logoPurple from "../../assets/logo/Kinetic-Purple-logo-01.svg?url";
import iconMark from "../../assets/arrows/Kinetic-Purple-Arrows-05.svg?url";
import { secondaryColors, fonts, sectionLabel } from "../../lib/kp-tokens";

const backgrounds = [
  { name: "White", bg: "#FFFFFF", logo: logoBlack, border: true },
  { name: "Off-White", bg: "#F4F2F8", logo: logoBlack },
  { name: "Cosmic Purple", bg: "#7340FF", logo: logoWhite },
  { name: "Midnight Black", bg: "#000000", logo: logoWhite },
];

export function LogoShowcase() {
  return (
    <section id="logo" className="mb-16">
      <p className="mb-3" style={sectionLabel}>Logo &amp; Marks</p>
      <h2 className="mb-3" style={{ fontSize: 40, color: "#0A0A0F" }}>Momentum K, at rest and in motion.</h2>
      <p className="mb-10 max-w-2xl" style={{ fontSize: 16, fontFamily: fonts.body, fontWeight: 400, lineHeight: 1.6, color: "#6E6680" }}>
        The flipped &lsquo;K&rsquo; — built from repeated arrows moving from thin to bold —
        represents continuous progress, dynamic relationships, and the evolving nature of
        customer engagement.
      </p>

      {/* Icon + full lockup */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="p-6 rounded-[10px] flex flex-col items-center justify-center gap-4" style={{ border: "1px solid rgba(0,0,0,0.08)" }}>
          <div className="rounded-2xl flex items-center justify-center p-6" style={{ background: "#7340FF", width: 120, height: 120 }}>
            <img src={iconMark} alt="Kinetic Purple icon mark" style={{ width: "100%", filter: "brightness(0) invert(1)" }} />
          </div>
          <p style={{ fontSize: 12, fontFamily: fonts.support, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#6E6680" }}>Icon Mark</p>
        </div>
        <div className="md:col-span-2 p-8 rounded-[10px] flex items-center justify-center" style={{ border: "1px solid rgba(0,0,0,0.08)" }}>
          <img src={logoBlack} alt="Kinetic Purple full lockup" style={{ width: "100%", maxWidth: 420 }} />
        </div>
      </div>

      {/* Background variations */}
      <p className="mb-4" style={{ ...sectionLabel, color: "#6E6680" }}>Background Colour Variation</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        {backgrounds.map((b) => (
          <div key={b.name} className="rounded-[10px] overflow-hidden" style={{ border: b.border ? "1px solid rgba(0,0,0,0.08)" : "none" }}>
            <div className="flex items-center justify-center p-10" style={{ background: b.bg, height: 140 }}>
              <img src={b.logo} alt={`Kinetic Purple on ${b.name}`} style={{ width: "100%", maxWidth: 240 }} />
            </div>
            <div className="px-3 py-2" style={{ background: "#FAF9FC" }}>
              <p style={{ fontSize: 12, fontFamily: fonts.support, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#6E6680" }}>{b.name}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Monochrome on secondary palette */}
      <p className="mb-4" style={{ ...sectionLabel, color: "#6E6680" }}>Monochrome on Secondary Palette</p>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10">
        {secondaryColors.map((c) => (
          <div key={c.hex} className="rounded-[10px] flex items-center justify-center p-6" style={{ background: c.hex, height: 100 }}>
            <img src={logoWhite} alt={`Kinetic Purple monochrome on ${c.name}`} style={{ width: "100%", filter: "brightness(0) invert(1)" }} />
          </div>
        ))}
      </div>

      {/* Clear space & dos/don'ts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-[10px]" style={{ border: "1px solid rgba(0,0,0,0.08)" }}>
          <p className="mb-4" style={{ ...sectionLabel, color: "#6E6680" }}>Clear Space &amp; Minimum Size</p>
          <div className="flex items-center justify-center p-10" style={{ border: "1px dashed rgba(115,64,255,0.4)", margin: 8 }}>
            <img src={logoPurple} alt="Kinetic Purple clear space" style={{ width: "100%", maxWidth: 220 }} />
          </div>
          <p style={{ fontSize: 13, fontFamily: fonts.body, color: "#6E6680", lineHeight: 1.6 }}>
            Maintain clear space equal to the height of the icon mark on all sides.
            Never scale the wordmark below 120px wide in digital, or 30mm in print.
          </p>
        </div>
        <div className="p-6 rounded-[10px]" style={{ background: "#FFF1ED", border: "1px solid rgba(255,107,87,0.25)" }}>
          <p className="mb-4" style={{ ...sectionLabel, color: "#E2492F" }}>Don&rsquo;t</p>
          <ul className="flex flex-col gap-2">
            {[
              "Recolour the icon mark outside of approved palette colours",
              "Stretch, skew, or rotate the lockup",
              "Place the full-colour logo on busy photography without a scrim",
              "Separate the icon and wordmark into a new arrangement",
            ].map((d) => (
              <li key={d} className="flex items-start gap-3">
                <span style={{ fontSize: 14, fontWeight: 700, color: "#E2492F" }}>×</span>
                <span style={{ fontSize: 13, fontFamily: fonts.body, color: "#0A0A0F", lineHeight: 1.5 }}>{d}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
