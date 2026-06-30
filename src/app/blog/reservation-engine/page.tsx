"use client";
import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import {
  Button, Tag, Callout, Card, Terminal, CodeBlock, Table,
  MetricTile, Stepper, T,
} from "@/components/ds";
import Reveal from "@/components/Reveal";

/* ─── SHARED LAYOUT HELPERS ─────────────────────────────────────── */

function EyeBrow({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ fontFamily: T.fontMono, fontSize: "12px", letterSpacing: ".16em",
      textTransform: "uppercase", color: T.coral, marginBottom: "14px" }}>
      {children}
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 style={{ fontFamily: T.fontDisplay, fontWeight: 600,
      fontSize: "clamp(28px,5vw,36px)", margin: "0 0 12px",
      color: T.ink, letterSpacing: "-.01em", lineHeight: 1.15 }}>
      {children}
    </h2>
  );
}

function SectionLead({ children }: { children: React.ReactNode }) {
  return (
    <p style={{ fontFamily: T.fontBody, fontSize: "18px", lineHeight: 1.65,
      color: T.inkMut, margin: "0 0 22px" }}>
      {children}
    </p>
  );
}

function DemoWrap({ children }: { children: React.ReactNode }) {
  return (
    <section style={{ maxWidth: "1040px", margin: "88px auto 0", padding: "0 24px" }}>
      {children}
    </section>
  );
}

function NarrowWrap({ children }: { children: React.ReactNode }) {
  return <div style={{ maxWidth: "720px", margin: "0 auto" }}>{children}</div>;
}

/* ─── DEMO 1 — RACE ─────────────────────────────────────────────── */

type RaceEvent = { at: number; lane: "A" | "B"; text: string; tone: "read" | "ok" | "sold" | "over" | "rej" };

const NAIVE_EVENTS: RaceEvent[] = [
  { at:1, lane:"A", text:"READ remaining → 1", tone:"read" },
  { at:2, lane:"B", text:"READ remaining → 1", tone:"read" },
  { at:3, lane:"A", text:"CHECK 1 > 0  ✓", tone:"ok" },
  { at:4, lane:"B", text:"CHECK 1 > 0  ✓", tone:"ok" },
  { at:5, lane:"A", text:"DECR → 0  ·  SOLD", tone:"sold" },
  { at:6, lane:"B", text:"DECR → -1  ·  SOLD", tone:"over" },
];
const ATOMIC_EVENTS: RaceEvent[] = [
  { at:1, lane:"A", text:"⟦LOCK⟧ READ → 1", tone:"read" },
  { at:2, lane:"A", text:"CHECK ✓ · DECR → 0 · UNLOCK · SOLD", tone:"sold" },
  { at:4, lane:"B", text:"⟦LOCK⟧ READ → 0", tone:"read" },
  { at:5, lane:"B", text:"CHECK 0 > 0 ✗ · REJECTED", tone:"rej" },
];
const TONE_COLOR: Record<string, string> = {
  read: T.codeMut, ok:"#5FC98A", sold:"#5FC98A", over:"#F0936A", rej:"#F0C268",
};

function RaceColumn({ kind, step }: { kind: "naive" | "atomic"; step: number }) {
  const events = kind === "naive" ? NAIVE_EVENTS : ATOMIC_EVENTS;
  const isNaive = kind === "naive";
  const remaining = isNaive ? (step < 5 ? 1 : step < 6 ? 0 : -1) : (step < 2 ? 1 : 0);
  const done = isNaive ? step >= 6 : step >= 5;
  const visible = events.filter(e => e.at <= step);

  return (
    <Terminal title={isNaive ? "naive-counter.sh" : "atomic.lua"} style={{ height: "100%" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "14px" }}>
        <div style={{ fontFamily: T.fontDisplay, fontWeight: 600, fontSize: "15px",
          color: isNaive ? "#F0936A" : "#5FC98A" }}>
          {isNaive ? "free read + write" : "one indivisible step"}
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontFamily: T.fontMono, fontSize: "11px", letterSpacing: ".1em",
            textTransform: "uppercase", color: T.codeMut, marginBottom: "6px" }}>remaining</div>
          <span style={{ fontFamily: T.fontMono, fontWeight: 700, fontSize: "26px",
            color: remaining < 0 ? "#F0936A" : T.codeInk, lineHeight: 1 }}>{remaining}</span>
        </div>
      </div>
      <div style={{ minHeight: "248px" }}>
        {visible.length > 0 ? visible.map((e, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: "10px",
            padding: "9px 11px", marginBottom: "7px",
            background: e.tone === "over" ? "rgba(226,85,61,.18)" : e.tone === "sold" ? "rgba(47,163,95,.16)" : "rgba(255,255,255,.04)",
            border: `1px solid ${e.tone === "over" ? "rgba(226,85,61,.45)" : T.codeLine}`,
            borderRadius: T.radiusXs }}>
            <span style={{ fontFamily: T.fontMono, fontWeight: 700, fontSize: "12px",
              color: e.lane === "A" ? "#F0936A" : "#9D9AF2", minWidth: "18px" }}>{e.lane}</span>
            <span style={{ fontFamily: T.fontMono, fontSize: "13px", color: TONE_COLOR[e.tone] ?? T.codeInk }}>
              {e.text}
            </span>
          </div>
        )) : (
          <div style={{ fontFamily: T.fontMono, fontSize: "13px", color: T.codeMut, padding: "12px 4px" }}>
            awaiting fire…
          </div>
        )}
      </div>
      {done && (
        <div style={{ marginTop: "8px", animation: isNaive ? "rsrvShake .5s ease" : "none" }}>
          <Tag tone={isNaive ? "coral" : "green"}>
            {isNaive ? "✕ OVERSOLD — 2 sold, only 1 existed" : "✓ CONSISTENT — exactly 1 sold"}
          </Tag>
        </div>
      )}
    </Terminal>
  );
}

