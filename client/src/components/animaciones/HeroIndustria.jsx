import React from 'react';
import { motion } from 'framer-motion';
import { Building2 } from 'lucide-react';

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

export default function HeroIndustria() {
    return (
        <section className="relative min-h-[80vh] md:min-h-screen bg-sielec-dark text-white overflow-hidden flex flex-col justify-center md:justify-start pt-24 md:pt-15 px-4 md:px-8 pb-20 z-0">
            {/* FONDO 1: Grilla tipo plano arquitectónico (Blueprint) global */}
            <div className="absolute inset-0 z-0 opacity-20 pointer-events-none"
                style={{
                    backgroundImage: `linear-gradient(#1e293b 1px, transparent 1px), linear-gradient(90deg, #1e293b 1px, transparent 1px)`,
                    backgroundSize: '40px 40px'
                }}
            />

            {/* Brillo de fondo central para dar contraste al texto */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-b from-emerald-500/10 via-sielec-blue/10 to-transparent rounded-full blur-[100px] pointer-events-none" />

            {/* FONDO 2: Animación SVG del Edificio Inteligente (Expandido y Oscurecido) */}
            <div className="absolute inset-0 z-0 flex items-center justify-center opacity-45 pointer-events-none">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 2 }}
                    className="absolute inset-0 w-full h-full"
                >
                    <svg viewBox="0 0 500 500" className="w-full h-full blur-[1px]">
                        <defs>
                            <filter id="glowNode" x="-20%" y="-20%" width="140%" height="140%">
                                <feGaussianBlur stdDeviation="6" result="blur" />
                                <feComposite in="SourceGraphic" in2="blur" operator="over" />
                            </filter>
                            <linearGradient id="lineGrad" x1="0%" y1="100%" x2="0%" y2="0%">
                                <stop offset="0%" stopColor="#10b981" /> {/* Emerald */}
                                <stop offset="100%" stopColor="#06b6d4" /> {/* Cyan */}
                            </linearGradient>
                        </defs>

                        {/* Silueta del Edificio (Estilo Wireframe / Blueprint expandida horizontalmente) */}
                        <path d="M 50 450 L 50 150 L 250 20 L 450 150 L 450 450 Z" fill="#0f172a80" stroke="#334155" strokeWidth="4" />
                        <path d="M 120 450 L 120 200 L 250 110 L 380 200 L 380 450 Z" fill="#1e293b80" stroke="#475569" strokeWidth="2" strokeDasharray="5 5" />

                        {/* Pisos del edificio */}
                        <line x1="50" y1="350" x2="450" y2="350" stroke="#334155" strokeWidth="2" />
                        <line x1="50" y1="250" x2="450" y2="250" stroke="#334155" strokeWidth="2" />

                        {/* RUTAS DE DATOS (Cables del sistema integrador) */}
                        <path d="M 250 420 L 250 160" fill="none" stroke="url(#lineGrad)" strokeWidth="3" opacity="0.4" />
                        <path d="M 250 300 L 100 300" fill="none" stroke="url(#lineGrad)" strokeWidth="3" opacity="0.4" />
                        <path d="M 250 200 L 400 200" fill="none" stroke="url(#lineGrad)" strokeWidth="3" opacity="0.4" />
                        <path d="M 250 380 L 380 380" fill="none" stroke="url(#lineGrad)" strokeWidth="3" opacity="0.4" />

                        {/* PULSOS DE DATOS FLUYENDO */}
                        <motion.circle r="5" fill="#10b981" filter="url(#glowNode)"
                            animate={{ cy: [420, 160], opacity: [0, 1, 0] }}
                            transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
                            cx="250"
                        />
                        <motion.circle r="5" fill="#06b6d4" filter="url(#glowNode)"
                            animate={{ cx: [250, 100], opacity: [0, 1, 0] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "linear", delay: 0.5 }}
                            cy="300"
                        />
                        <motion.circle r="5" fill="#38bdf8" filter="url(#glowNode)"
                            animate={{ cx: [250, 400], opacity: [0, 1, 0] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "linear", delay: 1 }}
                            cy="200"
                        />
                        <motion.circle r="5" fill="#f59e0b" filter="url(#glowNode)"
                            animate={{ cx: [250, 380], opacity: [0, 1, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity, ease: "linear", delay: 0.2 }}
                            cy="380"
                        />

                        {/* NODO CENTRAL (El Cerebro en la base) */}
                        <rect x="210" y="400" width="80" height="50" rx="8" fill="#020617" stroke="#10b981" strokeWidth="3" />
                        <motion.circle cx="250" cy="425" r="10" fill="#10b981" filter="url(#glowNode)"
                            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                        />

                        {/* NODOS PERIFÉRICOS (Sistemas integrados) */}
                        <circle cx="100" cy="300" r="18" fill="#0f172a" stroke="#06b6d4" strokeWidth="3" />
                        <motion.circle cx="100" cy="300" r="8" fill="#06b6d4" filter="url(#glowNode)"
                            animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 3, repeat: Infinity }}
                        />

                        <circle cx="250" cy="160" r="18" fill="#0f172a" stroke="#10b981" strokeWidth="3" />
                        <motion.circle cx="250" cy="160" r="8" fill="#10b981" filter="url(#glowNode)"
                            animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
                        />

                        <circle cx="400" cy="200" r="18" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />
                        <motion.circle cx="400" cy="200" r="8" fill="#38bdf8" filter="url(#glowNode)"
                            animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                        />

                        <circle cx="380" cy="380" r="18" fill="#0f172a" stroke="#f59e0b" strokeWidth="3" />
                        <motion.circle cx="380" cy="380" r="8" fill="#f59e0b" filter="url(#glowNode)"
                            animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }}
                        />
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
                    {/* Título Principal */}
                    <motion.h1 variants={fadeUpVariants} className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight drop-shadow-xl">
                        Edificios que{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
                            piensan solos.
                        </span>
                    </motion.h1>

                    {/* Bajada */}
                    <motion.p variants={fadeUpVariants} className="text-lg md:text-xl text-white/90 max-w-2xl leading-relaxed drop-shadow-md mx-auto">
                        Integración de sistemas de seguridad, climatización, iluminación, detección de incendio, redes y monitoreo energético para edificios e instalaciones industriales inteligentes.
                    </motion.p>
                </motion.div>
            </div>
        </section>
    );
}