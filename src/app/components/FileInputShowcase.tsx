import { useState } from "react";
import { Button } from "./ui/button";
import { Calendar } from "./ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Label } from "./ui/label";
import { CalendarIcon, Upload } from "lucide-react";
import { textStyles } from "../../lib/kp-tokens";
import { SectionHeader, Demo, SubLabel } from "./Showcase";

export function FileInputShowcase() {
  const [date, setDate] = useState<Date | undefined>(new Date());

  return (
    <section id="fileinput" className="mb-16">
      <SectionHeader
        eyebrow="Components"
        title="Date &amp; File Inputs"
        description="Date pickers surface in a popover calendar with the selected day highlighted in Cosmic Purple. File inputs use a dashed drop zone."
      />

      <SubLabel>Date Picker</SubLabel>
      <Demo label="Popover calendar" className="mb-6">
        <div className="flex flex-col gap-1.5">
          <Label>Engagement date</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="w-[220px] justify-start">
                <CalendarIcon />
                {date ? date.toLocaleDateString() : "Pick a date"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar mode="single" selected={date} onSelect={setDate} />
            </PopoverContent>
          </Popover>
        </div>
      </Demo>

      <SubLabel>File Upload</SubLabel>
      <Demo label="Drop zone">
        <div
          className="flex flex-col items-center justify-center gap-2 w-full text-center"
          style={{
            border: "1px dashed rgba(115,64,255,0.35)",
            borderRadius: 10,
            padding: "32px 16px",
            background: "#FAF9FC",
          }}
        >
          <Upload style={{ color: "#7340FF" }} />
          <p style={{ ...textStyles.label, color: "#0A0A0F" }}>Drag and drop a file</p>
          <p style={{ ...textStyles.caption, color: "#6E6680" }}>or click to browse — CSV, PDF up to 10MB</p>
          <Button variant="outline" size="sm" className="mt-2">Choose file</Button>
        </div>
      </Demo>
    </section>
  );
}
