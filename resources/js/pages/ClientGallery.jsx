import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'motion/react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PageHeader from '../components/PageHeader';
import { useSite } from '../context/SiteContext';

export default function ClientGallery() {
    const { settings, gallery, loading, refresh } = useSite();

    useEffect(() => {
        document.title = "Gallery — Best Health Diagnostic";
        refresh();
    }, []);

    const defaultImages = [
        { image_path: "/assets/hero-lab.jpg", title: "Laboratory analyzers", category: "Diagnostics", cls: "md:col-span-2 md:row-span-2" },
        { image_path: "/assets/equipment.jpg", title: "Diagnostic equipment", category: "Laboratory", cls: "" },
        { image_path: "/assets/healthcare-cta.jpg", title: "Patient care", category: "Care", cls: "" },
        { image_path: "/assets/equipment.jpg", title: "Centrifuge", category: "Equipment", cls: "" },
        { image_path: "/assets/hero-lab.jpg", title: "Reagents & samples", category: "Chemicals", cls: "md:col-span-2" },
        { image_path: "/assets/healthcare-cta.jpg", title: "Reception area", category: "Facility", cls: "" },
        { image_path: "/assets/hero-lab.jpg", title: "Microscope station", category: "Technology", cls: "" },
        { image_path: "/assets/equipment.jpg", title: "Sample processing", category: "Workflow", cls: "md:col-span-2" },
        { image_path: "/assets/healthcare-cta.jpg", title: "Doctor consultation", category: "Services", cls: "" },
    ];

    const displayImages = gallery.length > 0 
        ? gallery.map((item, idx) => ({
            image_path: item.image_path,
            title: item.title || "Laboratory Facility",
            category: item.category || "Facility",
            cls: idx % 8 === 0 ? "md:col-span-2 md:row-span-2" : idx % 5 === 0 ? "md:col-span-2" : ""
          }))
        : defaultImages;

    return (
        <div className="min-h-screen bg-background text-foreground font-sans antialiased">
            <Navbar settings={settings} />

            {loading ? (
                <div className="pt-32 pb-20 flex items-center justify-center min-h-[60vh]">
                    <div className="text-center space-y-4">
                        <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto"></div>
                        <p className="text-sm font-bold text-slate-650 animate-pulse">Loading Facility Gallery...</p>
                    </div>
                </div>
            ) : (
                <main>
                    <PageHeader
                    eyebrow="Inside our facility"
                    title="A look inside our"
                    highlight="diagnostic lab"
                    description="Modern analyzers, calm patient spaces and a team that treats every sample like it matters — because it does."
                    crumb="Gallery"
                />

                {/* COLLAGE IMAGE GRID */}
                <section className="pb-24 px-6">
                    <div className="max-w-7xl mx-auto grid md:grid-cols-4 md:auto-rows-[200px] gap-4">
                        {displayImages.map((img, i) => (
                            <motion.figure
                                key={i}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: (i % 6) * 0.06 }}
                                whileHover={{ y: -4 }}
                                className={`group relative rounded-3xl overflow-hidden shadow-soft hover:shadow-elegant border border-border/60 transition ${img.cls}`}
                            >
                                <img 
                                    src={img.image_path} 
                                    alt={img.title} 
                                    loading="lazy" 
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                                />
                                <figcaption className="absolute inset-x-0 bottom-0 p-4 text-sm font-medium text-white bg-gradient-to-t from-slate-950/80 to-transparent opacity-0 group-hover:opacity-100 transition">
                                    <span className="text-[10px] text-primary-glow uppercase tracking-wider block font-bold mb-0.5">{img.category}</span>
                                    <span>{img.title}</span>
                                </figcaption>
                            </motion.figure>
                        ))}
                    </div>
                </section>
            </main>
            )}

            <Footer settings={settings} />
        </div>
    );
}
