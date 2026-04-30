"use client";

import React from "react";
import {
    ArrowRight,
    ChevronRight,
    ShieldCheck,
    Cpu,
    Users,
    Lightbulb,
    Clock,
    Zap,
    CheckCircle2,
    RotateCw,
    MessageSquare,
    Layers,
    Layout,
    Search,
    Code2,
    Wrench,
    PenTool,
    HelpCircle
} from "lucide-react";

const FOR_PROFILES = [
    "Are tired of vendors who overpromise and disappear.",
    "Want to scale without sacrificing quality.",
    "Value delivery, discretion, and deep collaboration."
];

const DELIVERABLES = [
    {
        title: "End-to-End Product Development",
        desc: "Web, Mobile, SaaS, AI/ML, GenAI tools, LLM integrations, and more.",
        icon: <Layout className="w-8 h-8 md:w-10 md:h-10 text-primary" />,
    },
    {
        title: "UI/UX Design",
        desc: "Figma-based flow, prototyping, high-fidelity visuals.",
        icon: <PenTool className="w-8 h-8 md:w-10 md:h-10 text-primary" />,
    },
    {
        title: "QA Testing",
        desc: "Functional, browser/device compatibility, regression, and automation.",
        icon: <Search className="w-8 h-8 md:w-10 md:h-10 text-primary" />,
    },
    {
        title: "Hire Resources",
        desc: "React, Next.js, Node, Python + GenAI, Android, iOS, Flutter, Laravel, and beyond.",
        icon: <Users className="w-8 h-8 md:w-10 md:h-10 text-primary" />,
    },
    {
        title: "Project Takeovers",
        desc: "Fixing and scaling existing or half-built projects.",
        icon: <RotateCw className="w-8 h-8 md:w-10 md:h-10 text-primary" />,
    },
    {
        title: "Maintenance & Continuous Delivery",
        desc: "Monthly retainers or flexible on-demand support.",
        icon: <Wrench className="w-8 h-8 md:w-10 md:h-10 text-primary" />,
    },
];

const STEPS = [
    { num: "01", title: "Intro Call / NDA Signing", desc: "Set up a call and will understand each other's capabilities and address your concerns." },
    { num: "02", title: "You Share Requirements", desc: "It could be a scope doc, Figma, feature list even a rough idea." },
    { num: "03", title: "We mutually decide the Model", desc: "Fixed-cost, hourly, retainer, FTE based on what fits your client/project." },
    { num: "04", title: "We Assign Team", desc: "Onboarding relevant talent within 24–36 hours." },
    { num: "05", title: "Execution & Communication", desc: "Live dashboards. Day-to-day status update. Weekly demo calls. Real-time channels. We deliver and adapt." },
    { num: "06", title: "You Shine. We Stay Silent.", desc: "You stay in the spotlight. We stay behind the curtain, focused on outcomes." }
];

const FEARS = [
    "They all sound good in emails... but will they actually deliver?",
    "What if they ghost me midway?",
    "This is my end-client. If something breaks, I lose face, not them.",
    "What if they take shortcuts just to finish faster?",
    "Can they really handle pressure when the deadline is tight?",
    "Will I have to spoon-feed everything, or will they get it?"
];

