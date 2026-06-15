import { Avatar, AvatarFallback } from "./ui/avatar";
import { fonts } from "../../lib/kp-tokens";
import { SectionHeader, Demo, SubLabel } from "./Showcase";

const initialsColors = ["#7340FF", "#3BE2CA", "#BD58E9", "#43B4F9", "#FF6B57"];

export function AvatarShowcase() {
  return (
    <section id="avatars" className="mb-16">
      <SectionHeader
        eyebrow="Components"
        title="Avatars"
        description="Initials avatars cycle through the secondary palette so teams stay visually distinct. Text is always white or Midnight Black for contrast."
      />

      <SubLabel>Sizes</SubLabel>
      <Demo label="Small, Medium, Large" className="mb-6">
        <Avatar className="size-8"><AvatarFallback style={{ background: "#7340FF", color: "#fff", fontFamily: fonts.body, fontWeight: 700 }}>JL</AvatarFallback></Avatar>
        <Avatar className="size-10"><AvatarFallback style={{ background: "#7340FF", color: "#fff", fontFamily: fonts.body, fontWeight: 700 }}>JL</AvatarFallback></Avatar>
        <Avatar className="size-14"><AvatarFallback style={{ background: "#7340FF", color: "#fff", fontFamily: fonts.body, fontWeight: 700, fontSize: 18 }}>JL</AvatarFallback></Avatar>
      </Demo>

      <SubLabel>Team Stack</SubLabel>
      <Demo label="Overlapping group">
        <div className="flex">
          {["JL", "SP", "TA", "MK"].map((initials, i) => (
            <Avatar key={initials} className="size-9" style={{ marginLeft: i === 0 ? 0 : -10, border: "2px solid #FFFFFF" }}>
              <AvatarFallback style={{ background: initialsColors[i % initialsColors.length], color: i % 5 === 1 ? "#003B33" : "#fff", fontFamily: fonts.body, fontWeight: 700, fontSize: 12 }}>
                {initials}
              </AvatarFallback>
            </Avatar>
          ))}
        </div>
      </Demo>
    </section>
  );
}
