'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
    ArrowLeft, ArrowRight, CheckCircle2,
    User, Briefcase, CalendarCheck, Star,
    Download, Share2, MessageCircle
} from 'lucide-react';
import { generatePDF, sharePDF } from '@/utils/pdfGenerator';

// ─── Constants ────────────────────────────────────────────────────────────────

const SERVICE_CATEGORIES = [
    {
        id: 'legal',
        label: 'Legal Foundation',
        desc: 'Company registration, compliance, contracts, IP, HR manuals, etc.',
        roles: [
            'Company Registration Specialist',
            'Contract & Agreement Drafter',
            'HR Policy & Compliance Expert',
            'Intellectual Property Consultant',
            'Tax & Regulatory Advisor',
            'Other (Legal)',
        ],
    },
    {
        id: 'digital',
        label: 'Digital Product',
        desc: 'UI/UX, web & mobile development, SaaS, APIs, QA, DevOps.',
        roles: [
            'UI/UX Designer',
            'Frontend Developer',
            'Backend Developer',
            'Mobile App Developer (iOS / Android)',
            'Full-Stack Developer',
            'SaaS / API Architect',
            'QA & Testing Engineer',
            'DevOps / Cloud Engineer',
            'Graphic Designer',
            'Other (Digital)',
        ],
    },
    {
        id: 'growth',
        label: 'Growth Engineer',
        desc: 'Brand strategy, SEO, digital marketing, social media, influencer & retention.',
        roles: [
            'Brand Strategist',
            'Digital Marketing Specialist',
            'SEO & Content Writer',
            'Social Media Manager',
            'Video / Creative Producer',
            'Funnel & Conversion Strategist',
            'Email & Retention Marketer',
            'Influencer Marketing Manager',
            'Market Research Analyst',
            'Other (Growth)',
        ],
    },
    {
        id: 'optimization',
        label: 'Optimization Layer',
        desc: 'Security, analytics, performance, automation, cloud cost & data migration.',
        roles: [
            'Performance & Technical Auditor',
            'Analytics & Tracking Specialist',
            'Security & Hardening Expert',
            'Process Automation Engineer',
            'Cloud Cost Optimizer',
            'Data Migration Specialist',
            'Conversion Rate Optimizer',
            'Accessibility Compliance Specialist',
            'Other (Optimization)',
        ],
    },
];

const WORK_TYPES = ['Full-Time Employee', 'Part-Time Employee', 'Freelancer / Contractor', 'Internship'];
const AVAILABILITY_OPTIONS = ['Immediately', 'Within 2 weeks', 'Within 1 month', 'Within 3 months'];
const EXPERIENCE_LEVELS = ['No experience (Student / Fresher)', '1–2 years', '3–5 years', '6–10 years', '10+ years'];
const HOURS_OPTIONS = ['Less than 10 hrs/week', '10–20 hrs/week', '20–40 hrs/week', 'Full-time (40+ hrs/week)'];

// ─── Step Config ──────────────────────────────────────────────────────────────

const STEPS = [
    { id: 1, name: 'Your Identity', icon: User },
    { id: 2, name: 'Service Area', icon: Briefcase },
    { id: 3, name: 'Availability', icon: CalendarCheck },
    { id: 4, name: 'Your Pitch', icon: Star },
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
    location: string;
    linkedinOrPortfolio: string;
}
interface Step2Data {
    category: string;
    role: string;
    otherRole: string;
    experienceLevel: string;
    toolsAndSkills: string;
}
interface Step3Data {
    workType: string;
    availability: string;
    hoursPerWeek: string;
    expectedRate: string;
    remoteOk: string;
}
interface Step4Data {
    whyWhoez: string;
    biggestProject: string;
    resumeLink: string;
    portfolioLink: string;
    referralCode: string;
}

// ─── Step Components ──────────────────────────────────────────────────────────

function Step1Form({ d, set }: { d: Step1Data; set: (v: Step1Data) => void }) {
    const upd = (k: keyof Step1Data) => (e: React.ChangeEvent<HTMLInputElement>) => set({ ...d, [k]: e.target.value });
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Field label="Full Name" required>
                <input className={base} placeholder="e.g. Sita Sharma" value={d.fullName} onChange={upd('fullName')} />
            </Field>
            <Field label="Email Address" required>
                <input className={base} type="email" placeholder="you@example.com" value={d.email} onChange={upd('email')} />
            </Field>
            <Field label="Phone / WhatsApp" required>
                <input className={base} type="tel" placeholder="+977 98XXXXXXXX" value={d.phone} onChange={upd('phone')} />
            </Field>
            <Field label="City, Country" required hint="Where are you currently based?">
                <input className={base} placeholder="e.g. Kathmandu, Nepal" value={d.location} onChange={upd('location')} />
            </Field>
            <Field label="LinkedIn / Portfolio URL" hint="Optional but strongly recommended">
                <input className={base} type="url" placeholder="https://linkedin.com/in/..." value={d.linkedinOrPortfolio} onChange={upd('linkedinOrPortfolio')} />
            </Field>
        </div>
    );
}

