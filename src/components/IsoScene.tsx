"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export type IsoKind = "store" | "products" | "whatsapp" | "customers";

/* Medusa / Liniqo technical hairline isometric palette (CSS vars for light & dark mode) */
export const LINE = "var(--iso-line)";
export const LINE_SOFT = "var(--iso-line-soft)";
export const FACE_TOP = "var(--iso-face-top)";
export const FACE_SIDE = "var(--iso-face-side)";
export const FACE_SIDE_DARK = "var(--iso-face-side-dark)";
export const BLUE = "var(--iso-blue)";
export const BLUE_TEXT = "var(--iso-blue-text)";
export const BLUE_TOP = "var(--iso-blue-top)";
export const BLUE_TOP_HOVER = "var(--iso-blue-top-hover)";
export const BLUE_INNER = "var(--iso-blue-inner)";
export const BLUE_INNER_HOVER = "var(--iso-blue-inner-hover)";
export const BLUE_SIDE = "var(--iso-blue-side)";
export const BLUE_SIDE_DARK = "var(--iso-blue-side-dark)";
export const CARD_SOFT = "var(--iso-card-soft)";
export const LABEL_MUTED = "var(--iso-label)";

const C = 0.866;
const S = 0.5;

export function iso(x: number, y: number, z = 0, cx = 380, cy = 200): [number, number] {
  return [cx + (x - y) * C, cy + (x + y) * S - z];
}

export function topMatrix(x: number, y: number, z = 0, cx = 380, cy = 200) {
  const [tx, ty] = iso(x, y, z, cx, cy);
  return `matrix(${C} ${S} ${-C} ${S} ${tx} ${ty})`;
}

/** Crisp exact-geometry isometric rounded slab (3 SVG nodes instead of 20+ stacked slices) */
export function IsoSlab({
  x,
  y,
  z = 0,
  w,
  d,
  h = 10,
  r = 10,
  top = FACE_TOP,
  side = FACE_SIDE,
  stroke = LINE,
  dashed = false,
  cx = 380,
  cy = 200,
  strokeWidth = 1.0,
}: {
  x: number;
  y: number;
  z?: number;
  w: number;
  d: number;
  h?: number;
  r?: number;
  top?: string;
  side?: string;
  stroke?: string;
  dashed?: boolean;
  cx?: number;
  cy?: number;
  strokeWidth?: number;
}) {
  const cr = Math.min(r, w / 2, d / 2);
  const rx = cr * Math.SQRT2 * C;
  const ry = cr * Math.SQRT2 * S;
  const dash = dashed ? "2.6 2.6" : undefined;
  const tr = "fill 180ms ease, stroke 180ms ease";

  const cL = iso(x + cr, y + d - cr, z, cx, cy);
  const cR = iso(x + w - cr, y + cr, z, cx, cy);
  const lX = cL[0] - rx;
  const lY = cL[1];
  const rX = cR[0] + rx;
  const rY = cR[1];

  const bl1 = iso(x + cr, y + d, z, cx, cy);
  const bl2 = iso(x + w - cr, y + d, z, cx, cy);
  const br1 = iso(x + w, y + d - cr, z, cx, cy);
  const br2 = iso(x + w, y + cr, z, cx, cy);

  const f = (n: number) => n.toFixed(2);
  const sidePath = [
    `M ${f(lX)} ${f(lY - h)}`,
    `L ${f(lX)} ${f(lY)}`,
    `A ${f(rx)} ${f(ry)} 0 0 0 ${f(bl1[0])} ${f(bl1[1])}`,
    `L ${f(bl2[0])} ${f(bl2[1])}`,
    `A ${f(rx)} ${f(ry)} 0 0 0 ${f(br1[0])} ${f(br1[1])}`,
    `L ${f(br2[0])} ${f(br2[1])}`,
    `A ${f(rx)} ${f(ry)} 0 0 0 ${f(rX)} ${f(rY)}`,
    `L ${f(rX)} ${f(rY - h)}`,
    "Z",
  ].join(" ");

  const rimPath = [
    `M ${f(lX)} ${f(lY - h)}`,
    `L ${f(lX)} ${f(lY)}`,
    `A ${f(rx)} ${f(ry)} 0 0 0 ${f(bl1[0])} ${f(bl1[1])}`,
    `L ${f(bl2[0])} ${f(bl2[1])}`,
    `A ${f(rx)} ${f(ry)} 0 0 0 ${f(br1[0])} ${f(br1[1])}`,
    `L ${f(br2[0])} ${f(br2[1])}`,
    `A ${f(rx)} ${f(ry)} 0 0 0 ${f(rX)} ${f(rY)}`,
    `L ${f(rX)} ${f(rY - h)}`,
  ].join(" ");

  return (
    <g>
      <path d={sidePath} fill={side} stroke="none" style={{ transition: tr }} />
      <path
        d={rimPath}
        fill="none"
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeDasharray={dash}
        strokeLinejoin="round"
        style={{ transition: tr }}
      />
      <g transform={topMatrix(x, y, z + h, cx, cy)}>
        <rect
          width={w}
          height={d}
          rx={cr}
          fill={top}
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeDasharray={dash}
          strokeLinejoin="round"
          style={{ transition: tr }}
        />
      </g>
    </g>
  );
}

/** Tiny corner bolt/pin matching technical blueprint slabs */
export function Pin({
  x,
  y,
  z,
  color = LINE,
  cx = 380,
  cy = 200,
}: {
  x: number;
  y: number;
  z: number;
  color?: string;
  cx?: number;
  cy?: number;
}) {
  return (
    <g transform={topMatrix(x, y, z, cx, cy)}>
      <circle r={2.4} fill={FACE_TOP} stroke={color} strokeWidth={0.9} />
    </g>
  );
}

/** Flat isometric monospace label */
export function IsoLabel({
  x,
  y,
  z = 0,
  text,
  color = LABEL_MUTED,
  size = 8.2,
  align = "middle",
  cx = 380,
  cy = 200,
}: {
  x: number;
  y: number;
  z?: number;
  text: string;
  color?: string;
  size?: number;
  align?: "start" | "middle" | "end";
  cx?: number;
  cy?: number;
}) {
  return (
    <g transform={topMatrix(x, y, z, cx, cy)}>
      <text
        x={0}
        y={0}
        textAnchor={align}
        fontSize={size}
        fontWeight={500}
        letterSpacing="0.06em"
        fill={color}
        fontFamily="var(--font-mono), monospace"
      >
        {text}
      </text>
    </g>
  );
}

