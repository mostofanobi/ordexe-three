"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import {
  BLUE,
  BLUE_INNER,
  BLUE_SIDE,
  BLUE_SIDE_DARK,
  BLUE_TEXT,
  BLUE_TOP,
  CARD_SOFT,
  Callout,
  FACE_SIDE,
  FACE_TOP,
  IsoSlab,
  IsoWire,
  LABEL_MUTED,
  LINE,
  LINE_SOFT,
  Pin,
  iso,
  topMatrix,
} from "./IsoScene";

gsap.registerPlugin(useGSAP);

const CX = 230;
const CY = 448;
const W = 210;
const D = 128;
const X0 = -W / 2;
const Y0 = -D / 2;
const H = 11;
// Top-to-bottom order matches the left-to-right hero tabs (0 = top, 4 = bottom)
const BASE_ZS = [296, 222, 148, 74, 0];

const HERO_SWATCHES = [
  { f: BLUE_TOP, s: BLUE, text: BLUE_TEXT },
  { f: "var(--sw-indigo-f)", s: "var(--sw-indigo-s)", text: "var(--sw-indigo-text)" },
  { f: "var(--sw-emerald-f)", s: "var(--sw-emerald-s)", text: "var(--sw-emerald-text)" },
  { f: "var(--sw-rose-f)", s: "var(--sw-rose-s)", text: "var(--sw-rose-text)" },
];

