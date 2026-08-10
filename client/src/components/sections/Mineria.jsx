import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Truck, Radio, Zap, HardHat, Wrench, Mountain, Settings } from 'lucide-react';

const servicios = [
    { titulo: 'Automatización y Control', descripcion: 'Sistemas de automatización y control para procesos mineros, con tecnología robusta apta para entornos de alta exigencia.', icono: <Zap className="w-6 h-6 text-sielec-blue" /> },
    { titulo: 'Materiales para Ambientes Corrosivos', descripcion: 'Provisión de materiales eléctricos e instrumentación certificados para trabajo en ambientes corrosivos y extremos.', icono: <ShieldCheck className="w-6 h-6 text-sielec-blue" /> },
    { titulo: 'Optimización de Procesos', descripcion: 'Análisis e implementación de mejoras en procesos productivos para aumentar la eficiencia y reducir el downtime.', icono: <Settings className="w-6 h-6 text-sielec-blue" /> },
    { titulo: 'Instrumentación de Procesos', descripcion: 'Calibración y mantenimiento de instrumentación crítica para procesos de extracción y concentración.', icono: <Radio className="w-6 h-6 text-sielec-blue" /> },
    { titulo: 'Sistemas de Energía', descripcion: 'Instalación y mantenimiento de tableros eléctricos y sistemas de respaldo energético en mina.', icono: <Truck className="w-6 h-6 text-sielec-blue" /> },
    { titulo: 'Mantenimiento de Mecánica Pesada', descripcion: 'Reparación y mantenimiento de puente grúas, motores, pórticos, sistemas de auscultación, tableros y cableados de potencia.', icono: <Wrench className="w-6 h-6 text-sielec-blue" /> },
];

