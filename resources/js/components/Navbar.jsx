import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, FileText, Phone } from 'lucide-react';
import { motion } from 'motion/react';

export default function Navbar({ settings = {} }) {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const links = [
        { label: "Home", to: "/" },
        { label: "About", to: "/about" },
        { label: "Services", to: "/services" },
        { label: "Gallery", to: "/gallery" },
        { label: "Contact", to: "/contact" },
    ];

    const contactPhone = settings.contact_phone || '+880 1756-441699';

    return (
        <header
            className={`fixed top-0 inset-x-0 z-50 ${scrolled || location.pathname !== '/'
                    ? 'bg-background/80 backdrop-blur-xl border-b border-border/60 py-3 shadow-soft'
                    : 'bg-transparent py-5'
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-15 sm:h-15 md:h-18">
                    {/* Logo Section */}
                    <Link to="/" className="flex items-center group cursor-pointer">
                        <img
                            src={settings.site_logo || "/assets/best-logo.png"}
                            alt="BEST Health Diagnostics logo"
                            className="h-14 sm:h-18 md:h-20 w-auto object-contain transition-transform duration-300 group-hover:scale-105 drop-shadow-sm"
                        />
                    </Link>

                    {/* Desktop Menu */}
                    <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
                        {links.map((l) => (
                            <NavLink
                                key={l.to}
                                to={l.to}
                                end
                                className={({ isActive }) =>
                                    `transition-colors relative group font-semibold ${isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                                    }`
                                }
                            >
                                {l.label}
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
                            </NavLink>
                        ))}
                    </nav>

                    {/* CTAs */}
                    <div className="hidden md:flex items-center gap-6">
                        <a
                            href={`tel:${contactPhone}`}
                            className="flex items-center gap-2 text-muted-foreground hover:text-foreground font-semibold text-sm transition-colors"
                        >
                            <Phone className="w-4 h-4 text-primary" />
                            <span>{contactPhone}</span>
                        </a>
                        <a
                            href="https://bestehrbd.com/bts/medical.php"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center px-4 h-9 rounded-full bg-foreground text-background text-sm font-medium hover:opacity-90 transition shadow-soft whitespace-nowrap gap-2"
                        >
                            <FileText className="w-4 h-4" />
                            <span>Collect Report</span>
                        </a>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center gap-2">
                        <a
                            href="https://bestehrbd.com/bts/medical.php"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center px-2.5 sm:px-3 h-7 sm:h-8 rounded-full bg-foreground text-background text-[11px] sm:text-xs font-semibold hover:opacity-90 transition shadow-soft whitespace-nowrap"
                        >
                            Collect Report
                        </a>
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-foreground p-2 rounded-lg hover:bg-secondary transition-colors"
                            aria-label="Toggle menu"
                        >
                            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Dropdown Menu */}
            {isOpen && (
                <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: "auto" }}
                    className="md:hidden border-t border-border/60 overflow-hidden bg-background"
                >
                    <div className="px-6 py-4 flex flex-col gap-3">
                        {links.map((l) => (
                            <Link
                                key={l.to}
                                to={l.to}
                                onClick={() => setIsOpen(false)}
                                className={`py-1 text-sm font-semibold ${location.pathname === l.to ? "text-primary" : "text-muted-foreground hover:text-foreground"
                                    }`}
                            >
                                {l.label}
                            </Link>
                        ))}
                        <div className="h-px bg-border/60 my-1"></div>
                        <a
                            href={`tel:${contactPhone}`}
                            className="flex items-center gap-2 py-1 text-sm font-semibold text-muted-foreground hover:text-foreground"
                        >
                            <Phone className="w-4 h-4 text-primary" />
                            <span>{contactPhone}</span>
                        </a>
                    </div>
                </motion.div>
            )}
        </header>
    );
}
