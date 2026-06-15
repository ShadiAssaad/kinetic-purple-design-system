import { useState, useEffect } from "react";
import { BrandHero } from "./components/BrandHero";
import { LogoShowcase } from "./components/LogoShowcase";
import { ColorTokens } from "./components/ColorTokens";
import { TypographyScale } from "./components/TypographyScale";
import { SpacingTokens } from "./components/SpacingTokens";
import { GraphicDeviceShowcase } from "./components/GraphicDeviceShowcase";
import { NavigationShowcase } from "./components/NavigationShowcase";
import { ButtonShowcase } from "./components/ButtonShowcase";
import { InputShowcase } from "./components/InputShowcase";
import { CheckboxShowcase } from "./components/CheckboxShowcase";
import { ToggleShowcase } from "./components/ToggleShowcase";
import { DropdownShowcase } from "./components/DropdownShowcase";
import { TooltipShowcase } from "./components/TooltipShowcase";
import { ProgressShowcase } from "./components/ProgressShowcase";
import { SliderShowcase } from "./components/SliderShowcase";
import { ModalShowcase } from "./components/ModalShowcase";
import { FileInputShowcase } from "./components/FileInputShowcase";
import { TabsShowcase } from "./components/TabsShowcase";
import { TableShowcase } from "./components/TableShowcase";
import { PaginationBreadcrumbShowcase } from "./components/PaginationBreadcrumbShowcase";
import { SlideoutShowcase } from "./components/SlideoutShowcase";
import { NotificationShowcase } from "./components/NotificationShowcase";
import { AccordionShowcase } from "./components/AccordionShowcase";
import { CardShowcase } from "./components/CardShowcase";
import { BadgeShowcase } from "./components/BadgeShowcase";
import { MetricShowcase } from "./components/MetricShowcase";
import { AvatarShowcase } from "./components/AvatarShowcase";
import { ToastShowcase } from "./components/ToastShowcase";
import { MotionShowcase } from "./components/MotionShowcase";
import { Toaster } from "./components/ui/sonner";
import { fonts } from "../lib/kp-tokens";

const navItems = [
  { id: "brand", label: "Brand" },
  { id: "logo", label: "Logo & Marks" },
  { id: "color", label: "Color" },
  { id: "typography", label: "Typography" },
  { id: "spacing", label: "Spacing & Radius" },
  { id: "patterns", label: "Graphic Device" },
  { id: "navigation", label: "Navigation" },
  { id: "buttons", label: "Buttons" },
  { id: "inputs", label: "Inputs" },
  { id: "checkboxes", label: "Checkboxes & Radios" },
  { id: "toggles", label: "Toggles" },
  { id: "dropdowns", label: "Dropdowns" },
  { id: "tooltips", label: "Tooltips" },
  { id: "progress", label: "Progress" },
  { id: "sliders", label: "Sliders" },
  { id: "modals", label: "Modals" },
  { id: "fileinput", label: "Date & File" },
  { id: "tabs", label: "Tabs" },
  { id: "tables", label: "Tables" },
  { id: "pagination", label: "Pagination" },
  { id: "slideout", label: "Slideout Panels" },
  { id: "notifications", label: "Notifications" },
  { id: "accordion", label: "Accordion" },
  { id: "cards", label: "Cards" },
  { id: "badges", label: "Badges" },
  { id: "metrics", label: "Metrics" },
  { id: "avatars", label: "Avatars" },
  { id: "toasts", label: "Toasts" },
  { id: "motion", label: "Motion" },
];

const groupStarts = new Set([
  "logo",
  "patterns",
  "navigation",
  "checkboxes",
  "tabs",
  "accordion",
  "motion",
]);

