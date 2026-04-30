"use client";

import React from "react";
import {
    History,
    TrendingUp
} from "lucide-react";

interface HowWeWorkCProps {
    isDarkMode: boolean;
}

const HowWeWork_C = ({ isDarkMode }: HowWeWorkCProps) => {
    return (
        <div className="flex flex-col gap-12">
            {/* ── Chapter 4: The Sovereignty Loop ──────────────────── */}
            <section className="flex flex-col gap-12 scroll-mt-24 pt-12 border-t border-third/10" id="sovereignty-loop">
                <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-4">
                        <span className="p-2 rounded-lg bg-primary/10 text-primary">
                            <History size={20} />
                        </span>
                        <h2 className="text-xl md:text-2xl font-black uppercase tracking-tighter">
                            Chapter 4: The Sovereignty Loop
                        </h2>
                    </div>
                    <p className="text-sm font-bold opacity-60 italic ml-14 uppercase tracking-widest">
                        "Why Whoez Clients Compound While Others Decay"
                    </p>
                </div>

                <div className="flex flex-col gap-16">
                    <div className="flex flex-col gap-4 max-w-4xl">
                        <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tight leading-none">
                            The infrastructure that improves <br />
                            <span className="text-primary italic">while your competitors sleep.</span>
                        </h3>
                    </div>

                    <div className="flex justify-center items-center py-10 w-full">
                        {/* Circular Animated Diagram */}
                        <div className="relative flex items-center justify-center w-full max-w-lg">
                            {/* Central Logo/Text */}
                            <div className="absolute w-24 h-24 rounded-full bg-primary/10 border-2 border-primary/20 flex flex-col items-center justify-center text-center p-4 z-10 backdrop-blur-sm">
                                <span className="text-[10px] font-black uppercase text-primary leading-none">The WHOEZ</span>
                                <span className="text-[8px] font-bold uppercase opacity-60">Engine</span>
                            </div>

                            {/* Circular Path SVG */}
                            <svg className="w-full aspect-square animate-spin-slow" viewBox="0 0 200 200">
                                <circle cx="100" cy="100" r="80" fill="none" stroke="#991C21" strokeWidth="0.5" strokeDasharray="4 4" opacity="0.2" />

                                {/* Stage Nodes */}
                                <g className="group">
                                    <circle cx="100" cy="20" r="6" fill="#991C21" />
                                    <circle cx="100" cy="20" r="12" fill="#991C21" opacity="0.1" className="animate-pulse" />
                                </g>
                                <g className="group">
                                    <circle cx="180" cy="100" r="6" fill="#991C21" />
                                    <circle cx="180" cy="100" r="12" fill="#991C21" opacity="0.1" className="animate-pulse" />
                                </g>
                                <g className="group">
                                    <circle cx="100" cy="180" r="6" fill="#991C21" />
                                    <circle cx="100" cy="180" r="12" fill="#991C21" opacity="0.1" className="animate-pulse" />
                                </g>
                                <g className="group">
                                    <circle cx="20" cy="100" r="6" fill="#991C21" />
                                    <circle cx="20" cy="100" r="12" fill="#991C21" opacity="0.1" className="animate-pulse" />
                                </g>
                            </svg>

                            {/* Floating Labels (Stationary) */}
                            <div className="absolute inset-0 flex items-center justify-center text-center">
                                <div className="absolute top-0 flex flex-col items-center">
                                    <span className="text-[10px] font-black uppercase text-primary bg-background px-2">1. Data Capture</span>
                                    <span className="text-[8px] font-bold opacity-40 uppercase">Behavioral Measurement</span>
                                </div>
                                <div className="absolute right-0 flex flex-col items-end text-right">
                                    <span className="text-[10px] font-black uppercase text-primary bg-background px-2">2. Intelligence</span>
                                    <span className="text-[8px] font-bold opacity-40 uppercase">Extraction of Truth</span>
                                </div>
                                <div className="absolute bottom-0 flex flex-col items-center">
                                    <span className="text-[10px] font-black uppercase text-primary bg-background px-2">3. Deployment</span>
                                    <span className="text-[8px] font-bold opacity-40 uppercase">Rapid Optimization</span>
                                </div>
                                <div className="absolute left-0 flex flex-col items-start text-left">
                                    <span className="text-[10px] font-black uppercase text-primary bg-background px-2">4. Compounding</span>
                                    <span className="text-[8px] font-bold opacity-40 uppercase">Sovereignty Growth</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* — WHOEZ DIFFERENCE #2 — */}
                    <div className="flex items-start gap-4 p-6 rounded-2xl border-l-4 border-primary bg-primary/[0.04]">
                        <span className="text-primary shrink-0 mt-0.5">⚡</span>
                        <div className="flex flex-col gap-1">
                            <span className="text-[9px] font-black uppercase tracking-[0.2em] text-primary">Whoez Difference #2</span>
                            <p className="text-sm font-bold leading-relaxed">
                                <strong>Other agencies hand off. We never leave.</strong> Phase 6 (Sovereignty Loop) has no end date. We&apos;re your infrastructure team for as long as you&apos;re building.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HowWeWork_C;
