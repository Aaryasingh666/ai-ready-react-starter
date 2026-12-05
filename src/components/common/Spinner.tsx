import type { CSSProperties } from "react";
import { type SpinnerProps } from "@/types/spinner";
import "./Spinner.css";

const Spinner = ({
  size = 32,
  color = "currentColor",
  label = "Loading…",
  fullScreen = false,
}: SpinnerProps) => {
  const thickness = Math.max(2, Math.round(size / 8));

  const ringStyle: CSSProperties = {
    width: size,
    height: size,
    border: `${thickness}px solid transparent`,
    borderTopColor: color,
    borderRightColor: color,
    borderRadius: "50%",
    animation: "starter-spinner-rotate 0.75s linear infinite",
  };

  const wrapperStyle: CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    ...(fullScreen && {
      position: "fixed",
      inset: 0,
      justifyContent: "center",
      flexDirection: "column",
      animation: "starter-spinner-fade 1.5s ease-in-out infinite",
    }),
  };

  return (
    <div role="status" aria-live="polite" style={wrapperStyle}>
      <span style={ringStyle} aria-hidden="true" />
      <span style={{ fontSize: 14 }}>{label}</span>
    </div>
  );
};

export default Spinner;
