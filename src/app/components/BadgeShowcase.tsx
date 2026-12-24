import { Badge } from "./ui/badge";
import { accentText, textStyles } from "../../lib/kp-tokens";
import { SectionHeader, Demo, SubLabel } from "./Showcase";

export function BadgeShowcase() {
  return (
    <section id="badges" className="mb-16">
      <SectionHeader
        eyebrow="Components"
        title="Badges"
        description="Default badges fill with Cosmic Purple. Status badges use tinted secondary colours so they read at a glance without competing with primary actions."
      />

      <SubLabel>Variants</SubLabel>
      <Demo label="Default, Secondary, Outline, Destructive" className="mb-6">
        <Badge>Default</Badge>
        <Badge variant="secondary">Secondary</Badge>
        <Badge variant="outline">Outline</Badge>
        <Badge variant="destructive">Destructive</Badge>
      </Demo>

      <SubLabel>Status Badges</SubLabel>
      <Demo label="Stage indicators">
        {[
          { label: "Connect", bg: "#ECE3FF", fg: "#5B21D6" },
          { label: "Analyse", bg: "#E8FBF6", fg: accentText.aqua },
          { label: "Empower", bg: "#F8E9FC", fg: accentText.magenta },
          { label: "Expand", bg: "#FFF1ED", fg: accentText.coral },
        ].map((s) => (
          <span
            key={s.label}
            className="inline-flex items-center rounded-md px-2 py-0.5"
            style={{ ...textStyles.labelS, background: s.bg, color: s.fg }}
          >
            {s.label}
          </span>
        ))}
      </Demo>
    </section>
  );
}
