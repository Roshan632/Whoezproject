"use client";

import React, { useEffect, useRef, useState } from "react";
import { TrendingUp, Zap, RefreshCw, ArrowUpRight } from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const LEAD_VELOCITY_POINTS = [12, 19, 14, 28, 22, 38, 30, 47, 42, 58, 54, 72, 67, 88, 82, 104, 98, 118];

const INFLUENCE_TARGET = 24700000;   // 24.7 M impressions
const CLV_TARGET = 34.2;             // % CLV increase

// ─── Helpers ─────────────────────────────────────────────────────────────────

function formatImpressions(n: number): string {
    if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
    if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
    return String(Math.round(n));
}

// Build SVG polyline points from data array
function buildPolyline(data: number[], width: number, height: number): string {
    const maxVal = Math.max(...data);
    const padX = 12;
    const padY = 12;
    const w = width - padX * 2;
    const h = height - padY * 2;
    return data
        .map((v, i) => {
            const x = padX + (i / (data.length - 1)) * w;
            const y = padY + h - (v / maxVal) * h;
            return `${x.toFixed(1)},${y.toFixed(1)}`;
        })
        .join(" ");
}

// ─── Sub-components ──────────────────────────────────────────────────────────

/** Shared card wrapper */
const Panel = ({
    children,
    className = "",
}: {
    children: React.ReactNode;
    className?: string;
}) => (
    <div
        className={`relative rounded-2xl border border-third/[0.07] bg-white shadow-sm overflow-hidden flex flex-col ${className}`}
    >
        {children}
    </div>
);

const PanelHeader = ({
    icon,
    label,
    subtitle,
}: {
    icon: React.ReactNode;
    label: string;
    subtitle: string;
}) => (
    <div className="flex items-start justify-between px-6 pt-6 pb-4 border-b border-third/[0.06]">
        <div className="space-y-1">
            <p className="text-[9px] font-black uppercase tracking-widest text-third/40">{subtitle}</p>
            <h3 className="text-sm font-black uppercase tracking-tight text-third">{label}</h3>
        </div>
        <div className="w-8 h-8 rounded-lg bg-[#f0f4ff] flex items-center justify-center text-primary">
            {icon}
        </div>
    </div>
);

// ─── Panel 1: Lead Velocity ───────────────────────────────────────────────────

