import React, { Suspense, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, Float, MeshDistortMaterial } from '@react-three/drei';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/Button';

const BottleModel = () => {
    return (
        <Float speed={1.5} rotationIntensity={1} floatIntensity={2}>
            {/* Bottle Body */}
            <mesh position={[0, -0.5, 0]}>
                <cylinderGeometry args={[1, 1, 3, 32]} />
                <meshPhysicalMaterial
                    color="#1a1a1a"
                    roughness={0.1}
                    metalness={0.1}
                    transmission={0.5}
                    thickness={2}
                    clearcoat={1}
                />
            </mesh>
            {/* Bottle Shoulder */}
            <mesh position={[0, 1.25, 0]}>
                <cylinderGeometry args={[0.4, 1, 0.5, 32]} />
                <meshPhysicalMaterial color="#1a1a1a" roughness={0.1} metalness={0.1} transmission={0.5} />
            </mesh>
            {/* Bottle Neck */}
            <mesh position={[0, 1.75, 0]}>
                <cylinderGeometry args={[0.4, 0.4, 0.5, 32]} />
                <meshStandardMaterial color="#d4af37" metalness={1} roughness={0.2} />
            </mesh>
            {/* Cap */}
            <mesh position={[0, 2.25, 0]}>
                <cylinderGeometry args={[0.5, 0.5, 0.5, 6]} />
                <meshStandardMaterial color="#d4af37" metalness={1} roughness={0.2} />
            </mesh>

            {/* Gold Liquid Inside (Fake) */}
            <mesh position={[0, -0.6, 0]}>
                <cylinderGeometry args={[0.9, 0.9, 2.7, 32]} />
                <meshStandardMaterial color="#d4af37" emissive="#b45309" emissiveIntensity={0.2} />
            </mesh>
        </Float>
    );
};

const TypewriterEffect = ({ text }) => {
    const [displayText, setDisplayText] = useState('');

    useEffect(() => {
        let i = 0;
        setDisplayText('');
        const timer = setInterval(() => {
            if (i < text.length) {
                setDisplayText((prev) => prev + text.charAt(i));
                i++;
            } else {
                clearInterval(timer);
            }
        }, 100);
        return () => clearInterval(timer);
    }, [text]);

    return <span>{displayText}</span>;
}

export const Hero = () => {
    return (
        <section className="relative h-screen w-full bg-brand-black overflow-hidden flex flex-col md:flex-row items-center justify-center">
            {/* Background Effects */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-brand-amber/10 via-brand-black to-brand-black z-0 pointer-events-none" />

            {/* Text Content */}
            <div className="relative z-10 w-full md:w-1/2 px-6 md:pl-20 flex flex-col items-center md:items-start text-center md:text-left space-y-8">
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-brand-gold text-lg tracking-[0.3em] font-light uppercase"
                >
                    Est. 1928
                </motion.p>

                <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white leading-tight">
                    <span className="block text-brand-gold">
                        <TypewriterEffect text="Essence Of" />
                    </span>
                    <motion.span
                        initial={{ opacity: 0, filter: 'blur(10px)' }}
                        animate={{ opacity: 1, filter: 'blur(0px)' }}
                        transition={{ duration: 1, delay: 1.5 }}
                    >
                        Purity
                    </motion.span>
                </h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.8 }}
                    transition={{ duration: 1, delay: 2 }}
                    className="text-white/70 max-w-md font-light leading-relaxed"
                >
                    Discover the ancient art of Arabic perfumery. Handcrafted attars derived from the rarest Oud, Musk, and Rose.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 2.5 }}
                    className="flex space-x-4 pt-4"
                >
                    <Button variant="primary">Explore Collection</Button>
                    <Button variant="outline">Our Heritage</Button>
                </motion.div>
            </div>

            {/* 3D Model Scene */}
            <div className="relative w-full md:w-1/2 h-[50vh] md:h-full z-10">
                <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
                    <ambientLight intensity={0.5} />
                    <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} color="#d4af37" />
                    <pointLight position={[-10, -10, -10]} intensity={0.5} color="#b45309" />
                    <Suspense fallback={null}>
                        <Environment preset="city" />
                        <BottleModel />
                        {/* Floating particles or smoke could be added here */}
                    </Suspense>
                    <OrbitControls
                        enableZoom={false}
                        autoRotate
                        autoRotateSpeed={0.5}
                        enablePan={false}
                        maxPolarAngle={Math.PI / 1.5}
                        minPolarAngle={Math.PI / 3}
                    />
                </Canvas>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 3, duration: 1 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2"
            >
                <span className="text-brand-gold text-xs tracking-widest uppercase">Scroll</span>
                <div className="w-[1px] h-12 bg-gradient-to-b from-brand-gold to-transparent" />
            </motion.div>
        </section>
    );
};
