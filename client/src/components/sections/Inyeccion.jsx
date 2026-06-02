import React from 'react';
import { motion } from 'framer-motion';
import { Factory, ShieldCheck, Cpu } from 'lucide-react';

export default function Inyeccion() {
    return (
        <section id="inyeccion" className="py-24 bg-white border-b border-border">
            <div className="container mx-auto px-4 md:px-8 max-w-7xl">

                <div className="mb-16">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-sielec-dark mb-4 tracking-tight">
                        Inyección de Polímeros
                    </h2>
                    <div className="h-1.5 w-20 bg-sielec-blue mb-6 rounded-full"></div>
                    <p className="text-lg text-sielec-text max-w-2xl leading-relaxed">
                        Escala, precisión y calidad certificada. Fabricamos piezas complejas para la industria automotriz y de consumo masivo con tolerancias milimétricas.
                    </p>
                </div>

                {/* BENTO GRID */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[200px]">

                    {/* Tarjeta 1: Inyectoras (2 cols × 2 filas) */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
                        className="md:col-span-2 md:row-span-2 bg-secondary rounded-3xl p-8 border border-border flex flex-col justify-between relative overflow-hidden group"
                    >
                        <div className="z-10">
                            <Factory className="w-10 h-10 text-sielec-blue mb-4" />
                            <h3 className="text-6xl font-black text-sielec-dark mb-2">9</h3>
                            <p className="text-2xl font-bold text-sielec-dark">Inyectoras Autónomas</p>
                            <p className="text-sielec-text mt-2">
                                Capacidad de inyección con hasta tres noyos, con o sin rosca. Procesamos polipropileno, resinas de poliamida y más.
                            </p>
                        </div>
                        <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-sielec-light/20 rounded-full blur-3xl group-hover:bg-sielec-light/40 transition-colors duration-500"></div>
                    </motion.div>

                    {/* Tarjeta 2: ISO — fondo azul oscuro del logo */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
                        className="md:col-span-2 bg-sielec-dark rounded-3xl p-8 text-white flex items-center gap-6"
                    >
                        <ShieldCheck className="w-16 h-16 text-sielec-light shrink-0" />
                        <div>
                            <h3 className="text-2xl font-bold mb-2">Certificación ISO 9001:2015</h3>
                            <p className="text-sielec-light/80">
                                Laboratorio de inspección y ensayo propio para asegurar estándares globales.
                            </p>
                        </div>
                    </motion.div>

                    {/* Tarjeta 3: Métricas — azul brillante del logo */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
                        className="md:col-span-1 bg-sielec-blue rounded-3xl p-8 text-white flex flex-col justify-center items-center text-center"
                    >
                        <h3 className="text-5xl font-black mb-2">0%</h3>
                        <p className="font-semibold text-white/80">Tasa de Reclamos</p>
                    </motion.div>

                    {/* Tarjeta 4: Tecnología */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}
                        className="md:col-span-1 bg-secondary rounded-3xl p-8 border border-border flex flex-col justify-center"
                    >
                        <Cpu className="w-8 h-8 text-sielec-blue mb-3" />
                        <h3 className="text-lg font-bold text-sielec-dark">Automatización Total</h3>
                        <p className="text-sm text-sielec-text mt-1">Operación 24/7 sin intervención manual.</p>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}