/** Upright orthogonal leader callout label anchored directly on a slab edge */
export function Callout({
  from,
  dx = 0,
  dy = 0,
  label,
  side = "top",
  color = LABEL_MUTED,
  active = false,
  accentColor = BLUE,
  accentFill = BLUE_TOP,
  accentText = BLUE_TEXT,
}: {
  from: [number, number];
  dx?: number;
  dy?: number;
  label: string;
  side?: "top" | "bottom" | "left" | "right";
  color?: string;
  active?: boolean;
  accentColor?: string;
  accentFill?: string;
  accentText?: string;
}) {
  const to: [number, number] = [from[0] + dx, from[1] + dy];
  let tx = to[0];
  let ty = to[1];
  let anchor: "start" | "middle" | "end" = "middle";

  if (side === "top") {
    ty = to[1] - 5;
    anchor = "middle";
  } else if (side === "bottom") {
    ty = to[1] + 12;
    anchor = "middle";
  } else if (side === "left") {
    tx = to[0] - 6;
    ty = to[1] + 3;
    anchor = "end";
  } else {
    tx = to[0] + 6;
    ty = to[1] + 3;
    anchor = "start";
  }

  const lineStroke = active ? accentColor : LINE_SOFT;
  const dotStroke = active ? accentColor : LINE;
  const dotFill = active ? accentFill : FACE_TOP;
  const textFill = active ? accentText : color;
  const tr = "fill 180ms ease, stroke 180ms ease";

  return (
    <g>
      <line
        x1={from[0]}
        y1={from[1]}
        x2={to[0]}
        y2={to[1]}
        stroke={lineStroke}
        strokeWidth={active ? 1.15 : 1}
        style={{ transition: tr }}
      />
      <circle
        cx={from[0]}
        cy={from[1]}
        r={active ? 3 : 2.6}
        fill={dotFill}
        stroke={dotStroke}
        strokeWidth={1}
        style={{ transition: tr }}
      />
      <text
        x={tx}
        y={ty}
        textAnchor={anchor}
        fontSize={8.5}
        fontWeight={active ? 600 : 500}
        letterSpacing="0.07em"
        fill={textFill}
        fontFamily="var(--font-mono), monospace"
        style={{ transition: tr }}
      >
        {label}
      </text>
    </g>
  );
}

/** Subtle flowing isometric wire */
export function IsoWire({
  points,
  color = LINE,
  active = false,
  cx = 380,
  cy = 200,
}: {
  points: Array<[number, number, number]>;
  color?: string;
  active?: boolean;
  cx?: number;
  cy?: number;
}) {
  const d = points
    .map((pt, i) => {
      const [sx, sy] = iso(pt[0], pt[1], pt[2], cx, cy);
      return `${i === 0 ? "M" : "L"} ${sx.toFixed(1)} ${sy.toFixed(1)}`;
    })
    .join(" ");

  return (
    <g data-iso-wire="">
      <path
        d={d}
        fill="none"
        stroke={active ? BLUE : color}
        strokeWidth={active ? 1.5 : 1.15}
        strokeOpacity={active ? 0.85 : 0.7}
        strokeDasharray={active ? "14 6" : undefined}
        strokeLinecap="round"
        strokeLinejoin="round"
        data-flow={active ? "" : undefined}
      />
    </g>
  );
}

const BRAND_SWATCHES = [
  { x: 20, y: 21, f: BLUE_TOP, inner: BLUE_INNER, side: BLUE_SIDE, s: BLUE, text: BLUE_TEXT },
  { x: 41, y: 21, f: "var(--sw-indigo-f)", inner: "var(--sw-indigo-inner)", side: "var(--sw-indigo-side)", s: "var(--sw-indigo-s)", text: "var(--sw-indigo-text)" },
  { x: 62, y: 21, f: "var(--sw-emerald-f)", inner: "var(--sw-emerald-inner)", side: "var(--sw-emerald-side)", s: "var(--sw-emerald-s)", text: "var(--sw-emerald-text)" },
  { x: 20, y: 41, f: "var(--sw-cyan-f)", inner: "var(--sw-cyan-inner)", side: "var(--sw-cyan-side)", s: "var(--sw-cyan-s)", text: "var(--sw-cyan-text)" },
  { x: 41, y: 41, f: "var(--sw-rose-f)", inner: "var(--sw-rose-inner)", side: "var(--sw-rose-side)", s: "var(--sw-rose-s)", text: "var(--sw-rose-text)" },
  { x: 62, y: 41, f: "var(--sw-zinc-f)", inner: "var(--sw-zinc-inner)", side: "var(--sw-zinc-side)", s: "var(--sw-zinc-s)", text: "var(--sw-zinc-text)" },
];

/* =====================================================================
   SCENE 1: Create your store
   Full-width modular storefront setup diagram
   ===================================================================== */
