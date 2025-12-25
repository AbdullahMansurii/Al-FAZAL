import React from 'react';
import { motion } from 'framer-motion';

export const ProductCard = ({ name, notes, strength, image }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group relative cursor-pointer"
        >
            <div className="h-[450px] w-full bg-brand-charcoal overflow-hidden relative">
                <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url(${image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                {/* Content Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <span className="text-brand-gold text-xs uppercase tracking-widest mb-2 block opacity-0 group-hover:opacity-100 transition-opacity delay-100">
                        Extrait de Parfum
                    </span>
                    <h3 className="text-3xl font-serif text-white mb-2">{name}</h3>
                    <p className="text-white/60 font-light text-sm mb-4 line-clamp-2 group-hover:line-clamp-none transition-all">
                        Notes: {notes.join(', ')}
                    </p>

                    <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity delay-200">
                        <div className="flex space-x-1">
                            {[...Array(5)].map((_, i) => (
                                <div key={i} className={`w-1.5 h-1.5 rounded-full ${i < strength ? 'bg-brand-gold' : 'bg-white/20'}`} />
                            ))}
                        </div>
                        <span className="text-white/40 text-[10px] uppercase tracking-wider">Intensity</span>
                    </div>
                </div>

                {/* Hover Border Effect */}
                <div className="absolute inset-4 border border-brand-gold/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 scale-95 group-hover:scale-100" />
            </div>
        </motion.div>
    );
};
