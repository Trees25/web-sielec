import React from 'react';
import { HardHat, Wrench, Mountain } from 'lucide-react';
import mineria from '/mineria.jpg'

export default function Mineria() {
    return (
        <section id="mineria" className="py-24 bg-sielec-dark text-white relative overflow-hidden">
            {/* Fondo sutil con radial desde el azul del logo */}
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,#2d6bbf_0%,#1a2b4a_70%)]"></div>

            <div className="container relative mx-auto px-4 md:px-8 max-w-7xl">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    <div>
                        {/* Badge */}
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

                    {/* NUEVA ESTRUCTURA CON OVERLAY Y GRADIENTE */}
                    <div className="relative h-[400px] md:h-full w-full rounded-2xl overflow-hidden border border-slate-700 group shadow-2xl">

                        {/* 1. LA IMAGEN DE FONDO */}
                        <img
                            src="/mineria.jpg" /* Cambia esto por el nombre de tu foto de stock cuando la bajes */
                            alt="Maquinaria en alta cordillera"
                            className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                        />

                        {/* 2. LA CAPA OSCURA (Gradiente Radial + Gradiente Lineal) */}
                        {/* Esta mezcla oscurece los bordes y la base, pero deja un foco de luz en el centro/arriba */}
                        <div className="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/60 to-transparent z-10"></div>
                        <div className="absolute inset-0 bg-slate-900/20 z-10"></div>

                        {/* 3. EL CONTENIDO FLOTANTE (Protegido por z-20 y relative) */}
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
    );
}