function StoreScene() {
  const cx = 388;
  const cy = 208;
  const [brandIdx, setBrandIdx] = useState(0);
  const [hovered, setHovered] = useState<"name" | "color" | "logo" | "phone" | null>(null);
  const brand = BRAND_SWATCHES[brandIdx];

  return (
    <g>
      {/* Subtle floor grid frame ticks */}
      <g stroke={LINE_SOFT} strokeOpacity={0.35} strokeWidth={0.75} strokeDasharray="3 6">
        <line x1={iso(-240, 0, 0, cx, cy)[0]} y1={iso(-240, 0, 0, cx, cy)[1]} x2={iso(240, 0, 0, cx, cy)[0]} y2={iso(240, 0, 0, cx, cy)[1]} />
        <line x1={iso(0, -210, 0, cx, cy)[0]} y1={iso(0, -210, 0, cx, cy)[1]} x2={iso(0, 210, 0, cx, cy)[0]} y2={iso(0, 210, 0, cx, cy)[1]} />
      </g>

      {/* Connector wires */}
      <IsoWire points={[[-132, -88, 6], [-132, -48, 6], [-86, -48, 6]]} color={hovered === "name" ? brand.s : LINE} cx={cx} cy={cy} />
      <IsoWire points={[[-152, 26, 6], [-86, 26, 6]]} color={brand.s} active cx={cx} cy={cy} />
      <IsoWire points={[[118, -110, 6], [62, -110, 6], [62, -74, 6]]} color={brand.s} active cx={cx} cy={cy} />
      <IsoWire points={[[126, 18, 6], [90, 18, 6]]} color={hovered === "phone" ? brand.s : LINE} cx={cx} cy={cy} />
      <IsoWire points={[[0, 74, 6], [0, 114, 6]]} color={brand.s} active cx={cx} cy={cy} />

      {/* Satellite 1 (top-left): STORE NAME */}
      <g
        data-iso-layer=""
        onMouseEnter={() => setHovered("name")}
        onMouseLeave={() => setHovered(null)}
        className="cursor-pointer"
      >
        <IsoSlab x={-196} y={-146} z={0} w={92} d={58} h={10} r={9} stroke={hovered === "name" ? brand.s : LINE} cx={cx} cy={cy} />
        <g transform={topMatrix(-196, -146, 10, cx, cy)}>
          <rect
            x={12}
            y={14}
            width={68}
            height={22}
            rx={11}
            fill={hovered === "name" ? brand.f : FACE_SIDE}
            fillOpacity={0.75}
            stroke={hovered === "name" ? brand.s : LINE_SOFT}
            strokeWidth={0.85}
            style={{ transition: "fill 180ms ease, stroke 180ms ease" }}
          />
          <text
            x={22}
            y={28}
            fontSize={7.8}
            fontWeight={600}
            fill={hovered === "name" ? brand.text : LABEL_MUTED}
            fontFamily="var(--font-sans), sans-serif"
            style={{ transition: "fill 180ms ease" }}
          >
            Blue Sky
          </text>
        </g>
        <IsoLabel x={-150} y={-100} z={10} text="NAME" size={7.2} color={hovered === "name" ? brand.text : LABEL_MUTED} cx={cx} cy={cy} />
        <Callout
          from={iso(-196, -117, 10, cx, cy)}
          dx={-36}
          label="STORE NAME"
          side="left"
          active={hovered === "name"}
          accentColor={brand.s}
          accentFill={brand.f}
          accentText={brand.text}
        />
      </g>

      {/* Satellite 2 (left): BRAND COLOR (6 real Ordexe swatches) */}
      <g
        data-iso-layer=""
        onMouseEnter={() => setHovered("color")}
        onMouseLeave={() => setHovered(null)}
      >
        <IsoSlab x={-228} y={-4} z={0} w={82} d={62} h={10} r={9} stroke={hovered === "color" ? brand.s : LINE} cx={cx} cy={cy} />
        <g transform={topMatrix(-228, -4, 10, cx, cy)}>
          {BRAND_SWATCHES.map((c, i) => {
            const active = i === brandIdx;
            return (
              <g
                key={i}
                className="cursor-pointer"
                onMouseEnter={() => setBrandIdx(i)}
                onClick={() => setBrandIdx(i)}
              >
                <circle cx={c.x} cy={c.y} r={10.5} fill="transparent" />
                {active && (
                  <circle
                    cx={c.x}
                    cy={c.y}
                    r={9.5}
                    fill="none"
                    stroke={c.s}
                    strokeWidth={1.1}
                    style={{ transition: "stroke 180ms ease" }}
                  />
                )}
                <circle
                  cx={c.x}
                  cy={c.y}
                  r={active ? 7 : 6.5}
                  fill={c.f}
                  stroke={c.s}
                  strokeWidth={active ? 1.25 : 1}
                  style={{ transition: "r 150ms ease, stroke-width 150ms ease" }}
                />
              </g>
            );
          })}
        </g>
        <Callout
          from={iso(-228, 27, 10, cx, cy)}
          dx={-30}
          label="BRAND COLOR"
          side="left"
          active={hovered === "color"}
          accentColor={brand.s}
          accentFill={brand.f}
          accentText={brand.text}
        />
      </g>

      {/* Satellite 3 (top-right): LOGO UPLOAD */}
      <g
        data-iso-layer=""
        onMouseEnter={() => setHovered("logo")}
        onMouseLeave={() => setHovered(null)}
        className="cursor-pointer"
      >
        <IsoSlab x={108} y={-144} z={0} w={84} d={68} h={10} r={9} stroke={hovered === "logo" ? brand.s : LINE} cx={cx} cy={cy} />
        <g transform={topMatrix(108, -144, 10, cx, cy)}>
          <circle
            cx={42}
            cy={30}
            r={17}
            fill={hovered === "logo" ? brand.f : FACE_SIDE}
            fillOpacity={0.8}
            stroke={hovered === "logo" ? brand.s : LINE}
            strokeWidth={1}
            strokeDasharray="2.5 2.5"
            style={{ transition: "fill 180ms ease, stroke 180ms ease" }}
          />
          <path d="M42 36 v-11 M37.5 29.5 l4.5 -4.5 l4.5 4.5" fill="none" stroke={brand.s} strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round" style={{ transition: "stroke 180ms ease" }} />
          <text x={42} y={58} textAnchor="middle" fontSize={6.8} letterSpacing="0.06em" fill={hovered === "logo" ? brand.text : LABEL_MUTED} fontFamily="var(--font-mono), monospace" style={{ transition: "fill 180ms ease" }}>
            LOGO.SVG
          </text>
        </g>
        <Callout
          from={iso(150, -144, 10, cx, cy)}
          dy={-36}
          label="UPLOAD LOGO"
          side="top"
          active={hovered === "logo"}
          accentColor={brand.s}
          accentFill={brand.f}
          accentText={brand.text}
        />
      </g>

      {/* Satellite 4 (right): PHONE */}
      <g
        data-iso-layer=""
        onMouseEnter={() => setHovered("phone")}
        onMouseLeave={() => setHovered(null)}
        className="cursor-pointer"
      >
        <IsoSlab x={122} y={-12} z={0} w={92} d={58} h={10} r={9} stroke={hovered === "phone" ? brand.s : LINE} cx={cx} cy={cy} />
        <g transform={topMatrix(122, -12, 10, cx, cy)}>
          <rect
            x={12}
            y={14}
            width={68}
            height={20}
            rx={10}
            fill={hovered === "phone" ? brand.f : FACE_SIDE}
            fillOpacity={0.75}
            stroke={hovered === "phone" ? brand.s : LINE_SOFT}
            strokeWidth={0.85}
            style={{ transition: "fill 180ms ease, stroke 180ms ease" }}
          />
          <text x={46} y={27} textAnchor="middle" fontSize={7.2} fill={hovered === "phone" ? brand.text : LABEL_MUTED} fontFamily="var(--font-mono), monospace" style={{ transition: "fill 180ms ease" }}>
            +880 1234...
          </text>
          <text x={46} y={48} textAnchor="middle" fontSize={6.8} letterSpacing="0.06em" fill={hovered === "phone" ? brand.text : LABEL_MUTED} fontFamily="var(--font-mono), monospace" style={{ transition: "fill 180ms ease" }}>
            WHATSAPP
          </text>
        </g>
      </g>

      {/* Center: Main Storefront Slab */}
      <g data-iso-layer="">
        <IsoSlab x={-86} y={-74} z={0} w={176} d={148} h={13} r={14} cx={cx} cy={cy} />
        <Pin x={-72} y={-60} z={13} cx={cx} cy={cy} />
        <Pin x={76} y={-60} z={13} cx={cx} cy={cy} />
        <Pin x={-72} y={60} z={13} cx={cx} cy={cy} />
        <Pin x={76} y={60} z={13} cx={cx} cy={cy} />
        <g transform={topMatrix(-86, -74, 13, cx, cy)}>
          <rect x={16} y={16} width={144} height={116} rx={8} fill={FACE_TOP} stroke={LINE_SOFT} strokeWidth={0.95} />
          {/* 4 mini product tiles */}
          <rect x={26} y={56} width={58} height={30} rx={5} fill={FACE_SIDE} fillOpacity={0.6} stroke={LINE_SOFT} strokeWidth={0.8} />
          <rect x={92} y={56} width={58} height={30} rx={5} fill={FACE_SIDE} fillOpacity={0.6} stroke={LINE_SOFT} strokeWidth={0.8} />
          <rect x={26} y={92} width={58} height={30} rx={5} fill={FACE_SIDE} fillOpacity={0.6} stroke={LINE_SOFT} strokeWidth={0.8} />
          <rect x={92} y={92} width={58} height={30} rx={5} fill={FACE_SIDE} fillOpacity={0.6} stroke={LINE_SOFT} strokeWidth={0.8} />
          {/* Header bar placeholder */}
          <rect x={26} y={24} width={124} height={24} rx={5} fill={FACE_SIDE} stroke={LINE_SOFT} strokeWidth={0.8} />
        </g>
      </g>

      {/* Static elevated translucent Brand Identity Header layer */}
      {[
        [-64, -54],
        [46, -54],
      ].map(([px, py], i) => {
        const [x1, y1] = iso(px, py, 13, cx, cy);
        const [, y2] = iso(px, py, 44, cx, cy);
        return (
          <line key={i} x1={x1} y1={y1} x2={x1} y2={y2} stroke={brand.s} strokeOpacity={0.45} strokeWidth={0.9} strokeDasharray="2.5 3" style={{ transition: "stroke 180ms ease" }} />
        );
      })}
      <g data-iso-layer="">
        <IsoSlab
          x={-68}
          y={-56}
          z={44}
          w={136}
          d={56}
          h={9}
          r={10}
          top={brand.f}
          side={brand.side}
          stroke={brand.s}
          cx={cx}
          cy={cy}
        />
        <g transform={topMatrix(-68, -56, 53, cx, cy)}>
          <circle cx={26} cy={28} r={14} fill={FACE_TOP} stroke={brand.s} strokeWidth={1.1} style={{ transition: "stroke 180ms ease" }} />
          <path d="M20 24 h2.5 l1.6 7 h7 l1.6 -4.5 h-8.5" fill="none" stroke={brand.s} strokeWidth={1.2} strokeLinecap="round" strokeLinejoin="round" style={{ transition: "stroke 180ms ease" }} />
          <text x={48} y={26} fontSize={10} fontWeight={700} fill={brand.text} fontFamily="var(--font-sans), sans-serif" style={{ transition: "fill 180ms ease" }}>
            Blue Sky
          </text>
          <rect x={48} y={32} width={58} height={5} rx={2.5} fill={brand.inner} stroke={brand.s} strokeWidth={0.6} style={{ transition: "fill 180ms ease, stroke 180ms ease" }} />
        </g>
      </g>

      {/* Front elongated domain slab */}
      <g data-iso-layer="">
        <IsoSlab
          x={-72}
          y={114}
          z={0}
          w={148}
          d={42}
          h={10}
          r={11}
          top={brand.f}
          side={brand.side}
          stroke={brand.s}
          dashed
          cx={cx}
          cy={cy}
        />
        <g transform={topMatrix(-72, 114, 10, cx, cy)}>
          <circle cx={20} cy={21} r={6} fill={FACE_TOP} stroke={brand.s} strokeWidth={0.95} style={{ transition: "stroke 180ms ease" }} />
          <text x={32} y={24} fontSize={8} fontWeight={600} letterSpacing="0.03em" fill={brand.text} fontFamily="var(--font-mono), monospace" style={{ transition: "fill 180ms ease" }}>
            blue-sky.ordexe.app
          </text>
        </g>
      </g>
    </g>
  );
}

