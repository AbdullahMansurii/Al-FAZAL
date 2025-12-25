import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/Button';

export const Contact = () => {
    return (
        <section id="contact" className="py-24 bg-brand-charcoal relative">
            <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16">

                {/* Contact Form */}
                <div className="space-y-8">
                    <div className="mb-8">
                        <span className="text-brand-gold uppercase tracking-[0.2em] text-sm">Inquiry</span>
                        <h2 className="text-4xl md:text-5xl font-serif text-white mt-2">Get in Touch</h2>
                    </div>

                    <form className="space-y-6">
                        <div className="group">
                            <input
                                type="text"
                                placeholder="Your Name"
                                className="w-full bg-transparent border-b border-brand-gold/30 text-white py-4 focus:outline-none focus:border-brand-gold transition-colors placeholder:text-white/30"
                            />
                        </div>
                        <div className="group">
                            <input
                                type="email"
                                placeholder="Email Address"
                                className="w-full bg-transparent border-b border-brand-gold/30 text-white py-4 focus:outline-none focus:border-brand-gold transition-colors placeholder:text-white/30"
                            />
                        </div>
                        <div className="group">
                            <textarea
                                rows="4"
                                placeholder="Your Message"
                                className="w-full bg-transparent border-b border-brand-gold/30 text-white py-4 focus:outline-none focus:border-brand-gold transition-colors resize-none placeholder:text-white/30"
                            />
                        </div>

                        <Button variant="primary" className="mt-4">Send Message</Button>
                    </form>
                </div>

                {/* Map / Info */}
                <div className="relative h-[400px] md:h-auto bg-brand-black/50 border border-brand-gold/10 p-2">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14436.425974092525!2d55.2707828!3d25.2048493!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f43496ad9c645%3A0xbde66e5084295162!2sDubai%20-%20United%20Arab%20Emirates!5e0!3m2!1sen!2sus!4v1642236399121!5m2!1sen!2sus"
                        width="100%"
                        height="100%"
                        style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) contrast(90%)' }}
                        allowFullScreen=""
                        loading="lazy"
                        title="Location Map"
                    />
                </div>
            </div>
        </section>
    );
};
