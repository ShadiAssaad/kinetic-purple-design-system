import { fonts, sectionLabel, textStyles } from "../../lib/kp-tokens";

type Level = { name: string; token: string; spec: string; style: object; use: string };

const groups: { title: string; levels: Level[] }[] = [
  {
    title: "Display",
    levels: [
      { name: "Display L", token: "text-display-l", spec: "56 / 60 / 800", style: textStyles.displayL, use: "Hero statements" },
      { name: "Display M", token: "text-display-m", spec: "44 / 48 / 800", style: textStyles.displayM, use: "Section openers" },
    ],
  },
  {
    title: "Headings",
    levels: [
      { name: "Heading 1", token: "text-heading-1", spec: "36 / 44 / 800", style: textStyles.heading1, use: "Page title" },
      { name: "Heading 2", token: "text-heading-2", spec: "28 / 36 / 800", style: textStyles.heading2, use: "Page section" },
      { name: "Heading 3", token: "text-heading-3", spec: "22 / 28 / 700", style: textStyles.heading3, use: "Card or panel title" },
      { name: "Heading 4", token: "text-heading-4", spec: "18 / 24 / 600", style: textStyles.heading4, use: "Group inside a card, dialog title" },
    ],
  },
  {
    title: "Metrics",
    levels: [
      { name: "Metric L", token: "text-metric-l", spec: "32 / 40 / 800", style: textStyles.metricL, use: "$182,406" },
      { name: "Metric M", token: "text-metric-m", spec: "24 / 32 / 700", style: textStyles.metricM, use: "76.3%" },
    ],
  },
  {
    title: "Body",
    levels: [
      { name: "Body L", token: "text-body-l", spec: "18 / 28 / 400", style: textStyles.bodyL, use: "Introductions and summaries" },
      { name: "Body", token: "text-body", spec: "16 / 24 / 400", style: textStyles.body, use: "Default reading text" },
      { name: "Body S", token: "text-body-s", spec: "14 / 20 / 400", style: textStyles.bodyS, use: "Table cells and interface text" },
    ],
  },
  {
    title: "Labels & Support",
    levels: [
      { name: "Label", token: "text-label", spec: "14 / 20 / 600", style: textStyles.label, use: "Buttons, tabs and form labels" },
      { name: "Label S", token: "text-label-s", spec: "12 / 16 / 600", style: textStyles.labelS, use: "Metric names, badges and column headers" },
      { name: "Caption", token: "text-caption", spec: "12 / 16 / 400", style: textStyles.caption, use: "Help text and timestamps" },
      { name: "Overline", token: "text-overline", spec: "12 / 16 / 700", style: textStyles.overline, use: "Section marker" },
      { name: "Micro", token: "text-micro", spec: "11 / 16 / 500", style: textStyles.micro, use: "Chart axes and dense table notes only" },
    ],
  },
];

export function TypographyScale() {
  return (
    <section id="typography" className="mb-16">
      <p className="mb-3" style={sectionLabel}>Typography</p>
      <h2 className="mb-3" style={{ ...textStyles.heading1, color: "#0A0A0F" }}>A type system built for momentum.</h2>
      <p className="mb-10 max-w-2xl" style={{ ...textStyles.body, color: "#6E6680" }}>
        Montserrat carries everything, from headlines to table notes. Sixteen levels
        separate text by size and weight, and each one has a single job. Nothing is
        set smaller than 11px.
      </p>

      {groups.map((g) => (
        <div key={g.title} className="mb-10">
          <p className="mb-4" style={{ ...sectionLabel, color: "#6E6680" }}>{g.title}</p>
          <div className="flex flex-col gap-4">
            {g.levels.map((l) => (
              <div key={l.token} className="flex flex-col md:flex-row md:items-baseline gap-1 md:gap-6 pb-4" style={{ borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
                <div style={{ width: 150, flexShrink: 0 }}>
                  <p style={{ ...textStyles.labelS, color: "#0A0A0F" }}>{l.name}</p>
                  <p style={{ ...textStyles.micro, fontFamily: fonts.mono, color: "#7340FF" }}>{l.token}</p>
                  <p style={{ ...textStyles.micro, color: "#6E6680" }}>{l.spec}</p>
                </div>
                <p style={{ ...l.style, color: "#0A0A0F", minWidth: 0 }}>{l.use}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
      <p style={{ ...textStyles.caption, color: "#6E6680" }}>Each spec reads size / line height / weight, in pixels.</p>
    </section>
  );
}
