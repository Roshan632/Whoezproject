'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
    ArrowLeft, ArrowRight, CheckCircle2,
    User, Rocket, Clock, Landmark,
    Download, Share2, MessageCircle
} from 'lucide-react';
import { generatePDF, sharePDF } from '@/utils/pdfGenerator';

// ─── Constants ────────────────────────────────────────────────────────────────

const CATEGORIES = [
    {
        id: 'legal',
        label: 'Legal Foundation',
        number: '01',
        tagline: 'Structural bedrock and operational compliance.',
        services: ['Company Registration', 'MOA/AOA Preparation', 'Shareholders Agreement', 'Board Resolutions', 'Tax Registration (PAN/VAT)', 'Local/Ward Registration', 'Industry Licenses', 'EXIM Code', 'Employment Contracts', 'Social Security Enrollment', 'Workplace Policies', 'SLA Frameworks', 'NDA Protection', 'Vendor Agreements', 'IP Strategy', 'Digital Asset Ownership']
    },
    {
        id: 'digital',
        label: 'Digitalization',
        number: '02',
        tagline: 'Software that performs at scale.',
        services: ['Graphic Design', 'UI/UX Design', 'MVP Development', 'Web Development', 'Mobile Apps', 'SaaS Architecture', 'API Development', 'E-commerce Solutions', 'CMS Implementation', 'Custom Internal Tools', 'QA & Testing', 'DevOps Engineering']
    },
    {
        id: 'growth',
        label: 'Global Reach',
        number: '03',
        tagline: 'Engineering lead velocity and market reach.',
        services: ['Market Research', 'Brand Strategy', 'Growth Consulting', 'Funnel Architecture', 'Creative Production', 'SEO & Content', 'Digital Marketing', 'Social Media', 'Influencer Marketing', 'Email & Retention']
    },
    {
        id: 'optimization',
        label: 'Business Scale',
        number: '04',
        tagline: 'Hardening infrastructure and compounding assets.',
        services: ['Technical Audit', 'Analytics Integration', 'Security Hardening', 'Disaster Recovery', 'Performance Opt', 'Cloud Cost Management', 'Process Automation', 'Data Migration', 'Conversion Opt', 'Accessibility Compliance']
    },
    {
        id: 'talent',
        label: 'Talent Management',
        number: '05',
        tagline: 'Optimizing human resource allocation.',
        services: ['Strategic Workforce', 'HR Strategy', 'Skill Gap Assessment', 'Employee Development']
    },
    {
        id: 'finance',
        label: 'Financial Planning',
        number: '06',
        tagline: 'Securing fiscal health and compliance.',
        services: ['CashFlow Analysis', 'Tax Optimization', 'Multi-Currency Handling', 'Audit Support']
    },
    {
        id: 'logistics',
        label: 'Custom & Logistics',
        number: '07',
        tagline: 'Engineering efficient supply chain infrastructures.',
        services: ['Supply Chain', 'Customs Brokerage', 'Warehousing Solution', 'Route Optimization']
    },
    {
        id: 'buy_sell',
        label: 'Company Buy & Sell',
        number: '08',
        tagline: 'Facilitating corporate acquisitions and exits.',
        services: ['Market Asset Takeover', 'Enterprise Valuation', 'Equity Share Transfer', 'Exit Strategy Planning']
    }
];

const BUDGET_RANGES = [
    'Micro — Proof of Concept',
    'Starter — Core Build',
    'Growth — Full Feature Set',
    'Professional — Market-Ready',
    'Business — Multi-System',
    'Scale — Enterprise Grade',
    'Strategic — Full Infrastructure',
    'Enterprise — Sovereign Stack',
    'Open to Discussion'
];

const TIMELINE_OPTIONS = [
    'Immediately',
    '1 - 3 months',
    '3 - 6 months',
    '6 months+',
    'Flexible'
];

const URGENCY_LEVELS = ['Low', 'Normal', 'High (Critical)'];

