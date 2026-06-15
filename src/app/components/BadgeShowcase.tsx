import { Badge } from "./ui/badge";
import { fonts } from "../../lib/kp-tokens";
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
          { label: "Analyse", bg: "#E8FBF6", fg: "#0E9C86" },
          { label: "Empower", bg: "#F8E9FC", fg: "#8C2BB5" },
          { label: "Expand", bg: "#FFF1ED", fg: "#E2492F" },
        ].map((s) => (
          <span
            key={s.label}
            className="inline-flex items-center rounded-md px-2 py-0.5"
            style={{ background: s.bg, color: s.fg, fontSize: 12, fontFamily: fonts.body, fontWeight: 700 }}
          >
            {s.label}
          </span>
        ))}
      </Demo>
    </section>
  );
}
