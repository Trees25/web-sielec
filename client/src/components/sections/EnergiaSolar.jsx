import React from 'react';
import { motion } from 'framer-motion';
import { Sun, Zap, BarChart3, Leaf, TrendingDown, Shield, Clock, Droplets, FileText } from 'lucide-react';

const servicios = [
    {
        titulo: "Proyectos Fotovoltaicos Llave en Mano",
        descripcion: "Evaluación y desarrollo integral del proyecto de acuerdo a la necesidad de cada cliente. Desde el análisis inicial hasta la puesta en marcha, nos encargamos de todo.",
        icono: <Sun className="w-8 h-8 text-sielec-blue" />
    },
    {
        titulo: "Sistemas On Grid y Off Grid",
        descripcion: "On grid: conectado a la red eléctrica, genera energía durante el día y puede inyectar excedentes. Off grid: autónomo, sin conexión a la red, ideal para el campo, riego o sistemas de bombeo donde la energía eléctrica no llega.",
        icono: <Zap className="w-8 h-8 text-sielec-blue" />
    },
    {
        titulo: "Bombeo Solar y Aplicaciones Especiales",
        descripcion: "Sistemas de bombeo accionados por energía fotovoltaica. Ideales para riego, ganadería y aplicaciones rurales o industriales en zonas remotas sin acceso a la red.",
        icono: <Droplets className="w-8 h-8 text-sielec-blue" />
    },
    {
        titulo: "Monitoreo y Sistemas Inteligentes",
        descripcion: "Visualización de estados y valores del sistema vía web y celular en tiempo real. Sistemas integrables a SCADA y BMS para industrias que requieren control centralizado.",
        icono: <BarChart3 className="w-8 h-8 text-sielec-blue" />
    }
];

const beneficios = [
    { valor: '-60%', label: 'Reducción en factura eléctrica', icono: <TrendingDown className="w-8 h-8 text-sielec-blue" /> },
    { valor: '25+', label: 'Años de vida útil del sistema', icono: <Clock className="w-8 h-8 text-sielec-blue" /> },
    { valor: '0', label: 'Emisiones de CO₂', icono: <Leaf className="w-8 h-8 text-sielec-blue" /> },
    { valor: '24/7', label: 'Monitoreo remoto del sistema', icono: <Shield className="w-8 h-8 text-sielec-blue" /> },
];

export default function EnergiaSolar() {
    return (
        <>
            {/*Hero*/}
            <section className="bg-sielec-dark text-white py-24 relative overflow-hidden" >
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
                            <Sun size={16} /> Energía Solar Industrial
                        </div>
                        <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight leading-tight">
                            El sol trabaja.{' '}
                            <span className="text-sielec-light">Vos ahorrás.</span>
                        </h1>
                        <p className="text-xl text-white/70 leading-relaxed">
                            San Juan tiene más de 300 días de sol al año. Convertimos esa energía en una ventaja competitiva real para proyectos industriales, comerciales y agrícolas, con instalaciones de alta eficiencia.
                        </p>
                    </motion.div>
                </div>
            </section >

            <section id="energia_solar" className="py-24 bg-secondary border-b border-border">
                <div className="container mx-auto px-4 md:px-8 max-w-7xl">

                    <div className="mb-16 max-w-2xl">
                        <h1 className="text-3xl md:text-4xl font-extrabold text-sielec-dark mb-4 tracking-tight">
                            Energía Solar Industrial
                        </h1>
                        <motion.div
                            initial={{ scaleX: 0, originX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, delay: 0.2 }}
                            className="h-1.5 w-20 bg-sielec-blue mb-6 rounded-full"
                        />

                        <p className="text-lg text-sielec-text leading-relaxed">
                            Proyectos fotovoltaicos llave en mano para el sector industrial, comercial y agrícola. Sistemas on grid, off grid, bombeo solar, monitoreo vía web y celular, e integración con SCADA y BMS.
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
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="mt-10 bg-sielec-dark rounded-2xl p-8 flex flex-col md:flex-row items-start md:items-center gap-6"
                    >
                        <div className="w-14 h-14 bg-sielec-blue/20 rounded-xl flex items-center justify-center shrink-0">
                            <FileText className="w-7 h-7 text-sielec-light" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white mb-2">
                                Gestión ante Naturgy incluida
                            </h3>
                            <p className="text-slate-300 leading-relaxed">
                                Te acompañamos en todo el proceso de inscripción ante <strong className="text-white">Naturgy</strong> para que quedes habilitado como usuario generador. Nos encargamos del papeleo para que puedas inyectar excedentes a la red sin complicaciones.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/*Beneficios */}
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
                            ¿Por qué elegir energía solar?
                        </motion.h2>

                        <div className="h-1.5 w-20 bg-sielec-blue mb-6 rounded-full" />
                        <p className="text-lg text-sielec-text">
                            Una inversión que se paga sola en pocos años y genera rentabilidad durante décadas.
                        </p>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {beneficios.map((b, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-white rounded-2xl p-8 border border-border text-center shadow-sm hover:shadow-lg transition-all group"
                            >
                                <div className="w-16 h-16 bg-secondary rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-sielec-blue/10 transition-colors border border-border">
                                    {b.icono}
                                </div>
                                <p className="text-4xl font-black text-sielec-blue mb-2">{b.valor}</p>
                                <p className="text-sm font-semibold text-sielec-dark">{b.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}