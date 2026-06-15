import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { fonts } from "../../lib/kp-tokens";
import { SectionHeader, SubLabel } from "./Showcase";

const metrics = [
  { label: "Active relationships", value: "1,204", delta: "+8.2%", up: true },
  { label: "Avg. engagement score", value: "76", delta: "+3.1%", up: true },
  { label: "At-risk accounts", value: "9", delta: "-2", up: false },
  { label: "Expansion revenue", value: "$182k", delta: "+14.6%", up: true },
];

export function MetricShowcase() {
  return (
    <section id="metrics" className="mb-16">
      <SectionHeader
        eyebrow="Components"
        title="Metrics"
        description="Headline figures are set in Nexa. Positive deltas use Aqua Charge, negative deltas use Blazing Coral — never red/green defaults."
      />

      <SubLabel>Metric Cards</SubLabel>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m) => (
          <div key={m.label} className="p-5 rounded-[10px]" style={{ border: "1px solid rgba(0,0,0,0.08)" }}>
            <p style={{ fontSize: 12, fontFamily: fonts.support, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#6E6680", marginBottom: 8 }}>
              {m.label}
            </p>
            <p style={{ fontFamily: fonts.display, fontWeight: 900, fontSize: 32, color: "#0A0A0F", marginBottom: 6 }}>
              {m.value}
            </p>
            <div className="flex items-center gap-1" style={{ color: m.up ? "#0E9C86" : "#E2492F" }}>
              {m.up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
              <span style={{ fontSize: 12, fontFamily: fonts.body, fontWeight: 700 }}>{m.delta}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
