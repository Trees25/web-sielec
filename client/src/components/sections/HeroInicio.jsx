import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const imagenesFondo = [
    '/oficina1.webp',
    '/panelesSolares.webp',
    '/entrada1.webp',
    '/server.webp',
    '/entrada2.webp'
];

export default function Hero() {
    const [imagenActual, setImagenActual] = useState(0);

    useEffect(() => {
        const intervalo = setInterval(() => {
            setImagenActual((prevIndex) =>
                prevIndex === imagenesFondo.length - 1 ? 0 : prevIndex + 1
            );
        }, 5000);

        return () => clearInterval(intervalo);
    }, []);

    return (
        <section className="relative min-h-[80vh] md:min-h-screen text-white overflow-hidden flex flex-col justify-center md:justify-start pt-24 md:pt-16 px-4 md:px-8 pb-20 z-0">

            {/* 2. CARRUSEL DE FONDO ANIMADO */}
            {/* z-[-2] asegura que quede bien al fondo */}
            <div className="absolute inset-0 z-[-2] bg-[#0f172a]">
                <AnimatePresence>
                    <motion.div
                        key={imagenActual}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.5, ease: "easeInOut" }}
                        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                        style={{ backgroundImage: `url('${imagenesFondo[imagenActual]}')` }}
                    />
                </AnimatePresence>
            </div>

            {/* 3. OVERLAY (Capa oscura) */}
            {/* z-[-1] lo pone justo encima de la imagen pero debajo del texto */}
            <div className="absolute inset-0 bg-[#0f172a]/70 z-[-1] pointer-events-none"></div>

            {/* Blob decorativo */}
            <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 z-[-1]">
                <div className="w-[600px] h-[600px] rounded-full bg-sielec-light blur-3xl opacity-20" />
            </div>

            {/* 4. CONTENEDOR DE CONTENIDO */}
            {/* Ahora que el section maneja la posición, este div solo centra horizontalmente */}
            <div className="container relative z-10 mx-auto flex flex-col items-center text-center">

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="flex flex-col items-center gap-6"
                >
                    <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-[1.2] tracking-tight">
                        Precisión en cada <br />
                        <span className="text-[#5b8bc6]">milímetro.</span>
                    </h1>

                    <p className="text-base md:text-lg text-slate-200 max-w-3xl leading-relaxed mt-2 font-medium">
                        Fabricamos piezas plásticas de alta complejidad para la industria <br className="hidden md:block" />
                        automotriz, alimenticia y de consumo masivo. Certificados ISO 9001:2015 <br className="hidden md:block" />
                        con laboratorio de inspección propio.
                    </p>
                </motion.div>

            </div>
        </section>
    );
}