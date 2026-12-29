import React from "react";

export function SectionGap() {
  return (
    <div
      aria-hidden="true"
      className="relative w-full border-y-[0.5px] border-border bg-transparent sm:px-6 md:px-10 lg:px-16"
    >
      <div className="mx-auto h-[72px] sm:h-[96px] max-w-7xl border-x-[0.5px] border-border illustration-grid" />
    </div>
  );
}
