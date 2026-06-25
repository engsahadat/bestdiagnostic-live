import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Award, Users, HeartPulse, Globe2 } from 'lucide-react';
import { motion } from 'motion/react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PageHeader from '../components/PageHeader';
import { useSite } from '../context/SiteContext';

export default function ClientAbout() {
    const { settings, directors, loading, refresh } = useSite();

    useEffect(() => {
        document.title = "About — Best Health Diagnostic & Medical";
        refresh();
    }, []);

    const stats = [
        { icon: Award, n: settings.stat_years || "25", l: "Years of experience" },
        { icon: Users, n: settings.stat_patients || "300K+", l: "Satisfied patients" },
        { icon: HeartPulse, n: settings.stat_departments || "6", l: "Lab departments" },
        { icon: Globe2, n: settings.stat_countries || "25+", l: "Countries served" },
    ];

    const aboutText = settings.about_text || 'Founded 25 years ago, our diagnostic team comprises highly skilled and knowledgeable professionals. We all share a common goal — helping you.';

    return (
        <div className="min-h-screen bg-background text-foreground font-sans antialiased">
            <Navbar settings={settings} />

            {loading ? (
                <div className="pt-32 pb-20 flex items-center justify-center min-h-[60vh]">
                    <div className="text-center space-y-4">
                        <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto"></div>
                        <p className="text-sm font-bold text-slate-650 animate-pulse">Loading About Details...</p>
                    </div>
                </div>
            ) : (
                <main>
                <PageHeader
                    eyebrow="Who we are"
                    title="Welcome to"
                    highlight="Best Health"
                    description={aboutText}
                    crumb="About"
                />

                {/* OUR STORY SECTION */}
                <section className="py-20 px-6">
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
                                alt="Our laboratory equipment" 
                                loading="lazy" 
                                className="relative rounded-3xl shadow-elegant w-full h-[480px] object-cover" 
                            />
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <p className="text-sm font-semibold text-primary uppercase tracking-wider">Our story</p>
                            <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">
                                Sharing health tips for a <span className="text-gradient">healthy mind</span>
                            </h2>
                            <p className="mt-5 text-muted-foreground leading-relaxed text-sm md:text-base">
                                {settings.about_story_p1 || "We are always with you. Best Health Diagnostic & Medical Limited's professionals — physicians, nurses, pharmacists and health technicians — work across specialized branches: cardiology, pulmonology, neurology, sports medicine, research and public health."}
                            </p>
                            <p className="mt-4 text-muted-foreground leading-relaxed text-sm md:text-base">
                                {settings.about_story_p2 || "As a prerequisite to employment in Asia, Europe and Gulf countries, Bangladeshi nationals are required to be examined and issued a Medical Fitness Certificate — we serve passengers traveling to Libya, Bahrain, Dubai, Singapore, Malaysia, Qatar, Lebanon, Iraq, Saudi Arabia, Oman, Kuwait, Maldives, Korea, UK, Spain, USA, Canada, Sweden, Italy, Vietnam and Romania."}
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* STATS ROW */}
                <section className="py-20 px-6 bg-secondary/50">
                    <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {stats.map((s, i) => (
                            <motion.div
                                key={s.l}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.08 }}
                                className="bg-card rounded-3xl p-8 border border-border/60 shadow-soft text-center flex flex-col items-center"
                            >
                                <span className="inline-grid place-items-center w-14 h-14 rounded-2xl bg-[image:var(--gradient-primary)] text-primary-foreground mb-5 shadow-glow">
                                    <s.icon className="w-6 h-6 text-white" />
                                </span>
                                <div className="text-4xl font-bold font-display text-gradient">{s.n}</div>
                                <div className="text-sm text-muted-foreground mt-2">{s.l}</div>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* DIRECTORS ROW */}
                <section id="about" className="py-24 px-6 bg-background">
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

            </main>
            )}

            <Footer settings={settings} />
        </div>
    );
}
