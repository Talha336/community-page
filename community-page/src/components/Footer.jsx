import React from 'react';
import { Mail, Phone, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Footer() {
    return (
        <footer className="bg-brand-purple border-t border-white/10 pt-16 pb-8 relative overflow-hidden text-white">
            {/* Remove or adjust gradient line if not in design, keeping it subtle for now */}
            <div className="absolute top-0 left-0 w-full h-1 bg-white/20"></div>

            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

                    {/* Brand & Newsletter */}
                    <div className="lg:col-span-1">
                        <img src="/logo.png" alt="EarCandy" className="h-12 w-auto mb-6" />
                        <h3 className="text-lg font-semibold text-white mb-4">Subscribe to Our Newsletter</h3>
                        <p className="text-white/70 mb-4 text-sm">Stay updated with the latest community news, events, and ear health tips.</p>
                        <form className="flex flex-col gap-3">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="w-full px-4 py-3 rounded-xl border border-white/20 bg-white/10 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 transition-all"
                            />
                            <button type="button" className="w-full py-3 rounded-xl bg-white text-brand-purple font-semibold shadow-lg shadow-black/10 hover:bg-gray-50 hover:-translate-y-0.5 transition-all duration-300">
                                Subscribe
                            </button>
                        </form>
                    </div>

                    {/* Links 1 */}
                    <div>
                        <h4 className="font-bold text-white mb-6">Explore</h4>
                        <ul className="space-y-3">
                            {['Home', 'EarAids', 'EarHealth', 'Why Us'].map(item => (
                                <li key={item}>
                                    <a href="#" className="text-white/70 hover:text-white transition-colors text-sm font-medium">{item}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Links 2 */}
                    <div>
                        <h4 className="font-bold text-white mb-6">Community</h4>
                        <ul className="space-y-3">
                            {['EarCommunity', 'EarJobs', 'EarSwag', 'Events'].map(item => (
                                <li key={item}>
                                    <a href="#" className="text-white/70 hover:text-white transition-colors text-sm font-medium">{item}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-bold text-white mb-6">Get in Touch</h4>
                        <div className="space-y-4">
                            <a href="mailto:Alex@myearcandy.com" className="flex items-start gap-3 text-white/80 hover:text-white w-full group">
                                <div className="p-2 rounded-lg bg-white/10 text-white group-hover:bg-white group-hover:text-brand-purple transition-colors">
                                    <Mail size={18} />
                                </div>
                                <div>
                                    <span className="block text-xs text-white/50 font-medium uppercase tracking-wider">Email Us</span>
                                    <span className="text-sm font-medium break-all">Alex@myearcandy.com</span>
                                </div>
                            </a>

                            <a href="tel:2019560117" className="flex items-start gap-3 text-white/80 hover:text-white w-full group">
                                <div className="p-2 rounded-lg bg-white/10 text-white group-hover:bg-white group-hover:text-brand-purple transition-colors">
                                    <Phone size={18} />
                                </div>
                                <div>
                                    <span className="block text-xs text-white/50 font-medium uppercase tracking-wider">Contact Us</span>
                                    <span className="text-sm font-medium">201-956-0117</span>
                                </div>
                            </a>
                        </div>

                        <div className="mt-8 flex gap-3">
                            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                                <a key={i} href="#" className="p-2 rounded-full bg-white/10 text-white hover:bg-white hover:text-brand-purple transition-all">
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-white/50 text-sm">© {new Date().getFullYear()} EarCandy. All rights reserved.</p>
                    <div className="flex gap-6">
                        <a href="#" className="text-sm text-white/50 hover:text-white">Privacy Policy</a>
                        <a href="#" className="text-sm text-white/50 hover:text-white">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}