export default function Mineria() {
    return (
        <>
            {/* Hero */}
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
                            <Mountain size={16} /> Minería · Alta Cordillera
                        </div>
                        <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight leading-tight">
                            Donde otros no{' '}
                            <span className="text-sielec-light">llegan.</span>
                        </h1>
                        <p className="text-xl text-white/70 leading-relaxed">
                            La minería en San Juan opera en condiciones extremas. Brindamos servicios de automatización y control, provisión de materiales aptos para ambientes corrosivos y soluciones a medida para mantener tu operación activa.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Soporte Técnico */}
            <section id="mineria" className="py-24 bg-sielec-dark text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,#2d6bbf_0%,#1a2b4a_70%)]"></div>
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
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sielec-blue/20 text-sielec-light border border-sielec-light/30 text-sm font-semibold mb-6">
                                <Mountain size={16} /> Alta Cordillera
                            </div>
                            <motion.h2
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                                className="text-3xl md:text-4xl font-extrabold text-sielec-light mb-4 tracking-tight"
                            >
                                Soporte Técnico en{' '}
                                <span className="text-sielec-light">Entornos Hostiles.</span>
                            </motion.h2>

                            <p className="text-lg text-white/75 leading-relaxed mb-8">
                                La minería en San Juan no permite fallas. Brindamos automatización y optimización de procesos, soluciones a medida y materiales certificados para entornos corrosivos y de alta exigencia.
                            </p>
                            <div className="flex flex-col gap-4">
                                <div className="flex items-center gap-4 bg-white/[0.07] border border-sielec-light/20 p-4 rounded-xl">
                                    <HardHat className="w-8 h-8 text-sielec-light" />
                                    <span className="font-semibold text-lg">Automatización y Control de Procesos</span>
                                </div>
                                <div className="flex items-center gap-4 bg-white/[0.07] border border-sielec-light/20 p-4 rounded-xl">
                                    <Wrench className="w-8 h-8 text-sielec-light" />
                                    <span className="font-semibold text-lg">Soluciones a Medida para Minería</span>
                                </div>
                            </div>
                        </div>

                        <div className="relative h-[400px] md:h-full w-full rounded-2xl overflow-hidden border border-slate-700 group shadow-2xl">
                            <img
                                src="/mineria.jpg"
                                alt="Maquinaria en alta cordillera"
                                className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/60 to-transparent z-10"></div>
                            <div className="absolute inset-0 bg-slate-900/20 z-10"></div>

                            <div className="relative z-20 flex flex-col justify-end h-full p-8 md:p-12">
                                <div className="inline-block px-3 py-1 bg-blue-600/90 backdrop-blur-sm text-white text-xs font-bold rounded-full w-fit mb-3 uppercase tracking-wider">
                                    Mantenimiento In Situ
                                </div>
                                <h3 className="text-2xl md:text-3xl font-extrabold text-white mb-2 leading-tight">
                                    Continuidad Operativa<br />Garantizada.
                                </h3>
                                <p className="text-slate-300 text-sm md:text-base max-w-sm">
                                    Respuestas técnicas rápidas para evitar la paralización de flotas y maquinaria pesada en San Juan.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Servicios */}
            <section className="py-24 bg-white border-b border-border">
                <div className="container mx-auto px-4 md:px-8 max-w-7xl">
                    <div className="mb-16 max-w-2xl">
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="text-3xl md:text-4xl font-extrabold text-sielec-dark mb-4 tracking-tight"
                        >
                            Servicios en Detalle
                        </motion.h2>

                        <div className="h-1.5 w-20 bg-sielec-blue mb-6 rounded-full" />
                        <p className="text-lg text-sielec-text">
                            Cubrimos todas las necesidades técnicas de una operación minera moderna.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {servicios.map((servicio, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: index * 0.08 }}
                                className="flex gap-4 p-6 bg-secondary rounded-2xl border border-border hover:shadow-md transition-all group"
                            >
                                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shrink-0 border border-border group-hover:bg-sielec-blue/10 transition-colors">
                                    {servicio.icono}
                                </div>
                                <div>
                                    <h3 className="font-bold text-sielec-dark mb-1">{servicio.titulo}</h3>
                                    <p className="text-sm text-sielec-text leading-relaxed">{servicio.descripcion}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-16 bg-white border-b border-border">
                <div className="container mx-auto px-4 md:px-8 max-w-7xl">
                    <div className="mb-10 max-w-2xl">
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="text-3xl md:text-4xl font-extrabold text-sielec-dark mb-4 tracking-tight"
                        >
                            Alcance de Servicios
                        </motion.h2>

                        <motion.div
                            initial={{ scaleX: 0, originX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, delay: 0.2 }}
                            className="h-1.5 w-20 bg-sielec-blue mb-6 rounded-full"
                        />

                        <p className="text-lg text-sielec-text">
                            Soluciones integrales para operaciones mineras en ambientes de alta exigencia.
                        </p>
                    </div>

                    {/* Contenedor actualizado a Grid responsivo */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {[
                            "Automatización de Procesos",
                            "Optimización de Procesos",
                            "Actualización de Sistemas",
                            "Mejora de Maquinaria",
                            "Control de Sistemas",
                            "Registro de Valores de Procesos",
                            "Mantenimiento de Mecánica Pesada",
                            "Puente Grúas y Pórticos",
                            "Cableados de Potencia",
                            "Sistemas CCTV",
                            "Fibra Óptica",
                            "Control de Accesos",
                            "Molinetes",
                            "Detector de Metales",
                            "Materiales para Ambientes Corrosivos",
                        ].map((item) => (
                            <span
                                key={item}
                                // Clases actualizadas: flex, centrado, ancho completo y py-3 para mejor proporción
                                className="flex items-center justify-center text-center w-full px-4 py-3 bg-white border border-border text-sielec-dark text-sm font-semibold rounded-full hover:bg-sielec-blue hover:text-white hover:border-sielec-blue transition-all duration-200 cursor-default"
                            >
                                {item}
                            </span>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}