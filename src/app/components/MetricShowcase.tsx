import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { accentText, textStyles } from "../../lib/kp-tokens";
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
        description="Headline figures use Metric L. Positive deltas use dark aqua, negative deltas use dark coral — never red/green defaults."
      />

      <SubLabel>Metric Cards</SubLabel>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m) => (
          <div key={m.label} className="p-5 rounded-[10px]" style={{ border: "1px solid rgba(0,0,0,0.08)" }}>
            <p style={{ ...textStyles.labelS, color: "#6E6680", marginBottom: 4 }}>
              {m.label}
            </p>
            <p style={{ ...textStyles.metricL, color: "#0A0A0F", marginBottom: 6 }}>
              {m.value}
            </p>
            <div className="flex items-center gap-1" style={{ color: m.up ? accentText.aqua : accentText.coral }}>
              {m.up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
              <span style={textStyles.labelS}>{m.delta}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
