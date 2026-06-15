import { Button } from "./ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./ui/sheet";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { SectionHeader, Demo, SubLabel } from "./Showcase";

export function SlideoutShowcase() {
  return (
    <section id="slideout" className="mb-16">
      <SectionHeader
        eyebrow="Components"
        title="Slideout Panels"
        description="Side panels slide in from the right for detail views and forms without leaving the current context."
      />

      <SubLabel>Detail Panel</SubLabel>
      <Demo label="Right-side sheet">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline">Open contact</Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Edit contact</SheetTitle>
              <SheetDescription>Update relationship details for this record.</SheetDescription>
            </SheetHeader>
            <div className="flex flex-col gap-4 px-4">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="so-name">Name</Label>
                <Input id="so-name" defaultValue="Jordan Lee" />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="so-stage">Stage</Label>
                <Input id="so-stage" defaultValue="Empower" />
              </div>
            </div>
            <SheetFooter>
              <Button>Save changes</Button>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </Demo>
    </section>
  );
}
