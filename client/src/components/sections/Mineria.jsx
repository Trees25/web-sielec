import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Truck, Radio, Zap, HardHat, Wrench, Mountain } from 'lucide-react';

const servicios = [
    { titulo: 'Seguridad en Accesos', descripcion: 'Sistemas de control de acceso e ingreso para personal y vehículos en perímetros mineros.', icono: <ShieldCheck className="w-6 h-6 text-sielec-blue" /> },
    { titulo: 'Mantenimiento de Flota', descripcion: 'Diagnóstico y reparación de sistemas eléctricos y electrónicos en camionetas y camiones fuera de ruta.', icono: <Truck className="w-6 h-6 text-sielec-blue" /> },
    { titulo: 'Comunicaciones Industriales', descripcion: 'Instalación de sistemas de comunicación para operaciones en zonas de baja conectividad.', icono: <Radio className="w-6 h-6 text-sielec-blue" /> },
    { titulo: 'Sistemas de Energía', descripcion: 'Instalación y mantenimiento de tableros eléctricos y sistemas de respaldo energético en mina.', icono: <Zap className="w-6 h-6 text-sielec-blue" /> },
    { titulo: 'Instrumentación de Procesos', descripcion: 'Calibración y mantenimiento de instrumentación crítica para procesos de extracción y concentración.', icono: <Wrench className="w-6 h-6 text-sielec-blue" /> },
    { titulo: 'Equipamiento de Seguridad', descripcion: 'Provisión de EPP y equipos de seguridad para entornos de riesgo minero.', icono: <HardHat className="w-6 h-6 text-sielec-blue" /> },
];

export default function Mineria() {
    return (
        <>
            {/* Hero */}
            <section className="bg-sielec-dark text-white py-24 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_top_left,#2d6bbf_0%,#1a2b4a_70%)]" />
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
                            La minería en San Juan opera en condiciones extremas. Tenemos la experiencia, el equipamiento y el personal técnico para mantener tu operación activa en la alta cordillera.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Soporte Técnico */}
            <section id="mineria" className="py-24 bg-sielec-dark text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,#2d6bbf_0%,#1a2b4a_70%)]"></div>

                <div className="container relative mx-auto px-4 md:px-8 max-w-7xl">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sielec-blue/20 text-sielec-light border border-sielec-light/30 text-sm font-semibold mb-6">
                                <Mountain size={16} /> Alta Cordillera
                            </div>
                            <h2 className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight leading-tight">
                                Soporte Técnico en{' '}
                                <span className="text-sielec-light">Entornos Hostiles.</span>
                            </h2>
                            <p className="text-lg text-white/75 leading-relaxed mb-8">
                                La minería en San Juan no permite fallas. Brindamos mantenimiento, automatización de procesos críticos y sistemas de seguridad para vehículos fuera de ruta (camionetas y camiones mineros).
                            </p>
                            <div className="flex flex-col gap-4">
                                <div className="flex items-center gap-4 bg-white/[0.07] border border-sielec-light/20 p-4 rounded-xl">
                                    <HardHat className="w-8 h-8 text-sielec-light" />
                                    <span className="font-semibold text-lg">Seguridad en Accesos e Ingresos</span>
                                </div>
                                <div className="flex items-center gap-4 bg-white/[0.07] border border-sielec-light/20 p-4 rounded-xl">
                                    <Wrench className="w-8 h-8 text-sielec-light" />
                                    <span className="font-semibold text-lg">Mantenimiento de Instrumentación</span>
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
                        <h2 className="text-3xl md:text-4xl font-extrabold text-sielec-dark mb-4 tracking-tight">
                            Servicios en Detalle
                        </h2>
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
        </>
    );
}