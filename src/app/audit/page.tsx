'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
    ArrowLeft, ArrowRight, CheckCircle2,
    Building2, ShieldCheck, TrendingUp, BarChart3,
    User, MousePointer2, Download, Share2, MessageCircle
} from 'lucide-react';
import { generatePDF, sharePDF, calculateScore } from '@/utils/pdfGenerator';

// ─── Constants ────────────────────────────────────────────────────────────────

const INDUSTRY_OPTIONS = [
    'SaaS / Software', 'E-commerce / Retail', 'Fintech / Banking',
    'Healthcare / Biotech', 'Edtech / Education', 'Logistics / Supply Chain',
    'Real Estate / Proptech', 'Manufacturing', 'Agency / Consulting', 'Other'
];

const REVENUE_OPTIONS = [
    'Pre-revenue / Idea Phase',
    'Post-revenue / Early Traction',
    'Scaling ($100k - $1M ARR)',
    'Established ($1M - $10M ARR)',
    'Market Leader ($10M+ ARR)'
];

const TECH_DEBT_LEVELS = [
    'Low (Clean, maintained systems)',
    'Moderate (Some debt, manageable)',
    'High (Difficult to add new features)',
    'Critical (System is fragile/failing)'
];

const STEPS = [
    { id: 1, name: 'The Founder', icon: User },
    { id: 2, name: 'The Entity', icon: Building2 },
    { id: 3, name: 'Infrastructure', icon: ShieldCheck },
    { id: 4, name: 'Growth Moat', icon: TrendingUp },
];

// ─── Shared UI Primitives ─────────────────────────────────────────────────────

const base = 'w-full px-4 py-2.5 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#1A1A1A] text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all placeholder:text-black/30 dark:placeholder:text-white/30';
const textareaBase = `${base} resize-none`;

function Field({ label, required, hint, children }: {
    label: string; required?: boolean; hint?: string; children: React.ReactNode;
}) {
    return (
        <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-foreground">
                {label}{required && <span className="text-red-500 ml-1">*</span>}
            </label>
            {hint && <p className="text-xs text-black/40 dark:text-white/40 -mt-0.5">{hint}</p>}
            {children}
        </div>
    );
}

function StepIndicator({ current }: { current: number }) {
    return (
        <div className="w-full max-w-3xl mx-auto mb-10 mt-2 px-4">
            <div className="flex items-center justify-between">
                {STEPS.map((step, index) => {
                    const Icon = step.icon;
                    const done = step.id < current;
                    const active = step.id === current;
                    return (
                        <React.Fragment key={step.id}>
                            <div className="flex items-center gap-2">
                                <div className={`w-9 h-9 rounded-full flex-shrink-0 flex items-center justify-center transition-all
                                    ${done ? 'bg-primary text-white' : active
                                        ? 'border-[3px] border-primary bg-white dark:bg-[#0A0A0A]'
                                        : 'border-2 border-gray-200 dark:border-white/15 bg-white dark:bg-[#0A0A0A]'}`}
                                >
                                    {done ? <CheckCircle2 size={16} /> : <Icon size={15} className={active ? 'text-primary' : 'text-gray-300 dark:text-gray-600'} />}
                                </div>
                                <div className="hidden sm:flex flex-col">
                                    {step.name.split(' ').map((w, i) => (
                                        <span key={i} className={`text-[10px] leading-tight font-semibold ${done || active ? 'text-primary dark:text-gray-200' : 'text-gray-400'}`}>
                                            {w}
                                        </span>
                                    ))}
                                </div>
                            </div>
                            {index < STEPS.length - 1 && (
                                <div className="flex-1 mx-3">
                                    <div className={`h-[2px] w-full transition-all duration-500 ${step.id < current ? 'bg-primary' : 'bg-gray-200 dark:bg-white/10'}`} />
                                </div>
                            )}
                        </React.Fragment>
                    );
                })}
            </div>
        </div>
    );
}

// ─── Form Data Types ──────────────────────────────────────────────────────────

interface Step1Data {
    fullName: string;
    email: string;
    phone: string;
    foundingRole: string;
}
interface Step2Data {
    companyName: string;
    industry: string;
    currentRevenue: string;
    teamSize: string;
}
interface Step3Data {
    techDebt: string;
    ipOwnership: string;
    legalCompliance: string;
    securityPosture: string;
}
interface Step4Data {
    attributionModel: string;
    compoundMechanics: string;
    biggestBottleneck: string;
}

