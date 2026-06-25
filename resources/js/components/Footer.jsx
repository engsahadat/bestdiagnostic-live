import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Footer({ settings = {} }) {
    const currentYear = new Date().getFullYear();
    const contactPhone = settings.contact_phone || '+880 1756-441699';
    const contactEmail = settings.contact_email || 'best.diagnostic.bd@gmail.com';
    const contactAddress = settings.contact_address || '1/A DIT Extension Road, Fakirapool, Dhaka-1000';
    const openingHours = settings.opening_hours || 'Sat - Thu: 9:00 AM - 9:00 PM, Friday closed';

    return (
        <footer className="bg-foreground text-background pt-20 pb-8 px-6">
            <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10">
                <div className="md:col-span-2">
                    <img 
                        src={settings.site_logo || "/assets/best-logo.png"} 
                        alt="Best Health Diagnostic logo" 
                        className="h-20 sm:h-24 md:h-28 w-auto object-contain bg-white/95 p-2.5 rounded-2xl" 
                    />
                    <p className="mt-4 text-sm opacity-70 max-w-sm">
                        {settings.footer_tagline || "A medical check-up center, specially for foreign passengers and everyday diagnostic care."}
                    </p>
                    <div className="mt-6 space-y-2 text-sm opacity-80">
                        <p className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-primary-glow shrink-0" /> 
                            <span>{contactAddress}</span>
                        </p>
                        <p className="flex items-center gap-2">
                            <Phone className="w-4 h-4 text-primary-glow shrink-0" /> 
                            <a href={`tel:${contactPhone}`} className="hover:text-primary-glow transition-colors">{contactPhone}</a>
                        </p>
                        <p className="flex items-center gap-2">
                            <Mail className="w-4 h-4 text-primary-glow shrink-0" /> 
                            <a href={`mailto:${contactEmail}`} className="hover:text-primary-glow transition-colors">{contactEmail}</a>
                        </p>
                    </div>
                </div>

                <div>
                    <h4 className="font-semibold mb-4 text-white">Working Hours</h4>
                    <p className="text-sm opacity-80 flex items-center gap-2">
                        <Clock className="w-4 h-4 text-primary-glow" /> Sat – Thu
                    </p>
                    <p className="text-sm opacity-80 mt-1 pl-6">{openingHours.split(',')[0] || '9:00 AM – 9:00 PM'}</p>
                    <p className="text-sm opacity-60 mt-3 pl-6">{openingHours.split(',')[1] || 'Friday closed'}</p>
                </div>

                <div>
                    <h4 className="font-semibold mb-4 text-white">Newsletter</h4>
                    <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-2">
                        <input 
                            type="email" 
                            placeholder="Your email" 
                            className="bg-white/10 border border-white/20 rounded-full px-4 h-11 text-sm placeholder:text-white/50 outline-none focus:border-primary-glow text-white" 
                        />
                        <button className="h-11 rounded-full bg-[image:var(--gradient-primary)] font-medium text-sm hover:opacity-90 transition text-white">
                            Subscribe
                        </button>
                    </form>
                </div>
            </div>

            <div className="max-w-7xl mx-auto mt-14 pt-6 border-t border-white/10 text-center text-xs opacity-60 flex flex-col sm:flex-row justify-between items-center gap-4 text-white/60">
                <div>© {currentYear} Best Health Diagnostic & Medical. All rights reserved.</div>
                <div className="flex items-center gap-4">
                    <a 
                        href="https://bestehrbd.com/bts/medical.php" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="hover:text-primary-glow font-semibold text-xs text-primary-glow transition-colors"
                    >
                        Download Reports Portal
                    </a>
                    <span>•</span>
                    <a href="/admin/login" className="hover:text-primary-glow font-semibold text-xs transition-colors">Administrative Portal</a>
                </div>
            </div>
        </footer>
    );
}
