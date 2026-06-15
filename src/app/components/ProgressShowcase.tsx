import { Progress } from "./ui/progress";
import { fonts, secondaryColors } from "../../lib/kp-tokens";
import { SectionHeader, Demo, SubLabel } from "./Showcase";

export function ProgressShowcase() {
  return (
    <section id="progress" className="mb-16">
      <SectionHeader
        eyebrow="Components"
        title="Progress"
        description="Default progress uses Cosmic Purple. Multi-series progress can borrow from the secondary palette to differentiate stages."
      />

      <SubLabel>Linear Progress</SubLabel>
      <Demo label="25% / 60% / 100%" className="mb-6">
        <div className="flex flex-col gap-4 w-full">
          <Progress value={25} />
          <Progress value={60} />
          <Progress value={100} />
        </div>
      </Demo>

      <SubLabel>Relationship Stages</SubLabel>
      <Demo label="Connect → Analyse → Empower → Expand">
        <div className="flex flex-col gap-3 w-full">
          {[
            { label: "Connect", value: 100, color: "#7340FF" },
            { label: "Analyse", value: 80, color: secondaryColors[2].hex },
            { label: "Empower", value: 55, color: secondaryColors[0].hex },
            { label: "Expand", value: 20, color: secondaryColors[1].hex },
          ].map((s) => (
            <div key={s.label} className="flex items-center gap-3">
              <span style={{ width: 80, fontSize: 12, fontFamily: fonts.body, fontWeight: 700, color: "#0A0A0F" }}>{s.label}</span>
              <div style={{ flex: 1, height: 8, background: "#F4F2F8", borderRadius: 9999, overflow: "hidden" }}>
                <div style={{ width: `${s.value}%`, height: "100%", background: s.color, borderRadius: "inherit" }} />
              </div>
              <span style={{ width: 36, textAlign: "right", fontSize: 12, fontFamily: fonts.mono, color: "#6E6680" }}>{s.value}%</span>
            </div>
          ))}
        </div>
      </Demo>
    </section>
  );
}