/* =====================================================================
   SCENE 2: Add products
   Full-width exploded catalog workspace with Photos, Pricing, Variants, Toggles
   ===================================================================== */
function ProductsScene() {
  const cx = 380;
  const cy = 224;
  const [variant, setVariant] = useState<"S" | "M" | "L">("M");
  const [toggles, setToggles] = useState<[boolean, boolean]>([true, false]);
  const [activeCard, setActiveCard] = useState(0);
  const [hovered, setHovered] = useState<"photos" | "variants" | "inventory" | "pricing" | null>(null);

  const flipToggle = (idx: 0 | 1) =>
    setToggles((cur) => (idx === 0 ? [!cur[0], cur[1]] : [cur[0], !cur[1]]));

  return (
    <g>
      <IsoWire points={[[-162, -62, 6], [-116, -62, 6]]} color={hovered === "photos" ? BLUE : LINE} cx={cx} cy={cy} />
      <IsoWire points={[[-174, 24, 6], [-128, 24, 6]]} active cx={cx} cy={cy} />
      <IsoWire points={[[132, -24, 6], [166, -24, 6]]} active cx={cx} cy={cy} />
      <IsoWire points={[[118, 44, 6], [162, 44, 6]]} color={hovered === "pricing" ? BLUE : LINE} cx={cx} cy={cy} />

      {/* Left-back: PHOTOS tile */}
      <g
        data-iso-layer=""
        onMouseEnter={() => setHovered("photos")}
        onMouseLeave={() => setHovered(null)}
        className="cursor-pointer"
      >
        <IsoSlab x={-236} y={-98} z={0} w={74} d={66} h={10} r={9} stroke={hovered === "photos" ? BLUE : LINE} cx={cx} cy={cy} />
        <g transform={topMatrix(-236, -98, 10, cx, cy)}>
          <rect
            x={10}
            y={10}
            width={54}
            height={46}
            rx={6}
            fill={hovered === "photos" ? BLUE_TOP : FACE_SIDE}
            fillOpacity={0.75}
            stroke={hovered === "photos" ? BLUE : LINE}
            strokeWidth={0.9}
            strokeDasharray="2.5 2.5"
            style={{ transition: "fill 180ms ease, stroke 180ms ease" }}
          />
          <path d="M22 44 l11 -13 l8 9 l6 -6 l9 10 z" fill={FACE_TOP} stroke={hovered === "photos" ? BLUE : LINE} strokeWidth={0.9} style={{ transition: "stroke 180ms ease" }} />
          <circle cx={48} cy={22} r={4} fill={FACE_TOP} stroke={hovered === "photos" ? BLUE : LINE} strokeWidth={0.85} style={{ transition: "stroke 180ms ease" }} />
        </g>
        <Callout from={iso(-236, -65, 10, cx, cy)} dx={-32} label="PHOTOS" side="left" active={hovered === "photos"} />
      </g>

      {/* Left-front: VARIANTS tile */}
      <g
        data-iso-layer=""
        onMouseEnter={() => setHovered("variants")}
        onMouseLeave={() => setHovered(null)}
      >
        <IsoSlab x={-246} y={-6} z={0} w={76} d={64} h={10} r={9} stroke={hovered === "variants" ? BLUE : LINE} cx={cx} cy={cy} />
        <g transform={topMatrix(-246, -6, 10, cx, cy)}>
          {(["S", "M", "L"] as const).map((s, i) => {
            const active = variant === s;
            return (
              <g
                key={s}
                transform={`translate(${10 + i * 20}, 20)`}
                className="cursor-pointer"
                onMouseEnter={() => setVariant(s)}
                onClick={() => setVariant(s)}
              >
                <rect
                  width={17}
                  height={24}
                  rx={5}
                  fill={active ? BLUE_TOP : FACE_SIDE}
                  stroke={active ? BLUE : LINE}
                  strokeWidth={active ? 1.15 : 0.9}
                  style={{ transition: "fill 160ms ease, stroke 160ms ease" }}
                />
                <text
                  x={8.5}
                  y={15}
                  textAnchor="middle"
                  fontSize={7.8}
                  fontWeight={600}
                  fill={active ? BLUE_TEXT : LABEL_MUTED}
                  fontFamily="var(--font-mono), monospace"
                  style={{ transition: "fill 160ms ease" }}
                >
                  {s}
                </text>
              </g>
            );
          })}
        </g>
        <Callout from={iso(-208, 58, 0, cx, cy)} dy={28} label="VARIANTS" side="bottom" active={hovered === "variants"} />
      </g>

      {/* Right-back: AVAILABILITY / INVENTORY TOGGLES */}
      <g
        data-iso-layer=""
        onMouseEnter={() => setHovered("inventory")}
        onMouseLeave={() => setHovered(null)}
      >
        <IsoSlab x={162} y={-68} z={0} w={84} d={68} h={10} r={9} stroke={hovered === "inventory" ? BLUE : LINE} cx={cx} cy={cy} />
        <g transform={topMatrix(162, -68, 10, cx, cy)}>
          {([0, 1] as const).map((idx) => {
            const on = toggles[idx];
            const ty = idx === 0 ? 18 : 40;
            return (
              <g
                key={idx}
                className="cursor-pointer"
                onClick={() => flipToggle(idx)}
              >
                <rect x={14} y={ty} width={28} height={14} rx={7} fill={on ? BLUE_INNER : FACE_SIDE} stroke={on ? BLUE : LINE} strokeWidth={0.95} style={{ transition: "fill 180ms ease, stroke 180ms ease" }} />
                <circle cx={on ? 35 : 21} cy={ty + 7} r={5} fill={FACE_TOP} stroke={on ? BLUE : LINE} strokeWidth={0.9} style={{ transition: "cx 180ms ease, stroke 180ms ease" }} />
                <rect x={48} y={ty + 4} width={idx === 0 ? 24 : 20} height={6} rx={3} fill={on ? BLUE_SIDE : FACE_SIDE_DARK} style={{ transition: "fill 180ms ease" }} />
              </g>
            );
          })}
        </g>
        <Callout from={iso(204, -68, 10, cx, cy)} dy={-36} label="INVENTORY" side="top" active={hovered === "inventory"} />
      </g>

      {/* Right-front: PRICING tile */}
      <g
        data-iso-layer=""
        onMouseEnter={() => setHovered("pricing")}
        onMouseLeave={() => setHovered(null)}
        className="cursor-pointer"
      >
        <IsoSlab x={158} y={18} z={0} w={84} d={58} h={10} r={9} stroke={hovered === "pricing" ? BLUE : LINE} cx={cx} cy={cy} />
        <g transform={topMatrix(158, 18, 10, cx, cy)}>
          <rect
            x={12}
            y={14}
            width={60}
            height={30}
            rx={7}
            fill={hovered === "pricing" ? BLUE_INNER : BLUE_TOP}
            stroke={BLUE}
            strokeWidth={hovered === "pricing" ? 1.2 : 0.95}
            style={{ transition: "fill 180ms ease, stroke-width 180ms ease" }}
          />
          <text x={42} y={32} textAnchor="middle" fontSize={10} fontWeight={700} fill={BLUE_TEXT} fontFamily="var(--font-mono), monospace">
            {variant === "S" ? "৳1,250" : variant === "M" ? "৳1,450" : "৳1,650"}
          </text>
        </g>
        <Callout from={iso(242, 64, 0, cx, cy)} dx={34} label="PRICING" side="right" active={hovered === "pricing"} />
      </g>

      {/* Center: Double-layer Exploded Catalog Tray */}
      <g data-iso-layer="">
        <IsoSlab x={-132} y={-68} z={0} w={264} d={126} h={14} r={12} cx={cx} cy={cy} />
      </g>
      <g data-iso-layer="">
        <IsoSlab x={-120} y={-56} z={14} w={240} d={102} h={12} r={9} cx={cx} cy={cy} />
        <g transform={topMatrix(-120, -56, 26, cx, cy)}>
          <rect x={12} y={12} width={216} height={78} rx={7} fill={FACE_SIDE} fillOpacity={0.45} stroke={LINE} strokeWidth={0.9} />
          <line x1={12} y1={50} x2={228} y2={50} stroke={LINE_SOFT} strokeWidth={0.85} />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={22 + i * 50} y={22} width={38} height={18} rx={5} fill={FACE_TOP} stroke={LINE} strokeWidth={0.9} />
          ))}
          {[0, 1, 2, 3, 4].map((i) => {
            const px = 22 + i * 40;
            const active = i === activeCard;
            return (
              <g key={i}>
                {i < 4 && <line x1={px + 28} y1={70} x2={px + 40} y2={70} stroke={BLUE} strokeWidth={1.05} />}
                <rect
                  x={px}
                  y={60}
                  width={28}
                  height={20}
                  rx={6}
                  fill={active ? BLUE_TOP : FACE_TOP}
                  stroke={active ? BLUE : LINE}
                  strokeWidth={active ? 1.15 : 0.9}
                  style={{ transition: "fill 160ms ease, stroke 160ms ease" }}
                />
              </g>
            );
          })}
        </g>
      </g>

      {/* Vertical dashed separation guide pins */}
      {[
        [-114, -50],
        [114, -50],
        [114, 40],
        [-114, 40],
      ].map(([px, py], i) => {
        const [x1, y1] = iso(px, py, 26, cx, cy);
        const [, y2] = iso(px, py, 74, cx, cy);
        return <line key={i} x1={x1} y1={y1} x2={x1} y2={y2} stroke={BLUE} strokeOpacity={0.35} strokeWidth={0.85} strokeDasharray="2.5 3.5" />;
      })}

      {/* Static elevated translucent sky-blue upper catalog plate */}
      <g data-iso-layer="">
        <IsoSlab x={-120} y={-56} z={70} w={240} d={102} h={9} r={10} top={BLUE_TOP} side={BLUE_SIDE} stroke={BLUE} cx={cx} cy={cy} />
        <g transform={topMatrix(-120, -56, 79, cx, cy)}>
          <text x={20} y={24} fontSize={7.8} fontWeight={600} letterSpacing="0.06em" fill={BLUE_TEXT} fontFamily="var(--font-mono), monospace">
            CATALOG · LIVE SYNC
          </text>
          {[0, 1, 2, 3, 4].map((i) => {
            const px = 20 + i * 42;
            const active = i === activeCard;
            return (
              <g
                key={i}
                className="cursor-pointer"
                onMouseEnter={() => setActiveCard(i)}
              >
                {i < 4 && <line x1={px + 30} y1={56} x2={px + 42} y2={56} stroke={BLUE} strokeWidth={1.1} />}
                <rect
                  x={px}
                  y={38}
                  width={30}
                  height={36}
                  rx={7}
                  fill={active ? FACE_TOP : CARD_SOFT}
                  stroke={active ? BLUE_TEXT : BLUE}
                  strokeWidth={active ? 1.35 : 0.95}
                  style={{ transition: "fill 160ms ease, stroke 160ms ease, stroke-width 160ms ease" }}
                />
                <rect x={px + 6} y={44} width={18} height={14} rx={3} fill={active ? BLUE_SIDE : BLUE_INNER} style={{ transition: "fill 160ms ease" }} />
                <line x1={px + 6} y1={65} x2={px + 20} y2={65} stroke={active ? BLUE_TEXT : BLUE} strokeWidth={1.2} strokeLinecap="round" style={{ transition: "stroke 160ms ease" }} />
              </g>
            );
          })}
        </g>
      </g>
    </g>
  );
}