export default function App() {
  const [active, setActive] = useState("brand");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );

    navItems.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  function scrollTo(id: string) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    setSidebarOpen(false);
  }

  return (
    <div style={{ background: "#FFFFFF", minHeight: "100vh", display: "flex" }}>
      <Toaster />

      {/* Sidebar */}
      <aside
        style={{
          width: 230,
          minWidth: 230,
          background: "#FAF9FC",
          borderRight: "1px solid rgba(0,0,0,0.10)",
          position: "sticky",
          top: 0,
          height: "100vh",
          overflowY: "auto",
          display: "flex",
          flexDirection: "column",
          flexShrink: 0,
        }}
        className="hidden md:flex"
      >
        <div style={{ padding: "20px 20px 12px", borderBottom: "1px solid rgba(0,0,0,0.10)" }}>
          <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: "#A59CBD", marginBottom: 4 }}>
            Kinetic Purple
          </p>
          <p style={{ fontSize: 13, fontFamily: fonts.body, fontWeight: 700, color: "#0A0A0F" }}>
            Design System v1.0
          </p>
        </div>

        <nav style={{ padding: "12px 12px", flex: 1 }}>
          {navItems.map((item) => (
            <div key={item.id}>
              {groupStarts.has(item.id) && (
                <div style={{ height: 1, background: "rgba(0,0,0,0.10)", margin: "8px 8px" }} />
              )}
              <button
                onClick={() => scrollTo(item.id)}
                style={{
                  display: "block",
                  width: "100%",
                  textAlign: "left",
                  padding: "8px 12px",
                  borderRadius: 6,
                  border: "none",
                  cursor: "pointer",
                  fontFamily: fonts.body,
                  fontSize: 13,
                  fontWeight: active === item.id ? 700 : 400,
                  color: active === item.id ? "#7340FF" : "#6E6680",
                  background: active === item.id ? "#ECE3FF" : "transparent",
                  transition: "background 180ms ease-out, color 180ms ease-out",
                }}
                onMouseEnter={(e) => {
                  if (active !== item.id) {
                    e.currentTarget.style.background = "#F0EDF5";
                    e.currentTarget.style.color = "#0A0A0F";
                  }
                }}
                onMouseLeave={(e) => {
                  if (active !== item.id) {
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.color = "#6E6680";
                  }
                }}
              >
                {item.label}
              </button>
            </div>
          ))}
        </nav>

        <div style={{ padding: "16px 20px", borderTop: "1px solid rgba(0,0,0,0.10)" }}>
          <p style={{ fontSize: 11, fontWeight: 400, letterSpacing: "0.08em", textTransform: "uppercase", color: "#A59CBD", lineHeight: 1.6 }}>
            Guiding Data
            <br />
            to Deeper Relationships
          </p>
          <div style={{ marginTop: 8, display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#3BE2CA", display: "inline-block" }} />
            <span style={{ fontSize: 11, fontWeight: 400, color: "#6E6680" }}>Live system</span>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main style={{ flex: 1, minWidth: 0, overflowX: "hidden" }}>
        {/* Mobile header */}
        <div
          className="md:hidden flex items-center px-5 py-4"
          style={{ background: "#FFFFFF", borderBottom: "1px solid rgba(0,0,0,0.10)", position: "sticky", top: 0, zIndex: 20 }}
        >
          <p style={{ fontSize: 13, fontFamily: fonts.body, fontWeight: 700, color: "#0A0A0F" }}>
            Kinetic Purple Design System
          </p>
          <button
            className="ml-auto"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            style={{ fontFamily: fonts.support, fontSize: 12, fontWeight: 700, color: "#7340FF", background: "none", border: "none", cursor: "pointer", letterSpacing: "0.08em", textTransform: "uppercase" }}
          >
            {sidebarOpen ? "Close" : "Menu"}
          </button>
        </div>

        {/* Mobile nav overlay */}
        {sidebarOpen && (
          <div className="md:hidden" style={{ position: "fixed", inset: 0, background: "#FAF9FC", zIndex: 30, overflowY: "auto", padding: "20px 16px" }}>
            <div className="flex justify-end mb-4">
              <button
                onClick={() => setSidebarOpen(false)}
                style={{ fontFamily: fonts.support, fontSize: 12, fontWeight: 700, color: "#7340FF", background: "none", border: "none", cursor: "pointer", letterSpacing: "0.08em", textTransform: "uppercase" }}
              >
                Close
              </button>
            </div>
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                style={{
                  display: "block",
                  width: "100%",
                  textAlign: "left",
                  padding: "14px 16px",
                  borderRadius: 6,
                  border: "none",
                  cursor: "pointer",
                  fontFamily: fonts.body,
                  fontSize: 16,
                  fontWeight: active === item.id ? 700 : 400,
                  color: active === item.id ? "#7340FF" : "#0A0A0F",
                  background: active === item.id ? "#ECE3FF" : "transparent",
                  marginBottom: 4,
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}

        <div style={{ padding: "0 0 80px 0" }}>
          <BrandHero />

          <div style={{ padding: "0 40px" }}>
            <LogoShowcase />
            <ColorTokens />
            <TypographyScale />
            <SpacingTokens />
            <GraphicDeviceShowcase />
            <NavigationShowcase />
            <ButtonShowcase />
            <InputShowcase />
            <CheckboxShowcase />
            <ToggleShowcase />
            <DropdownShowcase />
            <TooltipShowcase />
            <ProgressShowcase />
            <SliderShowcase />
            <ModalShowcase />
            <FileInputShowcase />
            <TabsShowcase />
            <TableShowcase />
            <PaginationBreadcrumbShowcase />
            <SlideoutShowcase />
            <NotificationShowcase />
            <AccordionShowcase />
            <CardShowcase />
            <BadgeShowcase />
            <MetricShowcase />
            <AvatarShowcase />
            <ToastShowcase />
            <MotionShowcase />
          </div>
        </div>
      </main>
    </div>
  );
}