const LeadVelocityPanel = () => {
    const [dotIndex, setDotIndex] = useState(0);
    const [visiblePoints, setVisiblePoints] = useState(3);
    const svgRef = useRef<SVGSVGElement>(null);
    const [dims, setDims] = useState({ w: 400, h: 140 });

    // Measure SVG container
    useEffect(() => {
        const el = svgRef.current;
        if (!el) return;
        const ro = new ResizeObserver(() => {
            setDims({ w: el.clientWidth || 400, h: el.clientHeight || 140 });
        });
        ro.observe(el);
        setDims({ w: el.clientWidth || 400, h: el.clientHeight || 140 });
        return () => ro.disconnect();
    }, []);

    // Draw-in animation: reveal points one-by-one
    useEffect(() => {
        if (visiblePoints >= LEAD_VELOCITY_POINTS.length) return;
        const t = setTimeout(() => setVisiblePoints((p) => p + 1), 120);
        return () => clearTimeout(t);
    }, [visiblePoints]);

    // Pulsing dot travelling along the line
    useEffect(() => {
        const id = setInterval(() => {
            setDotIndex((i) => (i + 1) % LEAD_VELOCITY_POINTS.length);
        }, 500);
        return () => clearInterval(id);
    }, []);

    const slice = LEAD_VELOCITY_POINTS.slice(0, visiblePoints);
    const points = buildPolyline(slice, dims.w, dims.h);
    const maxVal = Math.max(...LEAD_VELOCITY_POINTS);
    const padX = 12;
    const padY = 12;
    const w = dims.w - padX * 2;
    const h = dims.h - padY * 2;
    const dotIdx = Math.min(dotIndex, slice.length - 1);
    const dotX = padX + (dotIdx / (LEAD_VELOCITY_POINTS.length - 1)) * w;
    const dotY = padY + h - (slice[dotIdx] / maxVal) * h;

    return (
        <Panel className="md:col-span-2">
            <PanelHeader
                icon={<TrendingUp className="w-4 h-4" />}
                label="Lead Velocity"
                subtitle="Market Research → Funnel Architecture"
            />

            <div className="px-6 py-4 flex items-baseline gap-3">
                <span className="text-3xl font-black text-third tracking-tight">
                    {visiblePoints - 1}
                </span>
                <span className="text-[10px] font-bold text-third/40 uppercase tracking-widest">
                    active leads
                </span>
                <span className="ml-auto flex items-center gap-1 text-[9px] font-black text-green-600 bg-green-500/10 px-2 py-0.5 rounded-full">
                    <TrendingUp className="w-2.5 h-2.5" />
                    +{Math.round((visiblePoints / LEAD_VELOCITY_POINTS.length) * 100)}%
                </span>
            </div>

            {/* SVG Graph */}
            <div className="relative flex-1 px-2 pb-2">
                {/* Heatmap grid overlay */}
                <div
                    className="absolute inset-0 opacity-[0.025]"
                    style={{
                        backgroundImage: `
                            repeating-linear-gradient(0deg, transparent, transparent 19px, #1a1a2e 19px, #1a1a2e 20px),
                            repeating-linear-gradient(90deg, transparent, transparent 29px, #1a1a2e 29px, #1a1a2e 30px)
                        `,
                    }}
                />
                <svg
                    ref={svgRef}
                    className="w-full"
                    style={{ height: 140 }}
                    viewBox={`0 0 ${dims.w} ${dims.h}`}
                    preserveAspectRatio="none"
                >
                    <defs>
                        <linearGradient id="lgGrowth" x1="0" x2="0" y1="0" y2="1">
                            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.18" />
                            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                        </linearGradient>
                    </defs>

                    {/* Area fill */}
                    {slice.length > 1 && (
                        <polygon
                            points={`${points} ${(padX + (slice.length - 1) / (LEAD_VELOCITY_POINTS.length - 1) * w).toFixed(1)},${dims.h} ${padX},${dims.h}`}
                            fill="url(#lgGrowth)"
                        />
                    )}

                    {/* Line */}
                    {slice.length > 1 && (
                        <polyline
                            points={points}
                            fill="none"
                            stroke="#3b82f6"
                            strokeWidth="2"
                            strokeLinejoin="round"
                            strokeLinecap="round"
                        />
                    )}

                    {/* Pulsing dot */}
                    {slice.length > 1 && (
                        <>
                            <circle cx={dotX} cy={dotY} r="6" fill="#3b82f6" opacity="0.15" />
                            <circle cx={dotX} cy={dotY} r="3.5" fill="#3b82f6" />
                        </>
                    )}
                </svg>
            </div>

            <div className="px-6 py-3 border-t border-third/[0.06] flex items-center justify-between">
                <div className="flex gap-4">
                    <span className="text-[9px] text-third/40 font-bold uppercase tracking-widest flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary inline-block" /> Market Research
                    </span>
                    <span className="text-[9px] text-third/40 font-bold uppercase tracking-widest flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary inline-block" /> Funnel Conversions
                    </span>
                </div>
                <ArrowUpRight className="w-3 h-3 text-third/20" />
            </div>
        </Panel>
    );
};

// ─── Panel 2: Influence Reach ─────────────────────────────────────────────────

