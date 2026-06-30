"use client";
/**
 * Encore Tracing Design System — TypeScript port for Next.js
 * Faithfully reproduces component APIs from the Claude Design source.
 */
import React from "react";

/* ─── TOKENS (mirrors tokens/*.css) ──────────────────────────────── */
export const T = {
  paper: "var(--paper)",
  paperCard: "var(--paper-card)",
  paperSunk: "var(--paper-sunk)",
  ink: "var(--ink)",
  inkMut: "var(--ink-mut)",
  inkFaint: "var(--ink-faint)",
  line: "var(--line)",
  lineSoft: "var(--line-soft)",
  coral: "var(--coral)",
  coralPress: "var(--coral-press)",
  coralTint: "var(--coral-tint)",
  violet: "var(--violet)",
  violetTint: "var(--violet-tint)",
  amber: "var(--amber)",
  amberTint: "var(--amber-tint)",
  green: "var(--green)",
  greenTint: "var(--green-tint)",
  codeBg: "var(--code-bg)",
  codeCard: "var(--code-card)",
  codeInk: "var(--code-ink)",
  codeMut: "var(--code-mut)",
  codeLine: "var(--code-line)",
  fontDisplay: "var(--font-display)",
  fontBody: "var(--font-body)",
  fontMono: "var(--font-mono)",
  radiusXs: "var(--radius-xs)",
  radiusSm: "var(--radius-sm)",
  radiusMd: "var(--radius-md)",
  radiusLg: "var(--radius-lg)",
  radiusPill: "var(--radius-pill)",
  shadowCard: "var(--shadow-card)",
  shadowLift: "var(--shadow-lift)",
  shadowPop: "var(--shadow-pop)",
  ease: "var(--ease)",
  easeMove: "var(--ease-move)",
};

/* ─── BUTTON ─────────────────────────────────────────────────────── */
export function Button({
  variant = "primary",
  size = "md",
  disabled = false,
  children,
  onClick,
  style = {},
  ...rest
}: {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md";
  disabled?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
  style?: React.CSSProperties;
  [k: string]: unknown;
}) {
  const [hover, setHover] = React.useState(false);
  const sizes = {
    sm: { padding: "8px 16px", fontSize: "13px", radius: T.radiusSm },
    md: { padding: "12px 22px", fontSize: "15px", radius: T.radiusMd },
  };
  const s = sizes[size] ?? sizes.md;
  const base: React.CSSProperties = {
    fontFamily: T.fontBody, fontWeight: 600, fontSize: s.fontSize,
    padding: s.padding, borderRadius: s.radius,
    cursor: disabled ? "not-allowed" : "pointer",
    transition: `background ${T.ease}, color ${T.ease}, border-color ${T.ease}`,
    opacity: disabled ? 0.45 : 1, lineHeight: 1,
    display: "inline-flex", alignItems: "center", gap: "8px", whiteSpace: "nowrap",
  };
  const vars: Record<string, React.CSSProperties> = {
    primary: { color: "#fff", background: hover && !disabled ? T.coralPress : T.coral, border: "none" },
    secondary: {
      color: hover && !disabled ? T.paper : T.ink,
      background: hover && !disabled ? T.ink : "transparent",
      border: `1.5px solid ${T.ink}`,
    },
    ghost: {
      color: hover && !disabled ? T.coral : T.inkMut,
      background: "transparent", border: "none",
      padding: size === "sm" ? "8px 12px" : "12px 14px",
    },
  };
  return (
    <button type="button" disabled={disabled} onClick={onClick}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{ ...base, ...(vars[variant] ?? vars.primary), ...style }} {...rest}>
      {children}
    </button>
  );
}

/* ─── TAG ────────────────────────────────────────────────────────── */
const TAG_TONES: Record<string, { color: string; background: string }> = {
  neutral: { color: T.inkMut,    background: T.paperSunk  },
  coral:   { color: T.coral,     background: T.coralTint  },
  violet:  { color: T.violet,    background: T.violetTint },
  green:   { color: T.green,     background: T.greenTint  },
  amber:   { color: T.amber,     background: T.amberTint  },
};

