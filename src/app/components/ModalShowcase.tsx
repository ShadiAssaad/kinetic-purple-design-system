import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { SectionHeader, Demo, SubLabel } from "./Showcase";

export function ModalShowcase() {
  return (
    <section id="modals" className="mb-16">
      <SectionHeader
        eyebrow="Components"
        title="Modals"
        description="Modals dim the page with a Midnight Black scrim and use Heading 4 for the title — keeping focus on a single decision."
      />

      <SubLabel>Confirmation Dialog</SubLabel>
      <Demo label="Centered modal with primary action">
        <Dialog>
          <DialogTrigger asChild>
            <Button>Open modal</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Archive relationship?</DialogTitle>
              <DialogDescription>
                This will move the record out of active pipelines. You can restore it
                from the archive at any time.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button variant="outline">Cancel</Button>
              <Button variant="destructive">Archive</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </Demo>
    </section>
  );
}
