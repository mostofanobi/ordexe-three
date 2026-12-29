"use client";

import { useEffect, useRef } from "react";

const SRC = "https://liniqo.com/live/embed.js";

interface LiniqoFigureProps {
  id: string;
  label: string;
  accent?: string;
  line?: string;
  bg?: string;
  theme?: "light" | "dark";
  intensity?: number;
  className?: string;
}

export function LiniqoFigure({
  id,
  label,
  accent,
  line,
  bg,
  theme = "light",
  intensity = 0.65,
  className,
}: LiniqoFigureProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current as
      | (HTMLDivElement & { __liniqo?: { destroy(): void }; __lq?: number })
      | null;
    if (!el) return;

    // Match crisp light-grey architectural lines + cobalt blue accent
    const resolvedAccent = accent || "#3b82f6";
    const resolvedLine = line || "#8b95a5";
    const resolvedBg = bg || "#f0f4fa";

    el.dataset.accent = resolvedAccent;
    el.dataset.line = resolvedLine;
    el.dataset.bg = resolvedBg;

    const w = window as unknown as {
      LiniqoLive?: { scan(root?: Element): void };
    };

    if (w.LiniqoLive) {
      w.LiniqoLive.scan(el.parentElement ?? undefined);
    } else if (!document.querySelector(`script[src="${SRC}"]`)) {
      const s = document.createElement("script");
      s.src = SRC;
      s.async = true;
      document.head.appendChild(s);
    }

    return () => {
      el.__liniqo?.destroy();
      el.__liniqo = undefined;
      el.__lq = 0;
    };
  }, [id, accent, line, bg]);

  return (
    <div
      ref={ref}
      className={`aspect-[5/4] w-full flex items-center justify-center [&>svg]:block [&>svg]:w-full [&>svg]:h-full [&>canvas]:block [&>canvas]:w-full [&>canvas]:h-full ${className ?? ""}`}
      data-liniqo={id}
      data-accent={accent ?? "#3b82f6"}
      data-line={line ?? "#8b95a5"}
      data-bg={bg ?? "#f0f4fa"}
      data-theme={theme}
      data-intensity={intensity}
      role="img"
      aria-label={label}
    />
  );
}