const STEPS = [
    { id: 1, name: 'The Partner', icon: User },
    { id: 2, name: 'Service Architect', icon: Rocket },
    { id: 3, name: 'Roadmap', icon: Clock },
    { id: 4, name: 'Review', icon: Landmark },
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

// ─── Main Component ───────────────────────────────────────────────────────────

export default function WorkPage() {
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [completed, setCompleted] = useState(false);

    // Form State
    const [formData, setFormData] = useState({
        // Step 1
        name: '',
        email: '',
        company: '',
        role: '',
        // Step 2
        selectedCategory: '',
        selectedServices: [] as string[],
        projectDescription: '',
        objectives: '',
        // Step 3
        budget: '',
        timeline: '',
        urgency: '',
        // Step 4
        referral: '',
    });

    const update = (fields: Partial<typeof formData>) => setFormData(prev => ({ ...prev, ...fields }));

    const toggleService = (service: string) => {
        setFormData(prev => ({
            ...prev,
            selectedServices: prev.selectedServices.includes(service)
                ? prev.selectedServices.filter(s => s !== service)
                : [...prev.selectedServices, service]
        }));
    };

    const handleNext = () => setStep(p => Math.min(p + 1, 4));
    const handleBack = () => setStep(p => Math.max(p - 1, 1));

    const handleSubmit = async () => {
        setLoading(true);
        // Simulate processing
        await new Promise(r => setTimeout(r, 1500));
        setLoading(false);
        setCompleted(true);
    };

    const handleDownload = async () => {
        const sections = [
            {
                title: 'The Partner',
                data: {
                    'Full Name': formData.name,
                    'Email Address': formData.email,
                    'Company': formData.company || 'N/A',
                    'Role': formData.role || 'N/A'
                } as Record<string, string>
            },
            {
                title: 'Service Architecture',
                data: {
                    'Core Category': CATEGORIES.find(c => c.id === formData.selectedCategory)?.label || 'Not specified',
                    'Specific Services': formData.selectedServices.join(', ') || 'None selected',
                    'Project Vision': formData.projectDescription,
                    'Key Objectives': formData.objectives || 'N/A'
                } as Record<string, string>
            },
            {
                title: 'Roadmap & Logistics',
                data: {
                    'Budget Range': formData.budget,
                    'Timeline': formData.timeline,
                    'Urgency': formData.urgency
                } as Record<string, string>
            }
        ];

        const doc = await generatePDF('work', 'Work With Whoez - Project Intake', sections, `Whoez_Project_${formData.name.replace(/\s+/g, '_')}.pdf`);
        doc.save(`Whoez_Project_${formData.name.replace(/\s+/g, '_')}.pdf`);
    };

    const handleShare = async () => {
        const sections = [
            {
                title: 'The Partner',
                data: { 'Name': formData.name, 'Email': formData.email, 'Company': formData.company || 'N/A' } as Record<string, string>
            },
            {
                title: 'Project',
                data: {
                    'Category': CATEGORIES.find(c => c.id === formData.selectedCategory)?.label || 'N/A',
                    'Services': formData.selectedServices.join(', ') || 'N/A'
                } as Record<string, string>
            }
        ];
        const doc = await generatePDF('work', 'Project Intake', sections, 'project.pdf');
        await sharePDF(doc, 'project.pdf', 'Whoez Project Intake', `Check out my project intake for Whoez Group: ${formData.name}`);
    };

    if (completed) {
        return (
            <div className="min-h-screen bg-[#FDF8F8] dark:bg-[#0A0A0A] flex items-center justify-center p-6">
                <div className="max-w-xl w-full text-center space-y-8">
                    <div className="relative inline-block">
                        <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto animate-pulse">
                            <CheckCircle2 className="text-primary w-12 h-12" />
                        </div>
                    </div>

                    <div className="space-y-3">
                        <h1 className="text-3xl font-black text-foreground tracking-tight italic">
                            VISION RECEIVED.
                        </h1>
                        <p className="text-black/50 dark:text-white/40 text-sm max-w-sm mx-auto font-medium leading-relaxed uppercase tracking-widest">
                            We&apos;ve captured your goals. Our team will review the architecture and reach out via encrypted channels within 24 hours.
                        </p>
                    </div>

                    <div className="flex flex-col gap-2 mt-2 p-4 bg-white dark:bg-[#131313] border border-black/5 dark:border-white/10 rounded-2xl max-w-sm w-full mx-auto font-sans">
                        <p className="text-[10px] font-bold text-black/60 dark:text-white/60 uppercase tracking-widest text-center leading-relaxed px-4">
                            Download and Share your Project Intake to our WhatsApp or Email.
                        </p>
                        <div className="grid grid-cols-4 gap-3 pt-2 border-t border-black/5 dark:border-white/5 mt-2 w-fit mx-auto">
                            {[
                                {
                                    label: "Facebook",
                                    url: "https://facebook.com/whoezgroup",
                                    icon: (
                                        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor">
                                            <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 2.5-4.085 2.5-4.085V3.893s-2.036-.012-2.474.01C7.81 3.93 6.947 4.7 6.947 6.441v1.961H4.658v3.667h2.289v7.98h2.154z" />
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
                                            <path d="M18.901 1.153h3.68l-8.04 9.19 9.457 12.504h-7.406l-5.798-7.582-6.637 7.582H.474l8.6-9.83L-.001 1.154h7.594l5.243 6.932 6.065-6.932zm-1.292 19.494h2.039L6.486 3.24H4.298l13.311 17.407z" />
                                        </svg>
                                    )
                                },
                                {
                                    label: "LinkedIn",
                                    url: "https://linkedin.com/company/whoezgroup",
                                    icon: (
                                        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor">
                                            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.454C23.205 24 24 23.227 24 22.271V1.729C24 .774 23.205 0 22.225 0z" />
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

                    <div className="flex flex-row items-center gap-2 justify-center pt-6 border-t border-black/5 dark:border-white/10 flex-wrap">
                        <button onClick={handleDownload} className="flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-primary text-white text-[10px] font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-md active:shadow-none whitespace-nowrap">
                            <Download size={12} /> Download Summary
                        </button>
                        <button onClick={handleShare} className="flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg border border-black/10 dark:border-white/10 bg-white dark:bg-[#1A1A1A] text-foreground text-[10px] font-black uppercase tracking-widest hover:bg-black/5 active:scale-95 transition-all whitespace-nowrap">
                            <Share2 size={12} /> Share Results
                        </button>
                        <Link href="/" className="flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg border border-black/10 dark:border-white/10 bg-white dark:bg-[#1A1A1A] text-primary text-[10px] font-black uppercase tracking-widest hover:bg-black/5 active:scale-95 transition-all whitespace-nowrap">
                            Back to Home
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#FDF8F8] dark:bg-[#0A0A0A] transition-colors duration-500 py-12 px-6">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-12">
                    <Link href="/" className="group flex items-center gap-2 text-black/40 dark:text-white/30 hover:text-primary transition-colors">
                        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                        <span className="text-xs font-black uppercase tracking-widest">Abandon Session</span>
                    </Link>
                </div>

                <StepIndicator current={step} />

                {/* Form Container */}
                <div className="bg-white dark:bg-[#0D0D0D] border border-black/5 dark:border-white/5 rounded-[2.5rem] p-8 md:p-12 shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-[0.03] pointer-events-none rotate-45 translate-x-1/4 -translate-y-1/4">
                        <Rocket size={200} />
                    </div>

                    <div className="relative z-10 max-w-2xl mx-auto space-y-8">
                        {step === 1 && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <div className="space-y-1.5 mb-8">
                                    <h2 className="text-2xl font-black text-foreground tracking-tight uppercase">The Partner</h2>
                                    <p className="text-sm text-black/40 dark:text-white/40 font-medium tracking-tight">Tell us who you are and who you represent.</p>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <Field label="Full Name" required hint="Legal or professional name">
                                        <input type="text" value={formData.name} onChange={e => update({ name: e.target.value })} className={base} placeholder="John Doe" />
                                    </Field>
                                    <Field label="Email Address" required hint="Used for secure communication">
                                        <input type="email" value={formData.email} onChange={e => update({ email: e.target.value })} className={base} placeholder="john@company.com" />
                                    </Field>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <Field label="Company Name" hint="If applicable">
                                        <input type="text" value={formData.company} onChange={e => update({ company: e.target.value })} className={base} placeholder="Acme Inc." />
                                    </Field>
                                    <Field label="Your Role" hint="E.g. Founder, CTO, Manager">
                                        <input type="text" value={formData.role} onChange={e => update({ role: e.target.value })} className={base} placeholder="Founder / CEO" />
                                    </Field>
                                </div>
                            </div>
                        )}

                        {step === 2 && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <div className="space-y-1.5 mb-8">
                                    <h2 className="text-2xl font-black text-foreground tracking-tight uppercase leading-none">Service Architecture</h2>
                                    <p className="text-sm text-black/40 dark:text-white/40 font-medium tracking-tight">Select your core category and specific granular services.</p>
                                </div>

                                <Field label="Core Category" required hint="Choose the primary area of focus">
                                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                                        {CATEGORIES.map(cat => (
                                            <button
                                                key={cat.id}
                                                onClick={() => update({ selectedCategory: cat.id, selectedServices: [] })}
                                                className={`px-3 py-3 rounded-xl border text-[10px] font-black uppercase tracking-tighter leading-tight text-center transition-all
                                                    ${formData.selectedCategory === cat.id
                                                        ? 'border-primary bg-primary/5 text-primary shadow-sm'
                                                        : 'border-black/5 dark:border-white/5 bg-black/[0.02] dark:bg-white/[0.02] text-foreground/40 hover:border-black/20'}`}
                                            >
                                                {cat.label}
                                            </button>
                                        ))}
                                    </div>
                                </Field>

                                {formData.selectedCategory && (
                                    <div className="animate-in slide-in-from-top-2 duration-300">
                                        <Field label="Specific Services" required hint="Select all that apply to your vision">
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-1">
                                                {CATEGORIES.find(c => c.id === formData.selectedCategory)?.services.map(svc => (
                                                    <button
                                                        key={svc}
                                                        onClick={() => toggleService(svc)}
                                                        className={`flex items-center gap-3 px-4 py-2.5 rounded-xl border text-left text-[11px] font-bold transition-all
                                                            ${formData.selectedServices.includes(svc)
                                                                ? 'border-primary bg-primary/5 text-primary shadow-sm'
                                                                : 'border-black/5 dark:border-white/5 bg-white dark:bg-[#1A1A1A] text-foreground/50 hover:bg-black/[0.02]'}`}
                                                    >
                                                        <div className={`w-3.5 h-3.5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-colors
                                                            ${formData.selectedServices.includes(svc) ? 'bg-primary border-primary' : 'border-black/10 dark:border-white/10'}`}>
                                                            {formData.selectedServices.includes(svc) && <CheckCircle2 size={8} className="text-white" />}
                                                        </div>
                                                        {svc}
                                                    </button>
                                                ))}
                                            </div>
                                        </Field>
                                    </div>
                                )}

                                <Field label="Project Vision / Brief" required hint="Describe your specific goals or problem statement">
                                    <textarea rows={3} value={formData.projectDescription} onChange={e => update({ projectDescription: e.target.value })} className={textareaBase} placeholder="Briefly describe what we are building..." />
                                </Field>
                            </div>
                        )}

                        {step === 3 && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <div className="space-y-1.5 mb-8">
                                    <h2 className="text-2xl font-black text-foreground tracking-tight uppercase">Roadmap & Logistics</h2>
                                    <p className="text-sm text-black/40 dark:text-white/40 font-medium tracking-tight">Set the trajectory of execution.</p>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <Field label="Budget Range" required>
                                        <select value={formData.budget} onChange={e => update({ budget: e.target.value })} className={base}>
                                            <option value="">Select a range</option>
                                            {BUDGET_RANGES.map(r => <option key={r} value={r}>{r}</option>)}
                                        </select>
                                    </Field>
                                    <Field label="Expected Timeline" required>
                                        <select value={formData.timeline} onChange={e => update({ timeline: e.target.value })} className={base}>
                                            <option value="">Choose your timeline</option>
                                            {TIMELINE_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
                                        </select>
                                    </Field>
                                </div>
                                <Field label="Urgency / Priority" required>
                                    <div className="flex gap-4">
                                        {URGENCY_LEVELS.map(lvl => (
                                            <button
                                                key={lvl}
                                                onClick={() => update({ urgency: lvl })}
                                                className={`flex-1 py-3 rounded-xl border text-xs font-bold transition-all
                                                    ${formData.urgency === lvl
                                                        ? 'border-primary bg-primary/5 text-primary shadow-sm'
                                                        : 'border-black/5 dark:border-white/5 bg-black/[0.02] dark:bg-white/[0.02] text-foreground/60 hover:border-black/20'}`}
                                            >
                                                {lvl}
                                            </button>
                                        ))}
                                    </div>
                                </Field>
                            </div>
                        )}

                        {step === 4 && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <div className="space-y-1.5 mb-8 text-center text-primary">
                                    <h2 className="text-2xl font-black tracking-tight uppercase italic">Finalizing Transmission</h2>
                                    <p className="text-sm font-medium tracking-tight opacity-70">Review and authorize the project kickoff.</p>
                                </div>

                                <div className="p-6 rounded-3xl bg-primary/5 border border-primary/20 space-y-4">
                                    <div className="grid grid-cols-2 gap-4 text-xs">
                                        <div className="space-y-1">
                                            <p className="font-black text-primary/60 uppercase">The Partner</p>
                                            <p className="font-black text-foreground truncate">{formData.name || 'Anonymous'}</p>
                                        </div>
                                        <div className="space-y-1 text-right">
                                            <p className="font-black text-primary/60 uppercase">Architecture</p>
                                            <p className="font-black text-foreground truncate">{CATEGORIES.find(c => c.id === formData.selectedCategory)?.label || 'Not specified'}</p>
                                        </div>
                                    </div>
                                    <div className="pt-4 border-t border-primary/10">
                                        <p className="font-black text-primary/60 uppercase text-xs mb-2">Selected Services</p>
                                        <div className="flex flex-wrap gap-1.5">
                                            {formData.selectedServices.map(svc => (
                                                <span key={svc} className="px-2 py-1 rounded-lg bg-primary text-white text-[9px] font-black uppercase tracking-tighter">
                                                    {svc}
                                                </span>
                                            ))}
                                            {formData.selectedServices.length === 0 && <span className="text-[10px] text-foreground/40 italic">No specific services selected.</span>}
                                        </div>
                                    </div>
                                </div>

                                <Field label="How did you hear about us?">
                                    <input type="text" value={formData.referral} onChange={e => update({ referral: e.target.value })} className={base} placeholder="e.g. LinkedIn, Referral, Google..." />
                                </Field>

                                <div className="p-4 rounded-xl bg-black/5 dark:bg-white/5 flex items-start gap-3">
                                    <input type="checkbox" className="mt-1 w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary" id="tc" />
                                    <label htmlFor="tc" className="text-[10px] leading-tight text-black/40 dark:text-white/30 font-medium">
                                        By submitting, you agree to start the formal discovery process and authorize Whoez Group to contact you regarding this project vision.
                                    </label>
                                </div>
                            </div>
                        )}

                        {/* Actions */}
                        <div className="flex items-center justify-between pt-8 border-t border-black/5 dark:border-white/5 mt-10">
                            {step > 1 ? (
                                <button onClick={handleBack} className="flex items-center gap-2 text-xs font-black uppercase text-black/40 dark:text-white/30 hover:text-primary transition-colors">
                                    <ArrowLeft size={16} /> Previous Step
                                </button>
                            ) : <div />}

                            {step < 4 ? (
                                <button
                                    onClick={handleNext}
                                    disabled={
                                        step === 1 ? !formData.name || !formData.email
                                            : step === 2 ? !formData.selectedCategory || formData.selectedServices.length === 0 || !formData.projectDescription
                                                : false
                                    }
                                    className="group flex items-center gap-4 px-8 py-4 rounded-2xl bg-primary text-white text-[11px] font-black uppercase tracking-widest hover:scale-105 active:scale-95 disabled:opacity-50 disabled:hover:scale-100 transition-all shadow-xl active:shadow-none"
                                >
                                    Proceed To Roadmap <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                                </button>
                            ) : (
                                <button onClick={handleSubmit} disabled={loading} className="group relative flex items-center gap-4 px-10 py-5 rounded-2xl bg-primary text-white text-[13px] font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-2xl active:shadow-none overflow-hidden">
                                    {loading ? (
                                        <span className="flex items-center gap-2">
                                            <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                                            Transmitting...
                                        </span>
                                    ) : (
                                        <>
                                            GET STARTED <ArrowRight size={18} className="rotate-[-45deg] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                        </>
                                    )}
                                </button>
                            )}
                        </div>
                    </div>
                </div>

                {/* Secure footer */}
                <div className="mt-12 flex flex-col items-center gap-4 text-center">
                    <div className="flex items-center gap-3 px-4 py-2 rounded-full border border-black/5 dark:border-white/5 bg-white dark:bg-[#0D0D0D] shadow-sm">
                        <MessageCircle size={14} className="text-primary" />
                        <span className="text-[10px] font-bold text-black/60 dark:text-white/40 uppercase tracking-widest">
                            Secure, encrypted communication guaranteed
                        </span>
                    </div>
                    <p className="text-[9px] font-medium text-black/30 dark:text-white/20 uppercase tracking-[0.2em] max-w-sm leading-relaxed">
                        Whoez Group is NOT an agency. We are a sovereign infrastructure layer that hardening your delivery.
                    </p>
                </div>
            </div>
        </div>
    );
}