function Demo1Race() {
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const fire = useCallback(() => {
    if (running) return;
    setRunning(true); setStep(0);
    if (timer.current) clearInterval(timer.current);
    timer.current = setInterval(() => {
      setStep(s => {
        if (s >= 5) { clearInterval(timer.current!); setRunning(false); return 6; }
        return s + 1;
      });
    }, 780);
  }, [running]);

  const reset = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    setRunning(false); setStep(0);
  }, []);

  useEffect(() => () => { if (timer.current) clearInterval(timer.current); }, []);

  return (
    <DemoWrap>
      <NarrowWrap>
        <EyeBrow>01 · The Oversell Race</EyeBrow>
        <SectionTitle>Two buyers, one ticket, no lock</SectionTitle>
        <SectionLead>
          When the stock counter is just a number everyone reads and writes freely, two requests can{" "}
          <em>both</em> read &ldquo;1 left,&rdquo; <em>both</em> decide they&rsquo;re fine, and{" "}
          <em>both</em> sell. Press <strong style={{ color: T.ink }}>Fire Both</strong> and watch
          the two columns diverge.
        </SectionLead>
        <div style={{ marginBottom: "22px" }}>
          <Callout kind="note">
            <strong>What&rsquo;s a race condition?</strong> Two requests run at the same instant and step on each other.
            Each buyer does three separate things — read the count, decide, then write the new count — and in the sliver
            of time between reading and writing, the other buyer reads the same stale number.{" "}
            <strong>Atomic</strong> means &ldquo;all-or-nothing, uninterruptible&rdquo;: Redis runs the entire script
            before serving anyone else, so that dangerous gap simply never exists.
          </Callout>
        </div>
        <div style={{ display: "flex", gap: "10px", marginBottom: "20px", flexWrap: "wrap" }}>
          <Button onClick={fire} disabled={running}>Fire Both Buyers</Button>
          <Button variant="secondary" onClick={reset}>Reset</Button>
        </div>
      </NarrowWrap>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: "18px" }}>
        <RaceColumn kind="naive" step={step} />
        <RaceColumn kind="atomic" step={step} />
      </div>
    </DemoWrap>
  );
}

/* ─── DEMO 2 — ABANDONED CART (Stepper) ─────────────────────────── */

type SeatState = "free" | "held" | "sold" | "abandoned" | "stuck";
const SEAT_COLORS: Record<SeatState, [string, string, string]> = {
  free:      [T.paperSunk,  T.inkFaint, "FREE"],
  held:      ["#E0A23A",    "#3A2E10",  "HELD"],
  sold:      ["#2FA35F",    "#fff",     "SOLD"],
  abandoned: ["#C99A4A",    "#3A2E10",  "HELD"],
  stuck:     ["#C5462F",    "#fff",     "STUCK"],
};

const STEPPER_STEPS = [
  { title: "Ready",     caption: "Booth ready — 5 seats, all free." },
  { title: "Rush",      caption: "5 shoppers reserve every seat simultaneously." },
  { title: "Checkout",  caption: "Two buyers pay and complete checkout (seats #1, #2 sold)." },
  { title: "Abandoned", caption: "The other three close the tab and vanish." },
  { title: "Expiry",    caption: "Their hold time elapses. Watch the two booths diverge." },
];

function AbandonRow({ kind, step }: { kind: "naive" | "zset"; step: number }) {
  const isNaive = kind === "naive";
  const seats: SeatState[] = [0, 1, 2, 3, 4].map(i => {
    if (step === 0) return "free";
    if (i < 2) return step >= 2 ? "sold" : "held";
    if (step < 3) return "held";
    if (step === 3) return "abandoned";
    return isNaive ? "stuck" : "free";
  });
  const avail = seats.filter(s => s === "free").length;
  const wasted = seats.filter(s => s === "stuck").length;

  return (
    <Card style={{ padding: "20px", height: "100%" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center",
        marginBottom: "16px", flexWrap: "wrap", gap: "10px" }}>
        <div>
          <div style={{ marginBottom: "6px" }}>
            <Tag tone={isNaive ? "coral" : "green"}>{isNaive ? "naïve · no expiry" : "rsrv · expiry score"}</Tag>
          </div>
          <div style={{ fontFamily: T.fontBody, fontSize: "13px", color: T.inkMut }}>
            {isNaive ? "abandoned = seat lost" : "abandoned = seat recovered"}
          </div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontFamily: T.fontMono, fontSize: "11px", letterSpacing: ".08em",
            textTransform: "uppercase", color: T.inkFaint, marginBottom: "6px" }}>available</div>
          <span style={{ fontFamily: T.fontMono, fontWeight: 700, fontSize: "28px",
            color: avail > 0 ? T.green : T.coral, lineHeight: 1 }}>{avail}</span>
        </div>
      </div>
      <div style={{ display: "flex", gap: "8px" }}>
        {seats.map((s, i) => {
          const c = SEAT_COLORS[s];
          return (
            <div key={i} style={{ flex: 1, minWidth: 0, textAlign: "center", padding: "14px 4px",
              borderRadius: T.radiusSm, background: c[0], border: `1px solid ${T.line}`,
              transition: "all .35s" }}>
              <div style={{ fontSize: "18px", fontFamily: T.fontDisplay, fontWeight: 700, color: c[1] }}>#{i + 1}</div>
              <div style={{ fontFamily: T.fontMono, fontSize: "10px", letterSpacing: ".1em",
                color: c[1], marginTop: "4px", opacity: .9 }}>{c[2]}</div>
            </div>
          );
        })}
      </div>
      {step === 4 && (
        <div style={{ marginTop: "14px" }}>
          <Tag tone={isNaive ? "coral" : "green"}>
            {isNaive ? `✕ ${wasted} seats stranded · 0 sellable` : `✓ holds expired · ${avail} seats free again`}
          </Tag>
        </div>
      )}
    </Card>
  );
}