const InfluenceReachPanel = () => {
    const [count, setCount] = useState(0);
    const [shimmer, setShimmer] = useState(false);

    useEffect(() => {
        const duration = 2200;
        const start = performance.now();
        let raf: number;

        const tick = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            // Ease-out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * INFLUENCE_TARGET));
            if (progress < 1) raf = requestAnimationFrame(tick);
            else {
                // Trigger periodic shimmer pulse
                setShimmer(true);
                setTimeout(() => setShimmer(false), 600);
            }
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, []);

    // Periodic shimmer to signal "live"
    useEffect(() => {
        const id = setInterval(() => {
            setShimmer(true);
            setTimeout(() => setShimmer(false), 600);
        }, 3500);
        return () => clearInterval(id);
    }, []);

    const campaigns = [
        { label: "Influencer Marketing", color: "bg-blue-500", pct: 58 },
        { label: "Social Media Management", color: "bg-indigo-400", pct: 42 },
    ];

    return (
        <Panel>
            <PanelHeader
                icon={<Zap className="w-4 h-4" />}
                label="Influence Reach"
                subtitle="Impressions — Live Campaigns"
            />

            <div className="px-6 py-5 flex-1 flex flex-col gap-5 justify-between">
                {/* Counter */}
                <div className="text-center">
                    <div
                        className={`transition-all duration-300 ${shimmer ? "text-primary scale-105" : "text-third scale-100"}`}
                    >
                        <span className="text-4xl font-black tracking-tight tabular-nums">
                            {formatImpressions(count)}
                        </span>
                    </div>
                    <p className="text-[9px] text-third/40 font-bold uppercase tracking-widest mt-1">
                        Total Impressions
                    </p>
                </div>

                {/* Breakdown bars */}
                <div className="space-y-3">
                    {campaigns.map((c) => (
                        <div key={c.label} className="space-y-1.5">
                            <div className="flex items-center justify-between">
                                <span className="text-[9px] text-third/50 font-bold uppercase tracking-widest">{c.label}</span>
                                <span className="text-[9px] text-third/70 font-black">{c.pct}%</span>
                            </div>
                            <div className="h-1.5 w-full rounded-full bg-third/[0.06] overflow-hidden">
                                <div
                                    className={`h-full rounded-full ${c.color} transition-all duration-1000`}
                                    style={{ width: `${(count / INFLUENCE_TARGET) * c.pct}%` }}
                                />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Live badge */}
                <div className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                    </span>
                    <span className="text-[9px] font-black text-primary uppercase tracking-widest">
                        2 campaigns live
                    </span>
                </div>
            </div>
        </Panel>
    );
};

// ─── Panel 3: The Retention Loop ──────────────────────────────────────────────

const RetentionLoopPanel = () => {
    const [progress, setProgress] = useState(0);
    const [spin, setSpin] = useState(false);

    // Animate gauge fill
    useEffect(() => {
        const duration = 2000;
        const start = performance.now();
        let raf: number;
        const tick = (now: number) => {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setProgress(eased * CLV_TARGET);
            if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, []);

    // Periodic spin of the loop icon
    useEffect(() => {
        const id = setInterval(() => {
            setSpin(true);
            setTimeout(() => setSpin(false), 700);
        }, 4000);
        return () => clearInterval(id);
    }, []);

    // SVG arc math
    const r = 52;
    const cx = 72;
    const cy = 72;
    const circumference = 2 * Math.PI * r;
    const maxDeg = 270; // 3/4 arc
    const startAngle = 135; // degrees
    const fillFraction = (progress / 100) * (maxDeg / 360);
    const dashLen = fillFraction * circumference;

    // Rotate so arc starts from bottom-left (135°)
    const rotation = startAngle - 90;

    const clvMetrics = [
        { label: "Email & Retention", value: "+18.4%", color: "text-primary" },
        { label: "Avg. Repeat Purchase", value: "3.2×", color: "text-primary" },
        { label: "Churn Rate Reduction", value: "−12.1%", color: "text-third" },
    ];

    return (
        <Panel>
            <PanelHeader
                icon={
                    <RefreshCw
                        className={`w-4 h-4 transition-transform duration-700 ${spin ? "rotate-180" : "rotate-0"}`}
                    />
                }
                label="Retention Loop"
                subtitle="Customer Lifetime Value"
            />

            <div className="px-6 py-5 flex-1 flex flex-col gap-5 justify-between">
                {/* Arc Gauge */}
                <div className="flex items-center justify-center">
                    <div className="relative">
                        <svg width="144" height="144" viewBox="0 0 144 144">
                            {/* Background track */}
                            <circle
                                cx={cx}
                                cy={cy}
                                r={r}
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="8"
                                strokeDasharray={`${(maxDeg / 360) * circumference} ${circumference}`}
                                strokeDashoffset="0"
                                strokeLinecap="round"
                                className="text-third/[0.07]"
                                transform={`rotate(${rotation}, ${cx}, ${cy})`}
                            />
                            {/* Fill arc */}
                            <circle
                                cx={cx}
                                cy={cy}
                                r={r}
                                fill="none"
                                stroke="#3b82f6"
                                strokeWidth="8"
                                strokeDasharray={`${dashLen} ${circumference}`}
                                strokeLinecap="round"
                                transform={`rotate(${rotation}, ${cx}, ${cy})`}
                                style={{ transition: "stroke-dasharray 0.05s linear" }}
                            />
                        </svg>
                        {/* Center label */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-2xl font-black text-third tracking-tight">
                                +{progress.toFixed(1)}%
                            </span>
                            <span className="text-[8px] text-third/40 font-bold uppercase tracking-widest">
                                CLV Lift
                            </span>
                        </div>
                    </div>
                </div>

                {/* Metrics list */}
                <div className="space-y-2.5">
                    {clvMetrics.map((m) => (
                        <div key={m.label} className="flex items-center justify-between py-1 border-b border-third/[0.05] last:border-0">
                            <span className="text-[10px] text-third/50 font-bold uppercase tracking-wide">{m.label}</span>
                            <span className={`text-[11px] font-black tabular-nums ${m.color}`}>{m.value}</span>
                        </div>
                    ))}
                </div>
            </div>
        </Panel>
    );
};

// ─── Main Component ───────────────────────────────────────────────────────────

const GrowthEngine = ({ isDarkMode }: { isDarkMode: boolean }) => {
    return (
        <section className="w-full flex flex-col">
            {/* ── Section Header ───────────────────────────────────────── */}
            <div className="border-b border-black/8 px-8 md:px-10 pt-10 pb-8 flex items-end justify-between">
                <div className="space-y-2">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-primary rounded-sm" />
                        <span className="text-[9px] text-third/40 font-black uppercase tracking-widest">
                            Live Intelligence Feed
                        </span>
                    </div>
                    <h2 className="text-3xl md:text-5xl font-black text-third tracking-tight uppercase leading-none">
                        Growth Engine
                    </h2>
                    <p className="text-xs text-third/50 font-medium max-w-sm">
                        The market is not awaited here — it is{" "}
                        <em className="not-italic font-bold text-third">forced into existence</em>.
                    </p>
                </div>
                <span className="hidden md:block text-[6rem] font-black text-third/[0.04] select-none leading-none">
                    03
                </span>
            </div>

            {/* ── Panels Grid ──────────────────────────────────────────── */}
            <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-5 flex-1">
                <LeadVelocityPanel />
                <InfluenceReachPanel />
                <RetentionLoopPanel />
            </div>

            {/* ── Footer Bar ───────────────────────────────────────────── */}
            <div className="border-t border-black/8 px-8 md:px-10 py-4 flex items-center justify-between bg-white transition-colors duration-500">
                <div className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                    </span>
                    <span className="text-[9px] text-third/40 font-bold uppercase tracking-widest">
                        All engines operational
                    </span>
                </div>
                <a
                    href="mailto:contact@whoez.com"
                    className="flex items-center gap-2 bg-primary text-white text-[10px] font-black uppercase tracking-widest px-5 py-2.5 rounded-sm hover:bg-primary/90 active:scale-95 transition-all duration-200"
                >
                    Deploy growth <ArrowUpRight className="w-3 h-3" />
                </a>
            </div>
        </section>
    );
};

export default GrowthEngine;
