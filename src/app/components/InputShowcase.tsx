import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { SectionHeader, Demo, SubLabel } from "./Showcase";

export function InputShowcase() {
  return (
    <section id="inputs" className="mb-16">
      <SectionHeader
        eyebrow="Components"
        title="Inputs"
        description="Fields use a soft tinted background at rest and a Cosmic Purple focus ring — keeping forms calm until a user engages."
      />

      <SubLabel>Text Fields</SubLabel>
      <Demo label="Default, Disabled, Invalid" className="mb-6">
        <div className="flex flex-col gap-1.5" style={{ width: 220 }}>
          <Label htmlFor="kp-name">Full name</Label>
          <Input id="kp-name" placeholder="Jordan Lee" />
        </div>
        <div className="flex flex-col gap-1.5" style={{ width: 220 }}>
          <Label htmlFor="kp-disabled">Disabled</Label>
          <Input id="kp-disabled" placeholder="Not editable" disabled />
        </div>
        <div className="flex flex-col gap-1.5" style={{ width: 220 }}>
          <Label htmlFor="kp-invalid">Email</Label>
          <Input id="kp-invalid" defaultValue="not-an-email" aria-invalid />
        </div>
      </Demo>

      <SubLabel>Textarea</SubLabel>
      <Demo label="Multiline input">
        <div className="flex flex-col gap-1.5 w-full">
          <Label htmlFor="kp-message">Message</Label>
          <Textarea id="kp-message" placeholder="Tell us about your relationship goals..." />
        </div>
      </Demo>
    </section>
  );
}
