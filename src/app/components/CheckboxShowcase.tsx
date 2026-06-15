import { Checkbox } from "./ui/checkbox";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Label } from "./ui/label";
import { SectionHeader, Demo, SubLabel } from "./Showcase";

export function CheckboxShowcase() {
  return (
    <section id="checkboxes" className="mb-16">
      <SectionHeader
        eyebrow="Components"
        title="Checkboxes &amp; Radios"
        description="Selected states fill with Cosmic Purple. Use checkboxes for independent choices and radios for mutually exclusive options."
      />

      <SubLabel>Checkboxes</SubLabel>
      <Demo label="Unchecked, Checked, Disabled" className="mb-6">
        <div className="flex items-center gap-2"><Checkbox id="c1" /><Label htmlFor="c1">Connect</Label></div>
        <div className="flex items-center gap-2"><Checkbox id="c2" defaultChecked /><Label htmlFor="c2">Analyse</Label></div>
        <div className="flex items-center gap-2"><Checkbox id="c3" disabled /><Label htmlFor="c3">Empower (disabled)</Label></div>
      </Demo>

      <SubLabel>Radio Group</SubLabel>
      <Demo label="Single selection">
        <RadioGroup defaultValue="growth" className="flex flex-col gap-2">
          <div className="flex items-center gap-2"><RadioGroupItem value="growth" id="r1" /><Label htmlFor="r1">Growth plan</Label></div>
          <div className="flex items-center gap-2"><RadioGroupItem value="scale" id="r2" /><Label htmlFor="r2">Scale plan</Label></div>
          <div className="flex items-center gap-2"><RadioGroupItem value="enterprise" id="r3" /><Label htmlFor="r3">Enterprise plan</Label></div>
        </RadioGroup>
      </Demo>
    </section>
  );
}
