import React from 'react';
import { motion } from 'framer-motion';
import { Droplets, Clock, ShieldCheck, Sparkles } from 'lucide-react';

const features = [
    {
        icon: <Droplets size={40} />,
        title: '100% Pure Attars',
        description: 'Alcohol-free, concentrated oils derived from natural sources.'
    },
    {
        icon: <Clock size={40} />,
        title: 'Long Lasting',
        description: 'A single drop lasts all day, evolving with your body heat.'
    },
    {
        icon: <ShieldCheck size={40} />,
        title: 'Authentic Heritage',
        description: 'Recipes preserved for generations, honoring tradition.'
    },
    {
        icon: <Sparkles size={40} />,
        title: 'Handcrafted',
        description: 'Small batch production ensuring the highest quality control.'
    }
];

export const Features = () => {
    return (
        <section className="py-24 bg-brand-black border-t border-b border-brand-gold/10 relative overflow-hidden">
            {/* Abstract Background */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-gold/50 to-transparent" />

            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.6 }}
                            className="text-center group"
                        >
                            <div className="w-20 h-20 mx-auto mb-6 rounded-full border border-brand-gold/30 flex items-center justify-center text-brand-gold group-hover:bg-brand-gold group-hover:text-brand-black transition-all duration-500">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-serif text-white mb-3 group-hover:text-brand-gold transition-colors">
                                {feature.title}
                            </h3>
                            <p className="text-white/50 text-sm leading-relaxed">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>

            <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-gold/50 to-transparent" />
        </section>
    );
};