// ─── Step Components ──────────────────────────────────────────────────────────

function Step1Form({ d, set }: { d: Step1Data; set: (v: Step1Data) => void }) {
    const upd = (k: keyof Step1Data) => (e: React.ChangeEvent<HTMLInputElement>) => set({ ...d, [k]: e.target.value });
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Field label="Full Name" required>
                <input className={base} placeholder="Your Name" value={d.fullName} onChange={upd('fullName')} />
            </Field>
            <Field label="Work Email" required>
                <input className={base} type="email" placeholder="you@company.com" value={d.email} onChange={upd('email')} />
            </Field>
            <Field label="Phone / WhatsApp" required>
                <input className={base} type="tel" placeholder="+977 98XXXXXXXX" value={d.phone} onChange={upd('phone')} />
            </Field>
            <Field label="Founding Role" required hint="e.g. CEO, CTO, Solo Founder">
                <input className={base} placeholder="Your exact role" value={d.foundingRole} onChange={upd('foundingRole')} />
            </Field>
        </div>
    );
}

function Step2Form({ d, set }: { d: Step2Data; set: (v: Step2Data) => void }) {
    const upd = (k: keyof Step2Data) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => set({ ...d, [k]: e.target.value });
    return (
        <div className="flex flex-col gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Field label="Company / Entity Name" required>
                    <input className={base} placeholder="Your startup name" value={d.companyName} onChange={upd('companyName')} />
                </Field>
                <Field label="Industry" required>
                    <select className={base} value={d.industry} onChange={upd('industry')}>
                        <option value="">Select industry...</option>
                        {INDUSTRY_OPTIONS.map(o => <option key={o}>{o}</option>)}
                    </select>
                </Field>
            </div>
            <Field label="Annual Revenue Stage" required>
                <select className={base} value={d.currentRevenue} onChange={upd('currentRevenue')}>
                    <option value="">Select revenue stage...</option>
                    {REVENUE_OPTIONS.map(o => <option key={o}>{o}</option>)}
                </select>
            </Field>
            <Field label="Core Team Size" hint="Including full-time members and key contractors">
                <input className={base} placeholder="e.g. 10 members" value={d.teamSize} onChange={upd('teamSize')} />
            </Field>
        </div>
    );
}

function Step3Form({ d, set }: { d: Step3Data; set: (v: Step3Data) => void }) {
    const upd = (k: keyof Step3Data) => (value: string) => set({ ...d, [k]: value });

    function Radio({ label, value, field }: { label: string; value: string; field: keyof Step3Data }) {
        return (
            <button
                type="button"
                onClick={() => upd(field)(value)}
                className={`text-left px-4 py-2.5 rounded-xl border-2 text-sm font-medium transition-all
                    ${d[field] === value ? 'border-primary bg-primary/5 text-primary' : 'border-black/8 dark:border-white/10 text-foreground hover:border-primary/40'}`}
            >
                {label}
            </button>
        );
    }

    return (
        <div className="flex flex-col gap-6">
            <Field label="Current Technical Debt" required hint="How much of your codebase is problematic?">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-1">
                    {TECH_DEBT_LEVELS.map(l => <Radio key={l} label={l} value={l} field="techDebt" />)}
                </div>
            </Field>

            <Field label="Intellectual Property Status" required hint="Is all IP (code, name, brand) fully owned and documented by the company?">
                <div className="grid grid-cols-2 gap-3 mt-1">
                    <Radio label="Fully Owned & Documented" value="Fully Owned" field="ipOwnership" />
                    <Radio label="Partially Owned / Vague" value="Partially Owned" field="ipOwnership" />
                </div>
            </Field>

            <Field label="Compliance Posture" required hint="Are you audited and compliant with regional legal/tax requirements?">
                <div className="grid grid-cols-2 gap-3 mt-1">
                    <Radio label="Fully Compliant" value="Compliant" field="legalCompliance" />
                    <Radio label="Pending / Working on it" value="Work in Progress" field="legalCompliance" />
                </div>
            </Field>
        </div>
    );
}

