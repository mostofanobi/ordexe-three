"use client";

import React, { useRef, useState } from "react";
import {
  BLUE,
  BLUE_INNER,
  BLUE_SIDE,
  BLUE_SIDE_DARK,
  BLUE_TEXT,
  BLUE_TOP,
  BLUE_TOP_HOVER,
  Callout,
  FACE_SIDE,
  FACE_SIDE_DARK,
  FACE_TOP,
  IsoSlab,
  IsoWire,
  LABEL_MUTED,
  LINE,
  LINE_SOFT,
  Pin,
  iso,
  topMatrix,
  useIsoMotion,
} from "./IsoScene";

export type BenefitIsoKind =
  | "whatsapp-orders"
  | "catalog-csv"
  | "discounts-delivery"
  | "store-domain";

/* =====================================================================
   BENEFIT 1: Orders straight to WhatsApp.
   Checkout bag -> splits to WhatsApp bubble card + saved order ledger
   ===================================================================== */
const WA_ORDERS = [
  { id: "#1046", total: "৳850" },
  { id: "#1047", total: "৳2,950" },
  { id: "#1048", total: "৳1,850" },
];

function BenefitWhatsAppOrders() {
  const cx = 311;
  const cy = 207;
  const [selectedIdx, setSelectedIdx] = useState(2);
  const [hovered, setHovered] = useState<"checkout" | "whatsapp" | "dashboard" | null>(null);
  const order = WA_ORDERS[selectedIdx];

  return (
    <g>
      <g stroke={LINE_SOFT} strokeOpacity={0.35} strokeWidth={0.75} strokeDasharray="3 6">
        <line x1={iso(-220, 0, 0, cx, cy)[0]} y1={iso(-220, 0, 0, cx, cy)[1]} x2={iso(210, 0, 0, cx, cy)[0]} y2={iso(210, 0, 0, cx, cy)[1]} />
        <line x1={iso(0, -150, 0, cx, cy)[0]} y1={iso(0, -150, 0, cx, cy)[1]} x2={iso(0, 160, 0, cx, cy)[0]} y2={iso(0, 160, 0, cx, cy)[1]} />
      </g>

      {/* Connector wires */}
      <IsoWire points={[[-129, -8, 6], [-129, 28, 6]]} color={hovered === "dashboard" ? BLUE : LINE} cx={cx} cy={cy} />
      <IsoWire points={[[-74, -44, 6], [10, -44, 6], [10, -2, 6], [46, -2, 6]]} active cx={cx} cy={cy} />
      <IsoWire points={[[6, 78, 6], [90, 78, 6], [90, 58, 6]]} active cx={cx} cy={cy} />

      {/* Top-left: CHECKOUT (minimal shopping bag icon) */}
      <g
        data-iso-layer=""
        onMouseEnter={() => setHovered("checkout")}
        onMouseLeave={() => setHovered(null)}
        className="cursor-pointer"
      >
        <IsoSlab x={-184} y={-104} z={0} w={110} d={96} h={11} r={12} stroke={hovered === "checkout" ? BLUE : LINE} cx={cx} cy={cy} />
        <Pin x={-170} y={-90} z={11} color={hovered === "checkout" ? BLUE : LINE} cx={cx} cy={cy} />
        <Pin x={-88} y={-90} z={11} color={hovered === "checkout" ? BLUE : LINE} cx={cx} cy={cy} />
        <g transform={topMatrix(-184, -104, 11, cx, cy)}>
          <path
            d="M34 38 h42 l-5 34 h-32 z"
            fill={hovered === "checkout" ? BLUE_TOP : FACE_SIDE}
            stroke={hovered === "checkout" ? BLUE : LINE}
            strokeWidth={1.15}
            strokeLinejoin="round"
            style={{ transition: "fill 180ms ease, stroke 180ms ease" }}
          />
          <path
            d="M44 38 v-8 a11 11 0 0 1 22 0 v8"
            fill="none"
            stroke={hovered === "checkout" ? BLUE : LINE}
            strokeWidth={1.15}
            style={{ transition: "stroke 180ms ease" }}
          />
          <line x1={46} y1={55} x2={64} y2={55} stroke={hovered === "checkout" ? BLUE : LINE_SOFT} strokeWidth={2.4} strokeLinecap="round" />
        </g>
        <Callout from={iso(-184, -56, 11, cx, cy)} dx={-26} label="CHECKOUT" side="left" active={hovered === "checkout"} />
      </g>

      {/* Bottom-left: SAVED DASHBOARD LOG */}
      <g
        data-iso-layer=""
        onMouseEnter={() => setHovered("dashboard")}
        onMouseLeave={() => setHovered(null)}
      >
        <IsoSlab x={-136} y={28} z={0} w={142} d={102} h={12} r={12} stroke={hovered === "dashboard" ? BLUE : LINE} cx={cx} cy={cy} />
        <Pin x={-124} y={40} z={12} color={hovered === "dashboard" ? BLUE : LINE} cx={cx} cy={cy} />
        <Pin x={-6} y={40} z={12} color={hovered === "dashboard" ? BLUE : LINE} cx={cx} cy={cy} />
        <g transform={topMatrix(-136, 28, 12, cx, cy)}>
          <rect x={14} y={14} width={114} height={74} rx={7} fill={FACE_TOP} stroke={LINE_SOFT} strokeWidth={0.9} />
          {WA_ORDERS.map((row, i) => {
            const active = i === selectedIdx;
            const ry = 21 + i * 21;
            return (
              <g
                key={row.id}
                className="cursor-pointer"
                onMouseEnter={() => setSelectedIdx(i)}
                onClick={() => setSelectedIdx(i)}
              >
                <rect
                  x={21}
                  y={ry}
                  width={100}
                  height={16}
                  rx={4.5}
                  fill={active ? BLUE_TOP : FACE_SIDE}
                  fillOpacity={active ? 0.8 : 0.45}
                  stroke={active ? BLUE : LINE_SOFT}
                  strokeWidth={active ? 1.1 : 0.8}
                  style={{ transition: "fill 160ms ease, stroke 160ms ease" }}
                />
                <circle cx={30} cy={ry + 8} r={2.2} fill={active ? BLUE : LINE_SOFT} />
                <text x={37} y={ry + 10.6} fontSize={6.8} fontWeight={600} fill={active ? BLUE_TEXT : LABEL_MUTED} fontFamily="var(--font-mono), monospace">
                  {row.id}
                </text>
                <text x={114} y={ry + 10.6} textAnchor="end" fontSize={6.8} fontWeight={600} fill={active ? BLUE_TEXT : LABEL_MUTED} fontFamily="var(--font-mono), monospace">
                  {row.total}
                </text>
              </g>
            );
          })}
        </g>
        <Callout from={iso(-65, 130, 0, cx, cy)} dy={22} label="DASHBOARD" side="bottom" active={hovered === "dashboard"} />
      </g>

      {/* Right: Double-layer translucent blue WHATSAPP ORDER slab */}
      <g
        onMouseEnter={() => setHovered("whatsapp")}
        onMouseLeave={() => setHovered(null)}
        className="cursor-pointer"
      >
        <g data-iso-layer="">
          <IsoSlab x={46} y={-62} z={0} w={132} d={120} h={14} r={14} top={FACE_SIDE} side={FACE_SIDE_DARK} stroke={LINE} dashed cx={cx} cy={cy} />
        </g>
        <g data-iso-layer="">
          <IsoSlab
            x={46}
            y={-62}
            z={18}
            w={132}
            d={120}
            h={13}
            r={14}
            top={hovered === "whatsapp" ? BLUE_TOP_HOVER : BLUE_TOP}
            side={BLUE_SIDE_DARK}
            stroke={hovered === "whatsapp" ? BLUE_TEXT : BLUE}
            dashed
            cx={cx}
            cy={cy}
          />
          <Pin x={60} y={-48} z={31} color={BLUE} cx={cx} cy={cy} />
          <Pin x={164} y={-48} z={31} color={BLUE} cx={cx} cy={cy} />
          <g transform={topMatrix(46, -62, 31, cx, cy)}>
            {/* Chat bubble + check icon */}
            <path
              d="M36 62 c-9 0 -13 -11 -5.5 -18 c2 -13 21 -17 29 -5.5 c13 -2 21 9.5 15.5 19 c-2 3.5 -5.5 4.5 -9.5 4.5 z"
              fill={FACE_TOP}
              stroke={BLUE}
              strokeWidth={1.1}
              strokeLinejoin="round"
            />
            <path d="M51 51.5 l5 5 l11 -11" fill="none" stroke={BLUE_TEXT} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
            {/* Compact selected order pill */}
            <rect x={22} y={78} width={88} height={22} rx={11} fill={FACE_TOP} stroke={BLUE} strokeWidth={0.95} />
            <text x={66} y={92} textAnchor="middle" fontSize={7.8} fontWeight={700} fill={BLUE_TEXT} fontFamily="var(--font-mono), monospace">
              {order.id} · {order.total}
            </text>
          </g>
          <Callout from={iso(112, -62, 31, cx, cy)} dy={-28} label="WHATSAPP" side="top" active={hovered === "whatsapp"} />
        </g>
      </g>
    </g>
  );
}

