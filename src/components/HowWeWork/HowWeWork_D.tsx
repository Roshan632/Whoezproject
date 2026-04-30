"use client";

import React from "react";
import Link from "next/link";
import {
    TrendingUp,
    MessageSquare,
    BarChart3,
    Calendar,
    Shield,
    Zap,
    AlertTriangle,
    CheckCircle2,
    ArrowRight,
    Activity
} from "lucide-react";

interface HowWeWorkDProps {
    isDarkMode: boolean;
}

const sovereigntyTimeline = [
    {
        period: "Month 1–3",
        label: "Deployment",
        score: "65–75",
        color: "text-orange-400",
        bg: "bg-orange-400/10 border-orange-400/20",
        dot: "bg-orange-400",
        points: [
            "Infrastructure deployed",
            "Baseline metrics established",
            "Systems operational",
        ],
    },
    {
        period: "Month 4–6",
        label: "First Optimization Cycle",
        score: "75–82",
        color: "text-primary",
        bg: "bg-yellow-400/10 border-yellow-400/20",
        dot: "bg-yellow-400",
        points: [
            "Data collected from real users",
            "First A/B tests run and concluded",
            "Conversion funnel optimized (first wins)",
            "CAC begins dropping",
        ],
    },
    {
        period: "Month 7–12",
        label: "First Compounding",
        score: "82–88",
        color: "text-primary",
        bg: "bg-blue-400/10 border-blue-400/20",
        dot: "bg-blue-400",
        points: [
            "Lower CAC → more users → more data → better optimization",
            "Technical infrastructure handles 3× load without incident",
            "Legal moats prevent 2 potential threats",
            "Growth systems generate organic referrals",
        ],
    },
    {
        period: "Month 13–24",
        label: "Accelerating Dominance",
        score: "88–94",
        color: "text-primary",
        bg: "bg-primary/10 border-primary/20",
        dot: "bg-primary",
        points: [
            "Compounding metrics pull away from competitors",
            "CAC 60% below industry average",
            "Technical debt <15% while competitors rebuild",
            "New features ship weekly vs. competitors' quarterly",
        ],
    },
    {
        period: "Month 25+",
        label: "Structural Moat",
        score: "94–100",
        color: "text-green-400",
        bg: "bg-green-400/10 border-green-400/20",
        dot: "bg-green-400",
        points: [
            "Infrastructure advantage becomes competitively uncatchable",
            "Switching costs deter departures",
            "Market position becomes self-reinforcing",
        ],
    },
];

const severityLevels = [
    {
        level: 1,
        label: "Critical",
        desc: "System Down / Security Breach / Legal Crisis",
        color: "border-red-500/30 bg-red-500/5",
        badge: "bg-red-500 text-white",
        items: [
            "Response: <1 hour (24/7/365)",
            "Resolution target: <4 hours",
            "Slack updates every 30 minutes",
            "Root cause analysis within 24 hours",
            "SLA breach → 30% retainer discount",
        ],
    },
    {
        level: 2,
        label: "Major",
        desc: "Feature Broken / Performance Degraded / Compliance Gap",
        color: "border-orange-500/30 bg-orange-500/5",
        badge: "bg-orange-500 text-white",
        items: [
            "Response: <4 hours (business hours)",
            "Resolution target: <24 hours",
            "Status updates every 4 hours",
            "Fix documentation + prevention plan",
        ],
    },
    {
        level: 3,
        label: "Minor",
        desc: "UI Bug / Non-Critical Feature / Performance Optimization",
        color: "border-blue-500/30 bg-blue-500/5",
        badge: "bg-blue-500 text-white",
        items: [
            "Response: <24 hours",
            "Resolution: Next weekly sprint",
            "Sprint board visible in real-time",
        ],
    },
];

