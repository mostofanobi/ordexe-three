"use client";

import React from "react";
import { Alignment, Fit, Layout, useRive } from "@rive-app/react-canvas";

interface RiveCanvasProps {
  src: string;
  stateMachines?: string;
  fit?: "contain" | "cover" | "fitWidth";
  className?: string;
  ariaLabel?: string;
}

const FIT_MAP = {
  contain: Fit.Contain,
  cover: Fit.Cover,
  fitWidth: Fit.FitWidth,
} as const;

export function RiveCanvas({
  src,
  stateMachines = "State Machine 1",
  fit = "contain",
  className = "",
  ariaLabel,
}: RiveCanvasProps) {
  const { RiveComponent } = useRive({
    src,
    stateMachines,
    autoplay: true,
    layout: new Layout({
      fit: FIT_MAP[fit],
      alignment: Alignment.Center,
    }),
  });

  return (
    <div
      className={`relative w-full h-full ${className}`}
      role={ariaLabel ? "img" : undefined}
      aria-label={ariaLabel}
    >
      <RiveComponent className="w-full h-full block" />
    </div>
  );
}
