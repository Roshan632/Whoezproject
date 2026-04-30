"use client";

import React, { useState } from "react";
import TermsOfUse from "./TermsOfUse";
import PrivacyPolicy from "./PrivacyPolicy";
import CookiePolicy from "./CookiePolicy";

type PolicyTab = "Terms" | "Privacy" | "Cookies";

const Legal = ({ isDarkMode }: { isDarkMode: boolean }) => {
    const [activeTab, setActiveTab] = useState<PolicyTab>("Terms");

    const TOC_TERMS = [
        { id: "misuse", label: "Don't misuse the site." },
        { id: "promises", label: "We're not making promises." },
        { id: "links", label: "We sometimes link to other places." },
        { id: "liability", label: "We're not liable if something goes wrong." },
        { id: "updates", label: "We might update this page." },
        { id: "question", label: "Got a question?" },
    ];

    const TOC_PRIVACY = [
        { id: "who", label: "1. Who We Are" },
        { id: "what", label: "2. What We Collect" },
        { id: "why", label: "3. Why We Collect It" },
        { id: "cookies", label: "4. Cookies & Site Tracking" },
        { id: "access", label: "5. Who Has Access to Your Data" },
        { id: "safe", label: "6. How We Keep Your Data Safe" },
        { id: "rights", label: "7. Your Rights" },
        { id: "external", label: "8. External Services We Reference" },
        { id: "minors", label: "9. We Don't Engage with Minors" },
        { id: "policy-updates", label: "10. Policy Updates" },
        { id: "reach", label: "11. How to Reach Us" },
    ];

    const TOC_COOKIES = [
        { id: "what-are", label: "What Are Cookies?" },
        { id: "why-matter", label: "Why Cookies Matter (and Why We Use Them)" },
        { id: "types", label: "The Types of Cookies We Use" },
        { id: "no-tracking", label: "No Advertising. No Tracking. No Nonsense." },
        { id: "manage", label: "How to Manage Cookies (If You'd Like To)" },
        { id: "consent", label: "Your Consent" },
    ];

    return (
        <div className={`flex-1 flex flex-col w-full transition-colors duration-500 ${isDarkMode ? "bg-[#0a0a0a]" : "bg-[#fffcf9]"}`}>

            {/* Page Header */}
            <section className="w-full pt-20 pb-12 px-8 flex flex-col items-center text-center">
                <p className={`text-[10px] uppercase font-black tracking-[0.2em] mb-4 ${isDarkMode ? "text-white/40" : "text-third/40"}`}>
                    Policies & Guidelines
                </p>
                <h1 className={`text-2xl md:text-3xl font-medium max-w-2xl leading-tight ${isDarkMode ? "text-white" : "text-third"}`}>
                    Review our terms of use, privacy commitments, and cookie usage practices.
                </h1>
            </section>

            {/* Tab Navigation */}
            <div className="max-w-7xl mx-auto w-full px-8 mb-12">
                <div className="flex items-center gap-2 border-b border-black/10 pb-4">
                    {(["Terms", "Privacy", "Cookies"] as PolicyTab[]).map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-6 py-2 rounded-lg text-sm font-black transition-all duration-300 ${activeTab === tab
                                ? "bg-white text-third border-2 border-third shadow-[3px_3px_0px_0px_rgba(29,31,34,1)] -translate-y-0.5"
                                : "text-third/40 hover:text-third"
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
            </div>

            {/* Content Area */}
            <div className="max-w-7xl mx-auto w-full px-8 pb-32 flex flex-col md:flex-row gap-16">

                {/* Sidebar TOC */}
                <aside className="hidden md:block w-64 flex-shrink-0">
                    <div className="sticky top-10">
                        <h4 className={`text-[10px] uppercase font-black tracking-widest mb-8 ${isDarkMode ? "text-white/40" : "text-third"}`}>
                            Table Of Content
                        </h4>
                        <nav className="flex flex-col gap-4">
                            {(activeTab === "Terms" ? TOC_TERMS : (activeTab === "Privacy" ? TOC_PRIVACY : TOC_COOKIES)).map((item) => (
                                <button
                                    key={item.id}
                                    className={`text-xs font-bold text-left leading-relaxed transition-colors hover:text-primary ${isDarkMode ? "text-white/40" : "text-third/40"
                                        }`}
                                >
                                    {item.label}
                                </button>
                            ))}
                        </nav>
                    </div>
                </aside>

                {/* Main Text Content */}
                <main className={`flex-1 max-w-3xl border-l border-black/5 pl-0 md:pl-16 ${isDarkMode ? "text-white/80" : "text-third/80"}`}>
                    {activeTab === "Terms" && <TermsOfUse isDarkMode={isDarkMode} />}
                    {activeTab === "Privacy" && <PrivacyPolicy isDarkMode={isDarkMode} />}
                    {activeTab === "Cookies" && <CookiePolicy isDarkMode={isDarkMode} />}
                </main>
            </div>

        </div>
    );
};

export default Legal;
