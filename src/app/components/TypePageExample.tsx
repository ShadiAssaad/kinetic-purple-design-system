import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";

const metrics = [
  { label: "Active relationships", value: "1,204", note: "8.2% more than last month" },
  { label: "Average engagement", value: "76", note: "3.1% more than last month" },
  { label: "Expansion revenue", value: "$182k", note: "14.6% more than last month" },
];

const accounts = [
  { name: "Aurora Health", stage: "Empower", owner: "J. Lee", seen: "Today", score: 84 },
  { name: "Nimbus Retail", stage: "Connect", owner: "S. Park", seen: "32 days ago", score: 41 },
  { name: "Vector Logistics", stage: "Analyse", owner: "T. Adeyemi", seen: "4 days ago", score: 67 },
  { name: "Brightline Media", stage: "Expand", owner: "J. Lee", seen: "Yesterday", score: 92 },
];

// Sample page with made-up data. It shows how the levels work together: one
// bold title, semibold for section titles and figures, regular for the rest.
export function TypePageExample() {
  return (
    <div id="type-page-example" className="mb-10 p-6 md:p-8 rounded-[10px] border bg-background">
      <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
        <div className="max-w-xl">
          <h1>Relationships</h1>
          <p className="text-body text-muted-foreground mt-1">
            How your accounts are doing this month, and which ones need attention.
          </p>
        </div>
        <Button>Add account</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {metrics.map((m) => (
          <div key={m.label} className="p-5 rounded-[10px] border">
            <p className="text-body-s text-muted-foreground">{m.label}</p>
            <p className="text-metric-l my-1">{m.value}</p>
            <p className="text-caption text-muted-foreground">{m.note}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 min-w-0">
          <h3 className="mb-3">Accounts to review</h3>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Account</TableHead>
                <TableHead>Stage</TableHead>
                <TableHead>Owner</TableHead>
                <TableHead>Last contact</TableHead>
                <TableHead className="text-right">Score</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {accounts.map((a) => (
                <TableRow key={a.name}>
                  <TableCell>{a.name}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">{a.stage}</Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{a.owner}</TableCell>
                  <TableCell className="text-muted-foreground">{a.seen}</TableCell>
                  <TableCell className="text-right tabular-nums">{a.score}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <div>
          <h3 className="mb-3">What changed</h3>
          <h4>Nimbus Retail went quiet</h4>
          <p className="text-body-s text-muted-foreground mt-1 mb-4">
            No contact for 32 days, and its score fell from 58 to 41.
          </p>
          <h4>Brightline Media is growing</h4>
          <p className="text-body-s text-muted-foreground mt-1">
            Two new teams joined, so it may be ready for a larger plan.
          </p>
        </div>
      </div>
    </div>
  );
}