function Step4Form({ d, set }: { d: Step4Data; set: (v: Step4Data) => void }) {
    const updTA = (k: keyof Step4Data) => (e: React.ChangeEvent<HTMLTextAreaElement>) => set({ ...d, [k]: e.target.value });

    return (
        <div className="flex flex-col gap-6">
            <Field label="Market Attribution" required hint="Do you have 100% clarity on where every lead/customer is coming from?">
                <select className={base} value={d.attributionModel} onChange={(e) => set({ ...d, attributionModel: e.target.value })}>
                    <option value="">Select mapping level...</option>
                    <option>Full Attribution (We know exactly)</option>
                    <option>Partial Attribution (Vague ideas)</option>
                    <option>No Attribution (We don't know)</option>
                </select>
            </Field>

            <Field label="Compounding Mechanics" required hint="What parts of your business get stronger/cheaper automatically as you grow?">
                <textarea className={textareaBase} style={{ minHeight: 100 }} placeholder="Network effects, brand loyalty, automated referrals..." value={d.compoundMechanics} onChange={updTA('compoundMechanics')} />
            </Field>

            <Field label="What is your biggest current bottleneck?" required hint="What is the one thing preventing you from being 10x larger today?">
                <textarea className={textareaBase} style={{ minHeight: 120 }} placeholder="Technical infrastructure, recruitment, legal chaos, sales velocity..." value={d.biggestBottleneck} onChange={updTA('biggestBottleneck')} />
            </Field>
        </div>
    );
}

// ─── Review ───────────────────────────────────────────────────────────────────

function RRow({ label, value }: { label: string; value: string }) {
    return (
        <div>
            <dt className="text-[11px] font-semibold text-black/40 dark:text-white/40 uppercase tracking-wide mb-0.5">{label}</dt>
            <dd className="text-sm text-foreground break-words">{value || <span className="italic text-black/25 dark:text-white/25">—</span>}</dd>
        </div>
    );
}

function RSection({ title, num, children }: { title: string; num: number; children: React.ReactNode }) {
    return (
        <div className="bg-white dark:bg-[#131313] border border-black/5 dark:border-white/10 rounded-2xl overflow-hidden">
            <div className="px-5 py-3.5 border-b border-black/5 dark:border-white/10 bg-gray-50 dark:bg-[#1A1A1A] flex items-center gap-2.5">
                <span className="w-5 h-5 rounded-full bg-primary text-white text-[10px] font-bold flex items-center justify-center">{num}</span>
                <span className="text-sm font-bold text-foreground">{title}</span>
            </div>
            <div className="p-5">
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3">{children}</dl>
            </div>
        </div>
    );
}

// ─── Main ────────────────────────────────────────────────────────────────────

export default function AuditPage() {
    const [step, setStep] = useState(1);
    const [submitted, setSubmitted] = useState(false);

    const [s1, setS1] = useState<Step1Data>({ fullName: '', email: '', phone: '', foundingRole: '' });
    const [s2, setS2] = useState<Step2Data>({ companyName: '', industry: '', currentRevenue: '', teamSize: '' });
    const [s3, setS3] = useState<Step3Data>({ techDebt: '', ipOwnership: '', legalCompliance: '', securityPosture: '' });
    const [s4, setS4] = useState<Step4Data>({ attributionModel: '', compoundMechanics: '', biggestBottleneck: '' });

    const isReview = step === 5;
    const indicatorStep = isReview ? 4 : step;

    if (submitted) {
        const sections = [
            { title: 'The Founder', data: { 'Full Name': s1.fullName, 'Email': s1.email, 'Phone': s1.phone, 'Role': s1.foundingRole } as Record<string, string> },
            { title: 'The Entity', data: { 'Company': s2.companyName, 'Industry': s2.industry, 'Revenue': s2.currentRevenue, 'Team Size': s2.teamSize } as Record<string, string> },
            { title: 'Infrastructure', data: { 'Tech Debt': s3.techDebt, 'IP Ownership': s3.ipOwnership, 'Compliance': s3.legalCompliance } as Record<string, string> },
            { title: 'Growth Moat', data: { 'Attribution': s4.attributionModel, 'Compounding': s4.compoundMechanics, 'Bottleneck': s4.biggestBottleneck } as Record<string, string> }
        ];
        const { score, level } = calculateScore(sections);

        return (
            <div className="min-h-screen bg-[#FAFAFA] dark:bg-[#0A0A0A] flex flex-col items-center justify-start pt-10 px-4 text-center gap-5">
                <div className="relative">
                    <div className="w-24 h-24 rounded-full bg-primary/10 flex flex-col items-center justify-center border-2 border-primary/20">
                        <span className="text-3xl font-black text-primary">{score}</span>
                        <span className="text-[8px] font-bold uppercase tracking-widest text-primary/60">Score</span>
                    </div>
                    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary text-white text-[8px] font-black uppercase tracking-tighter rounded-full shadow-lg">
                        {level}
                    </div>
                </div>

                <h1 className="text-3xl md:text-4xl font-bold text-foreground font-sans mt-2">Audit Filled!</h1>
                <p className="text-black/55 dark:text-white/55 max-w-md text-base leading-relaxed font-sans">
                    Thanks, <strong className="text-foreground">{s1.fullName}</strong>! Your <strong className="text-primary tracking-widest uppercase">Sovereignty Score</strong> is ready.<br /><br />
                    Expect an email at <strong className="text-foreground">{s1.email}</strong> shortly with your full deep-dive session link.
                </p>

                <div className="flex flex-wrap justify-center gap-3 mt-4 font-sans">
                    <button
                        onClick={async () => {
                            const doc = await generatePDF('audit', 'Infrastructure Audit', sections, `Audit_${s1.fullName.replace(/\s+/g, '_')}.pdf`);
                            doc.save(`Audit_${s1.fullName.replace(/\s+/g, '_')}.pdf`);
                        }}
                        className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white dark:bg-[#1A1A1A] border border-black/10 dark:border-white/10 text-[10px] font-black uppercase tracking-widest hover:bg-black/5 dark:hover:bg-white/5 transition-all shadow-sm"
                    >
                        <Download size={14} /> Download Report
                    </button>

                    <button
                        onClick={() => window.open('https://link.whoezgroup.com', '_blank')}
                        className="flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-white text-[10px] font-black uppercase tracking-widest hover:scale-[1.02] active:scale-95 transition-all shadow-md shadow-primary/20"
                    >
                        <Share2 size={16} /> Share Now
                    </button>
                </div>

                <div className="flex flex-col gap-2 mt-2 p-4 bg-white dark:bg-[#131313] border border-black/5 dark:border-white/10 rounded-2xl max-w-sm w-full mx-auto font-sans">
                    <p className="text-[10px] font-bold text-black/60 dark:text-white/60 uppercase tracking-widest text-center leading-relaxed px-4">
                        Download and Share the Audit Report to our WhatsApp, Email or Other Social Medias.
                    </p>
                    <div className="grid grid-cols-4 gap-3 pt-2 border-t border-black/5 dark:border-white/5 mt-2 w-fit mx-auto">
                        {[
                            {
                                label: "Facebook",
                                url: "https://facebook.com/whoezgroup",
                                icon: (
                                    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor">
                                        <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978 1.602 0 2.703.096 2.703.096v3.154s-1.136-.028-2.203-.028c-1.323 0-1.733.741-1.733 1.86v2.476h3.504l-.447 3.666h-3.057v7.98H9.101z" />
                                    </svg>
                                )
                            },
                            {
                                label: "LinkedIn",
                                url: "https://linkedin.com/company/whoezgroup",
                                icon: (
                                    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor">
                                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                    </svg>
                                )
                            },
                            {
                                label: "Instagram",
                                url: "https://instagram.com/whoezgroup",
                                icon: (
                                    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                                    </svg>
                                )
                            },
                            {
                                label: "TikTok",
                                url: "https://tiktok.com/@whoezgroup",
                                icon: (
                                    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor">
                                        <path d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.06-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.9-.32-1.98-.23-2.8.35-.93.62-1.46 1.73-1.38 2.85.11.96.83 1.83 1.79 2.03.62.11 1.25.1 1.87-.04.85-.24 1.58-.87 1.86-1.71.18-.7.21-1.44.22-2.16V0h.03z" />
                                    </svg>
                                )
                            },
                            {
                                label: "WhatsApp",
                                url: "https://wa.me/9779700167212",
                                icon: (
                                    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor">
                                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                    </svg>
                                )
                            },
                            {
                                label: "X",
                                url: "https://twitter.com/whoezgroup",
                                icon: (
                                    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor">
                                        <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932 6.064-6.932zm-1.293 19.494h2.039L6.482 3.239H4.293l13.315 17.408z" />
                                    </svg>
                                )
                            },
                            {
                                label: "Behance",
                                url: "https://behance.net/whoezgroup",
                                icon: (
                                    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor">
                                        <path d="M22 7h-7v-2h7v2zm-11.5 5c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0-5c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-8.5 13.5v-13.5h5.5c1.1 0 2 .9 2 2s-.9 2-2 2h-2v1.5h2.5c1.1 0 2 .9 2 2s-.9 2-2 2h-6v4zm17.5-6.5c-1.1 0-2 .9-2 2h4c0-1.1-.9-2-2-2zm0-2.5c2.5 0 4.5 2 4.5 4.5s-2 4.5-4.5 4.5-4.5-2-4.5-4.5 2-4.5 4.5-4.5z" />
                                    </svg>
                                )
                            },
                            {
                                label: "Website",
                                url: "https://whoezgroup.com",
                                icon: (
                                    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <circle cx="12" cy="12" r="10" />
                                        <line x1="2" y1="12" x2="22" y2="12" />
                                        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                                    </svg>
                                )
                            }
                        ].map(social => (
                            <a
                                key={social.label}
                                href={social.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-8 h-8 flex items-center justify-center rounded-xl border border-black/5 dark:border-white/10 hover:border-primary hover:bg-black/[0.02] dark:hover:bg-white/[0.02] hover:scale-110 active:scale-95 transition-all duration-300 group shadow-sm dark:bg-white/[0.02]"
                                style={{ backgroundColor: '#FDF8F8' }}
                                aria-label={social.label}
                            >
                                <div className="text-third dark:text-white group-hover:text-primary transition-colors">
                                    {social.icon}
                                </div>
                            </a>
                        ))}
                    </div>
                </div>

                <Link href="/" className="mt-4 px-8 py-3.5 rounded-full text-[10px] font-black uppercase tracking-widest text-black/40 dark:text-white/40 hover:text-foreground transition-all">
                    Return to Infrastructure
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#FAFAFA] dark:bg-[#0A0A0A] py-12 px-4 sm:px-6 font-sans">
            <div className="max-w-3xl mx-auto">
                <StepIndicator current={indicatorStep} />

                <div className="bg-white dark:bg-[#131313] border border-black/5 dark:border-white/10 rounded-3xl shadow-sm overflow-hidden">
                    <div className="px-8 pt-8 pb-6 border-b border-black/5 dark:border-white/10">
                        {isReview ? (
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                                    <BarChart3 size={20} className="text-primary" />
                                </div>
                                <div>
                                    <h1 className="text-2xl font-black uppercase text-foreground">Review Your Data</h1>
                                    <p className="text-xs text-black/45 dark:text-white/45 mt-0.5">Confirm your infrastructure status to decode your score.</p>
                                </div>
                            </div>
                        ) : (
                            <>
                                <p className="text-[10px] font-black text-primary uppercase tracking-[0.3em] mb-1">Audit Phase {step} of 4</p>
                                <h1 className="text-2xl font-black uppercase text-foreground tracking-tight">{STEPS[step - 1].name}</h1>
                                <p className="text-sm text-black/45 dark:text-white/45 mt-1 font-medium">
                                    {step === 1 && 'Establish the founding identity behind the request.'}
                                    {step === 2 && 'Define the market entity and current commercial scale.'}
                                    {step === 3 && 'Diagnose the underlying technical and legal architecture.'}
                                    {step === 4 && 'Identify the levers of compounding value and current constraints.'}
                                </p>
                            </>
                        )}
                    </div>

                    <div className="px-8 py-8">
                        {step === 1 && <Step1Form d={s1} set={setS1} />}
                        {step === 2 && <Step2Form d={s2} set={setS2} />}
                        {step === 3 && <Step3Form d={s3} set={setS3} />}
                        {step === 4 && <Step4Form d={s4} set={setS4} />}
                        {isReview && (
                            <div className="space-y-4">
                                <RSection title="The Founder" num={1}>
                                    <RRow label="FullName" value={s1.fullName} />
                                    <RRow label="Work Email" value={s1.email} />
                                    <RRow label="Phone" value={s1.phone} />
                                    <RRow label="Role" value={s1.foundingRole} />
                                </RSection>
                                <RSection title="The Entity" num={2}>
                                    <RRow label="Company" value={s2.companyName} />
                                    <RRow label="Industry" value={s2.industry} />
                                    <RRow label="Revenue Stage" value={s2.currentRevenue} />
                                    <RRow label="Team Size" value={s2.teamSize} />
                                </RSection>
                                <RSection title="Architecture" num={3}>
                                    <RRow label="Tech Debt" value={s3.techDebt} />
                                    <RRow label="IP Ownership" value={s3.ipOwnership} />
                                    <RRow label="Compliance" value={s3.legalCompliance} />
                                </RSection>
                                <RSection title="Growth Moat" num={4}>
                                    <div className="col-span-2 flex flex-col gap-3">
                                        <RRow label="Attribution" value={s4.attributionModel} />
                                        <RRow label="Compounding" value={s4.compoundMechanics} />
                                        <RRow label="The Bottleneck" value={s4.biggestBottleneck} />
                                    </div>
                                </RSection>
                            </div>
                        )}
                    </div>

                    <div className="px-8 pb-8 pt-5 border-t border-black/5 dark:border-white/10 flex items-center justify-between gap-4">
                        {step === 1 ? (
                            <Link href="/" className="flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-widest text-foreground hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                                <ArrowLeft size={14} /> Back to Site
                            </Link>
                        ) : (
                            <button onClick={() => setStep(s => s - 1)} className="flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-widest text-foreground hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                                <ArrowLeft size={14} /> Back
                            </button>
                        )}
                        {isReview ? (
                            <div className="flex gap-3">
                                <button
                                    onClick={async () => {
                                        const sections = [
                                            { title: 'The Founder', data: { 'Full Name': s1.fullName, 'Email': s1.email, 'Phone': s1.phone, 'Role': s1.foundingRole } as Record<string, string> },
                                            { title: 'The Entity', data: { 'Company': s2.companyName, 'Industry': s2.industry, 'Revenue': s2.currentRevenue, 'Team Size': s2.teamSize } as Record<string, string> },
                                            { title: 'Infrastructure', data: { 'Tech Debt': s3.techDebt, 'IP Ownership': s3.ipOwnership, 'Compliance': s3.legalCompliance } as Record<string, string> },
                                            { title: 'Growth Moat', data: { 'Attribution': s4.attributionModel, 'Compounding': s4.compoundMechanics, 'Bottleneck': s4.biggestBottleneck } as Record<string, string> }
                                        ];
                                        const doc = await generatePDF('audit', 'Infrastructure Audit', sections, `Audit_${s1.fullName.replace(/\s+/g, '_')}.pdf`);
                                        doc.save(`Audit_${s1.fullName.replace(/\s+/g, '_')}.pdf`);
                                    }}
                                    className="px-6 py-3.5 rounded-full bg-white dark:bg-[#1A1A1A] border border-black/10 dark:border-white/10 text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:bg-black/5 dark:hover:bg-white/5 transition-all"
                                >
                                    <Download size={14} /> Save Report
                                </button>
                                <button onClick={() => setSubmitted(true)} className="px-8 py-3.5 rounded-full bg-primary text-white font-black uppercase tracking-widest text-[10px] shadow-lg shadow-primary/25 hover:-translate-y-0.5 transition-all duration-200">
                                    Decode My Score
                                </button>
                            </div>
                        ) : (
                            <button onClick={() => setStep(s => Math.min(5, s + 1))} className="flex items-center gap-2 px-8 py-3.5 rounded-full bg-primary text-white font-black uppercase tracking-widest text-xs shadow-lg shadow-primary/25 hover:-translate-y-0.5 transition-all duration-200">
                                {step === 4 ? 'Review Data' : 'Continue'} <ArrowRight size={14} />
                            </button>
                        )}
                    </div>
                </div>

                <p className="mt-8 text-center text-[10px] font-bold text-black/30 dark:text-white/20 uppercase tracking-[0.2em] leading-relaxed">
                    By submitting this audit, you agree to share your and your entity&apos;s data for the purpose of infrastructure analysis. <br />We value your sovereignty. Your data is encrypted and never shared.
                </p>
            </div>
        </div>
    );
}
