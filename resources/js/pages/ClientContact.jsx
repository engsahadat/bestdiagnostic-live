import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PageHeader from '../components/PageHeader';
import { useSite } from '../context/SiteContext';

export default function ClientContact() {
    const { settings, loading, refresh } = useSite();
    const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
    const [submitted, setSubmitted] = useState(false);

    useEffect(() => {
        document.title = "Contact — Best Health Diagnostic";
        refresh();
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        setForm({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setSubmitted(false), 5000);
    };

    const contactPhone = settings.contact_phone || '+880 1756-441699';
    const contactEmail = settings.contact_email || 'best.diagnostic.bd@gmail.com';
    const contactAddress = settings.contact_address || '53/2, Naya Paltan / Fakirapool, D.I.T Extension Road, Dhaka-1000';
    const openingHours = settings.opening_hours || 'Sat - Thu: 9:00 AM - 9:00 PM, Friday closed';

    const infoList = [
        { icon: MapPin, label: "Address", value: contactAddress },
        { icon: Phone, label: "Phone", value: contactPhone, href: `tel:${contactPhone.replace(/\s+/g, '')}` },
        { icon: Mail, label: "Email", value: contactEmail, href: `mailto:${contactEmail}` },
        { icon: Clock, label: "Hours", value: openingHours },
    ];

    return (
        <div className="min-h-screen bg-background text-foreground font-sans antialiased">
            <Navbar settings={settings} />

            {loading ? (
                <div className="pt-32 pb-20 flex items-center justify-center min-h-[60vh]">
                    <div className="text-center space-y-4">
                        <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto"></div>
                        <p className="text-sm font-bold text-slate-655 animate-pulse">Loading Contact Details...</p>
                    </div>
                </div>
            ) : (
                <main>
                <PageHeader
                    eyebrow="Get in touch"
                    title="We'd love to"
                    highlight="hear from you"
                    description="Have questions about our diagnostics services, facility, or hours? Our team replies within 24 hours."
                    crumb="Contact"
                />

                {/* DETAILS & FORM ROW */}
                <section className="py-20 px-6">
                    <div className="max-w-7xl mx-auto grid lg:grid-cols-5 gap-8">
                        
                        {/* 4 Detail Cards left */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="lg:col-span-2 space-y-4"
                        >
                            {infoList.map((it, i) => {
                                const CardInner = (
                                    <div className="flex items-start gap-4 p-6 rounded-3xl border border-border/60 bg-card shadow-soft hover:shadow-elegant transition h-full">
                                        <span className="grid place-items-center w-12 h-12 rounded-2xl bg-[image:var(--gradient-primary)] text-primary-foreground shadow-glow flex-shrink-0">
                                            <it.icon className="w-5 h-5 text-white" />
                                        </span>
                                        <div>
                                            <p className="text-xs font-semibold uppercase tracking-wider text-primary">{it.label}</p>
                                            <p className="mt-1 text-foreground font-medium">{it.value}</p>
                                        </div>
                                    </div>
                                );

                                return (
                                    <motion.div
                                        key={it.label}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.08 }}
                                    >
                                        {it.href ? (
                                            <a href={it.href} className="block hover:no-underline">
                                                {CardInner}
                                            </a>
                                        ) : CardInner}
                                    </motion.div>
                                );
                            })}
                        </motion.div>

                        {/* Form Card right */}
                        <motion.form
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            onSubmit={handleSubmit}
                            className="lg:col-span-3 rounded-3xl border border-border/60 bg-card p-8 md:p-10 shadow-elegant"
                        >
                            <h2 className="text-3xl font-bold tracking-tight text-foreground">Send us a message</h2>
                            <p className="mt-2 text-muted-foreground">We typically reply within a few hours.</p>

                            {submitted ? (
                                <motion.div 
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="bg-emerald-50 text-emerald-700 p-6 rounded-2xl border border-emerald-100 text-center space-y-2 mt-8"
                                >
                                    <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                                    <h4 className="font-bold text-base">Message Sent Successfully!</h4>
                                    <p className="text-xs text-emerald-650 max-w-sm mx-auto">We have received your message. A representative will contact you shortly.</p>
                                </motion.div>
                            ) : (
                                <div className="mt-8 space-y-4">
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <div>
                                            <label className="text-sm font-medium">Name</label>
                                            <input 
                                                type="text" 
                                                required
                                                placeholder="Your full name"
                                                value={form.name}
                                                onChange={(e) => setForm(prev => ({ ...prev, name: e.target.value }))}
                                                className="mt-2 w-full h-12 rounded-full bg-background border border-border/60 px-5 text-sm outline-none focus:border-primary transition"
                                            />
                                        </div>
                                        <div>
                                            <label className="text-sm font-medium">Email</label>
                                            <input 
                                                type="email" 
                                                required
                                                placeholder="you@example.com"
                                                value={form.email}
                                                onChange={(e) => setForm(prev => ({ ...prev, email: e.target.value }))}
                                                className="mt-2 w-full h-12 rounded-full bg-background border border-border/60 px-5 text-sm outline-none focus:border-primary transition"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="text-sm font-medium">Subject</label>
                                        <input 
                                            type="text" 
                                            required
                                            placeholder="What is this regarding?"
                                            value={form.subject}
                                            onChange={(e) => setForm(prev => ({ ...prev, subject: e.target.value }))}
                                            className="mt-2 w-full h-12 rounded-full bg-background border border-border/60 px-5 text-sm outline-none focus:border-primary transition"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-sm font-medium">Message</label>
                                        <textarea 
                                            required
                                            rows="5"
                                            placeholder="Tell us how we can help..."
                                            value={form.message}
                                            onChange={(e) => setForm(prev => ({ ...prev, message: e.target.value }))}
                                            className="mt-2 w-full rounded-2xl bg-background border border-border/60 px-4 py-3 text-sm outline-none focus:border-primary transition"
                                        ></textarea>
                                    </div>
                                    <button 
                                        type="submit"
                                        className="inline-flex items-center gap-2 h-12 px-7 rounded-full bg-[image:var(--gradient-primary)] text-primary-foreground font-medium shadow-elegant hover:shadow-glow transition cursor-pointer"
                                    >
                                        <Send className="w-4 h-4 text-white" />
                                        <span>Send message</span>
                                    </button>
                                </div>
                            )}
                        </motion.form>

                    </div>
                </section>

                {/* MAP SECTION */}
                <section className="pb-24 px-6">
                    <div className="max-w-7xl mx-auto rounded-3xl overflow-hidden shadow-elegant border border-border/60">
                        <iframe 
                            title="Health Diagnostic BEST Google Map Pin"
                            src={settings.map_url || "https://maps.google.com/maps?q=Fakirapool,%20D.I.T%20Extension%20Road,%20Dhaka,%20Bangladesh&t=&z=16&ie=UTF8&iwloc=&output=embed"} 
                            className="w-full h-[440px] border-0"
                            loading="lazy"
                        ></iframe>
                    </div>
                </section>

            </main>
            )}

            <Footer settings={settings} />
        </div>
    );
}
