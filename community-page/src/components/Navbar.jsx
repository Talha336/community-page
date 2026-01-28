import React, { useState, useEffect } from 'react';
import { ShoppingBag, Search, User, Menu, X, Instagram } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '#' },
        { name: 'EarAids', href: '#' },
        { name: 'EarCommunity', href: '#', active: true },
        { name: 'EarHealth', href: '#' },
        { name: 'Why Us', href: '#' },
        { name: 'EarJobs', href: '#' },
        { name: 'Cart', href: '#' },
    ];

    return (
        <nav
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-white/10",
                isScrolled
                    ? "bg-brand-purple shadow-md py-2"
                    : "bg-brand-purple py-3"
            )}
        >
            <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">

                {/* Left Section: Logo */}
                <div className="flex-shrink-0 flex items-center gap-2">
                    <a href="/" className="block">
                        {/* Logo without filter to show original colors */}
                        <img src="/logo.png" alt="EarCandy" className="h-8 lg:h-10 w-auto object-contain" />
                    </a>
                </div>

                {/* Center Section: Links */}
                <div className="hidden xl:flex absolute left-1/2 -translate-x-1/2 items-center gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className={cn(
                                "text-[15px] font-bold transition-all relative group",
                                link.active ? "text-white" : "text-white/80 hover:text-white"
                            )}
                        >
                            {link.name}
                            {/* Micro-interaction: Hover underline */}
                            <span className={cn(
                                "absolute -bottom-1 left-0 w-full h-0.5 bg-white rounded-full transition-transform duration-300 scale-x-0 group-hover:scale-x-100",
                                link.active && "scale-x-100"
                            )}></span>
                        </a>
                    ))}
                </div>

                {/* Right Section: Icons & Contact */}
                <div className="hidden lg:flex items-center gap-5 text-white/90">
                    {/* Icons */}
                    <div className="flex items-center gap-4 border-r border-white/20 pr-5">
                        <button className="hover:text-white hover:scale-110 transition-all"><Search size={20} strokeWidth={2} /></button>
                        <button className="hover:text-white hover:scale-110 transition-all"><User size={20} strokeWidth={2} /></button>
                        <button className="hover:text-white hover:scale-110 transition-all relative">
                            <ShoppingBag size={20} strokeWidth={2} />
                            <span className="absolute -top-1 -right-1 flex h-3 w-3">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-lime opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-lime"></span>
                            </span>
                        </button>
                    </div>

                    {/* Socials & Contact */}
                    <div className="flex items-center gap-4">
                        <a href="#" className="hover:text-white hover:scale-110 transition-all"><Instagram size={22} strokeWidth={2} /></a>
                        <a href="#" className="px-6 py-2.5 bg-[#86EFAC] text-brand-purple-dark font-display font-bold rounded-full text-sm hover:bg-[#4ade80] hover:shadow-lg hover:shadow-white/10 hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center gap-1 group">
                            Contact us <span className="group-hover:translate-x-1 transition-transform">→</span>
                        </a>
                    </div>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="lg:hidden p-2 text-white"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <div className={cn(
                "lg:hidden overflow-hidden transition-all duration-300 bg-brand-purple border-t border-white/10",
                mobileMenuOpen ? "max-h-[600px] shadow-lg" : "max-h-0"
            )}>
                <div className="container mx-auto px-4 py-6 flex flex-col gap-4">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className={cn(
                                "text-lg font-bold py-2 border-b border-white/10 hover:pl-2 transition-all",
                                link.active ? "text-white" : "text-white/80"
                            )}
                        >
                            {link.name}
                        </a>
                    ))}
                    <div className="flex gap-4 pt-4 mt-2 border-t border-white/10">
                        <div className="flex gap-6 text-white/80 w-full justify-between px-4">
                            <Search size={24} />
                            <User size={24} />
                            <ShoppingBag size={24} />
                            <Instagram size={24} />
                        </div>
                    </div>
                    <button className="mt-4 w-full py-3 bg-[#86EFAC] text-brand-purple-dark font-bold rounded-full shadow-md">
                        Contact us →
                    </button>
                </div>
            </div>
        </nav>
    );
}
