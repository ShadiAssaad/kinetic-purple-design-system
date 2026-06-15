import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";
import { SectionHeader, Demo, SubLabel } from "./Showcase";

export function AccordionShowcase() {
  return (
    <section id="accordion" className="mb-16">
      <SectionHeader
        eyebrow="Components"
        title="Accordion"
        description="Collapsible content for FAQs, settings groups, and progressive disclosure. The chevron rotates on open."
      />

      <SubLabel>FAQ Style</SubLabel>
      <Demo label="Single item open">
        <Accordion type="single" collapsible defaultValue="item-1" className="w-full">
          <AccordionItem value="item-1">
            <AccordionTrigger>What does "Momentum K" represent?</AccordionTrigger>
            <AccordionContent>
              The flipped 'K' built from repeated arrows — moving from thin to bold —
              represents continuous progress and the evolving nature of customer
              relationships.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>When can I use Aqua Charge as text?</AccordionTrigger>
            <AccordionContent>
              Only on dark surfaces, or for large display type. On white backgrounds,
              use it for fills, icons, and accents — not body copy.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3">
            <AccordionTrigger>Can secondary colours be combined?</AccordionTrigger>
            <AccordionContent>
              Yes, but separate vibrant pairs with Midnight Black or white to avoid
              visual vibration.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </Demo>
    </section>
  );
}
