import { Home, Users, BarChart3, Settings, Search, Bell } from "lucide-react";
import iconMark from "../../assets/arrows/Kinetic-Purple-Arrows-05.svg?url";
import { fonts } from "../../lib/kp-tokens";
import { SectionHeader, SubLabel } from "./Showcase";

const navItems = [
  { icon: Home, label: "Dashboard", active: true },
  { icon: Users, label: "Relationships" },
  { icon: BarChart3, label: "Analytics" },
  { icon: Settings, label: "Settings" },
];

export function NavigationShowcase() {
  return (
    <section id="navigation" className="mb-16">
      <SectionHeader
        eyebrow="Components"
        title="Navigation"
        description="The active nav item is marked with a Cosmic Purple fill and a left accent bar. The top bar carries the icon mark and quick actions."
      />

      <SubLabel>Sidebar &amp; Top Bar</SubLabel>
      <div className="rounded-[10px] overflow-hidden flex" style={{ border: "1px solid rgba(0,0,0,0.08)", minHeight: 280 }}>
        {/* Sidebar */}
        <div className="flex flex-col gap-1 p-3" style={{ width: 200, background: "#000000", flexShrink: 0 }}>
          <div className="flex items-center gap-2 px-2 py-3 mb-2">
            <img src={iconMark} alt="" style={{ width: 22, filter: "brightness(0) invert(1)" }} />
            <span style={{ fontFamily: fonts.display, fontWeight: 900, fontSize: 14, color: "#FFFFFF" }}>Kinetic Purple</span>
          </div>
          {navItems.map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-2 px-3 py-2 rounded-md"
              style={{
                background: item.active ? "#7340FF" : "transparent",
                color: item.active ? "#FFFFFF" : "rgba(255,255,255,0.6)",
                fontSize: 13,
                fontFamily: fonts.body,
                fontWeight: item.active ? 700 : 400,
              }}
            >
              <item.icon size={16} />
              {item.label}
            </div>
          ))}
        </div>

        {/* Top bar + content */}
        <div className="flex-1 flex flex-col">
          <div className="flex items-center justify-between px-5 py-3" style={{ borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-md" style={{ background: "#F4F2F8", width: 220 }}>
              <Search size={14} style={{ color: "#6E6680" }} />
              <span style={{ fontSize: 13, color: "#6E6680", fontFamily: fonts.body }}>Search relationships...</span>
            </div>
            <div className="flex items-center gap-3">
              <Bell size={16} style={{ color: "#6E6680" }} />
              <div style={{ width: 28, height: 28, borderRadius: "50%", background: "#7340FF", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontFamily: fonts.body, fontWeight: 700 }}>
                KP
              </div>
            </div>
          </div>
          <div className="flex-1 flex items-center justify-center" style={{ background: "#FAF9FC" }}>
            <p style={{ fontSize: 13, fontFamily: fonts.body, color: "#A59CBD" }}>Page content area</p>
          </div>
        </div>
      </div>
    </section>
  );
}
