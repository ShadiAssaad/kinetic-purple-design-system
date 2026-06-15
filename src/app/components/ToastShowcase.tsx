import { toast } from "sonner";
import { Button } from "./ui/button";
import { SectionHeader, Demo, SubLabel } from "./Showcase";

export function ToastShowcase() {
  return (
    <section id="toasts" className="mb-16">
      <SectionHeader
        eyebrow="Components"
        title="Toasts"
        description="Brief, dismissible confirmations in the corner of the screen. Default toasts are neutral; success and error variants borrow Aqua Charge and Blazing Coral."
      />

      <SubLabel>Triggers</SubLabel>
      <Demo label="Default, success, error, with action">
        <Button variant="outline" onClick={() => toast("Relationship updated")}>
          Default
        </Button>
        <Button variant="outline" onClick={() => toast.success("Deal moved to Empower stage")}>
          Success
        </Button>
        <Button variant="outline" onClick={() => toast.error("Could not sync record")}>
          Error
        </Button>
        <Button
          variant="outline"
          onClick={() =>
            toast("Contact archived", {
              action: { label: "Undo", onClick: () => toast("Restored") },
            })
          }
        >
          With action
        </Button>
      </Demo>
    </section>
  );
}
