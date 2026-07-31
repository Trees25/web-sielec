import React, { useRef } from 'react';
import { motion, useMotionValue, useAnimationFrame } from 'framer-motion';

const marcas = [
    { nombre: "AES", logo: "/logos-empresa/aes.webp" },
    { nombre: "Amposan", logo: "/logos-empresa/amposan.webp" },
    { nombre: "Caleras San Juan", logo: "/logos-empresa/caleras-san-juan.webp" },
    { nombre: "Cattorini", logo: "/logos-empresa/cattorini.webp" },
    { nombre: "CEFAS", logo: "/logos-empresa/cefas.webp" },
    { nombre: "Edding", logo: "/logos-empresa/edding.webp" },
    { nombre: "EPSE", logo: "/logos-empresa/epse.webp" },
    { nombre: "Fecovita", logo: "/logos-empresa/fecovita.webp" },
    { nombre: "Freddy", logo: "/logos-empresa/freddy.webp" },
    { nombre: "Hutchinson", logo: "/logos-empresa/hutchinson.webp" },
    { nombre: "Novoplack", logo: "/logos-empresa/novoplack.webp" },
    { nombre: "Peñaflor", logo: "/logos-empresa/penaflor.webp" },
    { nombre: "Raffo", logo: "/logos-empresa/raffo.webp" },
    { nombre: "Gobierno de San Juan", logo: "/logos-empresa/san_juan.webp" },
    { nombre: "Sibelco", logo: "/logos-empresa/sibelco.webp" },
    { nombre: "Vicunha", logo: "/logos-empresa/vicunha.webp" },
    { nombre: "Viventions", logo: "/logos-empresa/vinventions.webp" },
    { nombre: "Weir", logo: "/logos-empresa/weir.webp" },
    { nombre: "Hikvision", logo: "/logos-empresa/hikvision.webp" },
    { nombre: "Edwards", logo: "/logos-empresa/edwards.webp" },
];

const SPEED = 50;

export default function TrustBadge() {
    const trackRef = useRef(null);
    const baseX = useMotionValue(0);

    useAnimationFrame((_, delta) => {
        const track = trackRef.current;
        if (!track) return;
        const halfWidth = track.scrollWidth / 2;
        let next = baseX.get() - (delta / 1000) * SPEED;
        if (next <= -halfWidth) next += halfWidth;
        baseX.set(next);
    });

    const duplicated = [...marcas, ...marcas];

    return (
        <section className="w-full bg-secondary border-b border-border py-10 overflow-hidden flex flex-col items-center justify-center">
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-6 text-center">
                Empresas e industrias que confían en nosotros
            </p>

            <div className="relative w-full overflow-hidden">
                {/* Fade lateral izquierdo */}
                <div className="absolute left-0 top-0 bottom-0 w-24 bg-linear-to-r from-secondary to-transparent z-10 pointer-events-none" />
                {/* Fade lateral derecho */}
                <div className="absolute right-0 top-0 bottom-0 w-24 bg-linear-to-l from-secondary to-transparent z-10 pointer-events-none" />

                <motion.div
                    ref={trackRef}
                    style={{ x: baseX, width: 'max-content' }}
                    className="flex items-center gap-6 px-6"
                >
                    {duplicated.map((marca, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ scale: 1.06, y: -2 }}
                            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                            className="flex items-center justify-center px-5 py-3 rounded-xl bg-white border border-border shadow-sm shrink-0 cursor-pointer"
                        >
                            <img
                                src={marca.logo}
                                alt={`Logo de ${marca.nombre}`}
                                className="h-10 w-auto object-contain grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                                draggable={false}
                            />
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}