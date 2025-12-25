import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const Experience = () => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
    const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.5, 1, 0.5]);

    return (
        <section ref={ref} id="experience" className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-brand-black">
            {/* Background Image with Parallax */}
            <motion.div
                style={{ y }}
                className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1605651702720-15b1be7dd320?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-brand-black" />

            <div className="relative z-10 text-center px-6">
                <motion.div
                    style={{ opacity }}
                    className="space-y-6"
                >
                    <h2 className="text-5xl md:text-7xl font-serif text-brand-gold">
                        "A fragrance is not worn.<br />It is remembered."
                    </h2>
                    <p className="text-white/60 text-lg tracking-widest uppercase">
                        The Essence of Memory
                    </p>
                </motion.div>
            </div>
        </section>
    );
};