/* =====================================================================
   SCENE 3: Get orders on WhatsApp
   Full-width Storefront -> Cart -> Dashboard + branching WhatsApp Order #1042
   ===================================================================== */
function WhatsAppScene() {
  const cx = 372;
  const cy = 204;
  const [hovered, setHovered] = useState<"store" | "delivery" | "dashboard" | "order" | "cart" | null>(null);

  return (
    <g>
      {/* Straight grey hairline wire: Store -> Cart -> Dashboard */}
      <IsoWire points={[[-152, -138, 7], [-152, -74, 7]]} color={hovered === "store" ? BLUE : LINE} cx={cx} cy={cy} />
      <IsoWire points={[[-96, -54, 7], [-66, -54, 7], [-66, 20, 7]]} color={hovered === "store" || hovered === "dashboard" ? BLUE : LINE} cx={cx} cy={cy} />
      {/* Active blue branching wire -> WhatsApp Order slab */}
      <IsoWire points={[[-66, -24, 7], [68, -24, 7], [68, 36, 7], [22, 36, 7]]} active cx={cx} cy={cy} />
      {/* Delivery feed wire */}
      <IsoWire points={[[88, -88, 7], [88, -24, 7], [68, -24, 7]]} color={hovered === "delivery" ? BLUE : LINE} active={hovered === "delivery"} cx={cx} cy={cy} />

      {/* Back-left slab: STOREFRONT / BAG */}
      <g
        data-iso-layer=""
        onMouseEnter={() => setHovered("store")}
        onMouseLeave={() => setHovered(null)}
        className="cursor-pointer"
      >
        <IsoSlab x={-212} y={-144} z={0} w={116} d={110} h={13} r={14} stroke={hovered === "store" ? BLUE : LINE} cx={cx} cy={cy} />
        <Pin x={-196} y={-128} z={13} color={hovered === "store" ? BLUE : LINE} cx={cx} cy={cy} />
        <Pin x={-112} y={-128} z={13} color={hovered === "store" ? BLUE : LINE} cx={cx} cy={cy} />
        <Pin x={-196} y={-50} z={13} color={hovered === "store" ? BLUE : LINE} cx={cx} cy={cy} />
        <Pin x={-112} y={-50} z={13} color={hovered === "store" ? BLUE : LINE} cx={cx} cy={cy} />
        <g transform={topMatrix(-212, -144, 13, cx, cy)}>
          <path d="M36 42 h44 l-5 36 h-34 z" fill={hovered === "store" ? BLUE_TOP : FACE_SIDE} stroke={hovered === "store" ? BLUE : LINE} strokeWidth={1.15} strokeLinejoin="round" style={{ transition: "fill 180ms ease, stroke 180ms ease" }} />
          <path d="M46 42 v-9 a12 12 0 0 1 24 0 v9" fill="none" stroke={hovered === "store" ? BLUE : LINE} strokeWidth={1.15} style={{ transition: "stroke 180ms ease" }} />
        </g>
        <IsoLabel x={-154} y={-44} z={13} text="STOREFRONT" size={7.8} color={hovered === "store" ? BLUE_TEXT : LABEL_MUTED} cx={cx} cy={cy} />
      </g>

      {/* Back-right mini slab: DELIVERY */}
      <g
        data-iso-layer=""
        onMouseEnter={() => setHovered("delivery")}
        onMouseLeave={() => setHovered(null)}
        className="cursor-pointer"
      >
        <IsoSlab x={42} y={-158} z={0} w={92} d={70} h={11} r={10} stroke={hovered === "delivery" ? BLUE : LINE} cx={cx} cy={cy} />
        <g transform={topMatrix(42, -158, 11, cx, cy)}>
          <rect x={14} y={18} width={36} height={24} rx={4} fill={hovered === "delivery" ? BLUE_TOP : FACE_SIDE} stroke={hovered === "delivery" ? BLUE : LINE} strokeWidth={0.95} style={{ transition: "fill 180ms ease, stroke 180ms ease" }} />
          <path d="M50 24 h14 l8 10 v8 h-22 z" fill={FACE_TOP} stroke={hovered === "delivery" ? BLUE : LINE} strokeWidth={0.95} strokeLinejoin="round" style={{ transition: "stroke 180ms ease" }} />
          <circle cx={26} cy={44} r={4.5} fill={FACE_TOP} stroke={hovered === "delivery" ? BLUE : LINE} strokeWidth={0.95} style={{ transition: "stroke 180ms ease" }} />
          <circle cx={62} cy={44} r={4.5} fill={FACE_TOP} stroke={hovered === "delivery" ? BLUE : LINE} strokeWidth={0.95} style={{ transition: "stroke 180ms ease" }} />
        </g>
        <Callout from={iso(88, -158, 11, cx, cy)} dy={-32} label="DELIVERY · ৳60" side="top" active={hovered === "delivery"} />
      </g>

      {/* Right-center white slab: DASHBOARD */}
      <g
        data-iso-layer=""
        onMouseEnter={() => setHovered("dashboard")}
        onMouseLeave={() => setHovered(null)}
        className="cursor-pointer"
      >
        <IsoSlab x={-82} y={18} z={0} w={132} d={126} h={13} r={14} stroke={hovered === "dashboard" ? BLUE : LINE} cx={cx} cy={cy} />
        <Pin x={-66} y={34} z={13} color={hovered === "dashboard" ? BLUE : LINE} cx={cx} cy={cy} />
        <Pin x={34} y={34} z={13} color={hovered === "dashboard" ? BLUE : LINE} cx={cx} cy={cy} />
        <Pin x={-66} y={128} z={13} color={hovered === "dashboard" ? BLUE : LINE} cx={cx} cy={cy} />
        <Pin x={34} y={128} z={13} color={hovered === "dashboard" ? BLUE : LINE} cx={cx} cy={cy} />
        <g transform={topMatrix(-82, 18, 13, cx, cy)}>
          <rect x={28} y={30} width={76} height={54} rx={7} fill={hovered === "dashboard" ? BLUE_TOP : FACE_SIDE} fillOpacity={0.75} stroke={hovered === "dashboard" ? BLUE : LINE} strokeWidth={1} style={{ transition: "fill 180ms ease, stroke 180ms ease" }} />
          <rect x={36} y={40} width={60} height={8} rx={4} fill={FACE_TOP} stroke={hovered === "dashboard" ? BLUE : LINE_SOFT} strokeWidth={0.85} style={{ transition: "stroke 180ms ease" }} />
          <rect x={36} y={54} width={44} height={8} rx={4} fill={FACE_TOP} stroke={LINE_SOFT} strokeWidth={0.85} />
          <rect x={36} y={68} width={52} height={8} rx={4} fill={FACE_TOP} stroke={LINE_SOFT} strokeWidth={0.85} />
        </g>
        <IsoLabel x={-16} y={114} z={13} text="DASHBOARD" size={8.2} color={hovered === "dashboard" ? BLUE_TEXT : LABEL_MUTED} cx={cx} cy={cy} />
      </g>

      {/* Front dashed stacked base + static translucent sky-blue WHATSAPP ORDER slab */}
      <g
        data-iso-layer=""
        onMouseEnter={() => setHovered("order")}
        onMouseLeave={() => setHovered(null)}
        className="cursor-pointer"
      >
        <IsoSlab
          x={22}
          y={26}
          z={0}
          w={136}
          d={126}
          h={16}
          r={14}
          top={FACE_SIDE}
          side={FACE_SIDE_DARK}
          stroke={LINE}
          dashed
          cx={cx}
          cy={cy}
        />
        <IsoSlab
          x={22}
          y={26}
          z={20}
          w={136}
          d={126}
          h={14}
          r={14}
          top={hovered === "order" ? BLUE_TOP_HOVER : BLUE_TOP}
          side={BLUE_SIDE_DARK}
          stroke={hovered === "order" ? BLUE_TEXT : BLUE}
          dashed
          cx={cx}
          cy={cy}
        />
        <Pin x={38} y={42} z={34} color={BLUE} cx={cx} cy={cy} />
        <Pin x={142} y={42} z={34} color={BLUE} cx={cx} cy={cy} />
        <Pin x={38} y={136} z={34} color={BLUE} cx={cx} cy={cy} />
        <Pin x={142} y={136} z={34} color={BLUE} cx={cx} cy={cy} />
        <g transform={topMatrix(22, 26, 34, cx, cy)}>
          <path
            d="M40 70 c-10 0 -14 -12 -6 -19 c2 -14 22 -18 30 -6 c14 -2 22 10 16 20 c-2 4 -6 5 -10 5 z"
            fill={hovered === "order" ? BLUE_INNER_HOVER : BLUE_INNER}
            stroke={hovered === "order" ? BLUE_TEXT : BLUE}
            strokeWidth={1.15}
            strokeDasharray="2.5 2.5"
            strokeLinejoin="round"
            style={{ transition: "fill 180ms ease, stroke 180ms ease" }}
          />
          <path d="M55 60 l5 5 l11 -11" fill="none" stroke={BLUE_TEXT} strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <IsoLabel x={90} y={120} z={34} text="ORDER_1042" color={BLUE_TEXT} size={8.4} cx={cx} cy={cy} />
        <Callout from={iso(158, 44, 34, cx, cy)} dx={46} label="0% FEE · COD" side="right" color={BLUE_TEXT} active={hovered === "order"} />
      </g>

      {/* Left-front pill slab: CART */}
      <g
        data-iso-layer=""
        onMouseEnter={() => setHovered("cart")}
        onMouseLeave={() => setHovered(null)}
        className="cursor-pointer"
      >
        <IsoSlab x={-196} y={42} z={0} w={84} d={64} h={10} r={9} stroke={hovered === "cart" ? BLUE : LINE} cx={cx} cy={cy} />
        <g transform={topMatrix(-196, 42, 10, cx, cy)}>
          <text x={42} y={29} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={hovered === "cart" ? BLUE_TEXT : LABEL_MUTED} fontFamily="var(--font-mono), monospace" style={{ transition: "fill 180ms ease" }}>
            ৳2,360
          </text>
          <text x={42} y={45} textAnchor="middle" fontSize={7} letterSpacing="0.06em" fill={hovered === "cart" ? BLUE_TEXT : LABEL_MUTED} fontFamily="var(--font-mono), monospace" style={{ transition: "fill 180ms ease" }}>
            2 ITEMS
          </text>
        </g>
      </g>
      <IsoWire points={[[-112, 74, 5], [-82, 74, 5]]} active cx={cx} cy={cy} />
    </g>
  );
}

