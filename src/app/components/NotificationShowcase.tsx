import { Info, CheckCircle2, AlertTriangle, XCircle } from "lucide-react";
import { fonts } from "../../lib/kp-tokens";
import { SectionHeader, Demo, SubLabel } from "./Showcase";

const notifications = [
  {
    icon: Info,
    title: "New insight available",
    body: "We've identified 3 accounts trending toward churn this week.",
    bg: "#EEF6FF",
    border: "rgba(67,180,249,0.3)",
    iconColor: "#1E8AD6",
  },
  {
    icon: CheckCircle2,
    title: "Sync complete",
    body: "1,204 contacts updated from your CRM.",
    bg: "#E8FBF6",
    border: "rgba(59,226,202,0.35)",
    iconColor: "#0E9C86",
  },
  {
    icon: AlertTriangle,
    title: "Action needed",
    body: "2 relationships have had no activity in 30+ days.",
    bg: "#FFF7E8",
    border: "rgba(245,182,0,0.3)",
    iconColor: "#B9790A",
  },
  {
    icon: XCircle,
    title: "Integration error",
    body: "Slack workspace connection expired — reconnect to resume alerts.",
    bg: "#FFF1ED",
    border: "rgba(255,107,87,0.3)",
    iconColor: "#E2492F",
  },
];

export function NotificationShowcase() {
  return (
    <section id="notifications" className="mb-16">
      <SectionHeader
        eyebrow="Components"
        title="Notifications"
        description="Inline notification cards use a tint of their accent colour for the background and a saturated icon — calmer than a full-colour banner."
      />

      <SubLabel>Notification Cards</SubLabel>
      <div className="flex flex-col gap-3">
        {notifications.map((n) => (
          <div
            key={n.title}
            className="flex items-start gap-3 p-4 rounded-[10px]"
            style={{ background: n.bg, border: `1px solid ${n.border}` }}
          >
            <n.icon style={{ color: n.iconColor, flexShrink: 0, width: 20, height: 20, marginTop: 2 }} />
            <div>
              <p style={{ fontSize: 14, fontFamily: fonts.body, fontWeight: 700, color: "#0A0A0F" }}>{n.title}</p>
              <p style={{ fontSize: 13, fontFamily: fonts.body, color: "#6E6680", lineHeight: 1.5 }}>{n.body}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
