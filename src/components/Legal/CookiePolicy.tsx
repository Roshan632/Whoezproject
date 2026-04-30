"use client";

import React from "react";
import { Mail, Phone, Globe, X, Check } from "lucide-react";

const CookiePolicy = ({ isDarkMode }: { isDarkMode: boolean }) => {
    return (
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <header>
                <h2 className={`text-5xl font-black mb-4 ${isDarkMode ? "text-white" : "text-third"}`}>Cookies Policy</h2>
                <p className="text-[10px] font-bold uppercase tracking-widest text-third/40">Last Updated: June 25, 2025</p>
            </header>

            <div className="space-y-10 text-base">
                <p className="font-medium text-lg leading-relaxed">
                    At Whoez Group, we don&apos;t just build great software—we believe in building trust too. That starts right here, with how we handle cookies on our website. Like most modern websites, we use cookies to keep things running smoothly, understand what&apos;s working (and what&apos;s not), and improve your overall experience when you visit whoezgroup.com.
                </p>
                <p className="font-medium leading-relaxed">
                    This page explains exactly what cookies are, what cookies we use, why we use them, and what choices you have.
                </p>

                <section id="what-are" className="space-y-4">
                    <h3 className={`text-sm font-black uppercase text-third ${isDarkMode ? "text-white/60" : "text-third"}`}>What Are Cookies?</h3>
                    <p className="leading-relaxed">
                        When you visit whoezgroup.com, a small data file—called a cookie—is stored on your device. It&apos;s a standard part of how modern websites work. Cookies don&apos;t collect sensitive data or install anything. Instead, they quietly support a smoother browsing experience by remembering simple, helpful details — like the pages you visited, what content you found useful, or the form you nearly submitted.
                    </p>
                    <p className="leading-relaxed">
                        At Whoez Group, we use cookies only to improve your interaction with our website. They help us better understand how our content performs, so we can keep refining the experience for real users like you – founders, product owners, and tech leaders looking for real solutions.
                    </p>
                    <p className="leading-relaxed font-bold">
                        We don&apos;t use cookies to track you personally. We don&apos;t sell data. And we never compromise your trust for convenience.
                    </p>
                </section>

                <section id="why-matter" className="space-y-4">
                    <h3 className={`text-sm font-black uppercase text-third ${isDarkMode ? "text-white/60" : "text-third"}`}>Why Cookies Matter (and Why We Use Them)</h3>
                    <p className="leading-relaxed">
                        We&apos;re not in the business of data mining. We don&apos;t track you across the web or sell your information. We use cookies for one simple reason: to make your time on our website as helpful and seamless as possible.
                    </p>
                    <p className="leading-relaxed">Here&apos;s what they help us do:</p>
                    <ul className="space-y-2 list-disc pl-5 font-medium">
                        <li>Keep the website functioning properly</li>
                        <li>Understand which pages visitors spend time on</li>
                        <li>Make informed decisions to improve performance, structure, and content</li>
                        <li>Remember simple things, like whether you&apos;ve filled out a form or clicked a CTA</li>
                    </ul>
                    <p className="leading-relaxed">
                        Our goal isn&apos;t to collect personal data—it&apos;s to understand how well our site serves people who are exploring custom software solutions, just like the ones we build.
                    </p>
                </section>

                <section id="types" className="space-y-6">
                    <h3 className={`text-sm font-black uppercase text-third ${isDarkMode ? "text-white/60" : "text-third"}`}>The Types of Cookies We Use</h3>
                    <p className="leading-relaxed">We keep our cookie usage lean and purposeful. Here&apos;s a breakdown:</p>

                    <div className="space-y-6">
                        <div>
                            <h4 className={`text-lg font-black mb-2 ${isDarkMode ? "text-white/90" : "text-third"}`}>Essential Cookies</h4>
                            <p className="leading-relaxed">These are non-negotiable. They keep the website running: form handling, page transitions, and secure loading. Without them, the site wouldn&apos;t function correctly.</p>
                        </div>
                        <div>
                            <h4 className={`text-lg font-black mb-2 ${isDarkMode ? "text-white/90" : "text-third"}`}>Performance & Analytics Cookies</h4>
                            <p className="leading-relaxed">We use Google Analytics to understand general user behavior, like which pages people land on, how long they stay, or which buttons get clicked. We use this data (anonymized and aggregated) to improve our content and structure. This helps potential clients—like you—find what they need faster.</p>
                        </div>
                        <div>
                            <h4 className={`text-lg font-black mb-2 ${isDarkMode ? "text-white/90" : "text-third"}`}>Functional Cookies</h4>
                            <p className="leading-relaxed">These help us remember preferences you&apos;ve set (like region or language), so you don&apos;t have to reset them on each visit. Again, no personally identifying data—just simple UX helpers.</p>
                        </div>
                    </div>
                </section>

                <section id="no-tracking" className="space-y-4">
                    <h3 className={`text-sm font-black uppercase text-third ${isDarkMode ? "text-white/60" : "text-third"}`}>No Advertising. No Tracking. No Nonsense.</h3>
                    <p className="leading-relaxed">Let&apos;s be clear:</p>
                    <ul className="space-y-4">
                        <li className="flex items-center gap-3 text-secondary font-bold">
                            <X className="w-5 h-5 flex-shrink-0" /> We don&apos;t run ads
                        </li>
                        <li className="flex items-center gap-3 text-secondary font-bold">
                            <X className="w-5 h-5 flex-shrink-0" /> We don&apos;t use remarketing pixels
                        </li>
                        <li className="flex items-center gap-3 text-secondary font-bold">
                            <X className="w-5 h-5 flex-shrink-0" /> We don&apos;t sell or share cookie data with anyone
                        </li>
                        <li className="flex items-center gap-3 text-secondary font-bold">
                            <Check className="w-5 h-5 flex-shrink-0" /> We use cookies only to improve user experience and understand how our site performs
                        </li>
                    </ul>
                    <p className="leading-relaxed">
                        We run a straightforward business. You come to us to explore custom software or tech partnership opportunities—we&apos;re here to support that, not sell your browsing behavior.
                    </p>
                </section>

                <section id="manage" className="space-y-4">
                    <h3 className={`text-sm font-black uppercase text-third ${isDarkMode ? "text-white/60" : "text-third"}`}>How to Manage Cookies (If You&apos;d Like To)</h3>
                    <p className="leading-relaxed">
                        You can change how cookies behave in your browser settings. Most modern browsers let you block, delete, or limit cookies anytime. It&apos;s totally your call.
                    </p>
                    <p className="leading-relaxed">Here are quick links to manage settings:</p>
                    <div className="flex flex-wrap gap-6 font-bold text-primary">
                        <a href="#" className="hover:underline">Chrome</a>
                        <a href="#" className="hover:underline">Firefox</a>
                        <a href="#" className="hover:underline">Safari</a>
                        <a href="#" className="hover:underline">Edge</a>
                    </div>
                    <p className="leading-relaxed italic text-sm">
                        Disabling some cookies may affect how parts of our site behave, like form submissions or interactive content, but the core information will always remain available.
                    </p>
                </section>

                <section id="consent" className="space-y-4">
                    <h3 className={`text-sm font-black uppercase text-third ${isDarkMode ? "text-white/60" : "text-third"}`}>Your Consent</h3>
                    <p className="leading-relaxed">
                        When you use our website, you&apos;re giving us permission to use cookies in the ways described above. If you&apos;d prefer otherwise, you can disable cookies via your browser anytime.
                    </p>
                    <p className="leading-relaxed font-black">
                        We keep things clear and straightforward—no hidden scripts, no silent tracking, no surprises.
                    </p>
                </section>

                <section id="question" className="space-y-4 pt-8">
                    <h3 className={`text-sm font-black uppercase text-third ${isDarkMode ? "text-white/60" : "text-third"}`}>Questions or Concerns?</h3>
                    <p className="leading-relaxed">
                        Have questions about how we use cookies, or anything else about how we handle information on this site? Just reach out. We&apos;re happy to explain.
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

export default CookiePolicy;
