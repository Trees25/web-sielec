import React from 'react';
import { motion } from 'framer-motion';

// Variantes para orquestar la entrada de los elementos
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
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }, // Ease out suave tipo spring
    },
};

export default function HeroSolar() {
    return (
        <section className="relative min-h-[80vh] md:min-h-screen bg-sielec-dark text-white overflow-hidden flex flex-col justify-center md:justify-start pt-24 md:pt-15 px-4 md:px-8 pb-20 z-0">
            {/* 1. LUZ SOLAR: Haz de luz proyectado desde arriba hacia abajo */}
            <motion.div
                initial={{ opacity: 0, scale: 0.8, y: -100 }}
                animate={{ opacity: [0.2, 0.5, 0.3], scale: 1, y: 0 }}
                transition={{
                    duration: 3,
                    repeat: Infinity,
                    repeatType: 'reverse',
                    ease: 'easeInOut',
                }}
                className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gradient-to-b from-amber-400/30 via-yellow-500/10 to-transparent rounded-full blur-3xl pointer-events-none"
            />

            {/* Contenido principal orquestado */}
            <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center gap-6"
            >

                {/* Título principal */}
                <motion.h1 variants={fadeUpVariants} className="font-sans text-5xl md:text-7xl font-extrabold tracking-tight text-slate-100">                    Transformá el sol en <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-200">potencia pura</span>
                </motion.h1>

                {/* Bajada */}
                <motion.p variants={fadeUpVariants} className="text-slate-400 text-lg md:text-xl max-w-2xl">
                    Instalaciones fotovoltaicas de alta eficiencia diseñadas para maximizar el rendimiento energético de tu estructura desde el primer día.
                </motion.p>

                {/* 2. PANEL SOLAR: Ilustración abstracta con barrido de carga de energía */}
                <motion.div
                    variants={fadeUpVariants}
                    className="relative mt-8 w-full max-w-xl h-48 bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden p-4 grid grid-cols-4 gap-2 shadow-2xl"
                >
                    {/* Celdas del panel solar que cargan en secuencia */}
                    {[...Array(8)].map((_, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0.2, backgroundColor: '#0f172a' }}
                            animate={{ opacity: [0.2, 1, 0.6], backgroundColor: ['#0f172a', '#f59e0b', '#1e293b'] }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                                delay: i * 0.15,
                                repeatType: 'reverse',
                            }}
                            className="rounded-lg border border-slate-700/50"
                        />
                    ))}

                    {/* Destello de energía que barre horizontalmente el panel */}
                    <motion.div
                        initial={{ x: '-100%' }}
                        animate={{ x: '200%' }}
                        transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 1, ease: 'easeInOut' }}
                        className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-amber-400/20 to-transparent skew-x-12 pointer-events-none"
                    />
                </motion.div>
            </motion.div>
        </section>
    );
}