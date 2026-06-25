import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { 
    CheckCircle2, 
    Droplets, 
    FlaskConical, 
    Microscope, 
    HeartPulse, 
    ShieldCheck, 
    Activity 
} from 'lucide-react';
import { motion } from 'motion/react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PageHeader from '../components/PageHeader';
import { useSite } from '../context/SiteContext';

export default function ClientServices() {
    const { settings, services, loading, refresh } = useSite();

    useEffect(() => {
        document.title = "Services & Tests — Best Health Diagnostic";
        refresh();
    }, []);

    const categories = services.length > 0 
        ? Array.from(new Set(services.map(s => s.category))).filter(Boolean)
        : ['Haematology', 'Biochemistry', 'Serology', 'Immunochemistry', 'Microbiology', 'Hormone & Other'];

    const groupedServices = {};
    categories.forEach(cat => {
        groupedServices[cat] = services.filter(s => s.category?.toLowerCase() === cat.toLowerCase());
    });

    const categoryIcons = {
        'Haematology': Droplets,
        'Biochemistry': FlaskConical,
        'Serology': Microscope,
        'Immunochemistry': HeartPulse,
        'Microbiology': ShieldCheck,
        'Hormone & Other': Activity
    };

    return (
        <div className="min-h-screen bg-background text-foreground font-sans antialiased">
            <Navbar settings={settings} />

            {loading ? (
                <div className="pt-32 pb-20 flex items-center justify-center min-h-[60vh]">
                    <div className="text-center space-y-4">
                        <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto"></div>
                        <p className="text-sm font-bold text-slate-650 animate-pulse">Loading Test Directory...</p>
                    </div>
                </div>
            ) : (
                <main>
                <PageHeader
                    eyebrow="Laboratory & Imaging"
                    title="A complete menu of"
                    highlight="diagnostic tests"
                    description="Six dedicated departments, modern Beckman Coulter & Roche analyzers, and same-day reports for most investigations."
                    crumb="Services"
                />

                {/* TEST DIRECTORY GRIDS */}
                <section className="py-20 px-6">
                    <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-6">
                        {categories.map((cat, i) => {
                            const IconComponent = categoryIcons[cat] || Activity;
                            return (
                                <motion.div
                                    key={cat}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.06 }}
                                    whileHover={{ y: -4 }}
                                    className="group relative rounded-3xl border border-border/60 bg-card p-8 shadow-soft hover:shadow-elegant transition overflow-hidden"
                                >
                                    <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[image:var(--gradient-primary)] opacity-10 blur-2xl group-hover:opacity-20 transition" />
                                    
                                    <div className="flex items-center gap-4 relative">
                                        <span className="grid place-items-center w-12 h-12 rounded-2xl bg-[image:var(--gradient-primary)] text-primary-foreground shadow-glow">
                                            <IconComponent className="w-5 h-5 text-white" />
                                        </span>
                                        <h3 className="text-2xl font-bold font-display text-foreground">{cat}</h3>
                                    </div>
                                    
                                    <ul className="mt-6 grid sm:grid-cols-2 gap-x-4 gap-y-2 relative">
                                        {groupedServices[cat]?.length === 0 ? (
                                            <p className="text-xs text-muted-foreground col-span-2 py-4">No tests listed in this category.</p>
                                        ) : (
                                            groupedServices[cat]?.map((test) => (
                                                <li key={test.id || test.title} className="flex items-start gap-2 text-sm text-muted-foreground">
                                                    <CheckCircle2 className="w-4 h-4 mt-0.5 text-primary flex-shrink-0" />
                                                    <span>{test.title}</span>
                                                </li>
                                            ))
                                        )}
                                    </ul>
                                </motion.div>
                            );
                        })}
                    </div>
                </section>

                {/* CALL TO ACTION BANNER */}
                <section className="py-20 px-6">
                    <div className="max-w-5xl mx-auto rounded-[2rem] bg-foreground text-background p-12 md:p-16 text-center shadow-elegant relative overflow-hidden">
                        <div className="absolute inset-0 bg-[image:var(--gradient-primary)] opacity-20" />
                        <div className="relative z-10">
                            <h2 className="text-3xl md:text-5xl font-bold text-white">Don't see your test?</h2>
                            <p className="mt-4 opacity-80 max-w-xl mx-auto text-white/80">We perform 200+ investigations. Call us — chances are it's on our menu.</p>
                            <Link to="/contact" className="mt-8 inline-flex items-center h-12 px-7 rounded-full bg-background text-foreground font-semibold hover:opacity-90 transition">
                                Get in touch
                            </Link>
                        </div>
                    </div>
                </section>
            </main>
            )}

            <Footer settings={settings} />
        </div>
    );
}
