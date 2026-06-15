import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Button } from "./ui/button";
import { fonts } from "../../lib/kp-tokens";
import { SectionHeader, SubLabel } from "./Showcase";

export function CardShowcase() {
  return (
    <section id="cards" className="mb-16">
      <SectionHeader
        eyebrow="Components"
        title="Cards"
        description="Cards stay white with a hairline border. Use a Cosmic Purple accent — a top border, icon, or button — to draw the eye, rather than colouring the whole surface."
      />

      <SubLabel>Standard &amp; Accent Cards</SubLabel>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Relationship health</CardTitle>
            <CardDescription>Aggregate score across your active accounts.</CardDescription>
          </CardHeader>
          <CardContent>
            <p style={{ fontFamily: fonts.display, fontWeight: 900, fontSize: 36, color: "#0A0A0F" }}>78</p>
          </CardContent>
          <CardFooter>
            <Button variant="outline" size="sm">View report</Button>
          </CardFooter>
        </Card>

        <Card style={{ borderTop: "3px solid #7340FF" }}>
          <CardHeader>
            <CardTitle>Expand opportunities</CardTitle>
            <CardDescription>Accounts ready for upsell this quarter.</CardDescription>
          </CardHeader>
          <CardContent>
            <p style={{ fontFamily: fonts.display, fontWeight: 900, fontSize: 36, color: "#7340FF" }}>12</p>
          </CardContent>
          <CardFooter>
            <Button size="sm">Open list</Button>
          </CardFooter>
        </Card>

        <Card style={{ background: "#000000", border: "none" }}>
          <CardHeader>
            <CardTitle style={{ color: "#FFFFFF" }}>Momentum</CardTitle>
            <CardDescription style={{ color: "rgba(255,255,255,0.6)" }}>
              Net new relationships this month.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p style={{ fontFamily: fonts.display, fontWeight: 900, fontSize: 36, color: "#3BE2CA" }}>+34</p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
