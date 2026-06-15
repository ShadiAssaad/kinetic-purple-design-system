import { fonts } from "../../lib/kp-tokens";
import { SectionHeader, SubLabel } from "./Showcase";

const motionTable = [
  { event: "Button press", duration: "100ms", easing: "ease-out", behavior: "Scale 0.98" },
  { event: "Panel open/close", duration: "280ms", easing: "ease-in-out", behavior: "Slide + fade from edge" },
  { event: "Modal appear", duration: "220ms", easing: "ease-out", behavior: "Scale 0.97 → 1.0, fade in" },
  { event: "Page transition", duration: "300ms", easing: "ease-in-out", behavior: "Fade, directional with Momentum K arrow wipe" },
  { event: "Tooltip appear", duration: "140ms", easing: "ease-out", behavior: "Fade in, no movement" },
  { event: "Tab / section change", duration: "180ms", easing: "ease-out", behavior: "Fade content, underline slides in Cosmic Purple" },
];

const rules = [
  "Motion communicates direction and momentum — never decoration for its own sake.",
  "No bounce or spring overshoot — the brand is precise, not playful.",
  "No looping or ambient animation on static content.",
  "The Momentum K arrow may animate left-to-right to suggest progress (loading, onboarding steps).",
];

export function MotionShowcase() {
  return (
    <section id="motion" className="mb-16">
      <SectionHeader
        eyebrow="Motion"
        title="Interactions that build momentum."
        description="Motion exists to orient users and reinforce progress — echoing the thin-to-bold arrow that defines the brand. Transitions communicate direction: something arriving, something leaving, an action completing."
      />

      <SubLabel>Timing &amp; Easing</SubLabel>
      <div className="overflow-hidden rounded-[10px] mb-10" style={{ border: "1px solid rgba(0,0,0,0.08)" }}>
        <table className="w-full" style={{ fontSize: 13, fontFamily: fonts.body }}>
          <thead>
            <tr style={{ background: "#FAF9FC" }}>
              {["Event", "Duration", "Easing", "Behavior"].map((h) => (
                <th key={h} className="text-left px-4 py-2" style={{ fontSize: 11, fontFamily: fonts.support, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#6E6680" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {motionTable.map((row) => (
              <tr key={row.event} style={{ borderTop: "1px solid rgba(0,0,0,0.06)" }}>
                <td className="px-4 py-2" style={{ fontWeight: 700, color: "#0A0A0F" }}>{row.event}</td>
                <td className="px-4 py-2" style={{ fontFamily: fonts.mono, color: "#7340FF" }}>{row.duration}</td>
                <td className="px-4 py-2" style={{ fontFamily: fonts.mono, color: "#6E6680" }}>{row.easing}</td>
                <td className="px-4 py-2" style={{ color: "#6E6680" }}>{row.behavior}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <SubLabel>Principles</SubLabel>
      <ul className="flex flex-col gap-2">
        {rules.map((r) => (
          <li key={r} className="flex items-start gap-3">
            <span style={{ fontSize: 14, fontWeight: 700, color: "#3BE2CA" }}>✓</span>
            <span style={{ fontSize: 13, fontFamily: fonts.body, color: "#0A0A0F", lineHeight: 1.5 }}>{r}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