/* =====================================================================
   BENEFIT 2: Your catalog, organized.
   Separated cascade: Categories -> 3x2 Product Grid -> CSV Sync Plate
   ===================================================================== */
const CATEGORIES = [
  { name: "APPAREL", tiles: [0, 1] },
  { name: "SHOES", tiles: [2, 3] },
  { name: "BAGS", tiles: [4, 5] },
];

function BenefitCatalogCsv() {
  const cx = 294;
  const cy = 206;
  const [catIdx, setCatIdx] = useState(0);
  const [csvHover, setCsvHover] = useState(false);
  const [catHover, setCatHover] = useState(false);
  const activeTiles = CATEGORIES[catIdx].tiles;

  return (
    <g>
      <g stroke={LINE_SOFT} strokeOpacity={0.35} strokeWidth={0.75} strokeDasharray="3 6">
        <line x1={iso(-220, 0, 0, cx, cy)[0]} y1={iso(-220, 0, 0, cx, cy)[1]} x2={iso(220, 0, 0, cx, cy)[0]} y2={iso(220, 0, 0, cx, cy)[1]} />
      </g>

      {/* Clean horizontal sync wires with zero tile overlap */}
      <IsoWire points={[[-108, -14, 6], [-74, -14, 6]]} active cx={cx} cy={cy} />
      <IsoWire points={[[74, -10, 6], [108, -10, 14]]} active cx={cx} cy={cy} />

      {/* Left: CATEGORIES selector slab */}
      <g
        data-iso-layer=""
        onMouseEnter={() => setCatHover(true)}
        onMouseLeave={() => setCatHover(false)}
      >
        <IsoSlab x={-198} y={-76} z={0} w={90} d={124} h={11} r={11} stroke={catHover ? BLUE : LINE} cx={cx} cy={cy} />
        <g transform={topMatrix(-198, -76, 11, cx, cy)}>
          {CATEGORIES.map((cat, i) => {
            const active = i === catIdx;
            const ry = 16 + i * 32;
            return (
              <g
                key={cat.name}
                className="cursor-pointer"
                onMouseEnter={() => setCatIdx(i)}
                onClick={() => setCatIdx(i)}
              >
                <rect
                  x={12}
                  y={ry}
                  width={66}
                  height={24}
                  rx={6}
                  fill={active ? BLUE_TOP : FACE_SIDE}
                  stroke={active ? BLUE : LINE_SOFT}
                  strokeWidth={active ? 1.15 : 0.85}
                  style={{ transition: "fill 160ms ease, stroke 160ms ease" }}
                />
                <circle cx={23} cy={ry + 12} r={2.8} fill={active ? BLUE : LINE_SOFT} style={{ transition: "fill 160ms ease" }} />
                <text x={31} y={ry + 14.8} fontSize={6.6} fontWeight={600} letterSpacing="0.04em" fill={active ? BLUE_TEXT : LABEL_MUTED} fontFamily="var(--font-mono), monospace">
                  {cat.name}
                </text>
              </g>
            );
          })}
        </g>
        <Callout from={iso(-153, -76, 11, cx, cy)} dy={-26} label="CATEGORIES" side="top" active={catHover} />
      </g>

      {/* Center: CATALOG 3x2 product grid (100% unobstructed) */}
      <g data-iso-layer="">
        <IsoSlab x={-74} y={-74} z={0} w={148} d={118} h={12} r={12} cx={cx} cy={cy} />
        <Pin x={-62} y={-62} z={12} cx={cx} cy={cy} />
        <Pin x={62} y={-62} z={12} cx={cx} cy={cy} />
        <Pin x={-62} y={32} z={12} cx={cx} cy={cy} />
        <Pin x={62} y={32} z={12} cx={cx} cy={cy} />
        <g transform={topMatrix(-74, -74, 12, cx, cy)}>
          <rect x={12} y={12} width={124} height={94} rx={7} fill={FACE_TOP} stroke={LINE_SOFT} strokeWidth={0.9} />
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const col = i % 3;
            const row = Math.floor(i / 3);
            const px = 20 + col * 37;
            const py = 20 + row * 41;
            const active = activeTiles.includes(i);
            return (
              <g key={i}>
                <rect
                  x={px}
                  y={py}
                  width={32}
                  height={35}
                  rx={5.5}
                  fill={active ? BLUE_TOP : FACE_SIDE}
                  fillOpacity={active ? 0.85 : 0.45}
                  stroke={active ? BLUE : LINE_SOFT}
                  strokeWidth={active ? 1.15 : 0.8}
                  style={{ transition: "fill 180ms ease, stroke 180ms ease" }}
                />
                <rect x={px + 5} y={py + 5} width={22} height={15} rx={3} fill={active ? FACE_TOP : FACE_SIDE_DARK} stroke={active ? BLUE : LINE_SOFT} strokeWidth={0.75} style={{ transition: "fill 180ms ease, stroke 180ms ease" }} />
                <line x1={px + 6} y1={py + 27} x2={px + 20} y2={py + 27} stroke={active ? BLUE_TEXT : LINE} strokeOpacity={active ? 0.9 : 0.5} strokeWidth={1.8} strokeLinecap="round" style={{ transition: "stroke 180ms ease" }} />
              </g>
            );
          })}
        </g>
      </g>

      {/* Right: Separated elevated translucent blue CSV plate with sync arrows */}
      <g
        onMouseEnter={() => setCsvHover(true)}
        onMouseLeave={() => setCsvHover(false)}
        className="cursor-pointer"
      >
        <g data-iso-layer="">
          <IsoSlab x={108} y={-54} z={0} w={98} d={92} h={8} r={11} top={FACE_SIDE} side={FACE_SIDE_DARK} stroke={LINE} dashed cx={cx} cy={cy} />
        </g>
        <g data-iso-layer="">
          <IsoSlab
            x={108}
            y={-54}
            z={10}
            w={98}
            d={92}
            h={11}
            r={11}
            top={csvHover ? BLUE_TOP_HOVER : BLUE_TOP}
            side={BLUE_SIDE}
            stroke={csvHover ? BLUE_TEXT : BLUE}
            dashed
            cx={cx}
            cy={cy}
          />
          <g transform={topMatrix(108, -54, 21, cx, cy)}>
            {/* Clean spreadsheet table */}
            <rect x={16} y={18} width={66} height={42} rx={5} fill={FACE_TOP} stroke={BLUE} strokeWidth={0.95} />
            <line x1={16} y1={31} x2={82} y2={31} stroke={BLUE} strokeOpacity={0.5} strokeWidth={0.85} />
            <line x1={16} y1={45} x2={82} y2={45} stroke={BLUE} strokeOpacity={0.25} strokeWidth={0.75} />
            <line x1={38} y1={18} x2={38} y2={60} stroke={BLUE} strokeOpacity={0.3} strokeWidth={0.75} />
            <line x1={60} y1={18} x2={60} y2={60} stroke={BLUE} strokeOpacity={0.3} strokeWidth={0.75} />
            {/* Up/down sync arrows */}
            <path d="M40 77 v-9 M36.5 71.5 l3.5 -3.5 l3.5 3.5" fill="none" stroke={BLUE_TEXT} strokeWidth={1.25} strokeLinecap="round" strokeLinejoin="round" />
            <path d="M58 68 v9 M54.5 73.5 l3.5 3.5 l3.5 -3.5" fill="none" stroke={BLUE_TEXT} strokeWidth={1.25} strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <Callout from={iso(157, -54, 21, cx, cy)} dy={-26} label="CSV" side="top" active={csvHover} />
        </g>
      </g>
    </g>
  );
}

