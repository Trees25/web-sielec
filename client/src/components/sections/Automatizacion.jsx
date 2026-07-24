import React from 'react';
import { motion } from 'framer-motion';
import { Settings, Wrench, Zap, ClipboardList, CheckCircle, HeadphonesIcon } from 'lucide-react';

const servicios = [
    {
        titulo: "Distribución Oficial FESTO",
        descripcion: "Stock permanente en la provincia de San Juan. Componentes neumáticos y de automatización para entrega inmediata, eliminando paradas de planta.",
        icono: <Settings className="w-8 h-8 text-sielec-blue" />
    },
    {
        titulo: "Instrumentación y Medición",
        descripcion: "Equipos Fluke, Phoenix Contact y más. Osciloscopios, pinzas amperométricas y controladores para procesos de alta precisión.",
        icono: <Zap className="w-8 h-8 text-sielec-blue" />
    },
    {
        titulo: "Taller de Ingeniería",
        descripcion: "Fabricación de resistencias a medida, termocuplas y tableros. Laboratorio de ensayo para garantizar robustez en entornos industriales severos.",
        icono: <Wrench className="w-8 h-8 text-sielec-blue" />
    }
];

const pasos = [
    {
        numero: '01',
        titulo: 'Diagnóstico',
        descripcion: 'Analizamos tu proceso productivo e identificamos los puntos críticos de mejora y los riesgos de downtime.',
        icono: <ClipboardList className="w-6 h-6 text-sielec-blue" />
    },
    {
        numero: '02',
        titulo: 'Solución a Medida',
        descripcion: 'Seleccionamos los componentes y tecnologías óptimas según tu proceso, presupuesto y tiempos de entrega.',
        icono: <Wrench className="w-6 h-6 text-sielec-blue" />
    },
    {
        numero: '03',
        titulo: 'Implementación',
        descripcion: 'Nuestros ingenieros instalan, configuran y ponen en marcha el sistema en tu planta con mínima interferencia operativa.',
        icono: <CheckCircle className="w-6 h-6 text-sielec-blue" />
    },
    {
        numero: '04',
        titulo: 'Soporte Continuo',
        descripcion: 'Mantenimiento preventivo, repuestos en stock local y asistencia técnica para garantizar la continuidad operativa.',
        icono: <HeadphonesIcon className="w-6 h-6 text-sielec-blue" />
    }
];

export default function Automatizacion() {
    return (
        <>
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
                            <Settings size={16} /> Automatización Industrial
                        </div>
                        <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight leading-tight">
                            Tecnología que{' '}
                            <span className="text-sielec-light">nunca para.</span>
                        </h1>
                        <p className="text-xl text-white/70 leading-relaxed">
                            Somos distribuidores oficiales de FESTO en San Juan. Contamos con stock permanente de componentes neumáticos, instrumentación y equipos de medición para que tu planta jamás se detenga.
                        </p>
                    </motion.div>
                </div>
            </section>

            <section id="automatizacion" className="py-24 bg-secondary border-b border-border">
                <div className="container mx-auto px-4 md:px-8 max-w-7xl">

                    <div className="mb-16 max-w-2xl">
                        <h2 className="text-3xl md:text-4xl font-extrabold text-sielec-dark mb-4 tracking-tight">
                            Automatización y Control Industrial
                        </h2>
                        <div className="h-1.5 w-20 bg-sielec-blue mb-6 rounded-full"></div>
                        <p className="text-lg text-sielec-text leading-relaxed">
                            Proveemos la tecnología y el respaldo técnico necesario para optimizar procesos de manufactura y minimizar el downtime de tu línea de producción.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {servicios.map((servicio, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="bg-white p-8 rounded-2xl border border-border shadow-sm hover:shadow-lg transition-all group"
                            >
                                <div className="w-16 h-16 bg-muted rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-sielec-blue/10 transition-all duration-300">
                                    {servicio.icono}
                                </div>
                                <h3 className="text-xl font-bold text-sielec-dark mb-3">{servicio.titulo}</h3>
                                <p className="text-sielec-text leading-relaxed">{servicio.descripcion}</p>
                            </motion.div>
                        ))}
                    </div>

                </div>
            </section>

            <section className="py-24 bg-white border-b border-border">
                <div className="container mx-auto px-4 md:px-8 max-w-7xl">
                    <div className="mb-16 max-w-2xl">
                        <h2 className="text-3xl md:text-4xl font-extrabold text-sielec-dark mb-4 tracking-tight">
                            ¿Cómo trabajamos?
                        </h2>
                        <div className="h-1.5 w-20 bg-sielec-blue mb-6 rounded-full" />
                        <p className="text-lg text-sielec-text">
                            Un proceso claro y probado para llevar tu automatización del diagnóstico al resultado.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {pasos.map((paso, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="relative bg-secondary p-8 rounded-2xl border border-border group hover:shadow-lg transition-all"
                            >
                                <span className="text-6xl font-black text-sielec-blue/10 absolute top-4 right-6 select-none">
                                    {paso.numero}
                                </span>
                                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-5 border border-border group-hover:bg-sielec-blue/10 transition-colors">
                                    {paso.icono}
                                </div>
                                <h3 className="text-lg font-bold text-sielec-dark mb-2">{paso.titulo}</h3>
                                <p className="text-sielec-text text-sm leading-relaxed">{paso.descripcion}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}