const CUSTOMERS_DATA = [
  { name: "NADIA", spent: "৳14,800", bars: [14, 22, 18, 30, 26, 40], peak: 5 },
  { name: "TANVIR", spent: "৳9,240", bars: [12, 20, 32, 26, 22, 18], peak: 2 },
  { name: "SADIA", spent: "৳6,150", bars: [10, 16, 22, 28, 34, 20], peak: 4 },
  { name: "RAFIQ", spent: "৳4,100", bars: [8, 14, 18, 26, 16, 12], peak: 3 },
];

/* =====================================================================
   SCENE 4: Manage your customers
   Full-width Orders -> Customers Table -> Repeat Buyers + WhatsApp Follow-up
   ===================================================================== */
function CustomersScene() {
  const cx = 376;
  const cy = 220;
  const [activeCustomer, setActiveCustomer] = useState(0);
  const [activeOrder, setActiveOrder] = useState(0);
  const [ordersHover, setOrdersHover] = useState(false);
  const selected = CUSTOMERS_DATA[activeCustomer];

  return (
    <g>
      <IsoWire points={[[-180, -34, 6], [-134, -34, 6]]} active cx={cx} cy={cy} />
      <IsoWire points={[[134, -20, 6], [166, -20, 6]]} active cx={cx} cy={cy} />
      <IsoWire points={[[64, 96, 6], [64, 124, 6]]} cx={cx} cy={cy} />

      {/* Far-left incoming ORDERS node */}
      <g
        data-iso-layer=""
        onMouseEnter={() => setOrdersHover(true)}
        onMouseLeave={() => setOrdersHover(false)}
      >
        <IsoSlab x={-250} y={-76} z={0} w={74} d={84} h={10} r={9} stroke={ordersHover ? BLUE : LINE} cx={cx} cy={cy} />
        <g transform={topMatrix(-250, -76, 10, cx, cy)}>
          {[0, 1, 2].map((i) => {
            const active = i === activeOrder;
            return (
              <g
                key={i}
                transform={`translate(12, ${14 + i * 20})`}
                className="cursor-pointer"
                onMouseEnter={() => setActiveOrder(i)}
              >
                <rect
                  width={50}
                  height={14}
                  rx={4}
                  fill={active ? BLUE_TOP : FACE_SIDE}
                  stroke={active ? BLUE : LINE_SOFT}
                  strokeWidth={active ? 1.05 : 0.85}
                  style={{ transition: "fill 160ms ease, stroke 160ms ease" }}
                />
                <text
                  x={25}
                  y={9.5}
                  textAnchor="middle"
                  fontSize={6.8}
                  fontWeight={active ? 600 : 500}
                  fill={active ? BLUE_TEXT : LABEL_MUTED}
                  fontFamily="var(--font-mono), monospace"
                  style={{ transition: "fill 160ms ease" }}
                >
                  #104{i + 1}
                </text>
              </g>
            );
          })}
        </g>
        <Callout from={iso(-250, -34, 10, cx, cy)} dx={-34} label="ORDERS" side="left" active={ordersHover} />
      </g>

      {/* Center wide realistic CUSTOMERS table slab */}
      <g data-iso-layer="">
        <IsoSlab x={-134} y={-92} z={0} w={268} d={188} h={12} r={14} cx={cx} cy={cy} />
        <Pin x={-120} y={-78} z={12} cx={cx} cy={cy} />
        <Pin x={120} y={-78} z={12} cx={cx} cy={cy} />
        <Pin x={-120} y={82} z={12} cx={cx} cy={cy} />
        <Pin x={120} y={82} z={12} cx={cx} cy={cy} />

        <g transform={topMatrix(-134, -92, 12, cx, cy)}>
          <rect x={16} y={18} width={236} height={154} rx={8} fill={FACE_TOP} stroke={LINE_SOFT} strokeWidth={0.9} />
          {CUSTOMERS_DATA.map((row, i) => {
            const ry = 28 + i * 34;
            const active = i === activeCustomer;
            return (
              <g
                key={row.name}
                className="cursor-pointer"
                onMouseEnter={() => setActiveCustomer(i)}
                onClick={() => setActiveCustomer(i)}
              >
                <rect
                  x={24}
                  y={ry}
                  width={220}
                  height={27}
                  rx={6}
                  fill={active ? BLUE_TOP : FACE_SIDE}
                  fillOpacity={active ? 0.65 : 0.42}
                  stroke={active ? BLUE : LINE_SOFT}
                  strokeWidth={active ? 1.15 : 0.85}
                  style={{ transition: "fill 160ms ease, stroke 160ms ease, fill-opacity 160ms ease" }}
                />
                <circle
                  cx={40}
                  cy={ry + 13.5}
                  r={7.5}
                  fill={FACE_TOP}
                  stroke={active ? BLUE : LINE}
                  strokeWidth={active ? 1.1 : 0.9}
                  style={{ transition: "stroke 160ms ease" }}
                />
                <text
                  x={55}
                  y={ry + 16.5}
                  fontSize={7.8}
                  fontWeight={600}
                  letterSpacing="0.04em"
                  fill={active ? BLUE_TEXT : LABEL_MUTED}
                  fontFamily="var(--font-mono), monospace"
                  style={{ transition: "fill 160ms ease" }}
                >
                  {row.name}
                </text>
                <text
                  x={236}
                  y={ry + 16.5}
                  textAnchor="end"
                  fontSize={7.8}
                  fontWeight={600}
                  fill={active ? BLUE_TEXT : LABEL_MUTED}
                  fontFamily="var(--font-mono), monospace"
                  style={{ transition: "fill 160ms ease" }}
                >
                  {row.spent}
                </text>
              </g>
            );
          })}
        </g>
      </g>

      {/* Right: One-tap WhatsApp follow-up slab (translucent blue, static) */}
      <g data-iso-layer="">
        <IsoSlab
          x={166}
          y={-64}
          z={0}
          w={98}
          d={88}
          h={12}
          r={12}
          top={BLUE_TOP}
          side={BLUE_SIDE}
          stroke={BLUE}
          cx={cx}
          cy={cy}
        />
        <g transform={topMatrix(166, -64, 12, cx, cy)}>
          <rect x={14} y={14} width={70} height={34} rx={7} fill={FACE_TOP} stroke={BLUE} strokeWidth={0.95} />
          <text x={22} y={28} fontSize={6.8} fontWeight={700} letterSpacing="0.05em" fill={BLUE_TEXT} fontFamily="var(--font-mono), monospace">
            {selected.name}
          </text>
          <line x1={22} y1={37} x2={60} y2={37} stroke={BLUE_INNER} strokeWidth={3} strokeLinecap="round" />
          <rect x={14} y={56} width={70} height={18} rx={9} fill={BLUE} />
          <text x={49} y={67.8} textAnchor="middle" fontSize={6.8} fontWeight={600} letterSpacing="0.05em" fill="#ffffff" fontFamily="var(--font-mono), monospace">
            WHATSAPP
          </text>
        </g>
      </g>

      {/* Static elevated Repeat Buyers bar-chart plate */}
      {[
        [14, -46],
        [106, -46],
      ].map(([px, py], i) => {
        const [x1, y1] = iso(px, py, 12, cx, cy);
        const [, y2] = iso(px, py, 50, cx, cy);
        return <line key={i} x1={x1} y1={y1} x2={x1} y2={y2} stroke={BLUE} strokeOpacity={0.38} strokeWidth={0.85} strokeDasharray="2.5 3.5" />;
      })}
      <g data-iso-layer="">
        <IsoSlab
          x={0}
          y={-80}
          z={48}
          w={124}
          d={72}
          h={9}
          r={11}
          top={BLUE_TOP}
          side={BLUE_SIDE}
          stroke={BLUE}
          cx={cx}
          cy={cy}
        />
        <g transform={topMatrix(0, -80, 57, cx, cy)}>
          {/* Subtle horizontal chart gridlines */}
          {[18, 31, 44].map((gy) => (
            <line
              key={gy}
              x1={14}
              y1={gy}
              x2={110}
              y2={gy}
              stroke={BLUE}
              strokeOpacity={0.22}
              strokeWidth={0.7}
              strokeDasharray="2 3"
            />
          ))}
          {/* Baseline */}
          <line x1={14} y1={56} x2={110} y2={56} stroke={BLUE} strokeOpacity={0.45} strokeWidth={0.85} />
          {/* Full-plate clean bar chart (no text) */}
          {selected.bars.map((bh, i) => (
            <rect
              key={i}
              x={14 + i * 17.1}
              y={56 - bh}
              width={10.5}
              height={bh}
              rx={2.5}
              fill={i === selected.peak ? BLUE : FACE_TOP}
              stroke={BLUE}
              strokeWidth={0.95}
              style={{ transition: "y 200ms ease, height 200ms ease, fill 180ms ease" }}
            />
          ))}
        </g>
      </g>

      {/* Bottom pill slab */}
      <g data-iso-layer="">
        <IsoSlab x={10} y={124} z={0} w={108} d={42} h={10} r={10} cx={cx} cy={cy} />
        <IsoLabel x={64} y={148} z={10} text="1-TAP MESSAGE" size={7.4} cx={cx} cy={cy} />
      </g>
    </g>
  );
}

