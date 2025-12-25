import React from 'react';
import { Instagram, Facebook, Twitter, MapPin, Phone, Mail } from 'lucide-react';

export const Footer = () => {
    return (
        <footer className="bg-brand-black border-t border-brand-gold/20 pt-16 pb-8">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div className="md:col-span-1">
                        <h3 className="text-3xl font-serif text-brand-gold mb-4">AL FAZAL</h3>
                        <p className="text-white/60 mb-6 font-light leading-relaxed">
                            Where fragrance becomes identity. Experience the purity of traditional attars crafted for the modern soul.
                        </p>
                        <div className="flex space-x-4">
                            <SocialIcon icon={<Instagram size={20} />} />
                            <SocialIcon icon={<Facebook size={20} />} />
                            <SocialIcon icon={<Twitter size={20} />} />
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-brand-gold font-serif mb-6 uppercase tracking-wider">Explore</h4>
                        <ul className="space-y-3">
                            <FooterLink href="#about">Our Story</FooterLink>
                            <FooterLink href="#collection">Collection</FooterLink>
                            <FooterLink href="#journal">Journal</FooterLink>
                            <FooterLink href="#contact">Contact</FooterLink>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-brand-gold font-serif mb-6 uppercase tracking-wider">Visit Us</h4>
                        <ul className="space-y-4 text-white/60">
                            <li className="flex items-start space-x-3">
                                <MapPin size={18} className="text-brand-gold mt-1 shrink-0" />
                                <span>123 Luxury Lane, Perfume District, Dubai, UAE</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Phone size={18} className="text-brand-gold shrink-0" />
                                <span>+971 50 123 4567</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Mail size={18} className="text-brand-gold shrink-0" />
                                <span>concierge@alfazal.com</span>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="text-brand-gold font-serif mb-6 uppercase tracking-wider">Newsletter</h4>
                        <p className="text-white/60 mb-4 font-light">Subscribe for exclusive releases.</p>
                        <div className="flex flex-col space-y-3">
                            <input
                                type="email"
                                placeholder="Your email address"
                                className="bg-white/5 border border-white/10 px-4 py-2 text-white focus:outline-none focus:border-brand-gold transition-colors"
                            />
                            <button className="bg-brand-gold text-brand-black py-2 px-6 font-serif uppercase tracking-widest hover:bg-brand-gold-light transition-colors">
                                Subscribe
                            </button>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 text-center text-white/30 text-sm font-light">
                    <p>&copy; {new Date().getFullYear()} AL Fazal Perfumes. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

const SocialIcon = ({ icon }) => (
    <a href="#" className="w-10 h-10 rounded-full border border-brand-gold/30 flex items-center justify-center text-brand-gold hover:bg-brand-gold hover:text-brand-black transition-all">
        {icon}
    </a>
);

const FooterLink = ({ href, children }) => (
    <li>
        <a href={href} className="text-white/60 hover:text-brand-gold transition-colors font-light">
            {children}
        </a>
    </li>
);
