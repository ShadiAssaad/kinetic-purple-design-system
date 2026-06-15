import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { fonts } from "../../lib/kp-tokens";
import { SectionHeader, Demo, SubLabel } from "./Showcase";

export function TabsShowcase() {
  return (
    <section id="tabs" className="mb-16">
      <SectionHeader
        eyebrow="Components"
        title="Tabs"
        description="The active tab is highlighted with a Cosmic Purple underline and bold label."
      />

      <SubLabel>Default Tabs</SubLabel>
      <Demo label="Three-stage view">
        <Tabs defaultValue="connect" className="w-full max-w-md">
          <TabsList>
            <TabsTrigger value="connect">Connect</TabsTrigger>
            <TabsTrigger value="analyse">Analyse</TabsTrigger>
            <TabsTrigger value="empower">Empower</TabsTrigger>
          </TabsList>
          <TabsContent value="connect">
            <p style={{ fontSize: 13, fontFamily: fonts.body, color: "#6E6680" }}>
              Capture first touchpoints and route new relationships to the right team.
            </p>
          </TabsContent>
          <TabsContent value="analyse">
            <p style={{ fontSize: 13, fontFamily: fonts.body, color: "#6E6680" }}>
              Surface signals across the relationship to understand health and intent.
            </p>
          </TabsContent>
          <TabsContent value="empower">
            <p style={{ fontSize: 13, fontFamily: fonts.body, color: "#6E6680" }}>
              Equip teams with recommended next actions and playbooks.
            </p>
          </TabsContent>
        </Tabs>
      </Demo>
    </section>
  );
}
