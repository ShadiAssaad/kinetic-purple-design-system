import { Slider } from "./ui/slider";
import { Label } from "./ui/label";
import { SectionHeader, Demo, SubLabel } from "./Showcase";

export function SliderShowcase() {
  return (
    <section id="sliders" className="mb-16">
      <SectionHeader
        eyebrow="Components"
        title="Sliders"
        description="The active track and thumb use Cosmic Purple. Use sliders for ranges, budgets, and tunable thresholds."
      />

      <SubLabel>Single &amp; Range</SubLabel>
      <Demo label="Default value, range, disabled">
        <div className="flex flex-col gap-2 w-full max-w-xs">
          <Label>Engagement score — 64</Label>
          <Slider defaultValue={[64]} max={100} step={1} />
        </div>
        <div className="flex flex-col gap-2 w-full max-w-xs">
          <Label>Budget range</Label>
          <Slider defaultValue={[25, 75]} max={100} step={1} />
        </div>
        <div className="flex flex-col gap-2 w-full max-w-xs">
          <Label>Disabled</Label>
          <Slider defaultValue={[40]} max={100} disabled />
        </div>
      </Demo>
    </section>
  );
}
