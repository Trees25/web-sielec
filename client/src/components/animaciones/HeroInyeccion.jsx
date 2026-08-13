import React from 'react';
import { motion } from 'framer-motion';
import { Factory } from 'lucide-react';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2,
            delayChildren: 0.1,
        },
    },
};

const fadeUpVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
};

// Tiempos exactos para sincronizar la animación
const animationTimes = [0, 0.2, 0.3, 0.5, 0.6, 0.8, 1];

export default function HeroInyeccion() {
    return (
        <section className="relative min-h-[80vh] md:min-h-screen bg-sielec-dark text-white overflow-hidden flex flex-col justify-center md:justify-start pt-24 md:pt-15 px-4 md:px-8 pb-20 z-0">
            {/* FONDO: Animación SVG Oscurecida y Expandida */}
            <div className="absolute inset-0 z-0 flex items-center justify-center opacity-50 pointer-events-none">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 2 }}
                    className="relative w-full max-w-5xl aspect-video md:aspect-square"
                >
                    <svg viewBox="0 0 600 500" className="w-full h-full blur-[1px]">
                        <defs>
                            <filter id="glow-hot" x="-20%" y="-20%" width="140%" height="140%">
                                <feGaussianBlur stdDeviation="15" result="blur" />
                                <feComposite in="SourceGraphic" in2="blur" operator="over" />
                            </filter>
                            <linearGradient id="metalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="#334155" />
                                <stop offset="100%" stopColor="#0f172a" />
                            </linearGradient>
                            <linearGradient id="plasticGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="#60a5fa" />
                                <stop offset="100%" stopColor="#2563eb" />
                            </linearGradient>
                        </defs>

                        {/* Líneas guía más anchas para que abarquen el fondo */}
                        <line x1="-100" y1="120" x2="700" y2="120" stroke="#ffffff10" strokeWidth="8" strokeLinecap="round" />
                        <line x1="-100" y1="380" x2="700" y2="380" stroke="#ffffff10" strokeWidth="8" strokeLinecap="round" />

                        {/* PIEZA PLÁSTICA FINAL */}
                        <motion.path
                            d="M 300 210 L 340 250 L 340 310 L 300 350 L 260 310 L 260 250 Z"
                            fill="url(#plasticGrad)"
                            stroke="#93c5fd"
                            strokeWidth="2"
                            animate={{
                                opacity: [0, 0, 0, 1, 1, 0, 0],
                                y: [0, 0, 0, 0, 0, 150, 150]
                            }}
                            transition={{ duration: 5, repeat: Infinity, times: animationTimes, ease: "easeInOut" }}
                        />

                        {/* FLUJO DE INYECCIÓN */}
                        <motion.line
                            x1="300" y1="50" x2="300" y2="210"
                            stroke="#f59e0b"
                            strokeWidth="20"
                            strokeLinecap="round"
                            filter="url(#glow-hot)"
                            animate={{
                                opacity: [0, 0, 1, 0, 0, 0, 0],
                                scaleY: [0, 0, 1, 0, 0, 0, 0]
                            }}
                            style={{ originY: 0 }}
                            transition={{ duration: 5, repeat: Infinity, times: animationTimes, ease: "circOut" }}
                        />

                        {/* MITAD IZQUIERDA DEL MOLDE */}
                        <motion.path
                            d="M -50 150 L 200 150 L 200 210 L 160 250 L 160 310 L 200 350 L 200 450 L -50 450 Z"
                            fill="url(#metalGrad)"
                            stroke="#475569"
                            strokeWidth="4"
                            animate={{ x: [0, 0, 100, 100, 0, 0, 0] }}
                            transition={{ duration: 5, repeat: Infinity, times: animationTimes, ease: "anticipate" }}
                        />

                        {/* MITAD DERECHA DEL MOLDE */}
                        <motion.path
                            d="M 650 150 L 400 150 L 400 210 L 440 250 L 440 310 L 400 350 L 400 450 L 650 450 Z"
                            fill="url(#metalGrad)"
                            stroke="#475569"
                            strokeWidth="4"
                            animate={{ x: [0, 0, -100, -100, 0, 0, 0] }}
                            transition={{ duration: 5, repeat: Infinity, times: animationTimes, ease: "anticipate" }}
                        />

                        {/* Cabezal de Inyección */}
                        <path d="M 260 -50 L 340 -50 L 315 150 L 285 150 Z" fill="#1e293b" stroke="#334155" strokeWidth="4" />
                    </svg>
                </motion.div>
            </div>

            {/* PRIMER PLANO: Textos Centrados */}
            <div className="container relative z-10 max-w-4xl mx-auto">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    className="flex flex-col items-center text-center gap-6"
                >

                    <motion.h1 variants={fadeUpVariants} className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight drop-shadow-xl">
                        Precisión en cada{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-sielec-light to-blue-200">
                            milímetro.
                        </span>
                    </motion.h1>

                    <motion.p variants={fadeUpVariants} className="text-lg md:text-xl text-white/90 max-w-2xl leading-relaxed drop-shadow-md mx-auto">
                        Fabricamos piezas plásticas de alta complejidad para la industria automotriz, alimenticia y de consumo masivo. Certificados ISO 9001:2015 con laboratorio de inspección propio.
                    </motion.p>
                </motion.div>
            </div>
        </section>
    );
}