/* =====================================================================
   BENEFIT 3: Discounts and delivery your way.
   Decluttered iconic ticket + delivery selector + progress bar -> total
   ===================================================================== */
function BenefitDiscountsDelivery() {
  const cx = 298;
  const cy = 204;
  const [couponOn, setCouponOn] = useState(true);
  const [zone, setZone] = useState<"inside" | "outside">("inside");
  const [hovered, setHovered] = useState<"coupon" | "delivery" | "total" | null>(null);

  const subtotal = 1450;
  const discount = couponOn ? 145 : 0;
  const fee = zone === "inside" ? 60 : 120;
  const total = subtotal - discount + fee;

  return (
    <g>
      <g stroke={LINE_SOFT} strokeOpacity={0.35} strokeWidth={0.75} strokeDasharray="3 6">
        <line x1={iso(-220, 0, 0, cx, cy)[0]} y1={iso(-220, 0, 0, cx, cy)[1]} x2={iso(220, 0, 0, cx, cy)[0]} y2={iso(220, 0, 0, cx, cy)[1]} />
      </g>

      <IsoWire points={[[-118, -26, 6], [-118, 14, 6], [-48, 14, 6]]} active={couponOn} color={couponOn ? BLUE : LINE} cx={cx} cy={cy} />
      <IsoWire points={[[92, -24, 6], [92, 14, 6]]} active cx={cx} cy={cy} />
      <IsoWire points={[[-92, 49, 6], [-48, 49, 6]]} color={LINE} cx={cx} cy={cy} />

      {/* Top-left: Minimal dashed COUPON ticket (click ON/OFF) */}
      <g
        data-iso-layer=""
        onMouseEnter={() => setHovered("coupon")}
        onMouseLeave={() => setHovered(null)}
        onClick={() => setCouponOn((v) => !v)}
        className="cursor-pointer"
      >
        <IsoSlab
          x={-176}
          y={-92}
          z={8}
          w={116}
          d={66}
          h={10}
          r={10}
          top={couponOn ? BLUE_TOP : FACE_TOP}
          side={couponOn ? BLUE_SIDE : FACE_SIDE}
          stroke={couponOn ? BLUE : LINE}
          dashed
          cx={cx}
          cy={cy}
        />
        <g transform={topMatrix(-176, -92, 18, cx, cy)}>
          <rect x={14} y={14} width={88} height={38} rx={7} fill={FACE_TOP} stroke={couponOn ? BLUE : LINE_SOFT} strokeWidth={0.95} strokeDasharray="2.5 2.5" style={{ transition: "stroke 180ms ease" }} />
          <circle cx={34} cy={33} r={10.5} fill={couponOn ? BLUE_TOP : FACE_SIDE} stroke={couponOn ? BLUE : LINE} strokeWidth={1} style={{ transition: "fill 180ms ease, stroke 180ms ease" }} />
          <text x={34} y={36.8} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={couponOn ? BLUE_TEXT : LABEL_MUTED} fontFamily="var(--font-mono), monospace">
            %
          </text>
          <text x={53} y={36} fontSize={8.5} fontWeight={700} letterSpacing="0.05em" fill={couponOn ? BLUE_TEXT : LABEL_MUTED} fontFamily="var(--font-mono), monospace">
            SAVE10
          </text>
        </g>
        <Callout from={iso(-118, -92, 18, cx, cy)} dy={-26} label="COUPON" side="top" active={couponOn || hovered === "coupon"} />
      </g>

      {/* Top-right: Clean DELIVERY fee selector */}
      <g
        data-iso-layer=""
        onMouseEnter={() => setHovered("delivery")}
        onMouseLeave={() => setHovered(null)}
      >
        <IsoSlab x={34} y={-106} z={0} w={116} d={82} h={11} r={11} stroke={hovered === "delivery" ? BLUE : LINE} cx={cx} cy={cy} />
        <g transform={topMatrix(34, -106, 11, cx, cy)}>
          {[
            { key: "inside" as const, price: "৳60" },
            { key: "outside" as const, price: "৳120" },
          ].map((opt, i) => {
            const active = zone === opt.key;
            const ry = 15 + i * 29;
            return (
              <g
                key={opt.key}
                className="cursor-pointer"
                onMouseEnter={() => setZone(opt.key)}
                onClick={() => setZone(opt.key)}
              >
                <rect
                  x={13}
                  y={ry}
                  width={90}
                  height={23}
                  rx={6}
                  fill={active ? BLUE_TOP : FACE_SIDE}
                  stroke={active ? BLUE : LINE_SOFT}
                  strokeWidth={active ? 1.15 : 0.85}
                  style={{ transition: "fill 160ms ease, stroke 160ms ease" }}
                />
                <circle cx={25} cy={ry + 11.5} r={3.2} fill={active ? BLUE : FACE_TOP} stroke={active ? BLUE : LINE} strokeWidth={0.9} />
                {/* Mini line bar instead of wordy label */}
                <line x1={34} y1={ry + 11.5} x2={i === 0 ? 54 : 62} y2={ry + 11.5} stroke={active ? BLUE : LINE_SOFT} strokeWidth={2.4} strokeLinecap="round" />
                <text x={95} y={ry + 14.5} textAnchor="end" fontSize={7.8} fontWeight={700} fill={active ? BLUE_TEXT : LABEL_MUTED} fontFamily="var(--font-mono), monospace">
                  {opt.price}
                </text>
              </g>
            );
          })}
        </g>
        <Callout from={iso(92, -106, 11, cx, cy)} dy={-26} label="DELIVERY" side="top" active={hovered === "delivery"} />
      </g>

      {/* Left-front: Minimal free-delivery progress track */}
      <g data-iso-layer="">
        <IsoSlab x={-186} y={22} z={0} w={94} d={54} h={10} r={10} cx={cx} cy={cy} />
        <g transform={topMatrix(-186, 22, 10, cx, cy)}>
          <rect x={14} y={22} width={66} height={10} rx={5} fill={FACE_SIDE} stroke={LINE_SOFT} strokeWidth={0.85} />
          <rect
            x={14}
            y={22}
            width={couponOn ? 42 : 50}
            height={10}
            rx={5}
            fill={BLUE}
            style={{ transition: "width 200ms ease" }}
          />
        </g>
      </g>

      {/* Center-bottom: Clean receipt / live TOTAL slab */}
      <g
        data-iso-layer=""
        onMouseEnter={() => setHovered("total")}
        onMouseLeave={() => setHovered(null)}
      >
        <IsoSlab x={-48} y={14} z={0} w={152} d={110} h={12} r={12} stroke={hovered === "total" ? BLUE : LINE} cx={cx} cy={cy} />
        <Pin x={-36} y={26} z={12} color={hovered === "total" ? BLUE : LINE} cx={cx} cy={cy} />
        <Pin x={92} y={26} z={12} color={hovered === "total" ? BLUE : LINE} cx={cx} cy={cy} />
        <g transform={topMatrix(-48, 14, 12, cx, cy)}>
          <rect x={14} y={14} width={124} height={82} rx={7} fill={FACE_TOP} stroke={LINE_SOFT} strokeWidth={0.9} />
          {/* Clean schematic line rows instead of cramped labels */}
          <line x1={26} y1={30} x2={72} y2={30} stroke={LINE_SOFT} strokeWidth={3} strokeLinecap="round" />
          <line x1={96} y1={30} x2={126} y2={30} stroke={LINE} strokeOpacity={0.55} strokeWidth={3} strokeLinecap="round" />

          <line x1={26} y1={45} x2={64} y2={45} stroke={couponOn ? BLUE_INNER : LINE_SOFT} strokeWidth={3} strokeLinecap="round" style={{ transition: "stroke 180ms ease" }} />
          <line x1={102} y1={45} x2={126} y2={45} stroke={couponOn ? BLUE : LINE_SOFT} strokeWidth={3} strokeLinecap="round" style={{ transition: "stroke 180ms ease" }} />

          <line x1={26} y1={60} x2={58} y2={60} stroke={LINE_SOFT} strokeWidth={3} strokeLinecap="round" />
          <line x1={106} y1={60} x2={126} y2={60} stroke={LINE} strokeOpacity={0.55} strokeWidth={3} strokeLinecap="round" />

          <line x1={24} y1={71} x2={128} y2={71} stroke={LINE_SOFT} strokeWidth={0.85} />
          <text x={76} y={89} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={BLUE_TEXT} fontFamily="var(--font-mono), monospace">
            ৳{total.toLocaleString()}
          </text>
        </g>
        <Callout from={iso(104, 69, 12, cx, cy)} dx={26} label="TOTAL" side="right" active={hovered === "total"} />
      </g>
    </g>
  );
}

