import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const imagenesFondo = [
    '/carrusellnicio/alarma.webp',
    '/carrusellnicio/camara.webp',
    '/carrusellnicio/entrada2.webp',
    '/carrusellnicio/estacion_trabajo.webp',
    '/carrusellnicio/grua.webp',
    '/carrusellnicio/grua2.webp',
    '/carrusellnicio/izaje.webp',
    '/carrusellnicio/laboratorio.webp',
    '/carrusellnicio/panel_electrico.webp',
    '/carrusellnicio/panel_solar1.webp',
    '/carrusellnicio/panel_solar2.webp',
    '/carrusellnicio/pantalla_camara.webp',
    '/carrusellnicio/server.webp',
    '/carrusellnicio/sirena.webp',
    '/carrusellnicio/tablero.webp',
    '/carrusellnicio/tablero2.webp',
    '/carrusellnicio/tablero3.webp',
    '/carrusellnicio/tablero4.webp',
    '/carrusellnicio/trabajo1.webp',
    '/carrusellnicio/tubos.webp'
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
            <div className="absolute inset-0 bg-[#0f172a]/70 z-[-1] pointer-events-none"></div>

            {/* Blob decorativo */}
            <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 z-[-1]">
                <div className="w-[600px] h-[600px] rounded-full bg-sielec-light blur-3xl opacity-20" />
            </div>

            {/* 4. CONTENEDOR DE CONTENIDO */}
            <div className="container relative z-10 mx-auto flex flex-col items-center text-center">

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="flex flex-col items-center gap-6"
                >
                    <h1 className="text-5xl md:text-6xl font-extrabold text-white leading-[1.2] tracking-tight">
                        Líderes en soluciones de<br />
                        <span className="text-[#5b8bc6]">automatización, control y tecnología industrial.</span>
                    </h1>

                    <p className="text-base md:text-lg text-slate-200 max-w-2xl leading-relaxed mt-2 font-medium">
                        Respaldados por más de 30 años de experiencia en el sector industrial y minero, brindamos soluciones integrales de automatización e instrumentación diseñadas a la medida de cada proceso.
                        Diversificamos nuestras capacidades para ofrecerte una cobertura 360°: venta de insumos, inyección de polímeros y desarrollo de proyectos de energías renovables.<br className="hidden md:block" />
                    </p>
                </motion.div>

            </div>
        </section>
    );
}