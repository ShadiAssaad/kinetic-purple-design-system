import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Badge } from "./ui/badge";
import { SectionHeader, Demo, SubLabel } from "./Showcase";

const rows = [
  { name: "Aurora Health", stage: "Empower", owner: "J. Lee", score: 84, status: "Healthy" },
  { name: "Nimbus Retail", stage: "Connect", owner: "S. Park", score: 41, status: "At risk" },
  { name: "Vector Logistics", stage: "Analyse", owner: "T. Adeyemi", score: 67, status: "Healthy" },
  { name: "Brightline Media", stage: "Expand", owner: "J. Lee", score: 92, status: "Healthy" },
];

const statusVariant: Record<string, "default" | "secondary" | "destructive"> = {
  Healthy: "default",
  "At risk": "destructive",
};

export function TableShowcase() {
  return (
    <section id="tables" className="mb-16">
      <SectionHeader
        eyebrow="Components"
        title="Tables"
        description="Header rows use a tinted Cosmic Purple background. Status is communicated with badges, not row colour, to keep dense data scannable."
      />

      <SubLabel>Accounts Table</SubLabel>
      <Demo label="Relationship records">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Account</TableHead>
              <TableHead>Stage</TableHead>
              <TableHead>Owner</TableHead>
              <TableHead>Score</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((r) => (
              <TableRow key={r.name}>
                <TableCell className="font-medium">{r.name}</TableCell>
                <TableCell>{r.stage}</TableCell>
                <TableCell>{r.owner}</TableCell>
                <TableCell>{r.score}</TableCell>
                <TableCell>
                  <Badge variant={statusVariant[r.status] ?? "default"}>{r.status}</Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Demo>
    </section>
  );
}
