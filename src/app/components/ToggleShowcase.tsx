import { Switch } from "./ui/switch";
import { Toggle } from "./ui/toggle";
import { ToggleGroup, ToggleGroupItem } from "./ui/toggle-group";
import { Label } from "./ui/label";
import { Bold, Italic, Underline } from "lucide-react";
import { SectionHeader, Demo, SubLabel } from "./Showcase";

export function ToggleShowcase() {
  return (
    <section id="toggles" className="mb-16">
      <SectionHeader
        eyebrow="Components"
        title="Toggles &amp; Switches"
        description="Active states use Cosmic Purple. Toggles work singly for binary states or grouped for multi-select formatting controls."
      />

      <SubLabel>Switch</SubLabel>
      <Demo label="On / Off / Disabled" className="mb-6">
        <div className="flex items-center gap-2"><Switch id="s1" defaultChecked /><Label htmlFor="s1">Notifications on</Label></div>
        <div className="flex items-center gap-2"><Switch id="s2" /><Label htmlFor="s2">Notifications off</Label></div>
        <div className="flex items-center gap-2"><Switch id="s3" disabled /><Label htmlFor="s3">Disabled</Label></div>
      </Demo>

      <SubLabel>Toggle &amp; Toggle Group</SubLabel>
      <Demo label="Single toggle, grouped multi-select">
        <Toggle aria-label="Bold"><Bold /></Toggle>
        <ToggleGroup type="multiple" defaultValue={["bold"]}>
          <ToggleGroupItem value="bold" aria-label="Bold"><Bold /></ToggleGroupItem>
          <ToggleGroupItem value="italic" aria-label="Italic"><Italic /></ToggleGroupItem>
          <ToggleGroupItem value="underline" aria-label="Underline"><Underline /></ToggleGroupItem>
        </ToggleGroup>
      </Demo>
    </section>
  );
}
