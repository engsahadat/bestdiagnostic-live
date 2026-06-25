import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { 
    Phone, 
    Stethoscope, 
    Activity, 
    FileText, 
    Microscope, 
    Clock, 
    Heart, 
    ChevronRight,
    MapPin,
    Mail,
    ShieldCheck,
    Sparkles,
    ArrowRight,
    Check,
    FileCheck,
    FlaskConical
} from 'lucide-react';
import { motion } from 'motion/react';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useSite } from '../context/SiteContext';

export default function ClientHome() {
    const { settings, services, directors, loading, refresh } = useSite();

    useEffect(() => {
        document.title = "Best Health Diagnostic & Medical — Committed to Improve Healthcare";
        refresh();
    }, []);

    const contactPhone = settings.contact_phone || '+880 1756-441699';
    const heroSubtitle = settings.hero_subtitle || 'Precision diagnostics, certified pathologists and fast reports — a complete medical fitness center for overseas employment and everyday care.';
    const heroBadge = settings.hero_badge || 'Trusted diagnostic care since 2010';
    const statPatients = settings.stat_patients || '300K+';
    const statCountries = settings.stat_countries || '25+';
    const statAccuracy = settings.stat_accuracy || '98%';

    const proceduresList = services.length > 0 
        ? Array.from(new Set(services.map(s => s.category))).filter(Boolean)
        : [
            'Haematology', 'Biochemistry',
            'Serology', 'Immunochemistry',
            'Microbiology', 'Hormone & Other'
        ];

    const bentoItems = [
        { icon: Stethoscope, title: "Best Pathology Doctors", desc: "Senior pathologists examine every report personally.", cls: "md:col-span-2 md:row-span-2 bg-[image:var(--gradient-primary)] text-primary-foreground" },
        { icon: Microscope, title: "Quick Examination", desc: "Fast-track service for urgent diagnostic needs.", cls: "bg-card text-foreground" },
        { icon: FileCheck, title: "Quick Report", desc: "Reports delivered same-day or within 24 hours.", cls: "bg-card text-foreground" },
        { icon: Clock, title: "24/7 Support", desc: "We are here when you need answers.", cls: "bg-secondary text-foreground" },
        { icon: Heart, title: "Patient First", desc: "Comfort and confidentiality, always.", cls: "bg-secondary text-foreground" },
        { icon: FlaskConical, title: "Modern Equipment", desc: "Latest Beckman Coulter & Roche analyzers.", cls: "md:col-span-2 bg-foreground text-background" },
    ];

    return (
        <div className="min-h-screen bg-background text-foreground font-sans antialiased">
            <Navbar settings={settings} />

            {loading ? (
                <div className="pt-32 pb-20 flex items-center justify-center min-h-[60vh]">
                    <div className="text-center space-y-4">
                        <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto"></div>
                        <p className="text-sm font-bold text-slate-650 animate-pulse">Loading Health Diagnostic BEST...</p>
                    </div>
                </div>
            ) : (
                <>
                    {/* HERO SECTION */}
            <section className="relative pt-32 pb-20 overflow-hidden bg-mesh">
                <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary border border-border text-xs font-medium text-secondary-foreground"
                        >
                            <Sparkles className="w-3.5 h-3.5 text-primary animate-pulse" />
                            <span>{heroBadge}</span>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.1 }}
                            className="mt-6 text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight"
                        >
                            {(() => {
                                const title = settings.hero_title || 'Committed to improve healthcare.';
                                if (title.toLowerCase().includes('improve')) {
                                    const index = title.toLowerCase().indexOf('improve');
                                    const part1 = title.substring(0, index);
                                    const part2 = title.substring(index, index + 'improve'.length);
                                    const part3 = title.substring(index + 'improve'.length);
                                    return (
                                        <>
                                            {part1}<span className="text-gradient">{part2}</span>{part3}
                                        </>
                                    );
                                }
                                return title;
                            })()}
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.25 }}
                            className="mt-6 text-lg text-muted-foreground max-w-xl"
                        >
                            {heroSubtitle}
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                            className="mt-8 flex flex-wrap items-center gap-4"
                        >
                            <Link 
                                to="/contact"
                                className="group inline-flex items-center gap-2 h-12 px-6 rounded-full bg-[image:var(--gradient-primary)] text-primary-foreground font-medium shadow-elegant hover:shadow-glow transition-all cursor-pointer"
                            >
                                <span>Contact Us</span>
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <a 
                                href={`tel:${contactPhone}`} 
                                className="inline-flex items-center gap-2 h-12 px-6 rounded-full border border-border bg-card hover:bg-secondary transition font-semibold text-sm"
                            >
                                <Phone className="w-4 h-4 text-primary" /> 
                                <span>{contactPhone}</span>
                            </a>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.7 }}
                            className="mt-10 grid grid-cols-3 gap-6 max-w-md"
                        >
                            {[
                                { n: statPatients, l: "Patients served" },
                                { n: statCountries, l: "Countries" },
                                { n: statAccuracy, l: "Accuracy" },
                            ].map((s) => (
                                <div key={s.l}>
                                    <div className="text-2xl md:text-3xl font-bold font-display text-foreground">{s.n}</div>
                                    <div className="text-xs text-muted-foreground mt-1">{s.l}</div>
                                </div>
                            ))}
                        </motion.div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative"
                    >
                        <div className="absolute -inset-4 bg-[image:var(--gradient-primary)] opacity-20 blur-3xl rounded-full" />
                        <div className="relative rounded-3xl overflow-hidden shadow-elegant border border-border/60">
                            <img 
                                src="/assets/hero-lab.jpg" 
                                alt="Diagnostic lab" 
                                className="w-full h-[520px] object-cover" 
                            />
                        </div>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.8 }}
                            className="absolute -bottom-6 -left-6 bg-card rounded-2xl shadow-elegant border border-border p-4 flex items-center gap-3 max-w-[240px]"
                        >
                            <div className="relative">
                                <span className="absolute inset-0 rounded-full bg-primary/30 animate-pulse-ring" />
                                <span className="relative grid place-items-center w-10 h-10 rounded-full bg-primary text-primary-foreground">
                                    <ShieldCheck className="w-5 h-5" />
                                </span>
                            </div>
                            <div>
                                <div className="text-sm font-semibold text-foreground">ISO Certified</div>
                                <div className="text-xs text-muted-foreground">Approved by GAMCA</div>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* BENTO GRID DIAGNOSTICS SECTION */}
            <section id="services" className="py-24 px-6">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="max-w-2xl mb-12"
                    >
                        <p className="text-sm font-semibold text-primary uppercase tracking-wider">What we offer</p>
                        <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">
                            Diagnostics built around <span className="text-gradient">your care</span>
                        </h2>
                    </motion.div>

                    <div className="grid md:grid-cols-4 md:auto-rows-[180px] gap-4">
                        {bentoItems.map((it, i) => (
                            <motion.div
                                key={it.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.08 }}
                                whileHover={{ y: -4 }}
                                className={`group relative rounded-3xl border border-border/60 p-6 overflow-hidden shadow-soft hover:shadow-elegant transition-all ${it.cls}`}
                            >
                                <it.icon className="w-8 h-8 mb-4 opacity-90 text-primary" />
                                <h3 className="text-xl font-semibold font-display">{it.title}</h3>
                                <p className="mt-2 text-sm opacity-80 max-w-sm">{it.desc}</p>
                                <div className="absolute -bottom-12 -right-12 w-32 h-32 rounded-full bg-white/10 group-hover:scale-150 transition-transform duration-700" />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* BOARD OF DIRECTORS SECTION */}
            <section id="about" className="py-24 px-6 bg-secondary/50">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center max-w-2xl mx-auto"
                    >
                        <p className="text-sm font-semibold text-primary uppercase tracking-wider">Leadership</p>
                        <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">Meet our board of directors</h2>
                    </motion.div>

                    <div className="mt-14 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                        {directors.map((d, i) => (
                            <motion.div
                                key={d.name}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                whileHover={{ y: -6 }}
                                className="group bg-card rounded-3xl p-6 border border-border/60 shadow-soft hover:shadow-elegant transition"
                            >
                                <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-[image:var(--gradient-primary)] shadow-glow">
                                    <img
                                        src={d.photo_path || '/assets/directors/default.jpg'}
                                        alt={d.name}
                                        loading="lazy"
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                </div>
                                <div className="mt-5 text-center">
                                    <h3 className="font-semibold text-lg text-foreground">{d.name}</h3>
                                    <p className="text-sm text-muted-foreground mt-1">{d.designation}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* PROCEDURES SECTION (HowWeHelp) */}
            <section className="py-24 px-6 bg-background">
                <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="absolute -inset-4 bg-[image:var(--gradient-primary)] opacity-15 blur-3xl rounded-full" />
                        <img 
                            src="/assets/equipment.jpg" 
                            alt="Lab equipment" 
                            loading="lazy" 
                            className="relative rounded-3xl shadow-elegant w-full h-[520px] object-cover" 
                        />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <p className="text-sm font-semibold text-primary uppercase tracking-wider">How we can help</p>
                        <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">A wide range of <span className="text-gradient">procedures</span></h2>
                        <p className="mt-4 text-muted-foreground text-lg">
                            Our team of physicians, pathologists and allied professionals delivers complete checkup services across specialized branches — cardiology, pathology, neurology, sports medicine, research and public health.
                        </p>
                        <ul className="mt-8 grid grid-cols-2 gap-3">
                            {proceduresList.map((s, i) => (
                                <motion.li
                                    key={s}
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.05 }}
                                    className="flex items-center gap-3 p-3 rounded-xl bg-secondary border border-border"
                                >
                                    <span className="grid place-items-center w-6 h-6 rounded-full bg-primary text-primary-foreground shrink-0">
                                        <Check className="w-3.5 h-3.5" />
                                    </span>
                                    <span className="text-sm font-medium">{s}</span>
                                </motion.li>
                            ))}
                        </ul>
                        <Link 
                            to="/services"
                            className="mt-8 inline-flex items-center h-12 px-6 rounded-full bg-foreground text-background font-medium hover:opacity-90 transition cursor-pointer"
                        >
                            <span>Learn more</span>
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* PRIORITY CTA BANNER */}
            <section id="contact" className="py-24 px-6">
                <div className="max-w-7xl mx-auto relative rounded-[2rem] overflow-hidden shadow-elegant">
                    <img 
                        src="/assets/healthcare-cta.jpg" 
                        alt="Contact Call to Action" 
                        loading="lazy" 
                        className="absolute inset-0 w-full h-full object-cover" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-foreground/85 via-foreground/70 to-primary/40" />
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="relative px-8 md:px-16 py-20 md:py-28 text-center text-background"
                    >
                        <p className="text-sm uppercase tracking-[0.3em] opacity-80">Get in Touch</p>
                        <h2 className="mt-4 text-4xl md:text-6xl font-bold leading-tight">
                            Your health, our <span className="text-primary-glow">priority</span>.
                        </h2>
                        <p className="mt-5 max-w-xl mx-auto opacity-90">
                            Call us or visit our center today — most reports are ready the same day.
                        </p>
                        <motion.div
                            whileHover={{ scale: 1.04 }}
                            whileTap={{ scale: 0.97 }}
                            className="mt-8 inline-block"
                        >
                            <Link
                                to="/contact"
                                className="inline-flex items-center gap-2 h-14 px-8 rounded-full bg-background text-foreground font-semibold shadow-glow cursor-pointer"
                            >
                                <Phone className="w-5 h-5 text-primary" /> Contact Us
                            </Link>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

                </>
            )}

            <Footer settings={settings} />
        </div>
    );
}