export function HeroIsoScene({
  activeIdx,
  onSelect,
}: {
  activeIdx: number;
  onSelect: (idx: number) => void;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const layerRefs = useRef<(SVGGElement | null)[]>([]);
  const mounted = useRef(false);

  // Subtle live internal cycling states for active layers
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [commTick, setCommTick] = useState(0);
  const [waTick, setWaTick] = useState(0);
  const [setupTick, setSetupTick] = useState(0);
  const [swatchTick, setSwatchTick] = useState(0);
  const [tileTick, setTileTick] = useState(0);

  // Drive little live micro-actions inside whichever layer is currently active
  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced) return;

    if (activeIdx === 0) {
      setTileTick(0);
      const id = window.setInterval(() => setTileTick((v) => (v + 1) % 6), 650);
      return () => window.clearInterval(id);
    }
    if (activeIdx === 1) {
      setCommTick(0);
      const id = window.setInterval(() => setCommTick((v) => (v + 1) % 3), 750);
      return () => window.clearInterval(id);
    }
    if (activeIdx === 2) {
      setWaTick(0);
      const id = window.setInterval(() => setWaTick((v) => (v + 1) % 3), 800);
      return () => window.clearInterval(id);
    }
    if (activeIdx === 3) {
      setSetupTick(0);
      const id = window.setInterval(() => setSetupTick((v) => (v + 1) % 3), 850);
      return () => window.clearInterval(id);
    }
    if (activeIdx === 4) {
      const id = window.setInterval(
        () => setSwatchTick((v) => (v + 1) % HERO_SWATCHES.length),
        900,
      );
      return () => window.clearInterval(id);
    }
  }, [activeIdx]);

  // Smooth mount reveal (top-to-bottom)
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const layers = layerRefs.current.filter(Boolean);
        if (layers.length) {
          gsap.from(layers, {
            opacity: 0,
            duration: 0.55,
            stagger: 0.08,
            ease: "power2.out",
          });
        }
      });
    },
    { scope: wrapRef },
  );

  // Bind dashed wire pulse whenever the active layer exposes [data-flow]
  useGSAP(
    () => {
      const svg = svgRef.current!;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const flows = svg.querySelectorAll("[data-flow]");
        if (flows.length) {
          gsap.to(flows, {
            strokeDashoffset: -20,
            duration: 1.35,
            ease: "none",
            repeat: -1,
          });
        }
      });
    },
    { dependencies: [activeIdx], scope: wrapRef },
  );

  // Smooth exploded stack parting whenever activeIdx or hoveredIdx changes
  // Layers ABOVE active (i < activeIdx) lift upward so the active layer is fully visible
  useGSAP(
    () => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      layerRefs.current.forEach((el, i) => {
        if (!el) return;
        const base = i < activeIdx ? -26 : i === activeIdx ? -6 : 0;
        const hoverBoost =
          hoveredIdx === i ? (i === activeIdx ? -4 : -8) : 0;
        const targetY = base + hoverBoost;
        if (!mounted.current || reduced) {
          gsap.set(el, { y: targetY });
        } else {
          gsap.to(el, {
            y: targetY,
            duration: hoveredIdx !== null ? 0.28 : 0.58,
            ease: hoveredIdx !== null ? "power2.out" : "power3.out",
            overwrite: "auto",
          });
        }
      });
      mounted.current = true;
    },
    { dependencies: [activeIdx, hoveredIdx], scope: wrapRef },
  );

  const cornerCoords: Array<[number, number]> = [
    [X0 + 12, Y0 + 12],
    [X0 + W - 12, Y0 + 12],
    [X0 + W - 12, Y0 + D - 12],
    [X0 + 12, Y0 + D - 12],
  ];

  const is = (idx: number) => idx === activeIdx;
  const isHov = (idx: number) => idx === hoveredIdx;
  const swatch = HERO_SWATCHES[swatchTick];

  return (
    <div ref={wrapRef} className="h-full w-full">
      <svg
        ref={svgRef}
        viewBox="0 0 460 540"
        role="img"
        aria-label="Ordexe interactive 5-layer platform stack"
        className="h-full w-full select-none"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        {/* Subtle floor blueprint axis */}
        <g stroke={LINE_SOFT} strokeOpacity={0.35} strokeWidth={0.75} strokeDasharray="3 6">
          <line
            x1={iso(-155, 0, 0, CX, CY)[0]}
            y1={iso(-155, 0, 0, CX, CY)[1]}
            x2={iso(155, 0, 0, CX, CY)[0]}
            y2={iso(155, 0, 0, CX, CY)[1]}
          />
          <line
            x1={iso(0, -105, 0, CX, CY)[0]}
            y1={iso(0, -105, 0, CX, CY)[1]}
            x2={iso(0, 105, 0, CX, CY)[0]}
            y2={iso(0, 105, 0, CX, CY)[1]}
          />
        </g>

        {/* Vertical dashed guide rails anchoring the tall exploded stack edge-to-edge */}
        {cornerCoords.map(([px, py], i) => {
          const [x1] = iso(px, py, 0, CX, CY);
          return (
            <line
              key={i}
              x1={x1}
              y1={0}
              x2={x1}
              y2={540}
              stroke={BLUE}
              strokeOpacity={0.18}
              strokeWidth={0.85}
              strokeDasharray="2.5 4"
            />
          );
        })}

        {/* Paint order: bottom (idx 4, z=0) FIRST -> top (idx 0, z=296) LAST */}

        {/* ============================================================
            LAYER 4 (Bottom): Custom store (Pro) — Swatches + domain
            ============================================================ */}
        <g
          ref={(el) => {
            layerRefs.current[4] = el;
          }}
          onMouseEnter={() => setHoveredIdx(4)}
          onMouseLeave={() => setHoveredIdx(null)}
          onClick={() => onSelect(4)}
          className="cursor-pointer"
        >
          <IsoSlab
            x={X0}
            y={Y0}
            z={BASE_ZS[4]}
            w={W}
            d={D}
            h={H}
            r={14}
            top={is(4) ? swatch.f : isHov(4) ? CARD_SOFT : FACE_TOP}
            side={is(4) ? BLUE_SIDE : FACE_SIDE}
            stroke={is(4) || isHov(4) ? swatch.s : LINE}
            dashed={is(4)}
            cx={CX}
            cy={CY}
          />
          <Pin x={X0 + 12} y={Y0 + 12} z={BASE_ZS[4] + H} color={is(4) ? swatch.s : LINE} cx={CX} cy={CY} />
          <Pin x={X0 + W - 12} y={Y0 + 12} z={BASE_ZS[4] + H} color={is(4) ? swatch.s : LINE} cx={CX} cy={CY} />
          <Pin x={X0 + 12} y={Y0 + D - 12} z={BASE_ZS[4] + H} color={is(4) ? swatch.s : LINE} cx={CX} cy={CY} />
          <Pin x={X0 + W - 12} y={Y0 + D - 12} z={BASE_ZS[4] + H} color={is(4) ? swatch.s : LINE} cx={CX} cy={CY} />

          <g transform={topMatrix(X0, Y0, BASE_ZS[4] + H, CX, CY)}>
            {/* 4 cycling brand color swatches */}
            {HERO_SWATCHES.map((c, idx) => {
              const active = is(4) && idx === swatchTick;
              return (
                <g key={idx}>
                  {active && (
                    <circle cx={42 + idx * 42} cy={38} r={12} fill="none" stroke={c.s} strokeWidth={1.15} />
                  )}
                  <circle
                    cx={42 + idx * 42}
                    cy={38}
                    r={active ? 8.5 : 7.5}
                    fill={c.f}
                    stroke={c.s}
                    strokeWidth={active ? 1.3 : 1}
                    style={{ transition: "r 180ms ease, stroke-width 180ms ease" }}
                  />
                </g>
              );
            })}

            {/* Custom domain SSL pill */}
            <rect
              x={26}
              y={66}
              width={158}
              height={34}
              rx={17}
              fill={FACE_TOP}
              stroke={is(4) ? swatch.s : LINE_SOFT}
              strokeWidth={is(4) ? 1.15 : 0.9}
              style={{ transition: "stroke 200ms ease" }}
            />
            <rect
              x={44}
              y={81}
              width={8}
              height={6.5}
              rx={1.5}
              fill={is(4) ? swatch.f : FACE_SIDE}
              stroke={is(4) ? swatch.text : LINE}
              strokeWidth={0.95}
            />
            <path
              d="M45.8 81 v-2.4 a2.2 2.2 0 0 1 4.4 0 v2.4"
              fill="none"
              stroke={is(4) ? swatch.text : LINE}
              strokeWidth={0.95}
            />
            <text
              x={62}
              y={86.5}
              fontSize={9.2}
              fontWeight={700}
              letterSpacing="0.02em"
              fill={is(4) ? swatch.text : LABEL_MUTED}
              fontFamily="var(--font-mono), monospace"
              style={{ transition: "fill 200ms ease" }}
            >
              mybrand.com
            </text>
          </g>
          <Callout
            from={iso(X0 + W, Y0 + 20, BASE_ZS[4] + H, CX, CY)}
            dx={24}
            label="PRO · SSL"
            side="right"
            active={is(4) || isHov(4)}
            accentColor={swatch.s}
            accentFill={swatch.f}
            accentText={swatch.text}
          />
        </g>

        {/* ============================================================
            LAYER 3: Easy setup — 01 -> 02 -> 03 progressive steps
            ============================================================ */}
        <g
          ref={(el) => {
            layerRefs.current[3] = el;
          }}
          onMouseEnter={() => setHoveredIdx(3)}
          onMouseLeave={() => setHoveredIdx(null)}
          onClick={() => onSelect(3)}
          className="cursor-pointer"
        >
          <IsoSlab
            x={X0}
            y={Y0}
            z={BASE_ZS[3]}
            w={W}
            d={D}
            h={H}
            r={14}
            top={is(3) ? BLUE_TOP : isHov(3) ? CARD_SOFT : FACE_TOP}
            side={is(3) ? BLUE_SIDE : FACE_SIDE}
            stroke={is(3) || isHov(3) ? BLUE : LINE}
            dashed={is(3)}
            cx={CX}
            cy={CY}
          />
          <Pin x={X0 + 12} y={Y0 + 12} z={BASE_ZS[3] + H} color={is(3) ? BLUE : LINE} cx={CX} cy={CY} />
          <Pin x={X0 + W - 12} y={Y0 + 12} z={BASE_ZS[3] + H} color={is(3) ? BLUE : LINE} cx={CX} cy={CY} />
          <Pin x={X0 + 12} y={Y0 + D - 12} z={BASE_ZS[3] + H} color={is(3) ? BLUE : LINE} cx={CX} cy={CY} />
          <Pin x={X0 + W - 12} y={Y0 + D - 12} z={BASE_ZS[3] + H} color={is(3) ? BLUE : LINE} cx={CX} cy={CY} />

          <g transform={topMatrix(X0, Y0, BASE_ZS[3] + H, CX, CY)}>
            <line x1={52} y1={64} x2={158} y2={64} stroke={is(3) ? BLUE : LINE_SOFT} strokeWidth={1.3} />
            {["01", "02", "03"].map((num, idx) => {
              const lit = is(3) && idx <= setupTick;
              const current = is(3) && idx === setupTick;
              return (
                <g key={num} transform={`translate(${24 + idx * 58}, 34)`}>
                  <rect
                    width={46}
                    height={60}
                    rx={8}
                    fill={current ? BLUE : lit ? BLUE_INNER : FACE_TOP}
                    stroke={lit ? BLUE_TEXT : is(3) ? BLUE : LINE_SOFT}
                    strokeWidth={current ? 1.25 : 0.9}
                    style={{ transition: "fill 220ms ease, stroke 220ms ease" }}
                  />
                  <text
                    x={23}
                    y={35}
                    textAnchor="middle"
                    fontSize={13}
                    fontWeight={700}
                    fill={current ? "#ffffff" : lit ? BLUE_TEXT : LABEL_MUTED}
                    fontFamily="var(--font-mono), monospace"
                    style={{ transition: "fill 220ms ease" }}
                  >
                    {num}
                  </text>
                </g>
              );
            })}
          </g>
          <Callout
            from={iso(X0, Y0 + D - 20, BASE_ZS[3] + H, CX, CY)}
            dx={-24}
            label="3 STEPS"
            side="left"
            active={is(3) || isHov(3)}
          />
        </g>

        {/* ============================================================
            LAYER 2: WhatsApp orders — Formatted order card + check
            ============================================================ */}
        <g
          ref={(el) => {
            layerRefs.current[2] = el;
          }}
          onMouseEnter={() => setHoveredIdx(2)}
          onMouseLeave={() => setHoveredIdx(null)}
          onClick={() => onSelect(2)}
          className="cursor-pointer"
        >
          <IsoSlab
            x={X0}
            y={Y0}
            z={BASE_ZS[2]}
            w={W}
            d={D}
            h={H}
            r={14}
            top={is(2) ? BLUE_TOP : isHov(2) ? CARD_SOFT : FACE_TOP}
            side={is(2) ? BLUE_SIDE_DARK : FACE_SIDE}
            stroke={is(2) || isHov(2) ? BLUE : LINE}
            dashed={is(2)}
            cx={CX}
            cy={CY}
          />
          <Pin x={X0 + 12} y={Y0 + 12} z={BASE_ZS[2] + H} color={is(2) ? BLUE : LINE} cx={CX} cy={CY} />
          <Pin x={X0 + W - 12} y={Y0 + 12} z={BASE_ZS[2] + H} color={is(2) ? BLUE : LINE} cx={CX} cy={CY} />
          <Pin x={X0 + 12} y={Y0 + D - 12} z={BASE_ZS[2] + H} color={is(2) ? BLUE : LINE} cx={CX} cy={CY} />
          <Pin x={X0 + W - 12} y={Y0 + D - 12} z={BASE_ZS[2] + H} color={is(2) ? BLUE : LINE} cx={CX} cy={CY} />

          <g transform={topMatrix(X0, Y0, BASE_ZS[2] + H, CX, CY)}>
            {/* Chat bubble emblem pulses on step 0 */}
            <path
              d="M32 76 c-8 0 -11 -10 -4.5 -16 c1.5 -11 18 -14 25 -4.5 c11 -1.5 18 8 13.5 16 c-1.5 3 -4.5 4.5 -8.5 4.5 z"
              fill={is(2) && waTick === 0 ? BLUE_INNER : FACE_TOP}
              stroke={is(2) ? (waTick === 0 ? BLUE_TEXT : BLUE) : LINE}
              strokeWidth={is(2) && waTick === 0 ? 1.35 : 1.1}
              strokeLinejoin="round"
              style={{ transition: "fill 220ms ease, stroke 220ms ease, stroke-width 220ms ease" }}
            />
            <path
              d="M44 66 l4 4 l9 -9"
              fill="none"
              stroke={is(2) ? BLUE_TEXT : LINE}
              strokeWidth={is(2) && waTick === 0 ? 1.9 : 1.65}
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ transition: "stroke 220ms ease, stroke-width 220ms ease" }}
            />

            {/* Order message card cycles incoming orders & highlights lines */}
            <rect
              x={84}
              y={26}
              width={104}
              height={76}
              rx={8}
              fill={FACE_TOP}
              stroke={is(2) ? (waTick === 1 ? BLUE_TEXT : BLUE) : LINE_SOFT}
              strokeWidth={is(2) ? (waTick === 1 ? 1.25 : 1.05) : 0.9}
              style={{ transition: "stroke 220ms ease, stroke-width 220ms ease" }}
            />
            <text x={96} y={46} fontSize={8.2} fontWeight={700} fill={is(2) ? BLUE_TEXT : LABEL_MUTED} fontFamily="var(--font-mono), monospace">
              ORDER #{1042 + (is(2) ? waTick : 0)}
            </text>
            <line
              x1={96}
              y1={59}
              x2={174}
              y2={59}
              stroke={is(2) ? (waTick >= 1 ? BLUE : BLUE_INNER) : FACE_SIDE}
              strokeWidth={3}
              strokeLinecap="round"
              style={{ transition: "stroke 220ms ease" }}
            />
            <line
              x1={96}
              y1={72}
              x2={150}
              y2={72}
              stroke={is(2) ? (waTick >= 2 ? BLUE : BLUE_INNER) : FACE_SIDE}
              strokeWidth={3}
              strokeLinecap="round"
              style={{ transition: "stroke 220ms ease" }}
            />
            <rect
              x={96}
              y={82}
              width={is(2) && waTick === 2 ? 64 : 48}
              height={12}
              rx={6}
              fill={is(2) ? BLUE : FACE_SIDE}
              stroke={is(2) && waTick === 2 ? BLUE_TEXT : "none"}
              strokeWidth={1.1}
              style={{ transition: "width 240ms ease, fill 220ms ease" }}
            />
          </g>
          <Callout
            from={iso(X0 + W, Y0 + 20, BASE_ZS[2] + H, CX, CY)}
            dx={24}
            label="WHATSAPP"
            side="right"
            active={is(2) || isHov(2)}
          />
        </g>

        {/* ============================================================
            LAYER 1: 0% commission — Order -> 0% -> Merchant full payout
            ============================================================ */}
        <g
          ref={(el) => {
            layerRefs.current[1] = el;
          }}
          onMouseEnter={() => setHoveredIdx(1)}
          onMouseLeave={() => setHoveredIdx(null)}
          onClick={() => onSelect(1)}
          className="cursor-pointer"
        >
          <IsoSlab
            x={X0}
            y={Y0}
            z={BASE_ZS[1]}
            w={W}
            d={D}
            h={H}
            r={14}
            top={is(1) ? BLUE_TOP : isHov(1) ? CARD_SOFT : FACE_TOP}
            side={is(1) ? BLUE_SIDE : FACE_SIDE}
            stroke={is(1) || isHov(1) ? BLUE : LINE}
            dashed={is(1)}
            cx={CX}
            cy={CY}
          />
          <Pin x={X0 + 12} y={Y0 + 12} z={BASE_ZS[1] + H} color={is(1) ? BLUE : LINE} cx={CX} cy={CY} />
          <Pin x={X0 + W - 12} y={Y0 + 12} z={BASE_ZS[1] + H} color={is(1) ? BLUE : LINE} cx={CX} cy={CY} />
          <Pin x={X0 + 12} y={Y0 + D - 12} z={BASE_ZS[1] + H} color={is(1) ? BLUE : LINE} cx={CX} cy={CY} />
          <Pin x={X0 + W - 12} y={Y0 + D - 12} z={BASE_ZS[1] + H} color={is(1) ? BLUE : LINE} cx={CX} cy={CY} />

          {/* Active flowing payout line */}
          <IsoWire
            points={[
              [X0 + 54, 0, BASE_ZS[1] + H + 0.5],
              [X0 + W - 54, 0, BASE_ZS[1] + H + 0.5],
            ]}
            active={is(1)}
            color={is(1) ? BLUE : LINE_SOFT}
            cx={CX}
            cy={CY}
          />

          <g transform={topMatrix(X0, Y0, BASE_ZS[1] + H, CX, CY)}>
            {/* Left sale card */}
            <rect
              x={22}
              y={36}
              width={52}
              height={56}
              rx={7}
              fill={is(1) && commTick === 0 ? BLUE_INNER : FACE_TOP}
              stroke={is(1) ? (commTick === 0 ? BLUE_TEXT : BLUE) : LINE_SOFT}
              strokeWidth={is(1) && commTick === 0 ? 1.25 : 0.95}
              style={{ transition: "fill 220ms ease, stroke 220ms ease" }}
            />
            <text x={48} y={64} textAnchor="middle" fontSize={8.5} fontWeight={700} fill={is(1) ? BLUE_TEXT : LABEL_MUTED} fontFamily="var(--font-mono), monospace">
              ৳1,450
            </text>
            <text x={48} y={79} textAnchor="middle" fontSize={6} letterSpacing="0.06em" fill={is(1) && commTick === 0 ? BLUE_TEXT : LABEL_MUTED} fontFamily="var(--font-mono), monospace">
              SALE
            </text>

            {/* Center 0% badge */}
            <circle
              cx={105}
              cy={64}
              r={is(1) && commTick === 1 ? 24 : 22}
              fill={is(1) ? BLUE : FACE_SIDE}
              stroke={is(1) ? (commTick === 1 ? "#ffffff" : BLUE_TEXT) : LINE}
              strokeWidth={is(1) && commTick === 1 ? 1.8 : 1.1}
              style={{ transition: "r 220ms ease, fill 220ms ease, stroke 220ms ease" }}
            />
            <text x={105} y={68} textAnchor="middle" fontSize={12} fontWeight={700} fill={is(1) ? "#ffffff" : LABEL_MUTED} fontFamily="var(--font-mono), monospace">
              0%
            </text>

            {/* Right payout card */}
            <rect
              x={136}
              y={36}
              width={52}
              height={56}
              rx={7}
              fill={is(1) && commTick === 2 ? BLUE_INNER : FACE_TOP}
              stroke={is(1) ? (commTick === 2 ? BLUE_TEXT : BLUE) : LINE_SOFT}
              strokeWidth={is(1) && commTick === 2 ? 1.25 : 0.95}
              style={{ transition: "fill 220ms ease, stroke 220ms ease" }}
            />
            <text x={162} y={64} textAnchor="middle" fontSize={8.5} fontWeight={700} fill={is(1) ? BLUE_TEXT : LABEL_MUTED} fontFamily="var(--font-mono), monospace">
              ৳1,450
            </text>
            <text x={162} y={79} textAnchor="middle" fontSize={6} letterSpacing="0.06em" fill={is(1) ? BLUE_TEXT : LABEL_MUTED} fontFamily="var(--font-mono), monospace">
              YOURS
            </text>
          </g>
          <Callout
            from={iso(X0, Y0 + D - 20, BASE_ZS[1] + H, CX, CY)}
            dx={-24}
            label="0% FEE"
            side="left"
            active={is(1) || isHov(1)}
          />
        </g>

        {/* ============================================================
            LAYER 0 (Top): Start free — ৳0 Storefront & product grid
            ============================================================ */}
        <g
          ref={(el) => {
            layerRefs.current[0] = el;
          }}
          onMouseEnter={() => setHoveredIdx(0)}
          onMouseLeave={() => setHoveredIdx(null)}
          onClick={() => onSelect(0)}
          className="cursor-pointer"
        >
          <IsoSlab
            x={X0}
            y={Y0}
            z={BASE_ZS[0]}
            w={W}
            d={D}
            h={H}
            r={14}
            top={is(0) ? BLUE_TOP : isHov(0) ? CARD_SOFT : FACE_TOP}
            side={is(0) ? BLUE_SIDE : FACE_SIDE}
            stroke={is(0) || isHov(0) ? BLUE : LINE}
            dashed={is(0)}
            cx={CX}
            cy={CY}
          />
          <Pin x={X0 + 12} y={Y0 + 12} z={BASE_ZS[0] + H} color={is(0) ? BLUE : LINE} cx={CX} cy={CY} />
          <Pin x={X0 + W - 12} y={Y0 + 12} z={BASE_ZS[0] + H} color={is(0) ? BLUE : LINE} cx={CX} cy={CY} />
          <Pin x={X0 + 12} y={Y0 + D - 12} z={BASE_ZS[0] + H} color={is(0) ? BLUE : LINE} cx={CX} cy={CY} />
          <Pin x={X0 + W - 12} y={Y0 + D - 12} z={BASE_ZS[0] + H} color={is(0) ? BLUE : LINE} cx={CX} cy={CY} />

          <g transform={topMatrix(X0, Y0, BASE_ZS[0] + H, CX, CY)}>
            {/* ৳0 pill badge */}
            <rect
              x={22}
              y={22}
              width={56}
              height={84}
              rx={8}
              fill={FACE_TOP}
              stroke={is(0) ? BLUE : LINE_SOFT}
              strokeWidth={is(0) ? 1.05 : 0.9}
              style={{ transition: "stroke 200ms ease" }}
            />
            <text
              x={50}
              y={62}
              textAnchor="middle"
              fontSize={22}
              fontWeight={700}
              fill={is(0) ? BLUE_TEXT : LABEL_MUTED}
              fontFamily="var(--font-mono), monospace"
              style={{ transition: "fill 200ms ease" }}
            >
              ৳0
            </text>
            <text
              x={50}
              y={82}
              textAnchor="middle"
              fontSize={6.5}
              fontWeight={600}
              letterSpacing="0.06em"
              fill={is(0) ? BLUE_TEXT : LABEL_MUTED}
              fontFamily="var(--font-mono), monospace"
            >
              FREE
            </text>

            {/* 3x2 product tiles that ripple softly when active */}
            {[0, 1, 2, 3, 4, 5].map((t) => {
              const col = t % 3;
              const row = Math.floor(t / 3);
              const lit = is(0) && t === tileTick;
              return (
                <rect
                  key={t}
                  x={92 + col * 34}
                  y={24 + row * 42}
                  width={28}
                  height={34}
                  rx={5.5}
                  fill={lit ? BLUE_INNER : FACE_TOP}
                  stroke={lit ? BLUE_TEXT : is(0) ? BLUE : LINE_SOFT}
                  strokeWidth={lit ? 1.2 : 0.85}
                  style={{ transition: "fill 220ms ease, stroke 220ms ease" }}
                />
              );
            })}
          </g>
          <Callout
            from={iso(X0 + W, Y0 + 20, BASE_ZS[0] + H, CX, CY)}
            dx={24}
            label="৳0 · FREE"
            side="right"
            active={is(0) || isHov(0)}
          />
        </g>
      </svg>
    </div>
  );
}
