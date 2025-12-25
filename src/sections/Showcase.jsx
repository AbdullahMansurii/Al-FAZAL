import React from 'react';
import { motion } from 'framer-motion';
import { ProductCard } from '../components/ui/ProductCard';

const products = [
    {
        id: 1,
        name: 'Royal Oud',
        notes: ['Cambodian Oud', 'Amber', 'Saffron'],
        strength: 5,
        image: 'https://images.unsplash.com/photo-1594035910387-fea47794265b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' // Placeholder
    },
    {
        id: 2,
        name: 'Mystic Rose',
        notes: ['Taif Rose', 'White Musk', 'Vanilla'],
        strength: 3,
        image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
        id: 3,
        name: 'Black Amber',
        notes: ['Black Amber', 'Patchouli', 'Leather'],
        strength: 4,
        image: 'https://images.unsplash.com/photo-1585647347483-22b66260dfff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
];

export const Showcase = () => {
    return (
        <section id="collection" className="py-32 bg-brand-charcoal relative">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16 space-y-4">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-brand-gold uppercase tracking-[0.2em] text-sm"
                    >
                        The Collection
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-serif text-white"
                    >
                        Signature Fragrances
                    </motion.h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {products.map((product) => (
                        <ProductCard key={product.id} {...product} />
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-8 py-3 border border-brand-gold text-brand-gold font-serif hover:bg-brand-gold hover:text-brand-black transition-colors"
                    >
                        View All Fragrances
                    </motion.button>
                </div>
            </div>
        </section>
    );
};
