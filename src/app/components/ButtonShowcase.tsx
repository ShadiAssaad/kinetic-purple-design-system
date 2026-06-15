import { Button } from "./ui/button";
import { ArrowRight, Download, Plus } from "lucide-react";
import { SectionHeader, Demo, SubLabel } from "./Showcase";

export function ButtonShowcase() {
  return (
    <section id="buttons" className="mb-16">
      <SectionHeader
        eyebrow="Components"
        title="Buttons"
        description="Cosmic Purple drives the primary action. Outline and ghost variants keep secondary actions calm. Use the chevron motif via lucide's arrow icons to echo Momentum K."
      />

      <SubLabel>Variants</SubLabel>
      <Demo label="Primary, Secondary, Outline, Ghost, Link, Destructive" className="mb-6">
        <Button>Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="link">Link</Button>
        <Button variant="destructive">Destructive</Button>
      </Demo>

      <SubLabel>Sizes</SubLabel>
      <Demo label="Small, Default, Large, Icon" className="mb-6">
        <Button size="sm">Small</Button>
        <Button>Default</Button>
        <Button size="lg">Large</Button>
        <Button size="icon"><Plus /></Button>
      </Demo>

      <SubLabel>With Icons &amp; States</SubLabel>
      <Demo label="Leading / trailing icon, disabled">
        <Button>Get Started <ArrowRight /></Button>
        <Button variant="outline"><Download /> Export</Button>
        <Button disabled>Disabled</Button>
      </Demo>
    </section>
  );
}