function Demo2Abandon() {
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const run = useCallback(() => {
    if (running) return;
    setRunning(true); setStep(0);
    if (timer.current) clearInterval(timer.current);
    timer.current = setInterval(() => {
      setStep(s => {
        const next = s + 1;
        if (next >= STEPPER_STEPS.length - 1) {
          clearInterval(timer.current!); setRunning(false);
          return STEPPER_STEPS.length - 1;
        }
        return next;
      });
    }, 900);
  }, [running]);

  useEffect(() => () => { if (timer.current) clearInterval(timer.current); }, []);

  return (
    <DemoWrap>
      <NarrowWrap>
        <EyeBrow>02 · The Abandoned Cart</EyeBrow>
        <SectionTitle>When dead reservations hoard the stock</SectionTitle>
        <SectionLead>
          The opposite sin. People reserve, then never pay — they close the tab. If those holds never
          let go, the shelf reads <em>SOLD OUT</em> while real buyers are turned away. The trick is to
          give every reservation an <strong style={{ color: T.ink }}>expiry timestamp</strong> and let
          it lapse on its own.
        </SectionLead>
        <div style={{ marginBottom: "22px" }}>
          <Callout kind="note">
            <strong>What&rsquo;s a TTL?</strong> Every hold gets a <em>TTL</em> — &ldquo;time to live&rdquo; — the
            number of seconds before it vanishes. The naïve booth keeps a hold until a human or background job removes
            it, so a shopper who closes their tab locks a seat indefinitely. RSRV instead stamps each hold with the
            exact expiry moment; the instant the clock passes that moment, the hold stops counting on its own.
          </Callout>
        </div>
        {/* Stepper from design system */}
        <div style={{ display: "flex", gap: "14px", alignItems: "center", marginBottom: "24px", flexWrap: "wrap" }}>
          <div style={{ flex: "1 1 320px" }}>
            <Stepper steps={STEPPER_STEPS} value={step} onChange={setStep} />
          </div>
          <Button size="sm" onClick={run} disabled={running}>▶ Run</Button>
        </div>
      </NarrowWrap>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: "18px" }}>
        <AbandonRow kind="naive" step={step} />
        <AbandonRow kind="zset" step={step} />
      </div>
    </DemoWrap>
  );
}

/* ─── DEMO 3 — ZSET ANATOMY ─────────────────────────────────────── */

type ZMember = { id: number; label: string; score: number };
const NAMES = ["dot","eli","fay","gus","hal","ivy","jo","kit","lou","mae","ned","ola","pip","rue","sam","tip"];