export function Tag({
  tone = "neutral", children, style = {}, ...rest
}: {
  tone?: "neutral" | "coral" | "violet" | "green" | "amber";
  children: React.ReactNode;
  style?: React.CSSProperties;
  [k: string]: unknown;
}) {
  const t = TAG_TONES[tone] ?? TAG_TONES.neutral;
  return (
    <span style={{
      fontFamily: T.fontMono, fontSize: "12px", fontWeight: 500,
      borderRadius: T.radiusXs, padding: "5px 10px", lineHeight: 1,
      display: "inline-flex", alignItems: "center", whiteSpace: "nowrap",
      ...t, ...style,
    }} {...rest}>{children}</span>
  );
}

/* ─── BADGE ──────────────────────────────────────────────────────── */
const BADGE_COLORS: Record<string, string> = {
  coral: T.coral, violet: T.violet, green: T.green, amber: T.amber, neutral: T.inkMut,
};

export function Badge({
  tone = "coral", dot = false, children, style = {}, ...rest
}: {
  tone?: "coral" | "violet" | "green" | "amber" | "neutral";
  dot?: boolean;
  children: React.ReactNode;
  style?: React.CSSProperties;
  [k: string]: unknown;
}) {
  const c = BADGE_COLORS[tone] ?? BADGE_COLORS.coral;
  if (dot) {
    return (
      <span style={{ display: "inline-flex", alignItems: "center", gap: 7,
        fontFamily: T.fontBody, fontSize: 13, color: T.inkMut, ...style }} {...rest}>
        <span style={{ width: 8, height: 8, borderRadius: "50%", background: c, flex: "none" }} />
        {children}
      </span>
    );
  }
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", justifyContent: "center",
      minWidth: 20, height: 20, padding: "0 6px", borderRadius: T.radiusPill,
      background: c, color: "#fff", fontFamily: T.fontMono, fontSize: 11,
      fontWeight: 700, lineHeight: 1, ...style,
    }} {...rest}>{children}</span>
  );
}

/* ─── CARD ───────────────────────────────────────────────────────── */
export function Card({
  interactive = false, children, style = {}, onClick, ...rest
}: {
  interactive?: boolean;
  children: React.ReactNode;
  style?: React.CSSProperties;
  onClick?: () => void;
  [k: string]: unknown;
}) {
  const [hover, setHover] = React.useState(false);
  return (
    <div onClick={onClick}
      onMouseEnter={() => interactive && setHover(true)}
      onMouseLeave={() => interactive && setHover(false)}
      style={{
        background: T.paperCard, border: `1px solid ${T.line}`,
        borderRadius: T.radiusLg, cursor: interactive ? "pointer" : "default",
        transition: `transform ${T.easeMove}, box-shadow ${T.easeMove}`,
        transform: hover ? "translateY(-3px)" : "none",
        boxShadow: hover ? T.shadowLift : T.shadowCard,
        ...style,
      }} {...rest}>{children}</div>
  );
}

/* ─── CALLOUT ────────────────────────────────────────────────────── */
const CALLOUT_KINDS: Record<string, { label: string; color: string; bg: string }> = {
  note:  { label: "NOTE",  color: T.violet, bg: T.violetTint },
  warn:  { label: "WARN",  color: T.amber,  bg: T.amberTint  },
  error: { label: "ERROR", color: T.coral,  bg: T.coralTint  },
};

export function Callout({
  kind = "note", children, style = {}, ...rest
}: {
  kind?: "note" | "warn" | "error";
  children: React.ReactNode;
  style?: React.CSSProperties;
  [k: string]: unknown;
}) {
  const k = CALLOUT_KINDS[kind] ?? CALLOUT_KINDS.note;
  return (
    <div style={{
      display: "flex", gap: "14px", background: k.bg,
      borderLeft: `3px solid ${k.color}`,
      borderRadius: `0 ${T.radiusMd} ${T.radiusMd} 0`,
      padding: "14px 18px", ...style,
    }} {...rest}>
      <span style={{ fontFamily: T.fontMono, fontSize: "12px", fontWeight: 700,
        color: k.color, flex: "none", paddingTop: "1px" }}>{k.label}</span>
      <div style={{ margin: 0, fontFamily: T.fontBody, fontSize: "14px",
        lineHeight: 1.6, color: T.ink }}>{children}</div>
    </div>
  );
}

