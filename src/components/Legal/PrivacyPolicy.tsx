"use client";

import React from "react";
import { Mail, Phone, Globe } from "lucide-react";

const PrivacyPolicy = ({ isDarkMode }: { isDarkMode: boolean }) => {
    return (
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
    );
};

export default PrivacyPolicy;