const SCENES = {
  store: StoreScene,
  products: ProductsScene,
  whatsapp: WhatsAppScene,
  customers: CustomersScene,
};

/** Shared subtle stacked reveal + flowing wire dash animation for all isometric scenes */
export function useIsoMotion(
  ref: React.RefObject<HTMLDivElement | null>,
  svgRef: React.RefObject<SVGSVGElement | null>,
  { onMount = false }: { onMount?: boolean } = {},
) {
  useGSAP(
    () => {
      const svg = svgRef.current!;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const layers = svg.querySelectorAll("[data-iso-layer]");
        const wires = svg.querySelectorAll("[data-iso-wire]");
        const flows = svg.querySelectorAll("[data-flow]");

        if (layers.length) {
          const revealTl = gsap.timeline(
            onMount
              ? { delay: 0.04 }
              : {
                  scrollTrigger: {
                    trigger: svg,
                    start: "top 86%",
                    once: true,
                  },
                },
          );

          revealTl.from(layers, {
            y: -14,
            autoAlpha: 0,
            duration: 0.62,
            stagger: 0.075,
            ease: "power3.out",
            clearProps: "transform",
          });

          if (wires.length) {
            revealTl.from(
              wires,
              {
                autoAlpha: 0,
                duration: 0.42,
                stagger: 0.04,
                ease: "power2.out",
              },
              0.14,
            );
          }
        }

        if (flows.length) {
          const tween = gsap.to(flows, {
            strokeDashoffset: -20,
            duration: 1.35,
            ease: "none",
            repeat: -1,
            paused: !onMount,
          });

          if (!onMount) {
            ScrollTrigger.create({
              trigger: svg,
              onToggle: (s) => (s.isActive ? tween.play() : tween.pause()),
            });
          }
        }
      });
    },
    { scope: ref },
  );
}

export function IsoScene({ kind, label }: { kind: IsoKind; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const Scene = SCENES[kind];

  useIsoMotion(ref, svgRef);

  return (
    <div ref={ref} className="h-full w-full">
      <svg
        ref={svgRef}
        viewBox="0 0 760 400"
        role="img"
        aria-label={label}
        className="h-full w-full select-none"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <Scene />
      </svg>
    </div>
  );
}
