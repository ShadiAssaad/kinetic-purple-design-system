import { Button } from "./ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";
import { SectionHeader, Demo, SubLabel } from "./Showcase";

export function TooltipShowcase() {
  return (
    <section id="tooltips" className="mb-16">
      <SectionHeader
        eyebrow="Components"
        title="Tooltips"
        description="Tooltips appear in Midnight Black with white text — high contrast, low ceremony, for short contextual hints."
      />

      <SubLabel>Default Tooltip</SubLabel>
      <Demo label="Hover or focus to reveal">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="outline">Hover me</Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Guiding data to deeper relationships.</p>
          </TooltipContent>
        </Tooltip>
      </Demo>
    </section>
  );
}