function Step2Form({ d, set }: { d: Step2Data; set: (v: Step2Data) => void }) {
    const upd = (k: keyof Step2Data) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => set({ ...d, [k]: e.target.value });
    const selectedCat = SERVICE_CATEGORIES.find(c => c.id === d.category);
    return (
        <div className="flex flex-col gap-5">
            {/* Category tiles */}
            <Field label="Which service area do you want to work in?" required>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-1">
                    {SERVICE_CATEGORIES.map(cat => (
                        <button
                            key={cat.id}
                            type="button"
                            onClick={() => set({ ...d, category: cat.id, role: '', otherRole: '' })}
                            className={`text-left px-4 py-3 rounded-xl border-2 transition-all duration-200
                                ${d.category === cat.id
                                    ? 'border-primary bg-primary/5 dark:bg-primary/10'
                                    : 'border-black/8 dark:border-white/10 hover:border-primary/40'}`}
                        >
                            <p className="text-sm font-bold text-foreground">{cat.label}</p>
                            <p className="text-xs text-black/45 dark:text-white/45 mt-0.5 leading-snug">{cat.desc}</p>
                        </button>
                    ))}
                </div>
            </Field>

            {/* Role dropdown — shown only after category picked */}
            {selectedCat && (
                <>
                    <Field label="Your Specific Role" required>
                        <select
                            className={`${base} cursor-pointer`}
                            value={d.role}
                            onChange={upd('role')}
                        >
                            <option value="">Select your role...</option>
                            {selectedCat.roles.map(r => <option key={r} value={r}>{r}</option>)}
                        </select>
                    </Field>
                    {d.role.startsWith('Other') && (
                        <Field label="Please specify your role" required>
                            <input className={base} placeholder="Describe your exact role..." value={d.otherRole} onChange={upd('otherRole')} />
                        </Field>
                    )}
                </>
            )}

            <Field label="Years of Experience" required>
                <select className={`${base} cursor-pointer`} value={d.experienceLevel} onChange={upd('experienceLevel')}>
                    <option value="">Select experience level...</option>
                    {EXPERIENCE_LEVELS.map(e => <option key={e}>{e}</option>)}
                </select>
            </Field>

            <Field label="Key Tools & Skills" required hint="List the main tools, languages, or platforms you're proficient in.">
                <textarea
                    className={textareaBase}
                    style={{ minHeight: 90 }}
                    placeholder="e.g. React, Figma, SEO, Google Ads, Contract Drafting, Python..."
                    value={d.toolsAndSkills}
                    onChange={upd('toolsAndSkills')}
                />
            </Field>
        </div>
    );
}

function Step3Form({ d, set }: { d: Step3Data; set: (v: Step3Data) => void }) {
    const upd = (k: keyof Step3Data) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => set({ ...d, [k]: e.target.value });

    function Radio({ label, value, field }: { label: string; value: string; field: keyof Step3Data }) {
        return (
            <button
                type="button"
                onClick={() => set({ ...d, [field]: value })}
                className={`text-left px-4 py-2.5 rounded-xl border-2 text-sm font-medium transition-all
                    ${d[field] === value ? 'border-primary bg-primary/5 text-primary' : 'border-black/8 dark:border-white/10 text-foreground hover:border-primary/40'}`}
            >
                {label}
            </button>
        );
    }

    return (
        <div className="flex flex-col gap-6">
            <Field label="Engagement Type" required>
                <div className="grid grid-cols-2 gap-3 mt-1">
                    {WORK_TYPES.map(w => <Radio key={w} label={w} value={w} field="workType" />)}
                </div>
            </Field>
            <Field label="When can you start?" required>
                <div className="grid grid-cols-2 gap-3 mt-1">
                    {AVAILABILITY_OPTIONS.map(a => <Radio key={a} label={a} value={a} field="availability" />)}
                </div>
            </Field>
            <Field label="Hours available per week" required>
                <div className="grid grid-cols-2 gap-3 mt-1">
                    {HOURS_OPTIONS.map(h => <Radio key={h} label={h} value={h} field="hoursPerWeek" />)}
                </div>
            </Field>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Field label="Expected Rate / Salary" hint="Monthly (NPR/USD) or hourly rate, as applicable.">
                    <input className={base} placeholder="e.g. NPR 50,000/mo or $15/hr" value={d.expectedRate} onChange={upd('expectedRate')} />
                </Field>
                <Field label="Open to remote work?" required>
                    <select className={`${base} cursor-pointer`} value={d.remoteOk} onChange={upd('remoteOk')}>
                        <option value="">Select...</option>
                        <option>Yes, fully remote</option>
                        <option>Hybrid preferred</option>
                        <option>On-site only</option>
                    </select>
                </Field>
            </div>
        </div>
    );
}