const Partner = ({ isDarkMode, setActiveTab }: { isDarkMode: boolean; setActiveTab?: (tab: string) => void }) => {
    return (
        <div className={`flex-1 flex flex-col items-center w-full transition-colors duration-500 ${isDarkMode ? "bg-[#0a0a0a]" : "bg-white"}`}>

            {/* Hero Section */}
            <section className={`w-full py-20 px-8 md:py-32 flex flex-col items-center text-center transition-colors duration-500 ${isDarkMode ? "bg-white/[0.02]" : "bg-[#eff4ff]"}`}>
                <h1 className={`text-4xl md:text-7xl font-black tracking-tight leading-tight max-w-6xl mb-12 ${isDarkMode ? "text-white" : "text-third"}`}>
                    Whoez Group – Your Invisible Tech Team. Your Brand’s Silent Guardian.
                </h1>
                <p className={`text-lg md:text-xl font-medium max-w-4xl mb-6 ${isDarkMode ? "text-white/60" : "text-third/70"}`}>
                    Whether you’re running an agency, building products, or consulting for clients, Whoez Group becomes the execution engine behind your promise.
                </p>
                <p className={`text-lg md:text-xl font-black italic mb-12 ${isDarkMode ? "text-white/40" : "text-third/50"}`}>
                    No noise. No ego. Just seamless delivery.
                </p>
                <button className="px-10 py-5 rounded-2xl bg-white border-2 border-third shadow-[4px_4px_0px_0px_rgba(29,31,34,1)] text-sm font-black uppercase tracking-widest text-third transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none">
                    Let’s Start The Partnership!
                </button>
            </section>

            {/* Who This Is For Section */}
            <section className="w-full py-24 px-8 max-w-6xl">
                <div className="text-center mb-16">
                    <h2 className={`text-4xl md:text-5xl font-black mb-6 ${isDarkMode ? "text-white" : "text-third"}`}>Who This Is For?</h2>
                    <p className={`text-base font-medium ${isDarkMode ? "text-white/40" : "text-third/50"}`}>
                        We crafted this partnership model for professionals and businesses who:
                    </p>
                </div>
                <div className={`p-10 md:p-16 rounded-[2.5rem] border transition-all duration-500 ${isDarkMode ? "bg-white/[0.02] border-white/5" : "bg-[#fff9f0] border-black/5 shadow-xl shadow-black/5"}`}>
                    <ul className="space-y-8">
                        {FOR_PROFILES.map((point, i) => (
                            <li key={i} className="flex items-start gap-6 group">
                                <ArrowRight className="w-6 h-6 mt-1 text-primary group-hover:translate-x-2 transition-transform duration-300" />
                                <span className={`text-2xl md:text-3xl font-medium leading-tight ${isDarkMode ? "text-white/80" : "text-third/80"}`}>
                                    {point.split(' ').map((word, idx) => (
                                        <span key={idx} className={["tired", "vendor", "scale", "quality", "delivery", "discretion", "collaboration"].some(kw => word.toLowerCase().includes(kw)) ? "font-black" : ""}>
                                            {word}{" "}
                                        </span>
                                    ))}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* Why Partners Choose Us */}
            <section className={`w-full py-24 px-8 transition-colors duration-500 ${isDarkMode ? "bg-white/[0.01]" : "bg-[#f0f4ff]"}`}>
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className={`text-4xl md:text-5xl font-black mb-6 ${isDarkMode ? "text-white" : "text-third"}`}>Why Partners Choose (And Stay With) Whoez Group?</h2>
                        <p className={`text-base font-medium ${isDarkMode ? "text-white/40" : "text-third/50"}`}>
                            We’re not just another dev shop with fancy slide decks. Our partnerships run deep because we:
                        </p>
                    </div>

                    <div className="space-y-6">
                        <div className={`p-10 rounded-3xl border flex flex-col md:flex-row items-center gap-10 transition-colors ${isDarkMode ? "bg-black/40 border-white/5" : "bg-white border-black/5"}`}>
                            <div className="w-24 h-24 md:w-32 md:h-32 flex-shrink-0 bg-primary/5 rounded-full flex items-center justify-center">
                                <Users className="w-12 h-12 text-primary" />
                            </div>
                            <div className="flex-1">
                                <h3 className={`text-2xl font-black mb-4 ${isDarkMode ? "text-white" : "text-third"}`}>Operate Like Your In-House Team</h3>
                                <p className={`text-base font-medium leading-relaxed ${isDarkMode ? "text-white/40" : "text-third/50"}`}>
                                    We speak up when needed, ask the right questions, and build like we’re on your payroll.
                                </p>
                            </div>
                        </div>

                        <div className={`p-10 rounded-3xl border flex flex-col md:flex-row-reverse items-center gap-10 transition-colors ${isDarkMode ? "bg-black/40 border-white/5" : "bg-white border-black/5"}`}>
                            <div className="w-24 h-24 md:w-32 md:h-32 flex-shrink-0 bg-primary/5 rounded-full flex items-center justify-center">
                                <ShieldCheck className="w-12 h-12 text-primary" />
                            </div>
                            <div className="flex-1 text-left md:text-right">
                                <h3 className={`text-2xl font-black mb-4 ${isDarkMode ? "text-white" : "text-third"}`}>White-Label Friendly</h3>
                                <p className={`text-base font-medium leading-relaxed ${isDarkMode ? "text-white/40" : "text-third/50"}`}>
                                    Your brand stays in the spotlight. We stay silent in the background unless you invite us in. Your process, your tools, your credit.
                                </p>
                            </div>
                        </div>

                        <div className={`p-10 rounded-3xl border flex flex-col md:flex-row items-center gap-10 transition-colors ${isDarkMode ? "bg-black/40 border-white/5" : "bg-white border-black/5"}`}>
                            <div className="w-24 h-24 md:w-32 md:h-32 flex-shrink-0 bg-primary/5 rounded-full flex items-center justify-center">
                                <MessageSquare className="w-12 h-12 text-primary" />
                            </div>
                            <div className="flex-1">
                                <h3 className={`text-2xl font-black mb-4 ${isDarkMode ? "text-white" : "text-third"}`}>Fast, Human, Always-On Communication</h3>
                                <p className={`text-base font-medium leading-relaxed ${isDarkMode ? "text-white/40" : "text-third/50"}`}>
                                    Your dedicated point of contact responds in under 10 minutes during working hours. You’ll never feel left hanging.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* What We Can Deliver (Silently) */}
            <section className="w-full py-24 px-8 max-w-6xl">
                <div className="text-center mb-20">
                    <h2 className={`text-4xl md:text-5xl font-black mb-6 ${isDarkMode ? "text-white" : "text-third"}`}>What We Can Deliver (Silently)</h2>
                    <p className={`text-base font-medium ${isDarkMode ? "text-white/40" : "text-third/50"}`}>
                        Whether you’re taking on new client work, rescuing a broken build, or augmenting your delivery team, here’s what we offer:
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-20">
                    {DELIVERABLES.map((item, i) => (
                        <div key={i} className="flex flex-col gap-6 group">
                            <div className="group-hover:scale-110 transition-transform duration-300">
                                {item.icon}
                            </div>
                            <div className="pt-6 border-t-2 border-primary/20">
                                <h3 className={`text-2xl font-black mb-4 ${isDarkMode ? "text-white" : "text-third"}`}>{item.title}</h3>
                                <p className={`text-base font-medium leading-relaxed ${isDarkMode ? "text-white/40" : "text-third/50"}`}>{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Our Commitment To You Section */}
            <section className={`w-full py-24 px-8 transition-colors duration-500 ${isDarkMode ? "bg-white/[0.01]" : "bg-[#fff5f5]"}`}>
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className={`text-4xl md:text-5xl font-black mb-6 flex items-center justify-center gap-4 ${isDarkMode ? "text-white" : "text-third"}`}>
                        Our Commitment To You <Zap className="w-8 h-8 text-primary opacity-50" />
                    </h2>
                    <p className={`text-lg italic font-bold mb-12 ${isDarkMode ? "text-white/40" : "text-third/60"}`}>
                        When we say we’ll deliver, we mean it. Even if it hurts us.
                    </p>
                    <div className={`p-10 md:p-20 rounded-[3rem] border shadow-2xl transition-colors ${isDarkMode ? "bg-black/40 border-white/5" : "bg-white border-black/5 shadow-black/5"}`}>
                        <p className={`text-2xl md:text-3xl font-medium leading-relaxed italic ${isDarkMode ? "text-white/80" : "text-third/80"}`}>
                            “We’ve made that promise to every partner we’ve ever worked with, and we haven’t broken it yet. That’s why we’re <span className="font-black italic">still the silent force</span> behind many agencies and consultants.”
                        </p>
                        <div className="mt-12 space-y-2">
                            <p className={`text-xl md:text-2xl font-black ${isDarkMode ? "text-white" : "text-third"}`}>Because we don’t just care about the project.</p>
                            <p className={`text-xl md:text-2xl font-black ${isDarkMode ? "text-primary" : "text-primary"}`}>We care about your client’s trust in you.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* How The Collaboration Works Section */}
            <section className="w-full py-24 px-8 max-w-5xl">
                <div className="text-center mb-20">
                    <h2 className={`text-4xl md:text-5xl font-black mb-6 ${isDarkMode ? "text-white" : "text-third"}`}>How The Collaboration Works</h2>
                    <p className={`text-base font-medium ${isDarkMode ? "text-white/40" : "text-third/50"}`}>
                        We designed our onboarding to be as effortless as your best client call.
                    </p>
                </div>
                <div className="flex flex-col gap-6 relative">
                    {STEPS.map((step, i) => (
                        <React.Fragment key={i}>
                            <div className={`p-8 md:p-10 rounded-2xl border transition-all duration-300 hover:scale-[1.02] cursor-default ${isDarkMode ? "bg-white/[0.02] border-white/5" : "bg-white border-black/10 shadow-sm"}`}>
                                <h4 className={`text-xl font-black mb-4 ${isDarkMode ? "text-white" : "text-third"}`}>
                                    <span className="text-primary mr-3">{step.num}</span> {step.title}
                                </h4>
                                <p className={`text-base font-medium ${isDarkMode ? "text-white/40" : "text-third/50"}`}>{step.desc}</p>
                            </div>
                            {i < STEPS.length - 1 && (
                                <div className="flex justify-center -my-2 opacity-30">
                                    <ChevronRight className="w-10 h-10 rotate-90 text-primary" />
                                </div>
                            )}
                        </React.Fragment>
                    ))}
                </div>
            </section>

            {/* We Know What You're Thinking (Fears) */}
            <section className="w-full py-24 px-8 max-w-4xl">
                <div className="text-center mb-16">
                    <h2 className={`text-4xl md:text-5xl font-black mb-6 ${isDarkMode ? "text-white" : "text-third"}`}>We Know What You&apos;re Thinking...</h2>
                    <div className="w-32 h-32 md:w-40 md:h-40 bg-primary/5 rounded-full mx-auto flex items-center justify-center mb-8">
                        <HelpCircle className="w-16 h-16 text-primary opacity-50" />
                    </div>
                </div>
                <div className={`p-10 md:p-16 rounded-[2.5rem] border shadow-2xl transition-all duration-500 ${isDarkMode ? "bg-white/[0.02] border-white/5" : "bg-white border-black/10 shadow-black/5"}`}>
                    <p className={`text-base font-black mb-10 ${isDarkMode ? "text-white/60" : "text-third/60"}`}>
                        This probably isn&apos;t your first pitch like this. We know what&apos;s going through your head:
                    </p>
                    <ul className="space-y-6">
                        {FEARS.map((fear, i) => (
                            <li key={i} className="flex items-start gap-4">
                                <span className="text-primary mt-1">?</span>
                                <span className={`text-lg font-medium ${isDarkMode ? "text-white/80" : "text-third/80"}`}>{fear}</span>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="mt-16 text-center space-y-10">
                    <p className={`text-xl md:text-2xl font-medium leading-relaxed ${isDarkMode ? "text-white/80" : "text-third/80"}`}>
                        These are the real fears. We’ve built <span className="font-black italic">our systems, culture, and delivery model</span> to remove those fears, and we let our execution speak louder than any deck.
                    </p>
                    <div className="space-y-2">
                        <p className={`text-xl md:text-2xl font-black ${isDarkMode ? "text-white" : "text-third"}`}>
                            The fears you have? They had them too until they saw us in action.
                        </p>
                        <button className="text-primary font-bold hover:underline">Hear it from our clients</button>
                    </div>
                </div>
            </section>

            {/* Brand Responsibility Section */}
            <section className={`w-full py-24 px-8 transition-colors duration-500 ${isDarkMode ? "bg-white/[0.01]" : "bg-[#f2f9e6]"}`}>
                <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className={`text-4xl md:text-5xl font-black mb-6 ${isDarkMode ? "text-white" : "text-third"}`}>Your Brand. Your Clients. Our Responsibility.</h2>
                        <p className={`text-base font-medium ${isDarkMode ? "text-white/40" : "text-third/50"}`}>
                            When we work with you, <span className="font-black italic">we don’t just represent Whoez Group. We represent you.</span>
                        </p>
                    </div>

                    <div className="text-center space-y-12 mb-20">
                        <p className={`text-2xl font-medium leading-relaxed ${isDarkMode ? "text-white/80" : "text-third/80"}`}>
                            We know your clients don’t care who’s coding in the background. They care about <span className="font-black">results, timelines, clarity, and reliability.</span>
                        </p>
                        <p className={`text-2xl font-medium leading-relaxed ${isDarkMode ? "text-white/80" : "text-third/80"}`}>
                            And when something breaks? They won’t ping “the dev agency.” <span className="font-black">They’ll call you.</span>
                        </p>
                    </div>

                    <div className={`p-10 md:p-16 rounded-[2.5rem] border shadow-2xl transition-all duration-500 ${isDarkMode ? "bg-black/20 border-white/5" : "bg-white border-black/10 shadow-black/5"}`}>
                        <h4 className={`text-xl md:text-2xl font-black mb-10 ${isDarkMode ? "text-white/60" : "text-third/60"}`}>
                            That’s why we work with a mindset that’s rare in outsourcing:
                        </h4>
                        <div className="space-y-6">
                            {[
                                "We protect your brand reputation as fiercely as we protect our own.",
                                "We take accountability, you’ll never have to cover for us.",
                                "We treat your client’s expectations like our own delivery standards."
                            ].map((point, i) => (
                                <div key={i} className="flex items-center gap-4">
                                    <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0" />
                                    <span className={`text-xl font-medium ${isDarkMode ? "text-white/80" : "text-third/80"}`}>
                                        {point.split(' ').map((word, idx) => (
                                            <span key={idx} className={["brand", "reputation", "accountability", "expectations", "delivery"].some(kw => word.toLowerCase().includes(kw)) ? "font-black" : ""}>
                                                {word}{" "}
                                            </span>
                                        ))}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <p className={`text-xl md:text-2xl font-medium text-center mt-16 ${isDarkMode ? "text-white/80" : "text-third/80"}`}>
                        In your client’s eyes, <span className="font-black italic underline decoration-primary/30 underline-offset-8">you’re the hero</span>, and we love being the tech team behind your cape.
                    </p>
                </div>
            </section>

            {/* Final Start Small CTA Section */}
            <section className={`w-full py-24 px-8 transition-colors duration-500 ${isDarkMode ? "bg-white/[0.01]" : "bg-[#eff4ff]"}`}>
                <div className={`max-w-6xl mx-auto p-12 md:p-24 rounded-[3rem] border-2 border-black/5 shadow-2xl relative overflow-hidden transition-colors ${isDarkMode ? "bg-[#111] border-white/5" : "bg-white shadow-black/5"}`}>
                    {/* Decorative patterns */}
                    <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                        <div className="grid grid-cols-4 gap-4">
                            {[...Array(16)].map((_, i) => <div key={i} className="w-2 h-2 rounded-full bg-third" />)}
                        </div>
                    </div>
                    <div className="absolute bottom-0 left-0 p-8 opacity-10 pointer-events-none rotate-180">
                        <div className="grid grid-cols-4 gap-4">
                            {[...Array(16)].map((_, i) => <div key={i} className="w-2 h-2 rounded-full bg-third" />)}
                        </div>
                    </div>

                    <div className="text-center relative z-10">
                        <h2 className={`text-4xl md:text-5xl font-black mb-8 ${isDarkMode ? "text-white" : "text-third"}`}>Start Small, Think Long-Term</h2>
                        <p className={`text-xl md:text-2xl font-bold mb-6 ${isDarkMode ? "text-white/60" : "text-third/70"}`}>
                            There’s no big pitch. No fluff. Let’s start with a one-pager, a quick feature, or a rescue fix.
                        </p>
                        <p className={`text-xl md:text-2xl font-bold mb-16 ${isDarkMode ? "text-white/60" : "text-third/70"}`}>
                            We’ll let our delivery earn your trust just like we’ve done for dozens of long-term partners globally.
                        </p>

                        <p className={`text-sm font-black uppercase tracking-widest mb-10 ${isDarkMode ? "text-white/40" : "text-third/40"}`}>
                            Let’s Build a Long-Term Partnership That Actually Works.
                        </p>

                        <button className="px-10 py-5 rounded-2xl bg-white border-2 border-third shadow-[4px_4px_0px_0px_rgba(29,31,34,1)] text-sm font-black uppercase tracking-widest text-third transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none bg-white">
                            Begin the Journey <ChevronRight className="w-4 h-4 inline-block ml-2" />
                        </button>
                    </div>
                </div>

                <div className="mt-20 flex justify-center">
                    <button
                        onClick={() => setActiveTab && setActiveTab("Our DNA")}
                        className="group px-10 py-4 rounded-xl border border-black/5 bg-primary/10 text-xs font-black uppercase tracking-widest text-third shadow-xl hover:scale-105 active:scale-95 transition-all"
                    >
                        Explore The Mindset That Fuels This Ethic: <span className="text-primary group-hover:underline">Visit Our DNA</span>
                    </button>
                </div>
            </section>

        </div>
    );
};

export default Partner;
