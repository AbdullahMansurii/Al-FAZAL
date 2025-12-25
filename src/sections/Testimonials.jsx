import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

const testimonials = [
    {
        id: 1,
        name: "Sheikh Ahmed",
        role: "Collector",
        text: "The purity of the Oud is unmatched. It reminds me of the traditional majlis of my grandfather. AL Fazal has captured the soul of Arabia.",
        rating: 5
    },
    {
        id: 2,
        name: "Fatima Al-Sayed",
        role: "Perfume Enthusiast",
        text: "I have never experienced such longevity in an oil. The rose notes bloom beautifully after an hour. Truly a masterpiece.",
        rating: 5
    },
    {
        id: 3,
        name: "James Wilson",
        role: "Luxury Blogger",
        text: "A hidden gem in the world of niche perfumery. The packaging, the scent, the experience - everything screams royalty.",
        rating: 5
    }
];

export const Testimonials = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % testimonials.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section className="py-24 bg-brand-black border-b border-brand-gold/10 relative overflow-hidden">
            <div className="container mx-auto px-6 text-center">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="mb-16"
                >
                    <Star className="w-8 h-8 text-brand-gold mx-auto mb-4" fill="currentColor" />
                    <h2 className="text-4xl font-serif text-white">Client Voices</h2>
                </motion.div>

                <div className="relative h-[300px] md:h-[250px] max-w-4xl mx-auto">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeIndex}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.5 }}
                            className="absolute inset-0 flex flex-col items-center justify-center p-8 bg-brand-charcoal/50 border border-brand-gold/20 rounded-lg backdrop-blur-sm"
                        >
                            <Quote className="w-12 h-12 text-brand-gold/20 mb-6" />
                            <p className="text-xl md:text-2xl text-white/90 font-light italic mb-8 leading-relaxed">
                                "{testimonials[activeIndex].text}"
                            </p>
                            <div>
                                <h4 className="text-brand-gold font-serif text-lg">{testimonials[activeIndex].name}</h4>
                                <span className="text-white/40 text-sm uppercase tracking-widest">{testimonials[activeIndex].role}</span>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Indicators */}
                <div className="flex justify-center space-x-3 mt-8">
                    {testimonials.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setActiveIndex(index)}
                            className={`w-2 h-2 rounded-full transition-all duration-300 ${index === activeIndex ? 'w-8 bg-brand-gold' : 'bg-brand-gold/20 hover:bg-brand-gold/50'
                                }`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};
