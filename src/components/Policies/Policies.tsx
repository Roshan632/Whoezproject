"use client";

import React, { useState } from "react";
import { Mail, Phone, Globe, ChevronRight } from "lucide-react";

type PolicyTab = "Terms" | "Privacy" | "Cookies";

const Policies = ({ isDarkMode }: { isDarkMode: boolean }) => {
    const [activeTab, setActiveTab] = useState<PolicyTab>("Terms");

    const TOC_TERMS = [
        { id: "misuse", label: "Don't misuse the site.", target: "misuse" },
        { id: "promises", label: "We're not making promises.", target: "promises" },
        { id: "links", label: "We sometimes link to other places.", target: "links" },
        { id: "liability", label: "We're not liable if something goes wrong.", target: "liability" },
        { id: "updates", label: "We might update this page.", target: "updates" },
        { id: "question", label: "Got a question?", target: "question" },
    ];

    const TOC_PRIVACY = [
        { id: "who", label: "1. Who We Are", target: "who" },
        { id: "what", label: "2. What We Collect", target: "what" },
        { id: "why", label: "3. Why We Collect It", target: "why" },
        { id: "cookies", label: "4. Cookies & Site Tracking", target: "cookies" },
        { id: "access", label: "5. Who Has Access to Your Data", target: "access" },
        { id: "safe", label: "6. How We Keep Your Data Safe", target: "safe" },
        { id: "rights", label: "7. Your Rights", target: "rights" },
        { id: "external", label: "8. External Services We Reference", target: "external" },
        { id: "minors", label: "9. We Don't Engage with Minors", target: "minors" },
        { id: "policy-updates", label: "10. Policy Updates", target: "policy-updates" },
        { id: "reach", label: "11. How to Reach Us", target: "reach" },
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
                            {(activeTab === "Terms" ? TOC_TERMS : (activeTab === "Privacy" ? TOC_PRIVACY : [])).map((item) => (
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

                    {activeTab === "Terms" && (
                        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
                            <header>
                                <h2 className={`text-5xl font-black mb-4 ${isDarkMode ? "text-white" : "text-third"}`}>Terms of Use</h2>
                                <p className="text-[10px] font-bold uppercase tracking-widest text-third/40">Last Updated: June 25, 2025</p>
                            </header>

                            <div className="space-y-8 text-base">
                                <p className="font-medium text-lg italic leading-relaxed">
                                    Welcome. You&apos;re on the Whoez Group website, which means you&apos;re probably here to learn about what we do or get in touch with us. That&apos;s great. We&apos;ve written this page to be simple. No legal gymnastics—just the basics of how this site works, what&apos;s okay, and what&apos;s not.
                                </p>
                                <p className="font-medium leading-relaxed">
                                    If you&apos;re using this site, that means you agree to what&apos;s written here. If something feels off or confusing, feel free to ask us. We&apos;re pretty approachable.
                                </p>

                                <section className="space-y-4">
                                    <h3 className={`text-sm font-black uppercase text-third transition-colors ${isDarkMode ? "text-white/60" : "text-third"}`}>Don&apos;t misuse the site.</h3>
                                    <p className="leading-relaxed">
                                        Everything here—our content, design, case studies, graphics, and code—is ours. We put effort into it, and we expect it to be treated with respect. You can browse, read, share links, and even reference us if you want, but don&apos;t copy our content, scrape our site, or use anything here to pretend to be us.
                                    </p>
                                    <p className="leading-relaxed">
                                        Also, don&apos;t try to break the site. If you do, we&apos;ll notice. And we&apos;ll take action if needed. Fair is fair.
                                    </p>
                                </section>

                                <section className="space-y-4">
                                    <h3 className={`text-sm font-black uppercase text-third ${isDarkMode ? "text-white/60" : "text-third"}`}>We&apos;re not making promises.</h3>
                                    <p className="leading-relaxed">
                                        The information on this website is meant to help you understand what we do. That&apos;s it. We do our best to keep it updated, but things change. We work with different industries, tools evolve, and our processes improve. Use the site to get to know us, not as a binding agreement.
                                    </p>
                                    <p className="leading-relaxed font-medium">
                                        Nothing here guarantees a business relationship, a project timeline, or any outcomes. That only happens when both sides agree and put things in writing.
                                    </p>
                                </section>

                                <section className="space-y-4">
                                    <h3 className={`text-sm font-black uppercase text-third ${isDarkMode ? "text-white/60" : "text-third"}`}>We sometimes link to other places.</h3>
                                    <p className="leading-relaxed">
                                        If you click on a link that takes you off this site—to a blog, a client project, or one of our design portfolios—we&apos;re not responsible for what happens there. Those are third-party sites. Use them at your discretion.
                                    </p>
                                </section>

                                <section className="space-y-4">
                                    <h3 className={`text-sm font-black uppercase text-third ${isDarkMode ? "text-white/60" : "text-third"}`}>We&apos;re not liable if something goes wrong.</h3>
                                    <p className="leading-relaxed">
                                        If you use this site and something breaks—your device acts up, the site&apos;s down, or you misinterpret something we wrote—we&apos;re not responsible for the fallout. We expect you to use this site with common sense, just like we do when we visit other websites.
                                    </p>
                                </section>

                                <section className="space-y-4">
                                    <h3 className={`text-sm font-black uppercase text-third ${isDarkMode ? "text-white/60" : "text-third"}`}>We might update this page.</h3>
                                    <p className="leading-relaxed">
                                        If we change something—update a policy, add a new section, or fix a mistake—we&apos;ll update the date at the top of this page. No big announcements, no email blasts. We assume if you care enough about terms, you&apos;ll check here now and then.
                                    </p>
                                </section>

                                <section className="space-y-4">
                                    <h3 className={`text-sm font-black uppercase text-third ${isDarkMode ? "text-white/60" : "text-third"}`}>Got a question?</h3>
                                    <p className="leading-relaxed">
                                        Reach out. We&apos;ll get back to you with a real answer. No ticket system. No auto-replies. Just people.
                                    </p>
                                </section>
                            </div>

                            <footer className="pt-12 border-t border-black/5 flex flex-col gap-6">
                                <div>
                                    <h4 className={`text-2xl font-black mb-6 ${isDarkMode ? "text-white" : "text-third"}`}>Whoez Group LLP</h4>
                                    <div className="space-y-3">
                                        <div className="flex items-center gap-3 text-sm font-bold">
                                            <Mail className="w-4 h-4 text-primary" /> nepal@whoezgroup.com
                                        </div>
                                        <div className="flex items-center gap-3 text-sm font-bold">
                                            <Phone className="w-4 h-4 text-primary" /> +1 (724) 577-7737
                                        </div>
                                        <div className="flex items-center gap-3 text-sm font-bold">
                                            <Globe className="w-4 h-4 text-primary" /> https://whoezgroup.com
                                        </div>
                                    </div>
                                </div>
                            </footer>
                        </div>
                    )}

                    {activeTab === "Privacy" && (
                        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
                            <header>
                                <h2 className={`text-5xl font-black mb-4 ${isDarkMode ? "text-white" : "text-third"}`}>Privacy Policy</h2>
                                <p className="text-[10px] font-bold uppercase tracking-widest text-third/40">Last Updated: June 25, 2025</p>
                            </header>

                            <div className="space-y-10 text-base">
                                <p className="font-medium text-lg leading-relaxed">
                                    At Whoez Group LLP, we understand the importance of your privacy, especially in today&apos;s digital landscape. As a trusted software partner to businesses across the globe, we believe your data should be handled with clarity, care, and responsibility. This policy outlines exactly what we collect, why, and how we protect it.
                                </p>

                                <section className="space-y-3">
                                    <h3 className={`text-sm font-black uppercase text-third ${isDarkMode ? "text-white/60" : "text-third"}`}>1. Who We Are</h3>
                                    <p className="leading-relaxed">
                                        We&apos;re Whoez. We don&apos;t do buzzwords or overpromises; we build solid software for businesses that need it to perform, scale, and last. We&apos;ve worked with startups validating new ideas, enterprise teams modernizing systems, and agencies needing reliable hands. Our background is deep in design, engineering, and delivery. We&apos;ve built and shipped everything from internal tools to full-scale platforms across industries like real estate, health, logistics, and compliance.
                                    </p>
                                </section>

                                <section className="space-y-3">
                                    <h3 className={`text-sm font-black uppercase text-third ${isDarkMode ? "text-white/60" : "text-third"}`}>2. What We Collect</h3>
                                    <p className="leading-relaxed">
                                        We only collect information when it&apos;s necessary to move a conversation or project forward. That includes your name, email, company name, and project description—only what you choose to share. We also use standard analytics tools to capture anonymized browsing patterns, helping us refine our website and better understand visitor interests.
                                    </p>
                                </section>

                                <section className="space-y-3">
                                    <h3 className={`text-sm font-black uppercase text-third ${isDarkMode ? "text-white/60" : "text-third"}`}>3. Why We Collect It</h3>
                                    <p className="leading-relaxed">
                                        Everything we collect is used to serve you better—nothing more. Whether you&apos;re exploring a collaboration, requesting a proposal, or just saying hello, your information helps us respond thoughtfully and avoid generic replies. We never use your data for advertising or resale. We exist to build software, not traffic lists.
                                    </p>
                                </section>

                                <section className="space-y-3">
                                    <h3 className={`text-sm font-black uppercase text-third ${isDarkMode ? "text-white/60" : "text-third"}`}>4. Cookies & Site Tracking</h3>
                                    <p className="leading-relaxed">
                                        We use cookies and Google Analytics to understand how people navigate our site. This helps us improve performance and content—not track personal behavior. You won&apos;t find retargeting pixels or ad network trackers here. You can disable cookies in your browser settings without affecting your ability to explore our content.
                                    </p>
                                </section>

                                <section className="space-y-3">
                                    <h3 className={`text-sm font-black uppercase text-third ${isDarkMode ? "text-white/60" : "text-third"}`}>5. Who Has Access to Your Data</h3>
                                    <p className="leading-relaxed">
                                        Your data stays private. It&apos;s only seen by relevant team members at Whoez Group—typically a business consultant or project lead. We use secure tools like Gmail and Notion, which follow global security standards. We don&apos;t share your information with advertisers, brokers, or third-party marketers under any circumstance. Ever.
                                    </p>
                                </section>

                                <section className="space-y-3">
                                    <h3 className={`text-sm font-black uppercase text-third ${isDarkMode ? "text-white/60" : "text-third"}`}>6. How We Keep Your Data Safe</h3>
                                    <p className="leading-relaxed">
                                        We secure every touchpoint—form submissions, emails, and internal access—with industry-grade protocols. This includes SSL encryption, access restriction, and internal audits. We don&apos;t store client data on local devices. Everything is managed through secure cloud platforms with proper permissions. Your trust in our platform is never taken for granted.
                                    </p>
                                </section>

                                <section className="space-y-3">
                                    <h3 className={`text-sm font-black uppercase text-third ${isDarkMode ? "text-white/60" : "text-third"}`}>7. Your Rights</h3>
                                    <p className="leading-relaxed">
                                        You&apos;re in full control of your information. At any time, you can ask us to view, update, or delete your data. If we no longer need it, we delete it. To make a request, just email nepal@whoezgroup.com. We respond within a few working days—no legalese or delays involved.
                                    </p>
                                </section>

                                <section className="space-y-3">
                                    <h3 className={`text-sm font-black uppercase text-third ${isDarkMode ? "text-white/60" : "text-third"}`}>8. External Services We Reference</h3>
                                    <p className="leading-relaxed">
                                        Some pages may link to our work on sites such as Dribbble or Behance, or articles hosted on other platforms. While we link only to credible platforms, we don&apos;t control how those websites collect or use data. Please review their individual privacy policies before submitting any information through their forms or tools.
                                    </p>
                                </section>

                                <section className="space-y-3">
                                    <h3 className={`text-sm font-black uppercase text-third ${isDarkMode ? "text-white/60" : "text-third"}`}>9. We Don&apos;t Engage with Minors</h3>
                                    <p className="leading-relaxed">
                                        Whoez Group services are built for professional use. We do not knowingly collect data from individuals under the age of 16. If you&apos;re a parent or guardian and believe your child submitted information through our site, contact us immediately. We&apos;ll remove the data and take appropriate steps to prevent recurrence.
                                    </p>
                                </section>

                                <section className="space-y-3">
                                    <h3 className={`text-sm font-black uppercase text-third ${isDarkMode ? "text-white/60" : "text-third"}`}>10. Policy Updates</h3>
                                    <p className="leading-relaxed">
                                        If we change how we handle data—due to new tools, legal obligations, or better internal practices—we&apos;ll update this page. We won&apos;t bury changes in fine print. Every update is noted by its date, and we&apos;ll always aim to keep you informed and confident in how we handle your data.
                                    </p>
                                </section>

                                <section className="space-y-3">
                                    <h3 className={`text-sm font-black uppercase text-third ${isDarkMode ? "text-white/60" : "text-third"}`}>11. How to Reach Us</h3>
                                    <p className="leading-relaxed">
                                        Have questions about this policy or how we handle data? We&apos;re available, approachable, and happy to clarify anything. Whether you&apos;re a potential client or just visiting, we welcome your inquiry.
                                    </p>
                                </section>
                            </div>

                            <footer className="pt-12 border-t border-black/5 flex flex-col gap-6">
                                <div>
                                    <h4 className={`text-2xl font-black mb-6 ${isDarkMode ? "text-white" : "text-third"}`}>Whoez Group LLP</h4>
                                    <div className="space-y-3">
                                        <div className="flex items-center gap-3 text-sm font-bold">
                                            <Mail className="w-4 h-4 text-primary" /> nepal@whoezgroup.com
                                        </div>
                                        <div className="flex items-center gap-3 text-sm font-bold">
                                            <Phone className="w-4 h-4 text-primary" /> +1 (724) 577-7737
                                        </div>
                                        <div className="flex items-center gap-3 text-sm font-bold">
                                            <Globe className="w-4 h-4 text-primary" /> https://whoezgroup.com
                                        </div>
                                    </div>
                                </div>
                            </footer>
                        </div>
                    )}

                    {activeTab === "Cookies" && (
                        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
                            <header>
                                <h2 className={`text-5xl font-black mb-4 ${isDarkMode ? "text-white" : "text-third"}`}>Cookie Policy</h2>
                                <p className="text-[10px] font-bold uppercase tracking-widest text-third/40">Last Updated: June 25, 2025</p>
                            </header>
                            <div className="space-y-6 text-base">
                                <p className="leading-relaxed font-medium">As mentioned in our Privacy Policy, we use cookies to improve your experience on our site. This is a quick breakdown of what they are and how we use them.</p>
                                <section className="space-y-4">
                                    <h3 className={`text-sm font-black uppercase ${isDarkMode ? "text-white/60" : "text-third"}`}>What are cookies?</h3>
                                    <p className="leading-relaxed">Cookies are small text files stored on your device when you visit a website. They help the site remember your preferences and understand how you interact with the content.</p>
                                </section>
                                <section className="space-y-4">
                                    <h3 className={`text-sm font-black uppercase ${isDarkMode ? "text-white/60" : "text-third"}`}>How we use them.</h3>
                                    <p className="leading-relaxed">We use essential cookies for basic site functionality and analytical cookies (like Google Analytics) to see which pages are most helpful to our visitors. We do not use advertising or tracking cookies.</p>
                                </section>
                                <p className="leading-relaxed">You can manage or disable cookies in your browser settings at any time. For more information, please contact us at <span className="font-bold underline">nepal@whoezgroup.com</span>.</p>
                            </div>
                        </div>
                    )}
                </main>
            </div>

        </div>
    );
};

export default Policies;
