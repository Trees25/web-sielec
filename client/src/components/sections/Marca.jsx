import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye } from 'lucide-react';

export default function Marca() {
    return (
        <section
            className="relative py-24 border-t border-sielec-light/15 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: "url('/taller.jpg')" }}
        >
            {/* 2. OVERLAY (Capa oscura) */}
            {/* Si prefieres usar tu color personalizado, puedes cambiar bg-[#0f172a] por bg-sielec-deepest */}
            <div className="absolute inset-0 bg-[#0f172a]/90"></div>

            {/* 3. CONTENEDOR CON z-10 */}
            {/* El z-10 y relative son cruciales para que el texto quede por encima de la capa oscura */}
            <div className="container relative z-10 mx-auto px-4 md:px-8 max-w-7xl">

                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-3xl md:text-4xl font-extrabold text-white mb-4 tracking-tight"
                    >
                        Nuestro Compromiso
                    </motion.h2>

                    <div className="h-1.5 w-20 bg-sielec-blue mx-auto rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">

                    {/* Misión */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="flex flex-col items-center md:items-start text-center md:text-left"
                    >
                        <div className="w-16 h-16 bg-sielec-blue/20 border border-sielec-light/30 rounded-2xl flex items-center justify-center mb-6">
                            <Target className="w-8 h-8 text-sielec-light" />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-4">Nuestra Misión</h3>
                        <p className="text-lg leading-relaxed text-white/65">
                            Satisfacer las necesidades de la industria suministrando productos con el más alto nivel de calidad. Garantizamos entregas en tiempo y forma a través de un sistema de mejora continua, procesos eficientes y tecnología de punta.
                        </p>
                    </motion.div>

                    {/* Visión */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="flex flex-col items-center md:items-start text-center md:text-left"
                    >
                        <div className="w-16 h-16 bg-sielec-blue/20 border border-sielec-light/30 rounded-2xl flex items-center justify-center mb-6">
                            <Eye className="w-8 h-8 text-sielec-light" />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-4">Nuestra Visión</h3>
                        <p className="text-lg leading-relaxed text-white/65">
                            Posicionarnos como la empresa referente en la industria de la automatización y los termoplásticos. Construimos relaciones productivas, sustentables y de beneficio mutuo a largo plazo con cada uno de nuestros clientes.
                        </p>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}