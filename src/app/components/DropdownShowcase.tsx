import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { ChevronDown } from "lucide-react";
import { SectionHeader, Demo, SubLabel } from "./Showcase";

export function DropdownShowcase() {
  return (
    <section id="dropdowns" className="mb-16">
      <SectionHeader
        eyebrow="Components"
        title="Dropdowns &amp; Selects"
        description="Menus surface on a soft popover with Cosmic Purple highlight on hover and selection."
      />

      <SubLabel>Dropdown Menu</SubLabel>
      <Demo label="Trigger + menu" className="mb-6">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">Account <ChevronDown /></Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuLabel>Kinetic Purple</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Profile</DropdownMenuItem>
            <DropdownMenuItem>Billing</DropdownMenuItem>
            <DropdownMenuItem>Sign out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </Demo>

      <SubLabel>Select</SubLabel>
      <Demo label="Single selection">
        <Select defaultValue="purple">
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Choose a stage" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="connect">Connect</SelectItem>
            <SelectItem value="purple">Analyse</SelectItem>
            <SelectItem value="empower">Empower</SelectItem>
            <SelectItem value="expand">Expand</SelectItem>
          </SelectContent>
        </Select>
      </Demo>
    </section>
  );
}