function Demo3Zset() {
  const [now, setNow] = useState(38);
  const [next, setNext] = useState(4);
  const [members, setMembers] = useState<ZMember[]>([
    { id:1, label:"ann:1", score:18 },
    { id:2, label:"ben:1", score:58 },
    { id:3, label:"cyd:1", score:86 },
  ]);

  const addMember = () => {
    const ttl = 12 + Math.floor(Math.random() * 56);
    const score = Math.min(116, Math.max(now + 4, now + ttl));
    const name = NAMES[Math.floor(Math.random() * NAMES.length)];
    setMembers(m => [...m, { id: next, label: `${name}:${Math.floor(Math.random()*2)+1}`, score }]);
    setNext(n => n + 1);
  };
  const reset = () => {
    setNow(38); setNext(4);
    setMembers([{ id:1, label:"ann:1", score:18 }, { id:2, label:"ben:1", score:58 }, { id:3, label:"cyd:1", score:86 }]);
  };

  const live = members.filter(m => m.score >= now).length;
  const sorted = [...members].sort((a, b) => a.score - b.score);
  const W = 860, axisL = 44, axisR = W - 26, span = axisR - axisL, MAX = 120;
  const xOf = (s: number) => axisL + (s / MAX) * span;
  const nowX = xOf(now);

  return (
    <DemoWrap>
      <NarrowWrap>
        <EyeBrow>03 · Anatomy of the Sorted Set</EyeBrow>
        <SectionTitle>The clock decides who still counts</SectionTitle>
        <SectionLead>
          Each pill below is one reservation, parked on the timeline at its expiry score. The coral
          needle is <strong style={{ color: T.ink }}>NOW</strong>. Everything to its right is still
          alive; everything to its left has lapsed and is ignored — no janitor required. Drag the clock.
        </SectionLead>
        <div style={{ marginBottom: "22px" }}>
          <Callout kind="note">
            <strong>Reading the command.</strong>{" "}
            <code style={{ fontFamily: T.fontMono, background: T.paperSunk, color: T.coralPress,
              padding: "1px 6px", borderRadius: T.radiusXs, fontSize: "13px" }}>ZCOUNT now +inf</code>{" "}
            says: count the members whose score lands between <em>now</em> and infinity — everything
            not yet expired. Expired holds cost nothing and never need deleting. This count takes
            <em> O(log N)</em> — effectively instant even with thousands of holds.
          </Callout>
        </div>
      </NarrowWrap>

      <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1.6fr) minmax(0,1fr)", gap: "16px" }}>
          <CodeBlock lang="REDIS" code={`ZCOUNT rsrv:list ${now} +inf`} langColor={T.coral} />
          <MetricTile label="live holds" value={live} color={T.green} />
        </div>

        <Terminal title="rsrv:list — sorted set">
          <svg viewBox={`0 0 ${W} 200`} style={{ width: "100%", display: "block" }}>
            <defs>
              <linearGradient id="liveG" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F0936A" />
                <stop offset="100%" stopColor="#E2553D" />
              </linearGradient>
            </defs>
            <rect x={axisL} y={42} width={Math.max(0, nowX - axisL)} height={116} fill="rgba(255,255,255,.04)" />
            <line x1={axisL} y1={150} x2={axisR} y2={150} stroke="#34343E" strokeWidth={2} />
            {[0,20,40,60,80,100,120].map(t => (
              <g key={t}>
                <line x1={xOf(t)} y1={150} x2={xOf(t)} y2={158} stroke="#34343E" strokeWidth={1} />
                <text x={xOf(t)} y={172} fill="#9A9AA8" fontSize={11} textAnchor="middle" fontFamily={T.fontMono}>{t}s</text>
              </g>
            ))}
            {members.map(m => {
              const liveM = m.score >= now, x = xOf(m.score);
              return (
                <g key={m.id} style={{ transition: "all .3s" }}>
                  <line x1={x} y1={62} x2={x} y2={150} stroke={liveM ? "rgba(226,85,61,.35)" : "rgba(154,154,168,.18)"} strokeWidth={1} strokeDasharray="2 3" />
                  <rect x={x-30} y={liveM?66:80} width={60} height={liveM?34:26} rx={5}
                    fill={liveM?"url(#liveG)":"#1A1A22"} stroke={liveM?"#E2553D":"#34343E"} strokeWidth={1.5} opacity={liveM?1:.55} />
                  <text x={x} y={liveM?88:97} textAnchor="middle" fill={liveM?"#16161C":"#9A9AA8"}
                    fontSize={12} fontWeight={700} fontFamily={T.fontMono}>{m.label}</text>
                  <text x={x} y={54} textAnchor="middle" fill={liveM?"#5FC98A":"#9A9AA8"}
                    fontSize={10} fontFamily={T.fontMono}>{liveM?"LIVE":"expired"}</text>
                </g>
              );
            })}
            <line x1={nowX} y1={36} x2={nowX} y2={158} stroke="#F0936A" strokeWidth={3} />
            <polygon points={`${nowX-9},36 ${nowX+9},36 ${nowX},48`} fill="#F0936A" />
            <text x={Math.min(W-44,Math.max(44,nowX))} y={28} textAnchor="middle"
              fill="#F0936A" fontSize={13} fontWeight={700} fontFamily={T.fontMono}>NOW {now}s</text>
          </svg>
        </Terminal>

        <div style={{ display: "flex", gap: "16px", alignItems: "flex-end", flexWrap: "wrap" }}>
          <div style={{ flex: "1 1 320px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
              <span style={{ fontFamily: T.fontMono, fontSize: "11px", letterSpacing: ".1em",
                textTransform: "uppercase", color: T.inkFaint }}>drag the clock — NOW</span>
              <span style={{ fontFamily: T.fontMono, fontSize: "15px", fontWeight: 700, color: T.coral }}>{now}s</span>
            </div>
            <input type="range" min={0} max={120} value={now} onChange={e => setNow(+e.target.value)}
              style={{ width: "100%", accentColor: T.coral, cursor: "pointer" }} />
          </div>
          <Button size="sm" onClick={addMember}>+ Add reservation</Button>
          <Button size="sm" variant="secondary" onClick={reset}>Reset</Button>
        </div>

        <Table<{ label: string; score: string; live: boolean }>
          columns={[
            { key: "label", label: "Member" },
            { key: "score", label: "Score (expiry)", align: "center",
              render: (v, row) => <span style={{ color: row.live ? T.coral : T.inkFaint }}>{String(v)}</span> },
            { key: "live", label: "State", align: "right",
              render: v => <Tag tone={v ? "green" : "neutral"}>{v ? "● live" : "○ expired"}</Tag> },
          ]}
          rows={sorted.map(m => ({ label: m.label, score: m.score + "s", live: m.score >= now }))}
        />
      </div>
    </DemoWrap>
  );
}

/* ─── DEMO 4 — LIFECYCLE ─────────────────────────────────────────── */

type LifeState = {
  remaining: number;
  members: { label: string; score: number }[];
  hash: Record<string, number>;
  log: string[];
  pulse: "hold" | "stock" | "";
};
const LIFE_NOW = 50;

function Demo4Lifecycle() {
  const [life, setLife] = useState<LifeState>({
    remaining: 10, members: [], hash: {}, log: ["— booth idle · 10 in stock —"], pulse: "",
  });

  const reserve = () => setLife(l => {
    if (Object.keys(l.hash).length)
      return { ...l, log: ["✗ user42 already holds — redeem or release first", ...l.log].slice(0,7), pulse: "" };
    if (l.remaining < 2)
      return { ...l, log: [`✗ SOLD OUT — only ${l.remaining} left`, ...l.log].slice(0,7), pulse: "" };
    return { ...l, members: [{ label:"user42:1", score:LIFE_NOW+30 }, { label:"user42:2", score:LIFE_NOW+30 }],
      hash: { user42: 2 }, pulse: "hold",
      log: [`TryReserve · ZADD 2 holds (score ${LIFE_NOW+30}) · HSET receipt · remaining ${l.remaining} (unchanged)`, ...l.log].slice(0,7) };
  });
  const redeem = () => setLife(l => {
    if (!Object.keys(l.hash).length)
      return { ...l, log: ["✗ nothing to redeem — reserve first", ...l.log].slice(0,7) };
    const n = l.hash.user42;
    return { ...l, remaining: l.remaining - n, members: [], hash: {}, pulse: "stock",
      log: [`Redeem · DECRBY remaining ${n} → ${l.remaining - n} · ZREM ${n} · DEL receipt`, ...l.log].slice(0,7) };
  });
  const release = () => setLife(l => {
    if (!Object.keys(l.hash).length)
      return { ...l, log: ["✗ nothing to release — reserve first", ...l.log].slice(0,7) };
    return { ...l, members: [], hash: {}, pulse: "hold",
      log: [`Release · ZREM 2 · DEL receipt · remaining ${l.remaining} (unchanged)`, ...l.log].slice(0,7) };
  });
  const reset = () => setLife({ remaining:10, members:[], hash:{}, log:["— booth idle · 10 in stock —"], pulse:"" });

  const [running, setRunning] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const run = () => {
    if (running) return;
    timers.current.forEach(clearTimeout);
    setRunning(true);
    setLife({ remaining: 10, members: [], hash: {}, log: ["— booth idle · 10 in stock —"], pulse: "" });
    timers.current = [
      setTimeout(reserve, 700),
      setTimeout(redeem, 1900),
      setTimeout(() => setRunning(false), 2500),
    ];
  };

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  function KeyCard({ title, accent, pulse, children }: {
    title: string; accent: string; pulse: boolean; children: React.ReactNode;
  }) {
    return (
      <div style={{ background: T.paperCard, border: `1px solid ${T.line}`,
        borderTop: `3px solid ${accent}`, borderRadius: T.radiusLg,
        padding: "16px", minHeight: "158px",
        boxShadow: pulse ? `0 0 0 2px ${accent}` : T.shadowCard,
        transition: "box-shadow .3s" }}>
        <div style={{ fontFamily: T.fontMono, fontSize: "11px", letterSpacing: ".08em",
          textTransform: "uppercase", color: T.inkFaint, marginBottom: "10px" }}>{title}</div>
        {children}
      </div>
    );
  }

  return (
    <DemoWrap>
      <NarrowWrap>
        <EyeBrow>04 · Reserve → Redeem → Release</EyeBrow>
        <SectionTitle>Three dials, three operations</SectionTitle>
        <SectionLead>
          A reservation touches three things: the <strong style={{ color: T.ink }}>remaining counter</strong>,
          the <strong style={{ color: T.ink }}>sorted set of holds</strong>, and the buyer&rsquo;s own{" "}
          <strong style={{ color: T.ink }}>receipt</strong>. Reserve adds a hold without spending stock.
          Redeem finalises the sale. Release just hands the hold back.
        </SectionLead>
        <div style={{ marginBottom: "22px" }}>
          <Callout kind="note">
            <strong>How the three keys cooperate.</strong> <strong>Reserve never touches the stock counter</strong> — it
            only parks a hold. Stock is spent only at <strong>Redeem</strong>, when the sale is final.{" "}
            <strong>Release</strong> removes the hold and receipt, leaving stock untouched for the next buyer.
          </Callout>
        </div>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "20px" }}>
          <Button onClick={run} disabled={running}>▶ Run</Button>
          <Button variant="secondary" onClick={reserve}>Reserve 2</Button>
          <Button variant="ghost" onClick={redeem} style={{ color: T.green, background: "transparent" }}>Redeem (Pay)</Button>
          <Button variant="secondary" onClick={release}>Release (Cancel)</Button>
          <Button variant="ghost" onClick={reset}>Reset</Button>
        </div>
      </NarrowWrap>

      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(210px,1fr))", gap: "14px" }}>
          <KeyCard title="rsrv:item:remaining" accent={T.green} pulse={life.pulse === "stock"}>
            <div style={{ display: "flex", justifyContent: "center", paddingTop: "14px" }}>
              <span style={{ fontFamily: T.fontMono, fontWeight: 700, fontSize: "42px",
                color: T.green, lineHeight: 1 }}>{life.remaining}</span>
            </div>
          </KeyCard>
          <KeyCard title="rsrv:item:list (zset)" accent={T.coral} pulse={life.pulse === "hold"}>
            {life.members.length > 0 ? life.members.map((m, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between",
                fontFamily: T.fontMono, fontSize: "13px", color: T.coral,
                background: T.coralTint, borderRadius: T.radiusXs, padding: "8px 11px", marginBottom: "6px" }}>
                <span>{m.label}</span><span>↦ {m.score}</span>
              </div>
            )) : (
              <div style={{ fontFamily: T.fontMono, fontSize: "13px", color: T.inkFaint,
                paddingTop: "18px", textAlign: "center" }}>∅ empty set</div>
            )}
          </KeyCard>
          <KeyCard title="rsrv:user42 (hash)" accent={T.violet} pulse={false}>
            {Object.keys(life.hash).length > 0 ? (
              <div>
                {Object.entries(life.hash).map(([k, v]) => (
                  <div key={k} style={{ display: "flex", justifyContent: "space-between",
                    fontFamily: T.fontMono, fontSize: "13px", color: T.violet,
                    background: T.violetTint, borderRadius: T.radiusXs, padding: "8px 11px" }}>
                    <span>{k}</span><span>→ {v} held</span>
                  </div>
                ))}
                <div style={{ fontFamily: T.fontMono, fontSize: "11px", color: T.inkFaint,
                  marginTop: "8px", textAlign: "center" }}>TTL auto-expires the receipt</div>
              </div>
            ) : (
              <div style={{ fontFamily: T.fontMono, fontSize: "13px", color: T.inkFaint,
                paddingTop: "18px", textAlign: "center" }}>∅ no receipt</div>
            )}
          </KeyCard>
        </div>
        <Terminal title="redis-cli">
          {life.log.map((line, i) => (
            <div key={i} style={{ fontFamily: T.fontMono, fontSize: "12.5px", lineHeight: 1.7,
              color: i === 0 ? (line[0] === "✗" ? "#F0936A" : "#5FC98A") : T.codeMut,
              opacity: i === 0 ? 1 : Math.max(0.35, 0.7 - i * 0.05) }}>
              {(i === 0 ? "▸ " : "  ") + line}
            </div>
          ))}
        </Terminal>
      </div>
    </DemoWrap>
  );
}

