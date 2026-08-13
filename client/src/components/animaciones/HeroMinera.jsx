import React from 'react';
import { motion } from 'framer-motion';

// Variantes para orquestar la entrada secuencial de los elementos
const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2, // Retardo entre cada elemento hijo
            delayChildren: 0.1,
        },
    },
};

const fadeUpVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.9, ease: [0.19, 1, 0.22, 1] }, // Ease out industrial más firme
    },
};

export default function HeroMineria() {
    return (
        <section className="relative min-h-[80vh] md:min-h-screen bg-sielec-dark text-white overflow-hidden flex flex-col justify-center md:justify-start pt-24 md:pt-15 px-4 md:px-8 pb-20 z-0">
            {/* 1. HAZ DE LUZ INDUSTRIAL: Simula la perforación o el escaneo láser de profundidad */}
            <motion.div
                initial={{ opacity: 0, scaleY: 0, y: -200 }}
                animate={{ opacity: [0.3, 0.6, 0.4], scaleY: 1, y: 0 }}
                transition={{
                    duration: 3.5,
                    repeat: Infinity,
                    repeatType: 'reverse',
                    ease: 'easeInOut',
                }}
                className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] h-[700px] bg-gradient-to-b from-cyan-400/20 via-sky-500/5 to-transparent rounded-full blur-3xl pointer-events-none origin-top"
            />

            {/* Contenido principal orquestado */}
            <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center gap-6"
            >

                {/* Título principal industrial */}
                <motion.h1 variants={fadeUpVariants} className="text-5xl md:text-7xl font-extrabold tracking-tighter text-slate-100">
                    Extrayendo la <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-amber-300">potencia del subsuelo</span>
                </motion.h1>

                {/* Bajada */}
                <motion.p variants={fadeUpVariants} className="text-slate-400 text-lg md:text-xl max-w-2xl">
                    Procesos de extracción y refinado de alta tecnología diseñados para maximizar la pureza del mineral desde la profundidad.
                </motion.p>

                {/* 2. VISUAL DE PROCESO: Animación SVG de Minería */}
                <motion.div
                    variants={fadeUpVariants}
                    className="relative mt-10 w-full max-w-2xl h-48 bg-slate-900 border-2 border-slate-800 rounded-2xl overflow-hidden shadow-inner flex items-center justify-center"
                >
                    <svg viewBox="0 0 600 200" className="w-full h-full">
                        <defs>
                            <linearGradient id="beltGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor="#1e293b" />
                                <stop offset="50%" stopColor="#334155" />
                                <stop offset="100%" stopColor="#1e293b" />
                            </linearGradient>
                            <filter id="laserGlow" x="-20%" y="-20%" width="140%" height="140%">
                                <feGaussianBlur stdDeviation="3" result="blur" />
                                <feComposite in="SourceGraphic" in2="blur" operator="over" />
                            </filter>
                        </defs>

                        {/* Cuadrícula de fondo tecnológico */}
                        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#ffffff05" strokeWidth="1" />
                        </pattern>
                        <rect width="100%" height="100%" fill="url(#grid)" />

                        {/* Cinta Transportadora (Base) */}
                        <rect x="80" y="140" width="440" height="12" rx="6" fill="url(#beltGradient)" stroke="#475569" strokeWidth="2" />

                        {/* Rodillos de la cinta girando */}
                        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                            <motion.g key={`roller-${i}`} style={{ transformOrigin: `${90 + i * 60}px 146px` }} animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }}>
                                <circle cx={90 + i * 60} cy="146" r="4" fill="#64748b" />
                                <line x1={86 + i * 60} y1="146" x2={94 + i * 60} y2="146" stroke="#1e293b" strokeWidth="1" />
                            </motion.g>
                        ))}

                        {/* Rueda de Extracción (Perforadora Izquierda) */}
                        <motion.g style={{ transformOrigin: "80px 100px" }} animate={{ rotate: -360 }} transition={{ duration: 6, repeat: Infinity, ease: "linear" }}>
                            <circle cx="80" cy="100" r="45" fill="none" stroke="#0ea5e9" strokeWidth="3" strokeDasharray="20 10" opacity="0.5" />
                            <circle cx="80" cy="100" r="35" fill="none" stroke="#38bdf8" strokeWidth="2" strokeDasharray="10 5" opacity="0.8" />
                            <circle cx="80" cy="100" r="15" fill="#0284c7" />
                            <path d="M 80 55 L 80 145 M 35 100 L 125 100 M 48 68 L 112 132 M 48 132 L 112 68" stroke="#38bdf8" strokeWidth="3" opacity="0.7" />
                        </motion.g>

                        {/* Fragmentos de mineral moviéndose por la cinta (Transformación) */}
                        {[...Array(6)].map((_, i) => (
                            <motion.path
                                key={`mineral-${i}`}
                                // Forma abstracta de una roca/mineral
                                d="M -10 -5 L 5 -10 L 15 0 L 10 10 L -5 12 Z"
                                // Clavamos la posición Y para que no salten, y empiezan en X: 90 (la rueda)
                                initial={{ x: 90, y: 135, opacity: 0 }}
                                animate={{
                                    x: [90, 520], // Viaje recto de izquierda a derecha
                                    opacity: [0, 1, 1, 1, 0],
                                    fill: ['#475569', '#475569', '#475569', '#06b6d4', '#f59e0b'] // Cambio de crudo a refinado
                                }}
                                transition={{
                                    duration: 4.5,
                                    repeat: Infinity,
                                    delay: i * 0.75, // Separación exacta entre cada roca
                                    ease: "linear"
                                }}
                            />
                        ))}

                        {/* Estación de Escaneo / Refinado (Centro) */}
                        {/* Estructura exterior */}
                        <path d="M 280 80 L 320 80 L 335 130 L 265 130 Z" fill="#0f172a" stroke="#0ea5e9" strokeWidth="2" opacity="0.9" />
                        <rect x="275" y="130" width="50" height="25" fill="#1e293b" opacity="0.9" />

                        {/* Láser de procesamiento pulsante */}
                        {/* Láser de escaneo horizontal (bajó a la altura de la cinta) */}
                        <motion.line
                            x1="285" y1="130" x2="315" y2="130"
                            stroke="#38bdf8"
                            strokeWidth="2"
                            animate={{ y: [0, 15, 0] }} // Ahora escanea desde 120 hasta 135 (justo tocando la roca)
                            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                        />

                    </svg>
                </motion.div>
            </motion.div>
        </section>
    );
}