const HowWeWork_D = ({ isDarkMode }: HowWeWorkDProps) => {
    return (
        <div className="flex flex-col gap-32">
            {/* ── Sovereignty Loop In Practice ─────────────────────── */}
            <section className="flex flex-col gap-12 scroll-mt-24 pt-12 border-t border-third/10" id="loop-in-practice">
                <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-4">
                        <span className="p-2 rounded-lg bg-primary/10 text-primary">
                            <TrendingUp size={20} />
                        </span>
                        <h2 className="text-xl md:text-2xl font-black uppercase tracking-tighter">
                            The Sovereignty Loop in Practice
                        </h2>
                    </div>
                    <p className="text-sm font-bold opacity-60 italic ml-14 uppercase tracking-widest">
                        "Month-By-Month: What Actually Happens to Your Business"
                    </p>
                </div>

                {/* Timeline */}
                <div className="relative flex flex-col gap-0">
                    {/* Vertical line */}
                    <div className="absolute left-[26px] top-6 bottom-6 w-[2px] bg-primary/10 hidden md:block" />

                    {sovereigntyTimeline.map((phase, i) => (
                        <div key={i} className="relative flex flex-col md:flex-row gap-6 pb-12 last:pb-0 group">
                            {/* Dot */}
                            <div className={`hidden md:flex w-[54px] shrink-0 justify-center pt-1`}>
                                <div className={`w-4 h-4 rounded-full border-2 ${phase.dot} border-white/20 shadow-lg z-10`} />
                            </div>

                            <div className={`flex-1 p-8 rounded-3xl border ${phase.bg} flex flex-col gap-6 transition-all duration-300 hover:scale-[1.01]`}>
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                                    <div className="flex flex-col gap-1">
                                        <span className={`text-[10px] font-black uppercase tracking-[0.2em] ${phase.color}`}>{phase.period}</span>
                                        <h4 className="text-lg font-black uppercase leading-tight">{phase.label}</h4>
                                    </div>
                                    <div className="flex items-center gap-2 shrink-0">
                                        <span className={`text-[10px] font-black uppercase opacity-60`}>Sovereignty Score:</span>
                                        <span className={`text-2xl font-black italic ${phase.color}`}>{phase.score}</span>
                                    </div>
                                </div>

                                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                    {phase.points.map((p, j) => (
                                        <li key={j} className="flex items-start gap-2 text-[11px] font-bold opacity-70">
                                            <CheckCircle2 size={12} className={`shrink-0 mt-0.5 ${phase.color}`} />
                                            {p}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── Chapter 5: What You Experience ───────────────────── */}
            <section className="flex flex-col gap-12 scroll-mt-24 pt-12 border-t border-third/10" id="your-experience">
                <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-4">
                        <span className="p-2 rounded-lg bg-primary/10 text-primary">
                            <Activity size={20} />
                        </span>
                        <h2 className="text-xl md:text-2xl font-black uppercase tracking-tighter">
                            Chapter 5: What You Actually Experience
                        </h2>
                    </div>
                    <p className="text-sm font-bold opacity-60 italic ml-14 uppercase tracking-widest">
                        "Day-by-Day, Week-by-Week, What Working with Whoez Feels Like"
                    </p>
                </div>

                <div className="flex flex-col gap-4 max-w-4xl">
                    <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tight leading-none">
                        No surprises. No excuses. <br />
                        <span className="text-primary italic">No disappearing acts.</span>
                    </h3>
                    <p className="text-sm font-semibold opacity-60">
                        This is what working with an infrastructure team — not an agency — actually feels like.
                    </p>
                </div>

                <div className="flex flex-col gap-16">
                    {/* === YOUR COMMUNICATION EXPERIENCE === */}
                    <div className="flex flex-col gap-8">
                        <div className="flex items-center gap-3">
                            <MessageSquare size={16} className="text-primary" />
                            <h4 className="text-sm font-black uppercase tracking-widest">Your Communication Experience</h4>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Real-Time */}
                            <div className={`p-8 rounded-3xl border flex flex-col gap-6 ${isDarkMode ? "bg-white/[0.02] border-white/10" : "bg-black/[0.02] border-black/10"}`}>
                                <div className="flex flex-col gap-1">
                                    <span className="text-[10px] font-black uppercase text-primary tracking-widest">Real-Time (Always Available)</span>
                                    <h5 className="text-base font-black uppercase">Dedicated Workspace</h5>
                                    <p className="text-xs font-bold opacity-50 italic">Your project, your team, your channel.</p>
                                </div>
                                <ul className="flex flex-col gap-3 text-[11px] font-bold opacity-70">
                                    <li className="flex items-start gap-2"><ArrowRight size={10} className="text-primary mt-0.5 shrink-0" />Direct messages to your lead architect (not an account manager)</li>
                                    <li className="flex items-start gap-2"><ArrowRight size={10} className="text-primary mt-0.5 shrink-0" />Shared channels for legal, technical, and growth questions</li>
                                    <li className="flex items-start gap-2"><ArrowRight size={10} className="text-primary mt-0.5 shrink-0" />Response time: &lt;4 hours (business hours)</li>
                                    <li className="flex items-start gap-2"><Zap size={10} className="text-primary mt-0.5 shrink-0" />Critical issues: &lt;1 hour, 24/7</li>
                                </ul>
                                <div className={`p-4 rounded-xl text-[10px] font-bold leading-relaxed border border-primary/10 bg-primary/[0.03]`}>
                                    <span className="text-primary uppercase">What This IS:</span> Your infrastructure team, available when you need them.<br />
                                    <span className="opacity-50 uppercase">What This is NOT:</span> A ticket system, a 48-hour email SLA, or a project manager who "escalates."
                                </div>
                            </div>

                            {/* Weekly */}
                            <div className={`p-8 rounded-3xl border flex flex-col gap-6 ${isDarkMode ? "bg-white/[0.02] border-white/10" : "bg-black/[0.02] border-black/10"}`}>
                                <div className="flex flex-col gap-1">
                                    <span className="text-[10px] font-black uppercase text-primary tracking-widest">Weekly (Every Monday Morning)</span>
                                    <h5 className="text-base font-black uppercase">Automated Sovereignty Report</h5>
                                    <p className="text-xs font-bold opacity-50 italic">1 page. Numbers only.</p>
                                </div>
                                <div className="flex flex-col gap-4">
                                    <div className="flex flex-col gap-2">
                                        <span className="text-[9px] font-black uppercase tracking-widest opacity-40">Control Metrics</span>
                                        <ul className="flex flex-col gap-1.5 text-[11px] font-bold opacity-70">
                                            <li className="flex items-center gap-2"><Shield size={10} className="text-primary" />Technical debt % (target: &lt;15%)</li>
                                            <li className="flex items-center gap-2"><Shield size={10} className="text-primary" />Security score (target: A+)</li>
                                            <li className="flex items-center gap-2"><Shield size={10} className="text-primary" />System uptime (target: 99.5%+)</li>
                                        </ul>
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <span className="text-[9px] font-black uppercase tracking-widest opacity-40">Expansion & Reach Metrics</span>
                                        <ul className="flex flex-col gap-1.5 text-[11px] font-bold opacity-70">
                                            <li className="flex items-center gap-2"><TrendingUp size={10} className="text-primary" />Weekly active users (trend)</li>
                                            <li className="flex items-center gap-2"><TrendingUp size={10} className="text-primary" />Customer acquisition cost (trend)</li>
                                            <li className="flex items-center gap-2"><TrendingUp size={10} className="text-primary" />Conversion rate by channel</li>
                                        </ul>
                                    </div>
                                </div>
                                <p className="text-[10px] font-black uppercase tracking-widest opacity-40">No fluff. No narrative. Just the numbers that determine your survival.</p>
                            </div>

                            {/* Monthly */}
                            <div className={`p-8 rounded-3xl border flex flex-col gap-6 ${isDarkMode ? "bg-white/[0.02] border-white/10" : "bg-black/[0.02] border-black/10"}`}>
                                <div className="flex flex-col gap-1">
                                    <span className="text-[10px] font-black uppercase text-primary tracking-widest">Monthly (Last Friday)</span>
                                    <h5 className="text-base font-black uppercase">60-Minute Performance Review</h5>
                                    <p className="text-xs font-bold opacity-50 italic">Video call, recorded and sent to you.</p>
                                </div>
                                <ul className="flex flex-col gap-2.5 text-[11px] font-bold opacity-70">
                                    <li className="flex items-start gap-2"><span className="text-primary shrink-0">10m</span> Sovereignty Score Update — Did we improve? If not, why not?</li>
                                    <li className="flex items-start gap-2"><span className="text-primary shrink-0">15m</span> Control Review — Technical and legal health</li>
                                    <li className="flex items-start gap-2"><span className="text-primary shrink-0">15m</span> Growth Review — Expansion and reach efficiency</li>
                                    <li className="flex items-start gap-2"><span className="text-primary shrink-0">10m</span> Optimization Wins — What moved the needle?</li>
                                    <li className="flex items-start gap-2"><span className="text-primary shrink-0">10m</span> Next Month Priorities</li>
                                </ul>
                                <p className="text-[10px] font-black uppercase italic opacity-50">You&apos;ll always know: Where you stand, what&apos;s changing, and what&apos;s coming next.</p>
                            </div>

                            {/* Quarterly */}
                            <div className={`p-8 rounded-3xl border flex flex-col gap-6 border-primary/20 bg-primary/[0.03]`}>
                                <div className="flex flex-col gap-1">
                                    <span className="text-[10px] font-black uppercase text-primary tracking-widest">Quarterly (3-Hour Deep Dive)</span>
                                    <h5 className="text-base font-black uppercase">Quarterly Sovereignty Review</h5>
                                    <p className="text-xs font-bold opacity-50 italic">In-person preferred. Video call acceptable.</p>
                                </div>
                                <ul className="flex flex-col gap-2 text-[11px] font-bold opacity-70">
                                    <li className="flex items-start gap-2"><CheckCircle2 size={10} className="text-primary mt-0.5 shrink-0" />OKR assessment (did we hit what we committed to?)</li>
                                    <li className="flex items-start gap-2"><CheckCircle2 size={10} className="text-primary mt-0.5 shrink-0" />Sovereignty Score trajectory (are you on path to 91+?)</li>
                                    <li className="flex items-start gap-2"><CheckCircle2 size={10} className="text-primary mt-0.5 shrink-0" />Infrastructure audit (what needs upgrading?)</li>
                                    <li className="flex items-start gap-2"><CheckCircle2 size={10} className="text-primary mt-0.5 shrink-0" />Competitive analysis (what has changed in your market?)</li>
                                    <li className="flex items-start gap-2"><CheckCircle2 size={10} className="text-primary mt-0.5 shrink-0" />Strategic recalibration (does your roadmap match your data?)</li>
                                    <li className="flex items-start gap-2"><CheckCircle2 size={10} className="text-primary mt-0.5 shrink-0" />Next quarter plan with written commitments, not intentions</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* === YOUR DECISION-MAKING EXPERIENCE === */}
                    <div className="flex flex-col gap-8">
                        <div className="flex items-center gap-3">
                            <BarChart3 size={16} className="text-primary" />
                            <h4 className="text-sm font-black uppercase tracking-widest">Your Decision-Making Experience</h4>
                        </div>

                        <div className={`p-10 md:p-14 rounded-3xl border flex flex-col gap-12 ${isDarkMode ? "bg-white/[0.02] border-white/10" : "bg-black/[0.02] border-black/10"}`}>
                            <div className="text-center flex flex-col gap-2">
                                <h3 className="text-3xl md:text-4xl font-black uppercase italic tracking-tight">
                                    You decide. We advise. We build.
                                </h3>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                {/* Your Responsibilities */}
                                <div className="flex flex-col gap-4">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-primary pb-2 border-b border-primary/20">Your Responsibilities</span>
                                    <ul className="flex flex-col gap-3 text-[11px] font-bold opacity-70">
                                        <li className="flex items-start gap-2"><ArrowRight size={10} className="text-primary mt-0.5 shrink-0" />Define your product vision and competitive positioning</li>
                                        <li className="flex items-start gap-2"><ArrowRight size={10} className="text-primary mt-0.5 shrink-0" />Make final decisions on major feature direction</li>
                                        <li className="flex items-start gap-2"><ArrowRight size={10} className="text-primary mt-0.5 shrink-0" />Set budget allocation priorities</li>
                                        <li className="flex items-start gap-2"><ArrowRight size={10} className="text-primary mt-0.5 shrink-0" />Determine go-to-market strategy</li>
                                        <li className="flex items-start gap-2"><ArrowRight size={10} className="text-primary mt-0.5 shrink-0" />Manage relationships with customers and investors</li>
                                    </ul>
                                </div>
                                {/* Our Responsibilities */}
                                <div className="flex flex-col gap-4">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-primary pb-2 border-b border-primary/20">Our Responsibilities</span>
                                    <ul className="flex flex-col gap-3 text-[11px] font-bold opacity-70">
                                        <li className="flex items-start gap-2"><CheckCircle2 size={10} className="text-primary mt-0.5 shrink-0" />Execute your vision with technical excellence</li>
                                        <li className="flex items-start gap-2"><CheckCircle2 size={10} className="text-primary mt-0.5 shrink-0" />Advise on infrastructure decisions (legal, technical, growth)</li>
                                        <li className="flex items-start gap-2"><CheckCircle2 size={10} className="text-primary mt-0.5 shrink-0" />Flag risks before they become crises</li>
                                        <li className="flex items-start gap-2"><CheckCircle2 size={10} className="text-primary mt-0.5 shrink-0" />Recommend optimizations based on data, not intuition</li>
                                        <li className="flex items-start gap-2"><CheckCircle2 size={10} className="text-primary mt-0.5 shrink-0" />Maintain systems 24/7 without your intervention</li>
                                    </ul>
                                </div>
                            </div>

                            <div className={`p-8 rounded-2xl border border-primary/20 bg-primary/[0.04] flex flex-col gap-3`}>
                                <span className="text-[10px] font-black uppercase text-primary tracking-widest">The Mental Model:</span>
                                <p className="text-lg md:text-xl font-black uppercase italic leading-tight">
                                    You&apos;re the CEO. We&apos;re your infrastructure department.
                                </p>
                                <p className="text-xs font-bold opacity-60 leading-relaxed">
                                    You don&apos;t tell the infrastructure department HOW to write code. You tell them WHAT needs to be built and WHEN.<br />
                                    They execute. They advise. They deliver. <strong>You focus on the market. We protect the engine.</strong>
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* === YOUR PROBLEM RESOLUTION EXPERIENCE === */}
                    <div className="flex flex-col gap-8">
                        <div className="flex items-center gap-3">
                            <AlertTriangle size={16} className="text-primary" />
                            <h4 className="text-sm font-black uppercase tracking-widest">Your Problem Resolution Experience</h4>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {severityLevels.map((s) => (
                                <div key={s.level} className={`p-8 rounded-3xl border flex flex-col gap-6 ${s.color}`}>
                                    <div className="flex flex-col gap-2">
                                        <div className="flex items-center gap-3">
                                            <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${s.badge}`}>
                                                SEV {s.level}
                                            </span>
                                            <span className="text-sm font-black uppercase">{s.label}</span>
                                        </div>
                                        <p className="text-[10px] font-bold opacity-60">{s.desc}</p>
                                    </div>
                                    <ul className="flex flex-col gap-2">
                                        {s.items.map((item, j) => (
                                            <li key={j} className="flex items-start gap-2 text-[10px] font-bold opacity-80">
                                                <ArrowRight size={10} className="text-primary mt-0.5 shrink-0" /> {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>

                        <div className={`p-10 rounded-3xl border-2 border-primary/20 bg-primary/[0.04] flex flex-col gap-4`}>
                            <span className="text-[10px] font-black uppercase text-primary tracking-widest">What This Means For You:</span>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-[11px] font-bold opacity-70">
                                <p>You will <strong>never</strong> wake up to a crashed product wondering who to call.</p>
                                <p>You will <strong>never</strong> send an email and wait 3 days for a response.</p>
                                <p>You will <strong>never</strong> be alone with an infrastructure crisis.</p>
                            </div>
                            <p className="text-sm font-black uppercase italic tracking-widest text-primary text-center mt-2">
                                We&apos;re your team. Not your vendor.
                            </p>
                        </div>
                    </div>

                    {/* — WHOEZ DIFFERENCE #5 — */}
                    <div className="flex items-start gap-4 p-6 rounded-2xl border-l-4 border-primary bg-primary/[0.04]">
                        <span className="text-primary shrink-0 mt-0.5">⚡</span>
                        <div className="flex flex-col gap-1">
                            <span className="text-[9px] font-black uppercase tracking-[0.2em] text-primary">Whoez Difference #5</span>
                            <p className="text-sm font-bold leading-relaxed">
                                <strong>Other agencies require you to manage them. We require only your vision.</strong> You don&apos;t need to write briefs, chase status updates, or manage timelines. That&apos;s what you&apos;re paying us to absorb.
                            </p>
                        </div>
                    </div>

                    {/* Final CTA */}
                    <div className={`p-12 rounded-[40px] border-2 border-primary/20 text-center flex flex-col gap-8 relative overflow-hidden group ${isDarkMode ? "bg-white/[0.03]" : "bg-white border border-black/10 shadow-xl"}`}>
                        <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                        <div className="flex flex-col gap-4 relative z-10">
                            <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tighter leading-none italic">
                                Ready to deploy your <br />
                                <span className="text-primary italic">sovereign infrastructure?</span>
                            </h3>
                            <p className="text-sm md:text-lg font-bold opacity-60 uppercase tracking-widest max-w-2xl mx-auto">
                                Stop building projects that decay. Start deploying infrastructure that compounds.
                            </p>
                        </div>
                        <div className="flex flex-col md:flex-row gap-6 justify-center items-center relative z-10 mt-4">
                            <Link href="/audit">
                                <button className="px-12 py-5 bg-primary text-white text-xs font-black uppercase tracking-[0.2em] rounded-full hover:bg-third hover:text-white transition-all duration-300 transform hover:scale-105 shadow-xl shadow-primary/20">
                                    Book Your Sovereignty Audit
                                </button>
                            </Link>
                            <span className="text-[10px] font-black uppercase opacity-40">Or</span>
                            <button className="px-12 py-5 border-2 border-third/20 text-xs font-black uppercase tracking-[0.2em] rounded-full hover:border-primary hover:text-primary transition-all">
                                View Case Studies
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HowWeWork_D;
