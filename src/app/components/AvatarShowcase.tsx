import { Avatar, AvatarFallback } from "./ui/avatar";
import { ink, textStyles } from "../../lib/kp-tokens";
import { SectionHeader, Demo, SubLabel } from "./Showcase";

const initialsColors = ["#7340FF", "#3BE2CA", "#BD58E9", "#43B4F9", "#FF6B57"];

export function AvatarShowcase() {
  return (
    <section id="avatars" className="mb-16">
      <SectionHeader
        eyebrow="Components"
        title="Avatars"
        description="Initials avatars cycle through the secondary palette so teams stay visually distinct. Text is white on Cosmic Purple and dark on every other accent."
      />

      <SubLabel>Sizes</SubLabel>
      <Demo label="Small, Medium, Large" className="mb-6">
        <Avatar className="size-8"><AvatarFallback style={{ ...textStyles.label, background: "#7340FF", color: "#fff" }}>JL</AvatarFallback></Avatar>
        <Avatar className="size-10"><AvatarFallback style={{ ...textStyles.label, background: "#7340FF", color: "#fff" }}>JL</AvatarFallback></Avatar>
        <Avatar className="size-14"><AvatarFallback style={{ ...textStyles.heading4, background: "#7340FF", color: "#fff" }}>JL</AvatarFallback></Avatar>
      </Demo>

      <SubLabel>Team Stack</SubLabel>
      <Demo label="Overlapping group">
        <div className="flex">
          {["JL", "SP", "TA", "MK"].map((initials, i) => (
            <Avatar key={initials} className="size-9" style={{ marginLeft: i === 0 ? 0 : -10, border: "2px solid #FFFFFF" }}>
              <AvatarFallback style={{ ...textStyles.labelS, background: initialsColors[i % initialsColors.length], color: i % initialsColors.length === 0 ? "#FFFFFF" : ink }}>
                {initials}
              </AvatarFallback>
            </Avatar>
          ))}
        </div>
      </Demo>
    </section>
  );
}