/* ─── DEMO 5 — THRESHOLD ─────────────────────────────────────────── */

function Demo5Threshold() {
  const [remaining, setRemaining] = useState(100);
  const [live, setLive] = useState(72);
  const [threshold, setThreshold] = useState(15);

  const cap = remaining + threshold;
  const avail = remaining - live + threshold;
  const f = Math.min(1, live / cap);
  const fReal = remaining / cap;
  const inBuffer = live > remaining;
  const full = live >= cap;
  const zone = full ? "rejecting" : inBuffer ? "overselling into buffer" : "normal sale";
  const zoneTone = full ? "coral" : inBuffer ? "amber" : "green";
  const zoneCol = full ? "#C5462F" : inBuffer ? "#E0A23A" : "#2FA35F";

  const cx = 160, cy = 160, r = 120;
  function arcPoint(fr: number): [number, number] {
    const a = (180 - fr * 180) * Math.PI / 180;
    return [cx + r * Math.cos(a), cy - r * Math.sin(a)];
  }
  function arcPath(f0: number, f1: number): string {
    const [x0,y0] = arcPoint(f0), [x1,y1] = arcPoint(f1);
    return `M ${x0} ${y0} A ${r} ${r} 0 0 1 ${x1} ${y1}`;
  }
  const [nx, ny] = arcPoint(Math.min(1, f));

  function SliderRow({ label, val, min, max, onChange, color }: {
    label: string; val: number; min: number; max: number; onChange: (v: number) => void; color?: string;
  }) {
    return (
      <div style={{ marginBottom: "14px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
          <span style={{ fontFamily: T.fontMono, fontSize: "11px", letterSpacing: ".1em",
            textTransform: "uppercase", color: T.inkFaint }}>{label}</span>
          <span style={{ fontFamily: T.fontMono, fontSize: "15px", fontWeight: 700, color: color ?? T.coral }}>{val}</span>
        </div>
        <input type="range" min={min} max={max} value={val}
          onChange={e => onChange(+e.target.value)}
          style={{ width: "100%", accentColor: color ?? T.coral, cursor: "pointer" }} />
      </div>
    );
  }

  return (
    <DemoWrap>
      <NarrowWrap>
        <EyeBrow>05 · The Oversell Buffer</EyeBrow>
        <SectionTitle>Deliberate overselling, on a dial</SectionTitle>
        <SectionLead>
          Sometimes you <em>want</em> to oversell — airlines do it. The{" "}
          <strong style={{ color: T.ink }}>threshold</strong> is a buffer added on top of real
          stock: admit holds until{" "}
          <code style={{ fontFamily: T.fontMono, background: T.paperSunk, color: T.coralPress,
            padding: "2px 6px", borderRadius: T.radiusXs }}>remaining − live + threshold</code>{" "}
          runs out. Turn the dials.
        </SectionLead>
        <div style={{ marginBottom: "22px" }}>
          <Callout kind="warn">
            <strong>Why oversell on purpose?</strong> Because some buyers always vanish before paying. Selling a few
            extra holds — knowing a slice will lapse — keeps you from leaving money on the table. Set the buffer to
            zero and you&rsquo;re back to strict, never-oversell selling.
          </Callout>
        </div>
      </NarrowWrap>

      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "16px", alignItems: "center" }}>
          <Card style={{ padding: "16px" }}>
            <svg viewBox="0 0 320 200" style={{ width: "100%", maxWidth: "320px", display: "block", margin: "0 auto" }}>
              <path d={arcPath(0,1)} stroke={T.paperSunk} strokeWidth={20} fill="none" strokeLinecap="round" />
              <path d={arcPath(0,fReal)} stroke={T.green} strokeWidth={20} fill="none" strokeLinecap="round" />
              <path d={arcPath(fReal,1)} stroke={T.amber} strokeWidth={20} fill="none" strokeLinecap="round" opacity={0.55} />
              <line x1={cx} y1={cy} x2={nx} y2={ny} stroke={zoneCol} strokeWidth={4} strokeLinecap="round" />
              <circle cx={cx} cy={cy} r={8} fill={zoneCol} />
              <text x={cx} y={cy-28} textAnchor="middle" fill={zoneCol}
                fontFamily={T.fontMono} fontWeight={700} fontSize={36}>{live}</text>
              <text x={cx} y={cy-8} textAnchor="middle" fill={T.inkFaint}
                fontFamily={T.fontMono} fontSize={11} letterSpacing=".1em">LIVE HOLDS</text>
              <text x={arcPoint(0)[0]-4} y={arcPoint(0)[1]} textAnchor="middle" fill={T.inkFaint} fontFamily={T.fontMono} fontSize={11}>0</text>
              <text x={arcPoint(fReal)[0]} y={arcPoint(fReal)[1]-4} textAnchor="middle" fill={T.green} fontFamily={T.fontMono} fontSize={11}>{remaining}</text>
              <text x={arcPoint(1)[0]+6} y={arcPoint(1)[1]} textAnchor="middle" fill={T.amber} fontFamily={T.fontMono} fontSize={11}>{cap}</text>
            </svg>
          </Card>
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "12px", marginBottom: "20px" }}>
              <MetricTile label="real stock" value={remaining} />
              <MetricTile label="buffer" value={threshold} color={T.amber} />
              <MetricTile label="admissible" value={avail > 0 ? avail : 0} color={zoneCol} />
            </div>
            <SliderRow label="live reservations" val={live} min={0} max={130} onChange={setLive} color={zoneCol} />
            <SliderRow label="threshold (oversell buffer)" val={threshold} min={0} max={50} onChange={setThreshold} color={T.amber} />
          </div>
        </div>
        <div style={{ display: "flex", gap: "14px", alignItems: "center", flexWrap: "wrap" }}>
          <div style={{ flex: "1 1 320px" }}>
            <CodeBlock lang="CALC" langColor={T.violet}
              code={`remaining − live + threshold = ${remaining} − ${live} + ${threshold} = ${avail}`} />
          </div>
          <Tag tone={zoneTone}>{zone}</Tag>
        </div>
      </div>
    </DemoWrap>
  );
}

