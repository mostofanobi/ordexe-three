import React from "react";

export function SectionGap() {
  return (
    <div
      aria-hidden="true"
      className="relative w-full border-y-[0.5px] border-border bg-background"
    >
      <div className="mx-auto h-[56px] sm:h-[72px] max-w-[1280px] border-x-[0.5px] border-border" />
    </div>
  );
}
