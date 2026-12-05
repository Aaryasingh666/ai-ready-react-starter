import type { ReactNode, CSSProperties } from "react";

type EmptyStateProps = {
  /** Optional icon / illustration (ReactNode — emoji, SVG, react-icons, etc.) */
  icon?: ReactNode;
  /** Short headline */
  title: string;
  /** Optional supporting text */
  description?: string;
  /** Optional CTA — button, link, anything */
  action?: ReactNode;
  /** Extra wrapper styles */
  style?: CSSProperties;
};

const EmptyState = ({
  icon,
  title,
  description,
  action,
  style,
}: EmptyStateProps) => {
  return (
    <div
      role="status"
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "3rem 1rem",
        gap: 12,
        ...style,
      }}
    >
      {icon && (
        <div style={{ fontSize: 48, lineHeight: 1, opacity: 0.8 }}>{icon}</div>
      )}
      <h3 style={{ margin: 0, fontSize: "1.125rem", fontWeight: 600 }}>
        {title}
      </h3>
      {description && (
        <p style={{ margin: 0, maxWidth: 360, opacity: 0.7 }}>{description}</p>
      )}
      {action && <div style={{ marginTop: 8 }}>{action}</div>}
    </div>
  );
};

export default EmptyState;