function Step4Form({ d, set }: { d: Step4Data; set: (v: Step4Data) => void }) {
    const updTA = (k: keyof Step4Data) => (e: React.ChangeEvent<HTMLTextAreaElement>) => set({ ...d, [k]: e.target.value });
    const updIn = (k: keyof Step4Data) => (e: React.ChangeEvent<HTMLInputElement>) => set({ ...d, [k]: e.target.value });
    return (
        <div className="flex flex-col gap-6">
            <Field label="Why do you want to work with Whoez Group?" required hint="Tell us what excites you about our vision and how you align with our mission.">
                <textarea className={textareaBase} style={{ minHeight: 120 }} placeholder="Share your motivation..." value={d.whyWhoez} onChange={updTA('whyWhoez')} />
            </Field>
            <Field label="Describe your most impactful project" required hint="What was it, what did you do, and what was the result? Be specific.">
                <textarea className={textareaBase} style={{ minHeight: 120 }} placeholder="Project name, your role, outcome, metrics..." value={d.biggestProject} onChange={updTA('biggestProject')} />
            </Field>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Field label="Resume / CV Link" hint="Google Drive, Notion, or any public link">
                    <input className={base} type="url" placeholder="https://drive.google.com/..." value={d.resumeLink} onChange={updIn('resumeLink')} />
                </Field>
                <Field label="Portfolio / Work Samples Link" hint="Behance, GitHub, Dribbble, etc.">
                    <input className={base} type="url" placeholder="https://github.com/..." value={d.portfolioLink} onChange={updIn('portfolioLink')} />
                </Field>
                <Field label="Referral Code" hint="If someone at Whoez Group referred you">
                    <input className={base} placeholder="e.g. WG-REF-XXXX" value={d.referralCode} onChange={updIn('referralCode')} />
                </Field>
            </div>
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

export default function HRPage() {
    const [step, setStep] = useState(1);
    const [submitted, setSubmitted] = useState(false);

    const [s1, setS1] = useState<Step1Data>({ fullName: '', email: '', phone: '', location: '', linkedinOrPortfolio: '' });
    const [s2, setS2] = useState<Step2Data>({ category: '', role: '', otherRole: '', experienceLevel: '', toolsAndSkills: '' });
    const [s3, setS3] = useState<Step3Data>({ workType: '', availability: '', hoursPerWeek: '', expectedRate: '', remoteOk: '' });
    const [s4, setS4] = useState<Step4Data>({ whyWhoez: '', biggestProject: '', resumeLink: '', portfolioLink: '', referralCode: '' });

    const isReview = step === 5;
    const indicatorStep = isReview ? 4 : step;
    const catLabel = SERVICE_CATEGORIES.find(c => c.id === s2.category)?.label ?? '';

    if (submitted) {
        return (
            <div className="min-h-screen bg-[#FAFAFA] dark:bg-[#0A0A0A] flex flex-col items-center justify-start pt-10 px-4 text-center gap-5">
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
                    <CheckCircle2 size={38} className="text-primary" />
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-foreground font-sans mt-2">Application Filled!</h1>
                <p className="text-black/55 dark:text-white/55 max-w-md text-base leading-relaxed">
                    Thanks, <strong className="text-foreground">{s1.fullName}</strong>! Our team will review your application for the <strong className="text-foreground">{catLabel}</strong> role and reach out via <strong className="text-foreground">{s1.email}</strong> shortly.
                </p>

                <div className="flex flex-wrap justify-center gap-3 mt-4">
                    <button
                        onClick={async () => {
                            const sections = [
                                { title: 'Identity', data: { 'Full Name': s1.fullName, 'Email': s1.email, 'Phone': s1.phone, 'Location': s1.location, 'LinkedIn': s1.linkedinOrPortfolio } as Record<string, string> },
                                { title: 'Expertise', data: { 'Service Area': catLabel, 'Role': s2.role.startsWith('Other') ? s2.otherRole : s2.role, 'Experience': s2.experienceLevel, 'Tools & Skills': s2.toolsAndSkills } as Record<string, string> },
                                { title: 'Availability', data: { 'Type': s3.workType, 'Start': s3.availability, 'Hours': s3.hoursPerWeek, 'Rate': s3.expectedRate, 'Remote': s3.remoteOk } as Record<string, string> },
                                { title: 'Pitch', data: { 'Why Whoez': s4.whyWhoez, 'Project': s4.biggestProject, 'Resume': s4.resumeLink, 'Portfolio': s4.portfolioLink } as Record<string, string> }
                            ];
                            const doc = await generatePDF('hr', 'Hiring Application', sections, `Application_${s1.fullName.replace(/\s+/g, '_')}.pdf`);
                            doc.save(`Application_${s1.fullName.replace(/\s+/g, '_')}.pdf`);
                        }}
                        className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white dark:bg-[#1A1A1A] border border-black/10 dark:border-white/10 text-sm font-bold hover:bg-black/5 dark:hover:bg-white/5 transition-all shadow-sm"
                    >
                        <Download size={16} /> Download Copy
                    </button>

                    <button
                        onClick={() => window.open('https://link.whoezgroup.com', '_blank')}
                        className="flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-white text-sm font-bold hover:scale-[1.02] active:scale-95 transition-all shadow-md shadow-primary/20"
                    >
                        <Share2 size={16} /> Share Now
                    </button>
                </div>

                <div className="flex flex-col gap-2 mt-2 p-4 bg-white dark:bg-[#131313] border border-black/5 dark:border-white/10 rounded-2xl max-w-sm w-full mx-auto">
                    <p className="text-[10px] font-bold text-black/60 dark:text-white/60 uppercase tracking-widest text-center leading-relaxed">
                        Download and Share the Application to our WhatsApp, Email or Other Social Medias.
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

                <Link href="/" className="mt-4 px-8 py-3.5 rounded-full text-sm font-semibold text-black/40 dark:text-white/40 hover:text-foreground transition-all">
                    Back to Home
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#FAFAFA] dark:bg-[#0A0A0A] py-12 px-4 sm:px-6 font-sans">
            <div className="max-w-3xl mx-auto">
                <StepIndicator current={indicatorStep} />

                {/* Card */}
                <div className="bg-white dark:bg-[#131313] border border-black/5 dark:border-white/10 rounded-3xl shadow-sm overflow-hidden">

                    {/* Header */}
                    <div className="px-8 pt-8 pb-6 border-b border-black/5 dark:border-white/10">
                        {isReview ? (
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                                    <CheckCircle2 size={20} className="text-primary" />
                                </div>
                                <div>
                                    <h1 className="text-2xl font-bold text-foreground">Review Your Application</h1>
                                    <p className="text-xs text-black/45 dark:text-white/45 mt-0.5">Confirm your details then hit Submit.</p>
                                </div>
                            </div>
                        ) : (
                            <>
                                <p className="text-xs font-bold text-primary uppercase tracking-widest mb-1">Step {step} of 4</p>
                                <h1 className="text-2xl font-bold text-foreground">{STEPS[step - 1].name}</h1>
                                <p className="text-sm text-black/45 dark:text-white/45 mt-1">
                                    {step === 1 && 'Tell us who you are so we know how to reach you.'}
                                    {step === 2 && 'Select the Whoez Group service area you want to contribute to.'}
                                    {step === 3 && 'Let us know when and how you can engage with us.'}
                                    {step === 4 && 'Show us why you\'d be a great fit. This is your chance to stand out.'}
                                </p>
                            </>
                        )}
                    </div>

                    {/* Body */}
                    <div className="px-8 py-8">
                        {step === 1 && <Step1Form d={s1} set={setS1} />}
                        {step === 2 && <Step2Form d={s2} set={setS2} />}
                        {step === 3 && <Step3Form d={s3} set={setS3} />}
                        {step === 4 && <Step4Form d={s4} set={setS4} />}
                        {isReview && (
                            <div className="space-y-4">
                                <RSection title="Your Identity" num={1}>
                                    <RRow label="Full Name" value={s1.fullName} />
                                    <RRow label="Email" value={s1.email} />
                                    <RRow label="Phone" value={s1.phone} />
                                    <RRow label="Location" value={s1.location} />
                                    <RRow label="LinkedIn / Portfolio" value={s1.linkedinOrPortfolio} />
                                </RSection>
                                <RSection title="Service Expertise" num={2}>
                                    <RRow label="Service Area" value={catLabel} />
                                    <RRow label="Role" value={s2.role.startsWith('Other') ? s2.otherRole : s2.role} />
                                    <RRow label="Experience" value={s2.experienceLevel} />
                                    <div className="col-span-2">
                                        <RRow label="Tools & Skills" value={s2.toolsAndSkills} />
                                    </div>
                                </RSection>
                                <RSection title="Availability & Terms" num={3}>
                                    <RRow label="Engagement Type" value={s3.workType} />
                                    <RRow label="Start Date" value={s3.availability} />
                                    <RRow label="Hours / Week" value={s3.hoursPerWeek} />
                                    <RRow label="Expected Rate" value={s3.expectedRate} />
                                    <RRow label="Remote" value={s3.remoteOk} />
                                </RSection>
                                <RSection title="Your Pitch" num={4}>
                                    <div className="col-span-2 flex flex-col gap-3">
                                        <RRow label="Why Whoez Group?" value={s4.whyWhoez} />
                                        <RRow label="Most Impactful Project" value={s4.biggestProject} />
                                        <RRow label="Resume Link" value={s4.resumeLink} />
                                        <RRow label="Portfolio Link" value={s4.portfolioLink} />
                                        <RRow label="Referral Code" value={s4.referralCode} />
                                    </div>
                                </RSection>
                            </div>
                        )}
                    </div>

                    {/* Footer */}
                    <div className="px-8 pb-8 pt-5 border-t border-black/5 dark:border-white/10 flex items-center justify-between gap-4">
                        {step === 1 ? (
                            <Link href="/" className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium text-foreground hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                                <ArrowLeft size={15} /> Back to Site
                            </Link>
                        ) : (
                            <button onClick={() => setStep(s => s - 1)} className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium text-foreground hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                                <ArrowLeft size={15} /> Back
                            </button>
                        )}
                        {isReview ? (
                            <div className="flex gap-3">
                                <button
                                    onClick={async () => {
                                        const sections = [
                                            { title: 'Identity', data: { 'Full Name': s1.fullName, 'Email': s1.email, 'Phone': s1.phone, 'Location': s1.location, 'LinkedIn': s1.linkedinOrPortfolio } as Record<string, string> },
                                            { title: 'Expertise', data: { 'Service Area': catLabel, 'Role': s2.role.startsWith('Other') ? s2.otherRole : s2.role, 'Experience': s2.experienceLevel, 'Tools & Skills': s2.toolsAndSkills } as Record<string, string> },
                                            { title: 'Availability', data: { 'Type': s3.workType, 'Start': s3.availability, 'Hours': s3.hoursPerWeek, 'Rate': s3.expectedRate, 'Remote': s3.remoteOk } as Record<string, string> },
                                            { title: 'Pitch', data: { 'Why Whoez': s4.whyWhoez, 'Project': s4.biggestProject, 'Resume': s4.resumeLink, 'Portfolio': s4.portfolioLink } as Record<string, string> }
                                        ];
                                        const doc = await generatePDF('hr', 'Hiring Application', sections, `Application_${s1.fullName.replace(/\s+/g, '_')}.pdf`);
                                        doc.save(`Application_${s1.fullName.replace(/\s+/g, '_')}.pdf`);
                                    }}
                                    className="px-6 py-3.5 rounded-full bg-white dark:bg-[#1A1A1A] border border-black/10 dark:border-white/10 text-sm font-bold flex items-center gap-2 hover:bg-black/5 dark:hover:bg-white/5 transition-all"
                                >
                                    <Download size={15} /> Save PDF
                                </button>
                                <button onClick={() => setSubmitted(true)} className="px-8 py-3.5 rounded-full bg-primary text-white font-semibold shadow-lg shadow-primary/25 hover:-translate-y-0.5 transition-all duration-200">
                                    Submit Application
                                </button>
                            </div>
                        ) : (
                            <button onClick={() => setStep(s => Math.min(5, s + 1))} className="flex items-center gap-2 px-8 py-3.5 rounded-full bg-primary text-white font-semibold shadow-lg shadow-primary/25 hover:-translate-y-0.5 transition-all duration-200">
                                {step === 4 ? 'Review' : 'Continue'} <ArrowRight size={15} />
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