/* =====================================================================
   BENEFIT 4: Your store, your domain.
   Separated flow: Subdomain -> Storefront Layout Builder -> Custom Domain
   ===================================================================== */
function BenefitStoreDomain() {
  const cx = 296;
  const cy = 204;
  const [region, setRegion] = useState<"menu" | "banner" | "sections">("banner");
  const [hovered, setHovered] = useState<"sub" | "layout" | "domain" | null>(null);

  return (
    <g>
      <g stroke={LINE_SOFT} strokeOpacity={0.35} strokeWidth={0.75} strokeDasharray="3 6">
        <line x1={iso(-220, 0, 0, cx, cy)[0]} y1={iso(-220, 0, 0, cx, cy)[1]} x2={iso(220, 0, 0, cx, cy)[0]} y2={iso(220, 0, 0, cx, cy)[1]} />
      </g>

      {/* Clean non-overlapping connecting wires */}
      <IsoWire points={[[-96, -70, 6], [-96, -34, 6]]} color={hovered === "sub" ? BLUE : LINE} cx={cx} cy={cy} />
      <IsoWire points={[[44, 24, 6], [78, 24, 22]]} active cx={cx} cy={cy} />

      {/* Back-left: ORDEXE SUBDOMAIN */}
      <g
        data-iso-layer=""
        onMouseEnter={() => setHovered("sub")}
        onMouseLeave={() => setHovered(null)}
        className="cursor-pointer"
      >
        <IsoSlab x={-182} y={-118} z={0} w={134} d={48} h={10} r={11} stroke={hovered === "sub" ? BLUE : LINE} cx={cx} cy={cy} />
        <g transform={topMatrix(-182, -118, 10, cx, cy)}>
          <circle cx={20} cy={24} r={5.5} fill={hovered === "sub" ? BLUE_TOP : FACE_SIDE} stroke={hovered === "sub" ? BLUE : LINE} strokeWidth={0.95} />
          <text x={32} y={27} fontSize={7.4} fontWeight={600} letterSpacing="0.02em" fill={hovered === "sub" ? BLUE_TEXT : LABEL_MUTED} fontFamily="var(--font-mono), monospace">
            shop.ordexe.app
          </text>
        </g>
        <Callout from={iso(-115, -118, 10, cx, cy)} dy={-26} label="SUBDOMAIN" side="top" active={hovered === "sub"} />
      </g>

      {/* Center: STOREFRONT LAYOUT BUILDER (100% unobstructed) */}
      <g
        data-iso-layer=""
        onMouseEnter={() => setHovered("layout")}
        onMouseLeave={() => setHovered(null)}
      >
        <IsoSlab x={-112} y={-34} z={0} w={156} d={122} h={12} r={12} stroke={hovered === "layout" ? BLUE : LINE} cx={cx} cy={cy} />
        <Pin x={-100} y={-22} z={12} color={hovered === "layout" ? BLUE : LINE} cx={cx} cy={cy} />
        <Pin x={32} y={-22} z={12} color={hovered === "layout" ? BLUE : LINE} cx={cx} cy={cy} />
        <Pin x={-100} y={76} z={12} color={hovered === "layout" ? BLUE : LINE} cx={cx} cy={cy} />
        <Pin x={32} y={76} z={12} color={hovered === "layout" ? BLUE : LINE} cx={cx} cy={cy} />
        <g transform={topMatrix(-112, -34, 12, cx, cy)}>
          <rect x={14} y={14} width={128} height={94} rx={7} fill={FACE_TOP} stroke={LINE_SOFT} strokeWidth={0.9} />

          {/* Menu bar */}
          <g className="cursor-pointer" onMouseEnter={() => setRegion("menu")}>
            <rect
              x={22}
              y={22}
              width={112}
              height={15}
              rx={4}
              fill={region === "menu" ? BLUE_TOP : FACE_SIDE}
              stroke={region === "menu" ? BLUE : LINE_SOFT}
              strokeWidth={region === "menu" ? 1.1 : 0.8}
              style={{ transition: "fill 160ms ease, stroke 160ms ease" }}
            />
            <circle cx={31} cy={29.5} r={2.8} fill={region === "menu" ? BLUE : LINE_SOFT} />
            <line x1={96} y1={29.5} x2={126} y2={29.5} stroke={region === "menu" ? BLUE : LINE_SOFT} strokeWidth={2} strokeLinecap="round" />
          </g>

          {/* Hero banner */}
          <g className="cursor-pointer" onMouseEnter={() => setRegion("banner")}>
            <rect
              x={22}
              y={43}
              width={112}
              height={26}
              rx={5}
              fill={region === "banner" ? BLUE_TOP : FACE_SIDE}
              stroke={region === "banner" ? BLUE : LINE_SOFT}
              strokeWidth={region === "banner" ? 1.1 : 0.8}
              style={{ transition: "fill 160ms ease, stroke 160ms ease" }}
            />
            <line x1={32} y1={53} x2={72} y2={53} stroke={region === "banner" ? BLUE_TEXT : LINE} strokeWidth={2.4} strokeLinecap="round" />
            <line x1={32} y1={61} x2={56} y2={61} stroke={region === "banner" ? BLUE : LINE_SOFT} strokeWidth={2} strokeLinecap="round" />
          </g>

          {/* Product sections */}
          <g className="cursor-pointer" onMouseEnter={() => setRegion("sections")}>
            {[0, 1, 2].map((i) => (
              <rect
                key={i}
                x={22 + i * 39}
                y={75}
                width={34}
                height={25}
                rx={4}
                fill={region === "sections" ? BLUE_TOP : FACE_SIDE}
                stroke={region === "sections" ? BLUE : LINE_SOFT}
                strokeWidth={region === "sections" ? 1.1 : 0.8}
                style={{ transition: "fill 160ms ease, stroke 160ms ease" }}
              />
            ))}
          </g>
        </g>
        <Callout from={iso(-112, 27, 12, cx, cy)} dx={-26} label="LAYOUT" side="left" active={hovered === "layout"} />
      </g>

      {/* Right: Separated elevated translucent blue CUSTOM DOMAIN (Pro) slab */}
      <g
        onMouseEnter={() => setHovered("domain")}
        onMouseLeave={() => setHovered(null)}
        className="cursor-pointer"
      >
        <g data-iso-layer="">
          <IsoSlab x={78} y={-14} z={0} w={128} d={74} h={8} r={12} top={FACE_SIDE} side={FACE_SIDE_DARK} stroke={LINE} dashed cx={cx} cy={cy} />
        </g>
        <g data-iso-layer="">
          <IsoSlab
            x={78}
            y={-14}
            z={16}
            w={128}
            d={74}
            h={11}
            r={12}
            top={hovered === "domain" ? BLUE_TOP_HOVER : BLUE_TOP}
            side={BLUE_SIDE}
            stroke={hovered === "domain" ? BLUE_TEXT : BLUE}
            dashed
            cx={cx}
            cy={cy}
          />
          <g transform={topMatrix(78, -14, 27, cx, cy)}>
            <rect x={12} y={18} width={104} height={24} rx={12} fill={FACE_TOP} stroke={BLUE} strokeWidth={1} />
            <rect x={22} y={28} width={7} height={5.5} rx={1.2} fill={BLUE_TOP} stroke={BLUE_TEXT} strokeWidth={0.9} />
            <path d="M23.5 28 v-2 a2 2 0 0 1 4 0 v2" fill="none" stroke={BLUE_TEXT} strokeWidth={0.9} />
            <text x={34} y={33} fontSize={7.5} fontWeight={700} fill={BLUE_TEXT} fontFamily="var(--font-mono), monospace">
              mybrand.com
            </text>
            <text x={64} y={58} textAnchor="middle" fontSize={6.8} fontWeight={600} letterSpacing="0.06em" fill={BLUE_TEXT} fontFamily="var(--font-mono), monospace">
              SSL · PRO
            </text>
          </g>
          <Callout from={iso(142, -14, 27, cx, cy)} dy={-26} label="PRO DOMAIN" side="top" active={hovered === "domain"} />
        </g>
      </g>
    </g>
  );
}

const SCENES = {
  "whatsapp-orders": BenefitWhatsAppOrders,
  "catalog-csv": BenefitCatalogCsv,
  "discounts-delivery": BenefitDiscountsDelivery,
  "store-domain": BenefitStoreDomain,
};

export function BenefitIsoScene({
  kind,
  label,
}: {
  kind: BenefitIsoKind;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const Scene = SCENES[kind];

  useIsoMotion(ref, svgRef);

  return (
    <div ref={ref} className="h-full w-full">
      <svg
        ref={svgRef}
        viewBox="0 0 600 360"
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
