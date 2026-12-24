import type { ReactNode } from "react";
import { sectionLabel, textStyles } from "../../lib/kp-tokens";

export function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <>
      <p className="mb-3" style={sectionLabel}>{eyebrow}</p>
      <h2 className="mb-3" style={{ ...textStyles.heading2, color: "#0A0A0F" }}>{title}</h2>
      {description && (
        <p className="mb-10 max-w-2xl" style={{ ...textStyles.body, color: "#6E6680" }}>
          {description}
        </p>
      )}
    </>
  );
}

export function Demo({
  label,
  children,
  className = "",
}: {
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-[10px] overflow-hidden ${className}`} style={{ border: "1px solid rgba(0,0,0,0.08)" }}>
      <div className="px-4 py-2" style={{ background: "#FAF9FC", borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
        <p style={{ ...textStyles.caption, color: "#6E6680" }}>{label}</p>
      </div>
      <div className="p-6 flex flex-wrap items-center gap-4">{children}</div>
    </div>
  );
}

export function SubLabel({ children }: { children: ReactNode }) {
  return <p className="mb-4" style={{ ...textStyles.label, color: "#0A0A0F" }}>{children}</p>;
}
