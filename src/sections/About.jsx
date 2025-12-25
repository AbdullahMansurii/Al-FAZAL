import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../lib/utils';
import { Button } from '../components/ui/Button';

export const About = () => {
    return (
        <section id="about" className="relative py-32 bg-brand-black overflow-hidden">
            {/* Background Pattern - using CSS gradient as placeholder for geometric pattern */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-brand-brown/20 to-transparent pointer-events-none" />

            <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center relative z-10">
                {/* Visual Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    className="relative h-[600px] flex items-center justify-center p-8"
                >
                    <div className="absolute inset-0 border border-brand-gold/30 rounded-t-full rounded-b-lg transform rotate-3" />
                    <div className="absolute inset-0 border border-brand-gold/20 rounded-t-full rounded-b-lg transform -rotate-3 scale-95" />

                    <div className="w-full h-full bg-gradient-to-b from-brand-charcoal to-brand-brown/50 rounded-t-full rounded-b-lg relative overflow-hidden flex items-center justify-center group">
                        {/* Placeholder for About Image */}
                        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1615634260167-c8cdede054de?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80')] bg-cover bg-center opacity-60 transition-transform duration-700 group-hover:scale-110" />
                        <div className="absolute inset-0 bg-brand-black/40" />

                        <div className="relative text-center p-6 border border-brand-gold/50 bg-brand-black/30 backdrop-blur-sm p-8 max-w-xs">
                            <span className="text-brand-gold text-5xl font-serif block mb-2">100%</span>
                            <span className="text-white uppercase tracking-widest text-sm">Pure Attars</span>
                        </div>
                    </div>
                </motion.div>

                {/* Text Content */}
                <div className="space-y-8">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-brand-gold uppercase tracking-[0.2em] text-sm"
                    >
                        Since 1928 - The Legacy
                    </motion.span>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="text-5xl md:text-6xl font-serif text-white leading-tight"
                    >
                        Crafted for the <span className="text-brand-gold italic">Soul</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                        className="text-white/70 text-lg font-light leading-relaxed"
                    >
                        At AL Fazal, we believe clarity and purity are the essence of true luxury. Our attars are distilled using age-old traditions passed down through generations, preserving the integrity of oud, musk, and rose in their most potent forms.
                    </motion.p>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        className="text-white/70 text-lg font-light leading-relaxed"
                    >
                        Every drop tells a story of heritage, patience, and the relentless pursuit of perfection.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.6, duration: 0.8 }}
                    >
                        <Button variant="outline" className="mt-4">Read Our Story</Button>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
