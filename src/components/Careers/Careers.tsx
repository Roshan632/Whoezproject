"use client";

import React, { useState } from "react";
import {
    ArrowRight,
    CheckCircle2,
    Target,
    ShieldCheck,
    TrendingUp,
    Users,
    Lightbulb,
    Cpu,
    Heart,
    GraduationCap,
    Coffee,
    Clock,
    FileCheck,
    Ticket,
    UserPlus,
    Sun,
    MapPin,
    Briefcase,
    Send
} from "lucide-react";

const SUB_TABS = [
    "Our Values",
    "Who Are We Looking For?",
    "Perks & Benefits",
    "Life at Whoez Group",
    "Current Openings"
];

const VALUES = [
    {
        title: "Deliver Exceptional Results That \"Wow\" Our Clients",
        icon: <Target className="w-8 h-8 md:w-10 md:h-10 text-primary" />,
        size: "col-span-1 md:row-span-2",
    },
    {
        title: "Take Ownership & Be Accountable for Our Actions",
        icon: <ShieldCheck className="w-6 h-6 text-primary" />,
        size: "col-span-1",
    },
    {
        title: "Refuse to Settle for Mediocrity, Always Striving for Excellence",
        icon: <TrendingUp className="w-6 h-6 text-primary" />,
        size: "col-span-1",
    },
    {
        title: "Embrace Growth & Continuous Learning",
        icon: <GraduationCap className="w-6 h-6 text-primary" />,
        size: "col-span-1",
    },
    {
        title: "Stand Out from the Crowd With Our Unique Approach to Problem-Solving",
        icon: <Lightbulb className="w-8 h-8 text-primary" />,
        size: "col-span-1 md:row-span-2",
    },
    {
        title: "Collaborate Closely as a Team with Our Clients",
        icon: <Users className="w-6 h-6 text-primary" />,
        size: "col-span-1",
    },
];

const QUALITIES = [
    { title: "Love to Solve Problems", icon: <Lightbulb className="w-6 h-6" />, desc: "Bring your problem-solving mind to the table and provide our clients with the best possible solutions." },
    { title: "Work Collaboratively", icon: <Users className="w-6 h-6" />, desc: "Be part of a constantly learning and evolving team by collaborating with like-minded people." },
    { title: "Passion for Technologies", icon: <Cpu className="w-6 h-6" />, desc: "Join our team of technology enthusiasts, learn the latest tech, and build the best possible solutions." },
    { title: "Believe in Making Impact", icon: <Target className="w-6 h-6" />, desc: "Make the world an equalizer by leveraging the latest technology and making it more accessible to everyone." },
    { title: "Life-long Learner / Curious", icon: <GraduationCap className="w-6 h-6" />, desc: "Grow personally and professionally with Whoez. Hone your skills and get the right exposure." },
    { title: "Being a Good Person", icon: <Heart className="w-6 h-6" />, desc: "People first is our motto. Thrive with kindness, empathy, integrity, and help everyone in the team grow." },
];

const PERKS = [
    { title: "No Boss Culture", icon: <Users className="w-6 h-6" /> },
    { title: "Friendly Atmosphere", icon: <Coffee className="w-6 h-6" /> },
    { title: "Flexible Work Hours", icon: <Clock className="w-6 h-6" /> },
    { title: "Certification Program", icon: <FileCheck className="w-6 h-6" /> },
    { title: "Conference Reimbursement", icon: <Ticket className="w-6 h-6" /> },
    { title: "Mentorship Program", icon: <UserPlus className="w-6 h-6" /> },
    { title: "Growth Guaranteed", icon: <TrendingUp className="w-6 h-6" /> },
    { title: "Enjoy 5 Working Days", icon: <Sun className="w-6 h-6" /> },
];

const OPENINGS = [
    { title: "Sr. Mobile Developer (WFO - Ahmedabad)", location: "Ahmedabad", exp: "5-7 years experience", pos: "1 positions" },
    { title: "Laravel Developer (WFO - Ahmedabad)", location: "Ahmedabad", exp: "3-5 years experience", pos: "1 positions" },
    { title: "QA Automation Engineer (WFO - Ahmedabad)", location: "Ahmedabad", exp: "2-4 years experience", pos: "2 positions" },
];

