import React from "react";

export type PCBBackgroundProps = {
  color?: string;
  glow?: number;
  speed?: number;
};

export function PCBBackground({
  color = "#00ff66",
  glow = 12,
  speed = 1,
}: PCBBackgroundProps) {
  return (
    <div
      style={{
        background: "black",
        color,
        padding: 40,
        boxShadow: `0 0 ${glow}px ${color}`,
        animation: `pulse ${2 / speed}s infinite alternate`,
      }}
    >
      PCB Background (placeholder)
      <style>
        {`
          @keyframes pulse {
            from { opacity: 0.6; }
            to { opacity: 1; }
          }
        `}
      </style>
    </div>
  );
}