/* ─── DEMO 6 — STORM ─────────────────────────────────────────────── */

function Demo6Storm() {
  const [buyers, setBuyers] = useState(300);
  const [capacity, setCapacity] = useState(100);
  const [fired, setFired] = useState(false);
  const [prog, setProg] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const fire = () => {
    if (timer.current) clearInterval(timer.current);
    setFired(true); setProg(0);
    timer.current = setInterval(() => {
      setProg(p => { if (p >= 1) { clearInterval(timer.current!); return 1; } return Math.min(1, p + 0.05); });
    }, 32);
  };
  useEffect(() => () => { if (timer.current) clearInterval(timer.current); }, []);

  function Board({ isNaive }: { isNaive: boolean }) {
    const sold = isNaive ? buyers : Math.min(buyers, capacity);
    const over = isNaive ? Math.max(0, buyers - capacity) : 0;
    const rej  = isNaive ? 0 : Math.max(0, buyers - capacity);
    const p = fired ? prog : 0;
    const aSold = Math.round(sold * p), aOver = Math.round(over * p), aRej = Math.round(rej * p);
    const done = fired && p >= 1;
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        <div>
          <div style={{ marginBottom: "6px" }}>
            <Tag tone={isNaive ? "coral" : "green"}>{isNaive ? "naïve counter" : "atomic rsrv engine"}</Tag>
          </div>
          <div style={{ fontFamily: T.fontDisplay, fontWeight: 600, fontSize: "18px",
            color: isNaive ? T.coral : T.green }}>
            {isNaive ? 'everyone "wins"' : "holds exactly"}
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "12px" }}>
          <MetricTile label="sold" value={aSold} color={T.green} />
          <MetricTile label="oversold" value={aOver} color={T.coral} />
          <MetricTile label="turned away" value={aRej} color={T.inkFaint} />
        </div>
        {done && (
          <div style={{ animation: isNaive && aOver > 0 ? "rsrvShake .5s ease" : "none" }}>
            <Tag tone={isNaive && aOver > 0 ? "coral" : "green"}>
              {isNaive ? (aOver > 0 ? `✕ OVERSOLD by ${aOver}` : "✓ within stock") : "✓ OVERSELL = 0"}
            </Tag>
          </div>
        )}
      </div>
    );
  }

  function SliderRow({ label, val, min, max, onChange, color }: {
    label: string; val: number; min: number; max: number; onChange: (v: number) => void; color?: string;
  }) {
    return (
      <div style={{ flex: "1 1 220px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
          <span style={{ fontFamily: T.fontMono, fontSize: "11px", letterSpacing: ".1em",
            textTransform: "uppercase", color: T.inkFaint }}>{label}</span>
          <span style={{ fontFamily: T.fontMono, fontSize: "15px", fontWeight: 700, color: color ?? T.coral }}>{val}</span>
        </div>
        <input type="range" min={min} max={max} value={val}
          onChange={e => { onChange(+e.target.value); setFired(false); setProg(0); }}
          style={{ width: "100%", accentColor: color ?? T.coral, cursor: "pointer" }} />
      </div>
    );
  }

  return (
    <DemoWrap>
      <NarrowWrap>
        <EyeBrow>06 · The Flash-Sale Storm</EyeBrow>
        <SectionTitle>Now turn the crowd up to a thousand</SectionTitle>
        <SectionLead>
          Set the stock, set the crowd, and unleash them all at once. The naïve counter buckles —
          every buyer thinks they won. The atomic engine holds the line at exactly the stock you set,
          oversell pinned to zero, the rest cleanly turned away.
        </SectionLead>
        <div style={{ marginBottom: "22px" }}>
          <Callout kind="note">
            <strong>Why volume can&rsquo;t break it.</strong> Redis processes one command at a time, in a single line.
            A thousand buyers don&rsquo;t actually run simultaneously inside it — they queue, and each reservation
            script finishes completely before the next one begins. The crowd can be any size; the math always adds up.
          </Callout>
        </div>
      </NarrowWrap>

      <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
        <Card style={{ padding: "18px" }}>
          <div style={{ display: "flex", gap: "20px", alignItems: "flex-end", flexWrap: "wrap" }}>
            <SliderRow label="crowd size (buyers)" val={buyers} min={1} max={1000} onChange={setBuyers} color={T.coral} />
            <SliderRow label="stock (capacity)" val={capacity} min={10} max={500} onChange={setCapacity} color={T.green} />
            <Button onClick={fire}>▶ Unleash the crowd</Button>
          </div>
        </Card>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: "24px" }}>
          <Board isNaive />
          <Board isNaive={false} />
        </div>
      </div>
    </DemoWrap>
  );
}

