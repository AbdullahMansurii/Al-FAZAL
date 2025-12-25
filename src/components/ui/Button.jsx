import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

export const Button = ({
    children,
    variant = 'primary',
    className,
    ...props
}) => {
    const baseStyles = "relative px-8 py-3 font-serif tracking-widest uppercase text-sm transition-all duration-300 overflow-hidden group";

    const variants = {
        primary: "bg-brand-gold text-brand-black hover:bg-brand-gold-light shadow-[0_0_15px_rgba(212,175,55,0.3)] hover:shadow-[0_0_25px_rgba(212,175,55,0.6)]",
        outline: "bg-transparent border border-brand-gold text-brand-gold hover:bg-brand-gold/10",
        ghost: "text-brand-gold hover:text-brand-gold-light",
    };

    return (
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={cn(baseStyles, variants[variant], className)}
            {...props}
        >
            <span className="relative z-10">{children}</span>
            {variant === 'primary' && (
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full bg-white/30 transition-transform duration-500 ease-in-out skew-x-12" />
            )}
        </motion.button>
    );
};
