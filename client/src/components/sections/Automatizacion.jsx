import React from 'react';
import { motion } from 'framer-motion';
import { Settings, Wrench, Zap, ClipboardList, CheckCircle, HeadphonesIcon, Hammer, Activity, Cpu } from 'lucide-react';
import controladores from '/controladores.webp';
import SVGAutomatizacion from '../animaciones/SVGautomatizacion.jsx'

const servicios = [
    {
        titulo: "Distribución Oficial FESTO",
        descripcion: "Stock permanente en la provincia de San Juan. Componentes neumáticos y de automatización para entrega inmediata, eliminando paradas de planta.",
        icono: <Settings className="w-8 h-8 text-sielec-blue" />
    },
    {
        titulo: "Ingeniería a Medida",
        descripcion: "Trabajos a medida de electrónica, control y automatización industrial.",
        icono: <Wrench className="w-8 h-8 text-sielec-blue" />
    },
    {
        titulo: "Materiales para la Industria",
        descripcion: "Equipos de medición, electroválvulas, controladores, sensores y termocuplas.",
        icono: <Zap className="w-8 h-8 text-sielec-blue" />
    },
    {
        titulo: "Mantenimiento y Reparación Industrial",
        descripcion: "Reparación y mantenimiento de mecánica pesada: puente grúas, motores, pórticos, sistemas de auscultación, tableros y cableados de potencia.",
        icono: <Hammer className="w-8 h-8 text-sielec-blue" />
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
    const heroVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2, // Retraso de 0.2s entre cada elemento
                delayChildren: 0.1,
            }
        }
    };
    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: "easeOut" }
        }
    };
    return (
        <>
            <section className="relative min-h-[80vh] md:min-h-screen bg-sielec-dark text-white overflow-hidden flex flex-col justify-center md:justify-start pt-24 md:pt-15 px-4 md:px-8 pb-20 z-0">                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_top_left,#2d6bbf_0%,#1a2b4a_70%)]" />
                <motion.div
                    animate={{ scale: [1, 1.2, 1], opacity: [0.12, 0.22, 0.12] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-10 right-10 w-72 h-72 bg-sielec-blue rounded-full blur-3xl pointer-events-none"
                />

                <div className="container relative mx-auto px-4 md:px-8 max-w-7xl">
                    {/* Convertimos el contenedor en un Grid de 2 columnas */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                        {/* COLUMNA IZQUIERDA: Textos originales */}
                        <motion.div
                            variants={heroVariants} // Asumiendo que agregaste el efecto cascada que charlamos antes
                            initial="hidden"
                            animate="visible"
                            className="max-w-2xl z-10"
                        >
                            <motion.h1
                                variants={itemVariants}
                                className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 tracking-tight leading-tight"
                            >
                                Tecnología que{' '}
                                <span className="text-sielec-light">nunca para.</span>
                            </motion.h1>
                            <motion.p
                                variants={itemVariants}
                                className="text-lg md:text-xl text-white/70 leading-relaxed"
                            >
                                Distribuidor oficial FESTO con stock permanente en San Juan. Diseño de tableros eléctricos, instrumentación de procesos y trabajos a medida en ingeniería y control. Optimización de procesos industriales para mantener tu línea de producción siempre operativa.
                            </motion.p>
                        </motion.div>

                        {/* COLUMNA DERECHA: Composición Visual Animada */}
                        <div className="absolute inset-0 z-0 flex items-center justify-center opacity-25 pointer-events-none lg:relative lg:justify-end lg:opacity-100 lg:h-[500px]">

                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className="w-full"
                            >
                                <SVGAutomatizacion />
                            </motion.div>

                        </div>

                    </div>
                </div>
            </section>

            <section id="automatizacion" className="py-24 bg-secondary border-b border-border">
                <div className="container mx-auto px-4 md:px-8 max-w-7xl">

                    <div className="mb-16 max-w-2xl">
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="text-3xl md:text-4xl font-extrabold text-sielec-dark mb-4 tracking-tight"
                        >
                            Automatización y Control Industrial
                        </motion.h2>
                        {/*animaciones*/}
                        <motion.div
                            initial={{ scaleX: 0, originX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, delay: 0.2 }}
                            className="h-1.5 w-20 bg-sielec-blue mb-6 rounded-full"
                        />

                        <p className="text-lg text-sielec-text leading-relaxed">
                            Proveemos la tecnología y el respaldo técnico necesario para optimizar procesos de manufactura y minimizar el downtime de tu línea de producción.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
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
            </section >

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
                            ¿Cómo trabajamos?
                        </motion.h2>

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

            <section className="py-16 bg-white border-b border-border">
                <div className="container mx-auto px-4 md:px-8 max-w-7xl">
                    {/* Textos alineados a la izquierda (Original) */}
                    <div className="mb-10 max-w-2xl">
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="text-3xl md:text-4xl font-extrabold text-sielec-dark mb-4 tracking-tight"
                        >
                            Tipos de Proyectos
                        </motion.h2>

                        <motion.div
                            initial={{ scaleX: 0, originX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, delay: 0.2 }}
                            className="h-1.5 w-20 bg-sielec-blue mb-6 rounded-full"
                        />

                        <p className="text-lg text-sielec-text">
                            Ejecutamos proyectos de diferente escala y complejidad para la industria de San Juan y la región.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {[
                            "Tableros de Control", "Tableros de Transferencia", "Lógicas de Control",
                            "PLC", "SCADA", "Automatización de Procesos Manuales", "Optimización de Procesos",
                            "Sistemas de Potencia", "Cableado y Tendido", "Fibras Ópticas", "Sistemas CCTV",
                            "Control de Accesos", "Detección de Incendio", "Trabajos a Medida",
                        ].map((tipo) => (
                            <span
                                key={tipo}
                                className="flex items-center justify-center text-center w-full px-4 py-3 bg-secondary border border-border text-sielec-dark text-sm font-semibold rounded-full hover:bg-sielec-blue hover:text-white hover:border-sielec-blue transition-all duration-200 cursor-default"
                            >
                                {tipo}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

        </>
    );
}