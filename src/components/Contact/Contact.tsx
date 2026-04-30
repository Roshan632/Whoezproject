"use client";

import React, { useState, useEffect } from "react";
import { CheckCircle2, Shield, Lock, MailWarning, ArrowRight, MapPin } from "lucide-react";

const TRUST_POINTS = [
    {
        title: "3-days Risk Free Trial",
        description: "Experience our work before any commitment. No strings attached!",
    },
    {
        title: "Daily Work Status Updates",
        description: "Transparent communication, every day.",
    },
    {
        title: "NDA Before We Talk",
        description: "Your idea stays yours.",
    },
    {
        title: "110% Delivery Commitment",
        description: "We go beyond the promised scope.",
    },
    {
        title: "Weekly Live Demos",
        description: "You see exactly what's being built.",
    },
];

const Contact = ({ isDarkMode }: { isDarkMode: boolean }) => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        message: "",
    });

    const [times, setTimes] = useState<Record<string, string>>({
        nepal: "--:--",
        india: "--:--",
        nz: "--:--",
        australia: "--:--",
        germany: "--:--",
        netherlands: "--:--",
        uk: "--:--",
        us: "--:--",
        canada: "--:--"
    });

    useEffect(() => {
        const updateTimes = () => {
            const now = new Date();
            const formatTime = (timeZone: string) => {
                return now.toLocaleTimeString("en-US", { timeZone, hour12: false, hour: '2-digit', minute: '2-digit' });
            };
            setTimes({
                nepal: formatTime("Asia/Kathmandu"),
                india: formatTime("Asia/Kolkata"),
                nz: formatTime("Pacific/Auckland"),
                australia: formatTime("Australia/Sydney"),
                germany: formatTime("Europe/Berlin"),
                netherlands: formatTime("Europe/Amsterdam"),
                uk: formatTime("Europe/London"),
                us: formatTime("America/New_York"),
                canada: formatTime("America/Toronto")
            });
        };
        updateTimes();
        const interval = setInterval(updateTimes, 1000 * 60);
        return () => clearInterval(interval);
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Form Submitted:", formData);
    };

    return (
        <div className="flex-1 flex flex-col p-8 md:p-16 max-w-7xl mx-auto w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">

                {/* Left: Form Pane */}
                <div className={`p-8 md:p-12 rounded-3xl border shadow-2xl transition-all duration-500 ${isDarkMode ? "bg-white/5 border-white/10 shadow-black/20" : "bg-white border-black/5 shadow-black/5"
                    }`}>
                    <div className="mb-10">
                        <h1 className={`text-4xl font-black tracking-tight leading-tight mb-3 ${isDarkMode ? "text-white" : "text-third"}`}>
                            Let&apos;s Bring Your Vision to Life Together.
                        </h1>
                        <p className={`text-sm font-medium ${isDarkMode ? "text-white/40" : "text-third/40"}`}>
                            Tell us about your idea, and we&apos;ll take it from there.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className={`text-[10px] font-black uppercase tracking-widest ${isDarkMode ? "text-white/40" : "text-third/40"}`}>Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Enter your name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className={`w-full px-4 py-3 rounded-xl border outline-none transition-all duration-300 font-medium text-sm ${isDarkMode ? "bg-white/5 border-white/10 text-white focus:border-primary/50" : "bg-black/[0.02] border-black/5 focus:border-primary/30"
                                        }`}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className={`text-[10px] font-black uppercase tracking-widest ${isDarkMode ? "text-white/40" : "text-third/40"}`}>Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Email we can reach you at"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className={`w-full px-4 py-3 rounded-xl border outline-none transition-all duration-300 font-medium text-sm ${isDarkMode ? "bg-white/5 border-white/10 text-white focus:border-primary/50" : "bg-black/[0.02] border-black/5 focus:border-primary/30"
                                        }`}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className={`text-[10px] font-black uppercase tracking-widest ${isDarkMode ? "text-white/40" : "text-third/40"}`}>Phone Number</label>
                            <div className="flex gap-2">
                                <div className={`px-4 py-3 rounded-xl border flex items-center gap-2 shrink-0 ${isDarkMode ? "bg-white/5 border-white/10 text-white" : "bg-black/[0.02] border-black/5 text-third"
                                    }`}>
                                    <span className="text-xs font-bold whitespace-nowrap">NP +977</span>
                                </div>
                                <input
                                    type="tel"
                                    name="phone"
                                    placeholder="Enter your phone number"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className={`w-full px-4 py-3 rounded-xl border outline-none transition-all duration-300 font-medium text-sm ${isDarkMode ? "bg-white/5 border-white/10 text-white focus:border-primary/50" : "bg-black/[0.02] border-black/5 focus:border-primary/30"
                                        }`}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className={`text-[10px] font-black uppercase tracking-widest ${isDarkMode ? "text-white/40" : "text-third/40"}`}>What&apos;s On Your Mind?</label>
                            <textarea
                                name="message"
                                rows={4}
                                placeholder="Tell us about your idea, technical challenge, or project you'd like to build."
                                value={formData.message}
                                onChange={handleChange}
                                className={`w-full px-4 py-3 rounded-xl border outline-none transition-all duration-300 font-medium text-sm resize-none ${isDarkMode ? "bg-white/5 border-white/10 text-white focus:border-primary/50" : "bg-black/[0.02] border-black/5 focus:border-primary/30"
                                    }`}
                            />
                        </div>

                        <p className={`text-[10px] font-medium italic ${isDarkMode ? "text-white/30" : "text-third/30"}`}>
                            Note: This form is for project inquiries. For jobs, visit our <a href="#" className="text-secondary hover:underline underline-offset-2">Career Page</a>.
                        </p>

                        <button
                            type="submit"
                            className="w-full py-4 rounded-xl bg-third text-white font-black uppercase tracking-widest text-[11px] hover:bg-primary transition-all duration-300 shadow-xl shadow-black/10 active:scale-[0.98] flex items-center justify-center gap-2 group"
                        >
                            Start the Conversation
                            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                        </button>
                    </form>

                    {/* Social Proof Badges */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4 pt-4 border-t border-black/5">
                        {[
                            { label: "NDA Enforced", icon: <Lock className="w-3.5 h-3.5" />, color: "bg-green-50 text-green-700" },
                            { label: "100% Secured", icon: <Shield className="w-3.5 h-3.5" />, color: "bg-primary/10 text-primary" },
                            { label: "Strictly Confidential", icon: <CheckCircle2 className="w-3.5 h-3.5" />, color: "bg-purple-50 text-purple-700" },
                        ].map((badge) => (
                            <div key={badge.label} className={`flex items-center gap-2 justify-center py-2 px-3 rounded-lg ${badge.color} transition-opacity duration-500 ${isDarkMode ? "opacity-90" : "opacity-100"}`}>
                                {badge.icon}
                                <span className="text-[10px] font-black uppercase tracking-tight whitespace-nowrap">{badge.label}</span>
                            </div>
                        ))}
                    </div>

                    {/* Live Map Integration */}
                    <div className="mt-6 pt-6 border-t border-black/5 animate-in fade-in slide-in-from-bottom-5 duration-1000 delay-300">
                        <div className={`w-full h-48 rounded-2xl overflow-hidden border relative group shadow-xl transition-all duration-500 ${isDarkMode ? "bg-white/5 border-white/10 shadow-black/40" : "bg-white border-black/5 shadow-black/10"
                            }`}>
                            <iframe
                                src="https://maps.google.com/maps?q=Rangeli%20Road,%20Bhadrapur%20-%204,%20Jhapa,%20Nepal&t=&z=15&ie=UTF8&iwloc=&output=embed"
                                width="100%"
                                height="100%"
                                style={{ border: 0, filter: isDarkMode ? 'grayscale(1) invert(0.9) contrast(1.2) brightness(0.8)' : 'grayscale(1) contrast(1.1) brightness(1.05)' }}
                                allowFullScreen={false}
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            />
                            <div className="absolute inset-0 pointer-events-none border-2 border-transparent group-hover:border-primary/20 transition-colors rounded-2xl" />
                        </div>
                        <div className="mt-3 flex items-center justify-between gap-3 opacity-60">
                            <span className={`text-[10px] font-medium italic ${isDarkMode ? "text-white/40" : "text-third/40"}`}>
                                Visit us in person or schedule online.
                            </span>
                            <div className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                                <span className={`text-[10px] font-black uppercase tracking-[0.2em] ${isDarkMode ? "text-white/40" : "text-third/40"}`}>Verified Location</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right: Trust Pane */}
                <div className="lg:pt-12">
                    <div className="mb-10">
                        <h2 className={`text-3xl font-black tracking-tight leading-tight mb-4 ${isDarkMode ? "text-white" : "text-third"}`}>
                            What We Offer to Earn Your Trust, and Keep It.
                        </h2>
                        <p className={`text-sm font-medium leading-relaxed max-w-sm ${isDarkMode ? "text-white/40" : "text-third/40"}`}>
                            Long-term collaboration starts with confidence. Here&apos;s how we prove ourselves from Day 1.
                        </p>
                    </div>

                    <div className="flex flex-col gap-8 md:gap-10">
                        {TRUST_POINTS.map((point) => (
                            <div key={point.title} className="flex gap-5 group">
                                <div className="shrink-0 mt-1">
                                    <CheckCircle2 className="w-5 h-5 text-primary" />
                                </div>
                                <div className="flex flex-col">
                                    <span className={`text-sm font-black uppercase tracking-widest ${isDarkMode ? "text-white" : "text-third"}`}>
                                        {point.title}
                                    </span>
                                    <p className={`text-xs font-medium mt-1 transition-colors duration-500 ${isDarkMode ? "text-white/40" : "text-third/40"}`}>
                                        {point.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Time Zones - Card Grid */}
                    <div className="mt-16 sm:mt-20 w-full">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                            {[
                                { name: "Nepal", key: "nepal", code: "NP" },
                                { name: "India", key: "india", code: "IN" },
                                { name: "New Zealand", key: "nz", code: "NZ" },
                                { name: "Australia", key: "australia", code: "AU" },
                                { name: "Germany", key: "germany", code: "DE" },
                                { name: "Netherlands", key: "netherlands", code: "NL" },
                                { name: "United Kingdom", key: "uk", code: "UK" },
                                { name: "United States", key: "us", code: "US" },
                                { name: "Canada", key: "canada", code: "CA" },
                            ].map((country) => (
                                <div key={country.name} className={`flex flex-col p-4 rounded-xl border transition-all duration-300 hover:scale-[1.02] hover:shadow-lg ${isDarkMode ? "bg-white/5 border-white/10 hover:border-white/20 hover:shadow-black/50" : "bg-black/[0.02] border-black/5 hover:border-black/10 hover:shadow-black/5"}`}>
                                    <span className={`text-[11px] font-medium tracking-wide mb-2.5 ${isDarkMode ? "text-white/40" : "text-third/60"}`}>
                                        {country.name}
                                    </span>
                                    <div className="flex items-center gap-3">
                                        <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 border ${isDarkMode ? "bg-white/10 border-white/20" : "bg-white shadow-sm border-black/10"}`}>
                                            <span className={`text-[9px] font-black ${isDarkMode ? "text-white" : "text-third"}`}>{country.code}</span>
                                        </div>
                                        <span className={`text-xs font-bold font-mono tracking-widest ${isDarkMode ? "text-white" : "text-third"}`}>
                                            {times[country.key]}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Contact;
