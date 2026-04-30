"use client";

import React from "react";
import { Mail, Phone, Globe } from "lucide-react";

const TermsOfUse = ({ isDarkMode }: { isDarkMode: boolean }) => {
    return (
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
    );
};

export default TermsOfUse;
