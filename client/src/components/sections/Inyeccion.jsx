import React from 'react';
import { motion } from 'framer-motion';
import { Factory, ShieldCheck, Cpu } from 'lucide-react';
import HeroInyeccion from '../animaciones/HeroInyeccion'

const materiales = ['Polipropileno (PP)', 'Poliamida (PA)', 'ABS', 'Polietileno (PE)', 'PVC rígido', 'Acetal (POM)'];
const capacidades = [
    { valor: '9', label: 'Inyectoras autónomas', sub: 'Con y sin rosca, hasta 3 noyos' },
    { valor: '24/7', label: 'Operación continua', sub: 'Sin intervención manual' },
    { valor: 'ISO', label: '9001:2015', sub: 'Calidad certificada' },
    { valor: '0%', label: 'Tasa de reclamos', sub: 'Laboratorio de ensayo propio' },
];

export default function Inyeccion() {
    return (
        <>
            <HeroInyeccion />
            {/*Hero viejo
            <section className="bg-sielec-dark text-white py-24 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_top_left,#2d6bbf_0%,#1a2b4a_70%)]" />
                <motion.div
                    animate={{ scale: [1, 1.2, 1], opacity: [0.12, 0.22, 0.12] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-10 right-10 w-72 h-72 bg-sielec-blue rounded-full blur-3xl pointer-events-none"
                />
                <motion.div
                    animate={{ scale: [1.2, 1, 1.2], opacity: [0.08, 0.16, 0.08] }}
                    transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 3 }}
                    className="absolute bottom-0 left-1/4 w-96 h-96 bg-sielec-light rounded-full blur-3xl pointer-events-none"
                />
                <div className="container relative mx-auto px-4 md:px-8 max-w-7xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="max-w-3xl"
                    >
                         <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sielec-blue/20 text-sielec-light border border-sielec-light/30 text-sm font-semibold mb-6">
                            <Factory size={16} /> Inyección de Polímeros
                        </div>
                        <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight leading-tight">
                            Precisión en cada{' '}
                            <span className="text-sielec-light">milímetro.</span>
                        </h1>
                        <p className="text-xl text-white/70 leading-relaxed">
                            Fabricamos piezas plásticas de alta complejidad para la industria automotriz, alimenticia y de consumo masivo. Certificados ISO 9001:2015 con laboratorio de inspección propio.
                        </p>
                    </motion.div>
                </div>
            </section>*/}

            <section id="inyeccion" className="py-24 bg-white border-b border-border">
                <div className="container mx-auto px-4 md:px-8 max-w-7xl">

                    <div className="mb-16">
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="text-3xl md:text-4xl font-extrabold text-sielec-dark mb-4 tracking-tight"
                        >
                            Inyección de Polímeros
                        </motion.h2>

                        <motion.div
                            initial={{ scaleX: 0, originX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, delay: 0.2 }}
                            className="h-1.5 w-20 bg-sielec-blue mb-6 rounded-full"
                        />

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

            {/*Capacidades */}
            <section className="py-24 bg-secondary border-b border-border">
                <div className="container mx-auto px-4 md:px-8 max-w-7xl">
                    <div className="mb-16 max-w-2xl">
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="text-3xl md:text-4xl font-extrabold text-sielec-dark mb-4 tracking-tight"
                        >
                            Capacidades Técnicas
                        </motion.h2>

                        <div className="h-1.5 w-20 bg-sielec-blue mb-6 rounded-full" />
                        <p className="text-lg text-sielec-text">
                            Infraestructura de última generación para producción en escala con calidad certificada.
                        </p>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
                        {capacidades.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-white rounded-2xl p-8 border border-border text-center shadow-sm"
                            >
                                <p className="text-4xl font-black text-sielec-blue mb-1">{item.valor}</p>
                                <p className="font-bold text-sielec-dark">{item.label}</p>
                                <p className="text-sm text-sielec-text mt-1">{item.sub}</p>
                            </motion.div>
                        ))}
                    </div>
                    <div className="bg-white rounded-2xl border border-border p-8 md:p-12">
                        <h3 className="text-2xl font-bold text-sielec-dark mb-6">Materiales que procesamos</h3>
                        <div className="flex flex-wrap gap-3">
                            {materiales.map((mat, i) => (
                                <span key={i} className="px-4 py-2 bg-secondary border border-border rounded-full text-sm font-semibold text-sielec-text hover:bg-sielec-blue hover:text-white hover:border-sielec-blue transition-all duration-200 cursor-default">
                                    {mat}
                                </span>
                            ))}
                        </div>
                    </div>
                    <div className="bg-white rounded-2xl border border-border p-8 md:p-12 mt-6">
                        <h3 className="text-2xl font-bold text-sielec-dark mb-6">Sectores que abastecemos</h3>
                        <div className="flex flex-wrap gap-3">
                            {['Automotriz', 'Librería', 'Industria Eléctrica', 'Consumo Masivo'].map((sector, i) => (
                                <span key={i} className="px-4 py-2 bg-secondary border border-border rounded-full text-sm font-semibold text-sielec-text hover:bg-sielec-blue hover:text-white hover:border-sielec-blue transition-all duration-200 cursor-default">
                                    {sector}
                                </span>
                            ))}
                        </div>
                    </div>

                </div>
            </section>
        </>
    );
}