const Careers = ({ isDarkMode }: { isDarkMode: boolean }) => {
    const [activeSubTab, setActiveSubTab] = useState("Our Values");
    const [activeJobTab, setActiveJobTab] = useState("All Positions");

    return (
        <div className="flex-1 flex flex-col items-center p-8 md:p-16 max-w-7xl mx-auto w-full transition-colors duration-500">

            {/* Hero Section */}
            <div className="flex flex-col items-center text-center max-w-4xl relative mb-24">
                <div className="absolute -top-10 -left-10 hidden md:block opacity-40">
                    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5 20L10 20M15 10L20 5M15 30L20 35M5 5L10 10M5 35L10 30" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" />
                    </svg>
                </div>

                <div className="flex flex-col gap-2 mb-8">
                    <h1 className={`text-4xl md:text-6xl font-black tracking-tight leading-tight relative ${isDarkMode ? "text-white" : "text-third"}`}>
                        <span className="relative">
                            Geek Out With Us:
                            <svg className="absolute -bottom-2 left-0 w-full h-3" viewBox="0 0 200 12" fill="none" preserveAspectRatio="none">
                                <path d="M0 10C20 10 30 2 50 2C70 2 80 10 100 10C120 10 130 2 150 2C170 2 180 10 200 10" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" className="opacity-40" />
                            </svg>
                        </span>
                        <br />
                        Join Our{" "}
                        <span className="relative inline-block">
                            Tribe
                            <div className="absolute -bottom-1 left-0 w-full h-1 bg-primary/40 rounded-full" />
                            <div className="absolute -bottom-2.5 left-0 w-full h-0.5 bg-primary/20 rounded-full" />
                        </span>{" "}
                        of Tech Enthusiasts!
                    </h1>
                </div>

                <p className={`text-base md:text-lg font-medium leading-relaxed mb-12 max-w-2xl ${isDarkMode ? "text-white/50" : "text-third/60"}`}>
                    We&apos;re passionate about technology and innovation and seek like-minded individuals to join our team. Discover exciting career opportunities and be part of a community of tech enthusiasts who are shaping the future of IT.
                </p>

                <button
                    onClick={() => setActiveSubTab("Current Openings")}
                    className={`group px-8 py-4 rounded-xl border-2 font-black uppercase tracking-widest text-xs transition-all duration-300 flex items-center gap-3 shadow-xl hover:shadow-primary/20 hover:scale-105 active:scale-95 ${isDarkMode
                        ? "border-white/10 bg-white/5 text-white hover:bg-white hover:text-black hover:border-white"
                        : "border-black/5 bg-white text-third hover:border-third hover:bg-third hover:text-white"
                        }`}
                >
                    Check Latest Openings
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>

                <div className="mt-20 pt-10 border-t border-black/5 max-w-2xl">
                    <p className="text-sm md:text-base font-bold text-primary leading-relaxed italic">
                        For all career-related questions or job inquiries, please call our HR team directly at
                        <span className="mx-1.5 underline decoration-primary/30">+977 9824988073</span>
                        during the office hours! The chat support is reserved exclusively for client and service-related conversations. 🙏
                    </p>
                </div>
            </div>

            {/* Sub-Navigation Bar */}
            <div className={`w-full py-4 px-8 border-t border-b flex flex-wrap items-center justify-center gap-8 md:gap-16 ${isDarkMode ? "bg-white/[0.02] border-white/5" : "bg-[#f4f7ff] border-black/5"
                }`}>
                {SUB_TABS.map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveSubTab(tab)}
                        className={`text-xs font-black uppercase tracking-tight transition-all duration-300 ${activeSubTab === tab
                            ? "px-5 py-2 rounded-lg border shadow-sm scale-105 " + (isDarkMode ? "bg-white/10 border-white/10 text-white" : "bg-white border-black/10 text-third")
                            : (isDarkMode ? "text-white/40" : "text-third/60") + " hover:text-primary"
                            }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* Dynamic Content Sections */}
            <div className="w-full mt-24">

                {/* Our Values Section */}
                {activeSubTab === "Our Values" && (
                    <div className={`p-8 md:p-16 rounded-[3rem] transition-all duration-500 ${isDarkMode ? "bg-white/[0.02] border border-white/5" : "bg-[#eff4ff]"}`}>
                        <div className="mb-16 max-w-xl">
                            <h2 className={`text-4xl font-black mb-4 relative inline-block ${isDarkMode ? "text-white" : "text-third"}`}>
                                Our Values
                                <div className="absolute -bottom-2 left-0 w-1/2 h-1 bg-primary/40 rounded-full" />
                            </h2>
                            <p className={`text-sm font-medium leading-relaxed ${isDarkMode ? "text-white/40" : "text-third/40"}`}>
                                We are guided by our values and principles. If our values drive you, then we should be together.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {VALUES.map((val, i) => (
                                <div
                                    key={i}
                                    className={`p-10 rounded-[2rem] border transition-all duration-500 flex flex-col items-center text-center justify-center gap-6 group hover:scale-[1.02] ${val.size} ${isDarkMode ? "bg-black/20 border-white/5 hover:border-white/20" : "bg-white border-black/5 hover:shadow-xl hover:shadow-black/5"
                                        }`}
                                >
                                    <div className="group-hover:scale-110 transition-transform duration-500">
                                        {val.icon}
                                    </div>
                                    <h3 className={`text-base md:text-lg font-black leading-tight ${isDarkMode ? "text-white" : "text-third"}`}>
                                        {val.title}
                                    </h3>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Qualities Section */}
                {activeSubTab === "Who Are We Looking For?" && (
                    <div className={`p-8 md:p-16 rounded-[3rem] transition-all duration-500 ${isDarkMode ? "bg-white/[0.02] border border-white/5" : "bg-[#f2f9e6]"}`}>
                        <div className="mb-16 max-w-xl">
                            <h2 className={`text-4xl font-black mb-4 relative inline-block ${isDarkMode ? "text-white" : "text-third"}`}>
                                <span className="relative z-10">Who</span>
                                <div className="absolute -top-1 -left-2 w-14 h-14 border-2 border-primary/40 rounded-full -z-0" />
                                {" "}Are We Looking For?
                            </h2>
                            <p className={`text-sm font-medium leading-relaxed ${isDarkMode ? "text-white/40" : "text-third/40"}`}>
                                Here are some important facts about the company that you must know!
                            </p>
                        </div>

                        <div className="bg-white rounded-[2.5rem] p-10 md:p-16 shadow-xl shadow-black/5 border border-black/5 grid grid-cols-1 md:grid-cols-3 gap-y-16 gap-x-12">
                            {QUALITIES.map((q, i) => (
                                <div key={i} className="flex flex-col gap-5">
                                    <div className="text-third">
                                        {q.icon}
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <h3 className="text-base font-black text-third uppercase tracking-tight">{q.title}</h3>
                                        <p className="text-xs font-medium text-third/50 leading-relaxed">{q.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Perks Section */}
                {activeSubTab === "Perks & Benefits" && (
                    <div className={`p-8 md:p-16 rounded-[3rem] transition-all duration-500 ${isDarkMode ? "bg-white/[0.02] border border-white/5" : "bg-[#fff9e5]"}`}>
                        <div className="mb-16 max-w-2xl">
                            <h2 className={`text-4xl font-black mb-4 ${isDarkMode ? "text-white" : "text-third"}`}>
                                Expect Way Beyond A Pay Check: <br />
                                <span className="relative">
                                    Perks & Benefits
                                    <svg className="absolute -bottom-3 left-0 w-full h-3" viewBox="0 0 200 12" fill="none" preserveAspectRatio="none">
                                        <path d="M0 10C20 10 30 2 50 2C70 2 80 10 100 10C120 10 130 2 150 2C170 2 180 10 200 10" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" className="opacity-40" />
                                    </svg>
                                </span>
                            </h2>
                            <p className={`text-sm font-medium leading-relaxed mt-6 ${isDarkMode ? "text-white/40" : "text-third/40"}`}>
                                While you work at Whoez Group, you work for yourself — and we prove it with perks that truly matter.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {PERKS.map((perk, i) => (
                                <div
                                    key={i}
                                    className={`p-10 rounded-2xl border transition-all duration-500 flex flex-col items-center text-center justify-center gap-5 hover:scale-105 ${isDarkMode ? "bg-black/20 border-white/5" : "bg-white border-black/5 shadow-sm"
                                        } ${i >= PERKS.length - 2 ? "md:col-span-1.5" : ""}`}
                                >
                                    <div className="text-third/60">{perk.icon}</div>
                                    <h3 className={`text-[13px] font-black uppercase tracking-tight ${isDarkMode ? "text-white" : "text-third"}`}>
                                        {perk.title}
                                    </h3>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Openings Section */}
                {(activeSubTab === "Current Openings" || activeSubTab === "Life at Whoez Group") && (
                    <div className={`p-8 md:p-16 rounded-[3rem] transition-all duration-500 ${isDarkMode ? "bg-white/[0.02] border border-white/5" : "bg-[#fff1e5]"}`}>
                        {activeSubTab === "Life at Whoez Group" ? (
                            <div className="mb-16 max-w-2xl text-center mx-auto">
                                <h2 className={`text-4xl font-black mb-4 ${isDarkMode ? "text-white" : "text-third"}`}>Life at Whoez Group</h2>
                                <p className={`text-sm font-medium ${isDarkMode ? "text-white/40" : "text-third/40"}`}>Coming Soon: A glimpse into our culture, team outings, and workspace.</p>
                            </div>
                        ) : (
                            <>
                                <div className="mb-16 text-center">
                                    <h2 className={`text-4xl font-black mb-4 relative inline-block ${isDarkMode ? "text-white" : "text-third"}`}>
                                        Current Openings
                                        <svg className="absolute -bottom-3 left-0 w-full h-3" viewBox="0 0 200 12" fill="none" preserveAspectRatio="none">
                                            <path d="M0 10C20 10 30 2 50 2C70 2 80 10 100 10C120 10 130 2 150 2C170 2 180 10 200 10" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" className="opacity-40" />
                                        </svg>
                                    </h2>
                                    <p className={`text-sm font-medium mt-6 ${isDarkMode ? "text-white/40" : "text-third/40"}`}>
                                        Here are some of the open positions at Whoez Group. Take the first step now by applying with your updated CV.
                                    </p>
                                </div>

                                <div className="bg-white rounded-[2.5rem] border border-black/5 overflow-hidden shadow-2xl shadow-black/5">
                                    <div className="bg-[#ffe8d6] p-2 flex gap-4 justify-center">
                                        {["All Positions", "Development", "QA"].map((tab) => (
                                            <button
                                                key={tab}
                                                onClick={() => setActiveJobTab(tab)}
                                                className={`px-6 py-2 rounded-lg text-xs font-black transition-all duration-300 ${activeJobTab === tab ? "bg-white text-third shadow-sm" : "text-third/60 hover:text-third"
                                                    }`}
                                            >
                                                {tab}
                                            </button>
                                        ))}
                                    </div>
                                    <div className="p-8 md:p-12 space-y-6">
                                        {OPENINGS.map((job, i) => (
                                            <div key={i} className="p-8 rounded-2xl border border-black/5 hover:border-primary/20 transition-all duration-300 group cursor-pointer bg-[#fafafa]">
                                                <h4 className="text-base font-black text-third group-hover:text-primary transition-colors">{job.title}</h4>
                                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                                                    <div className="flex items-center gap-2 text-xs font-bold text-third/50">
                                                        <MapPin className="w-3.5 h-3.5 text-primary" /> {job.location}
                                                    </div>
                                                    <div className="flex items-center gap-2 text-xs font-bold text-third/50">
                                                        <Briefcase className="w-3.5 h-3.5 text-primary" /> {job.exp}
                                                    </div>
                                                    <div className="flex items-center gap-2 text-xs font-bold text-third/50">
                                                        <Users className="w-3.5 h-3.5 text-primary" /> {job.pos}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                )}

            </div>

            {/* Telegram CTA */}
            <div className={`w-full mt-24 p-8 md:p-12 rounded-3xl transition-all duration-500 flex flex-col md:flex-row items-center justify-between gap-8 ${isDarkMode ? "bg-white/[0.02] border border-white/5 shadow-2xl" : "bg-[#eff4ff] border border-black/5 shadow-xl shadow-black/5"
                }`}>
                <div className="max-w-xl">
                    <h3 className={`text-2xl md:text-3xl font-black tracking-tight leading-tight mb-4 ${isDarkMode ? "text-white" : "text-third"}`}>
                        Don&apos;t miss out on future opportunities at Whoez Group! Stay in the loop by joining our Telegram channel for exclusive updates.
                    </h3>
                    <button className="px-6 py-3 rounded-xl bg-white border border-black/10 shadow-sm text-xs font-black uppercase text-third transition-all hover:scale-105 active:scale-95 shadow-lg shadow-black/5">
                        Join Telegram Community
                    </button>
                </div>
                <div className="relative">
                    <div className="w-32 h-32 md:w-40 md:h-40 bg-primary/10 rounded-full flex items-center justify-center">
                        <Send className="w-12 h-12 md:w-16 md:h-16 text-primary animate-bounce" />
                    </div>
                    <div className="absolute -top-4 -right-4 w-12 h-12 bg-white rounded-full border border-black/5 flex items-center justify-center shadow-lg">
                        <CheckCircle2 className="w-6 h-6 text-primary" />
                    </div>
                </div>
            </div>

        </div>
    );
};

export default Careers;
