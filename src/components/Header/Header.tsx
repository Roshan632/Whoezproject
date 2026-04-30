"use client";

import React from "react";

interface HeaderProps {
    activeTab: string;
    setActiveTab: (tab: string) => void;
    isDarkMode: boolean;
    toggleTheme: () => void;
}

/* ── iOS-style inline SVG icons (filled = active, stroked = inactive) ── */
const IconOverview = ({ active }: { active: boolean }) =>
    active ? (
        <svg viewBox="0 0 24 24" className="w-[22px] h-[22px]" fill="currentColor">
            <rect x="3" y="3" width="8" height="8" rx="2" />
            <rect x="13" y="3" width="8" height="8" rx="2" />
            <rect x="3" y="13" width="8" height="8" rx="2" />
            <rect x="13" y="13" width="8" height="8" rx="2" />
        </svg>
    ) : (
        <svg viewBox="0 0 24 24" className="w-[22px] h-[22px]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="8" height="8" rx="2" />
            <rect x="13" y="3" width="8" height="8" rx="2" />
            <rect x="3" y="13" width="8" height="8" rx="2" />
            <rect x="13" y="13" width="8" height="8" rx="2" />
        </svg>
    );

const IconWhatWeDo = ({ active }: { active: boolean }) =>
    active ? (
        <svg viewBox="0 0 24 24" className="w-[22px] h-[22px]" fill="currentColor">
            <path d="M6 2a2 2 0 0 0-2 2v2h16V4a2 2 0 0 0-2-2H6z" />
            <path d="M4 8v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8H4z" />
        </svg>
    ) : (
        <svg viewBox="0 0 24 24" className="w-[22px] h-[22px]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="7" width="20" height="14" rx="2" />
            <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
        </svg>
    );

const IconHowWeWork = ({ active }: { active: boolean }) =>
    active ? (
        <svg viewBox="0 0 24 24" className="w-[22px] h-[22px]" fill="currentColor">
            <circle cx="12" cy="12" r="3" />
            <path d="M12 2v3M12 19v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M2 12h3M19 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
        </svg>
    ) : (
        <svg viewBox="0 0 24 24" className="w-[22px] h-[22px]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            <circle cx="12" cy="12" r="3" />
            <path d="M12 2v3M12 19v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M2 12h3M19 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12" />
        </svg>
    );

const IconContact = ({ active }: { active: boolean }) =>
    active ? (
        <svg viewBox="0 0 24 24" className="w-[22px] h-[22px]" fill="currentColor">
            <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
        </svg>
    ) : (
        <svg viewBox="0 0 24 24" className="w-[22px] h-[22px]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <path d="m2 7 10 7 10-7" />
        </svg>
    );

const Header = ({ activeTab, setActiveTab, isDarkMode, toggleTheme }: HeaderProps) => {
    const tabs = ["Overview", "What We Do", "How We Work", "Industry", "Project", "Case Study"];

    const mobileNavItems = [
        { tab: "Overview", label: "Overview", Icon: IconOverview },
        { tab: "What We Do", label: "What We Do", Icon: IconWhatWeDo },
        { tab: "How We Work", label: "How We Work", Icon: IconHowWeWork },
        { tab: "Contact", label: "Contact", Icon: IconContact },
    ];

    return (
        <>
            <header className={`w-full py-2 px-4 md:px-8 flex items-center justify-between sticky top-0 z-40 transition-colors duration-500 bg-white ${isDarkMode ? "border-b border-black/5" : "border-b border-black/5"}`}>

                {/* ── Branding ────────────────────────────────────────── */}
                <div className="flex items-center">
                    <span className="text-[10px] font-black uppercase tracking-widest text-third/40">
                        Powered by Udyami Manch
                    </span>
                </div>

                {/* ── Pill Navigation ─────────────────────────────────── */}
                <nav className="hidden md:flex items-center rounded-full p-1 border transition-colors duration-500 bg-white border-black/10 shadow-sm">
                    {tabs.map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-4 py-1 rounded-full text-[10px] font-semibold transition-all duration-300 ${activeTab === tab
                                ? "bg-third text-white shadow-md"
                                : "text-third/60 hover:text-third"
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </nav>

                {/* ── Right Icons ─────────────────────────────────────── */}
                <div className="flex items-center gap-3">

                    {/* Our DNA Button */}
                    <div className="flex items-center rounded-full p-1 border border-black/10 bg-white shadow-sm transition-colors duration-500">
                        <button
                            onClick={() => setActiveTab("Our DNA")}
                            className={`px-4 py-1 rounded-full text-[10px] font-semibold transition-all duration-300 active:scale-95 text-center flex items-center justify-center ${activeTab === "Our DNA"
                                ? "bg-third text-white"
                                : "bg-white text-third/60 hover:text-third"
                                }`}
                        >
                            Our DNA
                        </button>
                    </div>

                    {/* Contact Box — hidden on mobile (accessible via bottom nav) */}
                    <div className="hidden md:flex items-center rounded-full p-1 border border-black/10 bg-white shadow-sm transition-colors duration-500">
                        <button
                            onClick={() => setActiveTab("Contact")}
                            className={`px-4 py-1 rounded-full text-[10px] font-semibold transition-all duration-300 active:scale-95 text-center flex items-center justify-center ${activeTab === "Contact"
                                ? "bg-third text-white"
                                : "bg-white text-third/60 hover:text-third"
                                }`}
                        >
                            Contact
                        </button>
                    </div>

                </div>
            </header>

            {/* ── iOS-Style Mobile Tab Bar ──────────────────────────── */}
            <nav
                className="md:hidden fixed bottom-0 left-0 right-0 z-50"
                style={{
                    background: "rgba(249,249,249,0.92)",
                    backdropFilter: "blur(20px) saturate(180%)",
                    WebkitBackdropFilter: "blur(20px) saturate(180%)",
                    borderTop: "0.5px solid rgba(0,0,0,0.12)",
                }}
            >
                <div className="flex items-end justify-around px-1 pt-1 pb-2">
                    {mobileNavItems.map(({ tab, label, Icon }) => {
                        const isActive = activeTab === tab;
                        return (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className="flex flex-col items-center gap-0.5 min-w-[60px] active:scale-95 transition-transform duration-100"
                            >
                                <span className={`transition-colors duration-200 ${isActive ? "text-third" : "text-[#8e8e93]"}`}>
                                    <Icon active={isActive} />
                                </span>
                                <span
                                    className="transition-colors duration-200 leading-none"
                                    style={{
                                        fontSize: "10px",
                                        fontWeight: isActive ? 600 : 400,
                                        color: isActive ? "var(--color-third, #1a1a2e)" : "#8e8e93",
                                        letterSpacing: "0.01em",
                                    }}
                                >
                                    {label}
                                </span>
                            </button>
                        );
                    })}
                </div>
            </nav>
        </>
    );
};

export default Header;