/* ─── PAGE ───────────────────────────────────────────────────────── */

export default function ReservationEnginePage() {
  return (
    <div style={{ background: T.paper, color: T.ink, fontFamily: T.fontBody, paddingBottom: "96px" }}>

      <div style={{ maxWidth: "1040px", margin: "0 auto", padding: "32px 24px 0" }}>
        <Link href="/blog" style={{ fontFamily: T.fontMono, fontSize: "12px", letterSpacing: ".08em",
          textTransform: "uppercase", color: T.inkFaint, textDecoration: "none" }}
          className="hover:text-[var(--coral)] transition-colors">
          ← Blog
        </Link>
      </div>

      {/* Hero */}
      <header style={{ maxWidth: "1040px", margin: "0 auto", padding: "72px 24px 28px", textAlign: "center" }}
        className="fade-up">
        <div style={{ fontFamily: T.fontMono, fontSize: "12px", letterSpacing: ".16em",
          textTransform: "uppercase", color: T.coral, marginBottom: "22px" }}>
          Field Notes on Concurrency
        </div>
        <h1 style={{ fontFamily: T.fontDisplay, fontWeight: 700,
          fontSize: "clamp(40px,8vw,64px)", lineHeight: 1.04,
          letterSpacing: "-.025em", color: T.ink, margin: "0 0 8px" }}>
          Selling the Last Ticket<br />Without Selling It Twice
        </h1>
        <p style={{ fontFamily: T.fontBody, fontSize: "20px", lineHeight: 1.55,
          maxWidth: "680px", margin: "18px auto 0", color: T.inkMut }}>
          A flash sale is a stampede. Thousands of buyers grab for the same shelf in the same
          millisecond. Here is the machinery that hands out exactly the right number of items —
          no more, no fewer — built on a Redis sorted set and a handful of atomic scripts.
        </p>
        <div style={{ display: "flex", gap: "24px", justifyContent: "center", marginTop: "28px",
          fontFamily: T.fontMono, fontSize: "12px", letterSpacing: ".12em",
          textTransform: "uppercase", color: T.inkFaint, flexWrap: "wrap" }}>
          <span>Interactive</span><span style={{ color: T.line }}>·</span>
          <span>No code required</span><span style={{ color: T.line }}>·</span>
          <span>Built for the rush</span>
        </div>
      </header>

      {/* Intro */}
      <Reveal style={{ maxWidth: "720px", margin: "54px auto 0", padding: "0 24px" }}>
        <p style={{ fontSize: "18px", lineHeight: 1.7, margin: "0 0 18px", color: T.ink }}>
          Picture a digital ticket booth. There are <strong>100 seats</strong>. When you click{" "}
          <em>Buy</em>, the booth holds a seat while you punch in your card details, then either sells
          it to you or — if you wander off — puts it back. Simple, until ten thousand people click{" "}
          <em>Buy</em> at once.
        </p>
        <p style={{ fontSize: "18px", lineHeight: 1.7, margin: 0, color: T.ink }}>
          Two failures haunt every flash sale.{" "}
          <strong style={{ color: T.coral }}>Overselling</strong> — handing out seat 101 — means
          refunds, apologies, and angry customers.{" "}
          <strong style={{ color: T.green }}>Underselling</strong> — leaving seats empty because
          abandoned carts never let go — means lost revenue on the busiest day of the year.
        </p>
      </Reveal>

      <Reveal><Demo1Race /></Reveal>
      <Reveal><Demo2Abandon /></Reveal>

      {/* Bridge */}
      <Reveal style={{ maxWidth: "720px", margin: "104px auto 0", padding: "0 24px" }}>
        <EyeBrow>The Mechanism</EyeBrow>
        <h2 style={{ fontFamily: T.fontDisplay, fontWeight: 700,
          fontSize: "clamp(30px,6vw,44px)", margin: "0 0 14px", color: T.ink,
          lineHeight: 1.1, letterSpacing: "-.02em" }}>
          One sorted set does the work of a cleanup crew
        </h2>
        <p style={{ fontSize: "19px", lineHeight: 1.6, color: T.inkMut, margin: "0 0 22px" }}>
          Every reservation is dropped into a Redis <strong style={{ color: T.ink }}>sorted set</strong> — a
          list that keeps itself in order by a <em>score</em>. Here the score is the moment the reservation{" "}
          <em>expires</em>. That one choice means counting the live holds and forgetting the dead ones become
          the same, free operation.
        </p>
        <Callout kind="note">
          <strong>What is a sorted set?</strong> It&rsquo;s a Redis list where every entry carries a number
          called its <em>score</em>, and Redis keeps the list permanently in score order. The clever move here
          is to make the score the reservation&rsquo;s <em>expiry time</em>. The question "how many holds are
          still alive?" becomes "count everything scored later than right now" — one fast range query,
          no scanning, no cleanup.
        </Callout>
      </Reveal>

      <Reveal><Demo3Zset /></Reveal>
      <Reveal><Demo4Lifecycle /></Reveal>
      <Reveal><Demo5Threshold /></Reveal>
      <Reveal><Demo6Storm /></Reveal>

      {/* Outro */}
      <Reveal style={{ maxWidth: "720px", margin: "104px auto 0", padding: "0 24px",
        borderTop: `1px solid ${T.line}`, paddingTop: "40px" }}>
        <h2 style={{ fontFamily: T.fontDisplay, fontWeight: 600,
          fontSize: "clamp(26px,4vw,32px)", margin: "0 0 16px",
          color: T.ink, letterSpacing: "-.01em" }}>
          Why it scales
        </h2>
        <p style={{ fontSize: "18px", lineHeight: 1.7, margin: "0 0 16px", color: T.inkMut }}>
          Every operation is one round-trip to Redis and one small script. Adding or counting
          reservations costs{" "}
          <code style={{ fontFamily: T.fontMono, background: T.paperSunk, color: T.coralPress,
            padding: "2px 7px", borderRadius: T.radiusXs, fontSize: "14px" }}>O(log N)</code>,
          expiry is free, and the whole thing runs single-threaded inside Redis — so there is never
          a window between checking and reserving for two buyers to slip through.
        </p>
        <p style={{ fontSize: "18px", lineHeight: 1.7, margin: 0, color: T.inkMut }}>
          No oversell. No stranded stock. No cleanup cron. Just a sorted set, a clock, and a few
          atomic scripts — pulling the right number of tickets out of the booth, even on the busiest
          day of the year.
        </p>
        <div style={{ marginTop: "30px", fontFamily: T.fontMono, fontSize: "12px",
          letterSpacing: ".16em", textTransform: "uppercase", color: T.coral }}>
          RSRV · Reservation Engine
        </div>
      </Reveal>
    </div>
  );
}