/* ─── TERMINAL ───────────────────────────────────────────────────── */
export function Terminal({
  title = "bash", lines, children, style = {}, ...rest
}: {
  title?: string;
  lines?: string[];
  children?: React.ReactNode;
  style?: React.CSSProperties;
  [k: string]: unknown;
}) {
  return (
    <div style={{
      background: T.codeBg, border: `1px solid ${T.codeLine}`,
      borderRadius: T.radiusLg, overflow: "hidden", ...style,
    }} {...rest}>
      <div style={{ display: "flex", alignItems: "center", gap: 7,
        padding: "13px 16px", borderBottom: `1px solid ${T.codeLine}` }}>
        <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#FF5F57", flexShrink: 0 }} />
        <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#FEBC2E", flexShrink: 0 }} />
        <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#28C840", flexShrink: 0 }} />
        <span style={{ fontFamily: T.fontMono, fontSize: 12, color: T.codeMut, marginLeft: 8 }}>{title}</span>
      </div>
      <pre style={{ margin: 0, padding: 20, overflowX: "auto",
        fontFamily: T.fontMono, fontSize: 13, lineHeight: 1.85, color: T.codeInk }}>
        {children != null ? children : (lines ?? []).join("\n")}
      </pre>
    </div>
  );
}

/* ─── CODE BLOCK ─────────────────────────────────────────────────── */
export function CodeBlock({
  lang = "TS", langColor = "#3178C6", filename, code, children, style = {}, ...rest
}: {
  lang?: string;
  langColor?: string;
  filename?: string;
  code?: string;
  children?: React.ReactNode;
  style?: React.CSSProperties;
  [k: string]: unknown;
}) {
  const [copied, setCopied] = React.useState(false);
  const preRef = React.useRef<HTMLPreElement>(null);
  const copy = () => {
    const text = code != null ? code : (preRef.current?.innerText ?? "");
    try { navigator.clipboard.writeText(text); } catch (_) {}
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };
  return (
    <div style={{
      background: T.codeBg, border: `1px solid ${T.codeLine}`,
      borderRadius: T.radiusLg, overflow: "hidden", ...style,
    }} {...rest}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "12px 16px", borderBottom: `1px solid ${T.codeLine}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
          <span style={{ fontFamily: T.fontMono, fontSize: 11, color: "#fff",
            background: langColor, borderRadius: 4, padding: "3px 7px", fontWeight: 700 }}>{lang}</span>
          {filename && <span style={{ fontFamily: T.fontMono, fontSize: 12, color: T.codeMut }}>{filename}</span>}
        </div>
        <button onClick={copy} style={{
          fontFamily: T.fontMono, fontSize: 11,
          color: copied ? "var(--syn-str)" : T.codeMut,
          background: "rgba(255,255,255,.06)", border: `1px solid ${T.codeLine}`,
          borderRadius: 6, padding: "5px 11px", cursor: "pointer", transition: "all .15s",
        }}>{copied ? "Copied ✓" : "Copy"}</button>
      </div>
      <pre ref={preRef} style={{ margin: 0, padding: 20, overflowX: "auto",
        fontFamily: T.fontMono, fontSize: 13, lineHeight: 1.7, color: T.codeInk }}>
        {children != null ? children : code}
      </pre>
    </div>
  );
}

/* ─── TABLE ──────────────────────────────────────────────────────── */
export type TableColumn<R = Record<string, unknown>> = {
  key: string;
  label: string;
  align?: "left" | "center" | "right";
  width?: string;
  render?: (value: unknown, row: R) => React.ReactNode;
};

export function Table<R extends Record<string, unknown>>({
  columns = [], rows = [], style = {}, ...rest
}: {
  columns: TableColumn<R>[];
  rows: R[];
  style?: React.CSSProperties;
  [k: string]: unknown;
}) {
  const [hover, setHover] = React.useState(-1);
  const template = columns.map(c => c.width ?? "1fr").join(" ");
  return (
    <div style={{ background: T.paperCard, border: `1px solid ${T.line}`,
      borderRadius: T.radiusLg, overflow: "hidden", ...style }} {...rest}>
      <div style={{ display: "grid", gridTemplateColumns: template,
        gap: 16, padding: "13px 20px", borderBottom: `1px solid ${T.line}` }}>
        {columns.map((c, i) => (
          <span key={i} style={{ fontFamily: T.fontMono, fontSize: 11, letterSpacing: ".06em",
            textTransform: "uppercase", color: T.inkFaint, textAlign: c.align ?? "left" }}>
            {c.label}
          </span>
        ))}
      </div>
      {rows.map((row, r) => (
        <div key={r}
          onMouseEnter={() => setHover(r)} onMouseLeave={() => setHover(-1)}
          style={{ display: "grid", gridTemplateColumns: template, gap: 16,
            alignItems: "center", padding: "13px 20px",
            borderBottom: r < rows.length - 1 ? `1px solid ${T.lineSoft}` : "none",
            background: hover === r ? T.paperSunk : "transparent", transition: "background .12s" }}>
          {columns.map((c, i) => (
            <span key={i} style={{ fontFamily: T.fontMono, fontSize: 13,
              textAlign: c.align ?? "left", overflow: "hidden",
              textOverflow: "ellipsis", whiteSpace: "nowrap", color: T.inkMut }}>
              {c.render ? c.render(row[c.key], row) : String(row[c.key] ?? "")}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

/* ─── SPARKLINE ──────────────────────────────────────────────────── */
export function Sparkline({
  data = [], width = 96, height = 28, color = T.coral,
  area = true, dot = true, strokeWidth = 1.5, style = {}, ...rest
}: {
  data: number[];
  width?: number;
  height?: number;
  color?: string;
  area?: boolean;
  dot?: boolean;
  strokeWidth?: number;
  style?: React.CSSProperties;
  [k: string]: unknown;
}) {
  if (!data.length) return null;
  const max = Math.max(...data), min = Math.min(...data);
  const range = max - min || 1;
  const pad = 2;
  const x = (i: number) => pad + (data.length <= 1 ? 0 : (i / (data.length - 1)) * (width - pad * 2));
  const y = (v: number) => pad + (1 - (v - min) / range) * (height - pad * 2);
  const line = data.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const fill = `${line} L${x(data.length - 1).toFixed(1)},${height - pad} L${x(0).toFixed(1)},${height - pad} Z`;
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}
      style={{ display: "block", overflow: "visible", ...style }} {...rest}>
      {area && <path d={fill} fill={color} opacity="0.13" />}
      <path d={line} fill="none" stroke={color} strokeWidth={strokeWidth}
        strokeLinejoin="round" strokeLinecap="round" />
      {dot && <circle cx={x(data.length - 1)} cy={y(data[data.length - 1])} r="2.4" fill={color} />}
    </svg>
  );
}

/* ─── METRIC TILE ────────────────────────────────────────────────── */
export function MetricTile({
  label, value, unit = "", delta, data = [],
  color = T.coral, invert = false, style = {}, ...rest
}: {
  label: string;
  value: number | string;
  unit?: string;
  delta?: number;
  data?: number[];
  color?: string;
  invert?: boolean;
  style?: React.CSSProperties;
  [k: string]: unknown;
}) {
  const up = typeof delta === "number" ? delta >= 0 : null;
  const good = up == null ? null : (invert ? !up : up);
  const deltaColor = good == null ? T.inkFaint : good ? T.green : T.coral;
  return (
    <div style={{
      background: T.paperCard, border: `1px solid ${T.line}`, borderRadius: T.radiusLg,
      padding: "16px 18px", display: "flex", flexDirection: "column", gap: 10, ...style,
    }} {...rest}>
      <div style={{ fontFamily: T.fontMono, fontSize: 11, letterSpacing: ".08em",
        textTransform: "uppercase", color: T.inkFaint }}>{label}</div>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 12 }}>
        <div>
          <span style={{ fontFamily: T.fontDisplay, fontWeight: 700, fontSize: 28,
            letterSpacing: "-.02em", color: T.ink }}>{value}</span>
          {unit && <span style={{ fontFamily: T.fontMono, fontSize: 13, color: T.inkMut, marginLeft: 3 }}>{unit}</span>}
          {delta != null && (
            <div style={{ fontFamily: T.fontMono, fontSize: 12, color: deltaColor, marginTop: 3 }}>
              {up ? "▲" : "▼"} {Math.abs(delta)}%
            </div>
          )}
        </div>
        {data.length > 0 && <Sparkline data={data} color={color} width={84} height={34} />}
      </div>
    </div>
  );
}

/* ─── TABS ───────────────────────────────────────────────────────── */
export type TabItem = { value: string; label: string } | string;

export function Tabs({
  tabs = [], value, onChange, style = {}, ...rest
}: {
  tabs: TabItem[];
  value?: string;
  onChange?: (v: string) => void;
  style?: React.CSSProperties;
  [k: string]: unknown;
}) {
  const first = tabs[0];
  const firstVal = typeof first === "string" ? first : first?.value ?? "";
  const [internal, setInternal] = React.useState(firstVal);
  const active = value ?? internal;
  const select = (v: string) => { setInternal(v); onChange?.(v); };
  return (
    <div style={{ display: "flex", gap: 4, borderBottom: `1px solid ${T.line}`, ...style }} {...rest}>
      {tabs.map(t => {
        const val = typeof t === "string" ? t : t.value;
        const label = typeof t === "string" ? t : t.label;
        const on = val === active;
        return (
          <button key={val} type="button" onClick={() => select(val)} style={{
            position: "relative", background: "transparent", border: "none", cursor: "pointer",
            fontFamily: T.fontBody, fontWeight: 600, fontSize: 15,
            color: on ? T.ink : T.inkMut, padding: "12px 14px", transition: "color .15s",
          }}>
            {label}
            <span style={{ position: "absolute", left: 8, right: 8, bottom: -1, height: 2,
              borderRadius: 2, background: on ? T.coral : "transparent", transition: "background .15s" }} />
          </button>
        );
      })}
    </div>
  );
}

/* ─── AVATAR ─────────────────────────────────────────────────────── */
const AVATAR_PALETTE = [T.coral, T.violet, T.green, T.amber, T.ink];

export function Avatar({
  name = "", src, size = "md", style = {}, ...rest
}: {
  name?: string;
  src?: string;
  size?: "sm" | "md" | "lg";
  style?: React.CSSProperties;
  [k: string]: unknown;
}) {
  const sizes = { sm: 26, md: 38, lg: 56 };
  const px = sizes[size] ?? sizes.md;
  const initials = name.split(" ").map(w => w[0]).slice(0, 2).join("").toUpperCase();
  const bg = AVATAR_PALETTE[name.length % AVATAR_PALETTE.length];
  return (
    <div style={{
      width: px, height: px, borderRadius: "50%", flexShrink: 0,
      background: src ? `center/cover url(${src})` : bg,
      color: "#fff", display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: T.fontDisplay, fontWeight: 600, fontSize: px * 0.4,
      letterSpacing: "-.01em", ...style,
    }} {...rest}>
      {!src && initials}
    </div>
  );
}

/* ─── SPINNER ────────────────────────────────────────────────────── */
export function Spinner({
  size = "md", color = T.coral, style = {}, ...rest
}: {
  size?: "sm" | "md" | "lg";
  color?: string;
  style?: React.CSSProperties;
  [k: string]: unknown;
}) {
  const sizes = { sm: 16, md: 22, lg: 34 };
  const px = sizes[size] ?? sizes.md;
  const bw = px <= 16 ? 2 : px <= 22 ? 2.5 : 3;
  return (
    <span style={{
      display: "inline-block", width: px, height: px,
      border: `${bw}px solid ${T.line}`, borderTopColor: color,
      borderRadius: "50%", animation: "encSpin .7s linear infinite", ...style,
    }} {...rest} />
  );
}

/* ─── TOAST ──────────────────────────────────────────────────────── */
const TOAST_COLORS: Record<string, string> = {
  success: T.green, info: T.violet, warn: T.amber, error: T.coral,
};

export function Toast({
  kind = "success", title, message, onDismiss, style = {}, ...rest
}: {
  kind?: "success" | "info" | "warn" | "error";
  title?: string;
  message?: string;
  onDismiss?: () => void;
  style?: React.CSSProperties;
  [k: string]: unknown;
}) {
  const c = TOAST_COLORS[kind] ?? TOAST_COLORS.success;
  return (
    <div style={{
      display: "flex", alignItems: "flex-start", gap: 12,
      background: T.paperCard, border: `1px solid ${T.line}`,
      borderLeft: `3px solid ${c}`, borderRadius: T.radiusMd,
      boxShadow: T.shadowPop, padding: "13px 16px",
      minWidth: 280, maxWidth: 420, ...style,
    }} {...rest}>
      <span style={{ width: 8, height: 8, borderRadius: "50%", background: c, flexShrink: 0, marginTop: 6 }} />
      <div style={{ flex: 1 }}>
        {title && <div style={{ fontFamily: T.fontBody, fontWeight: 600, fontSize: 14, color: T.ink }}>{title}</div>}
        {message && <div style={{ fontFamily: T.fontBody, fontSize: 13, lineHeight: 1.45, color: T.inkMut, marginTop: title ? 2 : 0 }}>{message}</div>}
      </div>
      {onDismiss && (
        <button onClick={onDismiss} style={{ background: "transparent", border: "none", cursor: "pointer",
          fontFamily: T.fontMono, fontSize: 13, color: T.inkFaint, lineHeight: 1, padding: 2, flexShrink: 0 }}>✕</button>
      )}
    </div>
  );
}

/* ─── TOOLTIP ────────────────────────────────────────────────────── */
export function Tooltip({
  label, position = "top", children, style = {}, ...rest
}: {
  label: string;
  position?: "top" | "bottom";
  children: React.ReactNode;
  style?: React.CSSProperties;
  [k: string]: unknown;
}) {
  const [show, setShow] = React.useState(false);
  const pos = position === "bottom" ? { top: "100%", marginTop: 8 } : { bottom: "100%", marginBottom: 8 };
  return (
    <span style={{ position: "relative", display: "inline-flex", ...style }}
      onMouseEnter={() => setShow(true)} onMouseLeave={() => setShow(false)}
      onFocus={() => setShow(true)} onBlur={() => setShow(false)} {...rest}>
      {children}
      {show && (
        <span style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", ...pos,
          background: T.ink, color: T.paper, fontFamily: T.fontMono, fontSize: 12,
          padding: "6px 10px", borderRadius: T.radiusSm, whiteSpace: "nowrap", zIndex: 50,
          boxShadow: T.shadowPop, pointerEvents: "none" }}>{label}</span>
      )}
    </span>
  );
}

/* ─── STEPPER ────────────────────────────────────────────────────── */
export type StepperStep = {
  title?: string;
  caption?: string;
} | string;

export function Stepper({
  steps = [], value, onChange, showCaption = true, style = {}, ...rest
}: {
  steps: StepperStep[];
  value?: number;
  onChange?: (i: number) => void;
  showCaption?: boolean;
  style?: React.CSSProperties;
  [k: string]: unknown;
}) {
  const [internal, setInternal] = React.useState(0);
  const i = value ?? internal;
  const go = (next: number) => {
    const clamped = Math.max(0, Math.min(steps.length - 1, next));
    setInternal(clamped);
    onChange?.(clamped);
  };
  const cur = steps[i];
  const title = typeof cur === "string" ? undefined : cur?.title;
  const caption = typeof cur === "string" ? cur : (cur?.caption ?? "");
  const navBtn = (enabled: boolean): React.CSSProperties => ({
    width: 32, height: 32, borderRadius: T.radiusMd, flexShrink: 0,
    background: T.paperCard, border: `1px solid ${T.line}`,
    color: enabled ? T.ink : T.inkFaint,
    cursor: enabled ? "pointer" : "not-allowed",
    fontFamily: T.fontMono, fontSize: 14,
    display: "flex", alignItems: "center", justifyContent: "center", transition: "all .15s",
  });
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12, ...style }} {...rest}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <button onClick={() => go(i - 1)} disabled={i === 0} style={navBtn(i > 0)}>←</button>
        <div style={{ display: "flex", alignItems: "center", gap: 8, flex: 1 }}>
          {steps.map((_, n) => (
            <button key={n} onClick={() => go(n)} style={{
              flex: 1, height: 4, borderRadius: 2, border: "none", padding: 0, cursor: "pointer",
              background: n <= i ? T.coral : T.paperSunk, transition: "background .2s",
            }} />
          ))}
        </div>
        <span style={{ fontFamily: T.fontMono, fontSize: 12, color: T.inkFaint, flexShrink: 0 }}>
          {i + 1}/{steps.length}
        </span>
        <button onClick={() => go(i + 1)} disabled={i === steps.length - 1} style={navBtn(i < steps.length - 1)}>→</button>
      </div>
      {showCaption && (caption || title) && (
        <div style={{ fontFamily: T.fontBody, fontSize: 15, lineHeight: 1.5, color: T.ink }}>
          {title && <strong style={{ fontFamily: T.fontDisplay, fontWeight: 600 }}>{title}. </strong>}
          <span style={{ color: T.inkMut }}>{caption}</span>
        </div>
      )}
    </div>
  );
}

/* ─── TIME SERIES ────────────────────────────────────────────────── */
const W_TS = 600, PADL = 10, PADR = 10, PADT = 14, PADB = 22;

export type SeriesItem = { key: string; label: string; data: number[]; color: string };

export function TimeSeries({
  labels = [], series = [], height = 220, unit = "", area = true,
  selectedIndex, onSelect, yMax: yMaxProp, style = {}, ...rest
}: {
  labels?: string[];
  series?: SeriesItem[];
  height?: number;
  unit?: string;
  area?: boolean;
  selectedIndex?: number;
  onSelect?: (i: number) => void;
  yMax?: number;
  style?: React.CSSProperties;
  [k: string]: unknown;
}) {
  const wrapRef = React.useRef<HTMLDivElement>(null);
  const [hover, setHover] = React.useState(-1);
  const [hidden, setHidden] = React.useState<Record<string, boolean>>({});
  const [pinned, setPinned] = React.useState(-1);
  const active = selectedIndex != null ? selectedIndex : (hover >= 0 ? hover : pinned);
  const visible = series.filter(s => !hidden[s.key]);
  const n = labels.length || series[0]?.data.length || 0;
  const allVals = visible.flatMap(s => s.data);
  const yMax = yMaxProp || (allVals.length ? Math.max(...allVals) * 1.12 : 1);
  const innerW = W_TS - PADL - PADR, innerH = height - PADT - PADB;
  const x = (i: number) => PADL + (n <= 1 ? 0 : (i / (n - 1)) * innerW);
  const y = (v: number) => PADT + (1 - v / yMax) * innerH;
  const linePath = (data: number[]) => data.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const areaPath = (data: number[]) =>
    `M${x(0).toFixed(1)},${(height - PADB).toFixed(1)} ` +
    data.map((v, i) => `L${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ") +
    ` L${x(data.length - 1).toFixed(1)},${(height - PADB).toFixed(1)} Z`;
  const idxFromEvent = (e: React.MouseEvent) => {
    if (!wrapRef.current) return 0;
    const r = wrapRef.current.getBoundingClientRect();
    const f = ((e.clientX - r.left) / r.width * W_TS - PADL) / innerW;
    return Math.max(0, Math.min(n - 1, Math.round(f * (n - 1))));
  };
  const gridY = [0, 0.25, 0.5, 0.75, 1].map(f => PADT + f * innerH);
  const tipShift = active < 0 ? "-50%" : active > n * 0.72 ? "-100%" : active < n * 0.18 ? "0%" : "-50%";
  return (
    <div style={style} {...rest}>
      <div ref={wrapRef} style={{ position: "relative" }}
        onMouseMove={e => setHover(idxFromEvent(e))}
        onMouseLeave={() => setHover(-1)}
        onClick={e => { const idx = idxFromEvent(e); setPinned(idx); onSelect?.(idx); }}>
        <svg viewBox={`0 0 ${W_TS} ${height}`} width="100%" height={height}
          style={{ display: "block", cursor: "crosshair" }}>
          {gridY.map((gy, gi) => (
            <line key={gi} x1={PADL} x2={W_TS - PADR} y1={gy} y2={gy}
              stroke={T.lineSoft} strokeWidth="1" vectorEffect="non-scaling-stroke" />
          ))}
          {area && visible[0] && <path d={areaPath(visible[0].data)} fill={visible[0].color} opacity="0.1" />}
          {visible.map(s => (
            <path key={s.key} d={linePath(s.data)} fill="none" stroke={s.color}
              strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          ))}
          {active >= 0 && (
            <line x1={x(active)} x2={x(active)} y1={PADT} y2={height - PADB}
              stroke={T.inkFaint} strokeDasharray="3 3" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          )}
          {active >= 0 && visible.map(s => (
            <circle key={s.key} cx={x(active)} cy={y(s.data[active])} r="3.2"
              fill={T.paperCard} stroke={s.color} strokeWidth="2" vectorEffect="non-scaling-stroke" />
          ))}
        </svg>
        {active >= 0 && (
          <div style={{ position: "absolute", top: 0, left: `${(x(active) / W_TS) * 100}%`,
            transform: `translateX(${tipShift})`, background: T.ink, color: T.paper,
            borderRadius: T.radiusSm, padding: "8px 11px", boxShadow: T.shadowPop,
            pointerEvents: "none", zIndex: 10, minWidth: 96 }}>
            <div style={{ fontFamily: T.fontMono, fontSize: 11, color: T.paperSunk, marginBottom: 5 }}>{labels[active]}</div>
            {visible.map(s => (
              <div key={s.key} style={{ display: "flex", alignItems: "center", gap: 7,
                fontFamily: T.fontMono, fontSize: 12, lineHeight: 1.6 }}>
                <span style={{ width: 7, height: 7, borderRadius: "50%", background: s.color, flexShrink: 0 }} />
                <span style={{ color: T.paperSunk }}>{s.label}</span>
                <span style={{ marginLeft: "auto", fontWeight: 700 }}>{s.data[active]}{unit}</span>
              </div>
            ))}
          </div>
        )}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4,
        fontFamily: T.fontMono, fontSize: 10, color: T.inkFaint }}>
        {n > 0 && [0, Math.floor((n - 1) / 2), n - 1].map(idx => <span key={idx}>{labels[idx]}</span>)}
      </div>
      {series.length > 1 && (
        <div style={{ display: "flex", gap: 14, marginTop: 12, flexWrap: "wrap" }}>
          {series.map(s => {
            const off = hidden[s.key];
            return (
              <button key={s.key}
                onClick={() => setHidden(h => ({ ...h, [s.key]: !h[s.key] }))}
                style={{ display: "inline-flex", alignItems: "center", gap: 7,
                  background: "transparent", border: "none", cursor: "pointer",
                  fontFamily: T.fontMono, fontSize: 12,
                  color: off ? T.inkFaint : T.ink, opacity: off ? 0.55 : 1, padding: 0 }}>
                <span style={{ width: 12, height: 3, borderRadius: 2, background: off ? T.inkFaint : s.color }} />
                {s.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
