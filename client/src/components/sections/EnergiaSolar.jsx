import React from 'react';
import { motion } from 'framer-motion';
import { Sun, Zap, BarChart3, Leaf, TrendingDown, Shield, Clock } from 'lucide-react';

const servicios = [
    {
        titulo: "Instalación de Paneles Solares",
        descripcion: "Diseño e instalación de sistemas fotovoltaicos para uso industrial y comercial. Maximizamos la captación de energía según la ubicación geográfica de tu planta.",
        icono: <Sun className="w-8 h-8 text-sielec-blue" />
    },
    {
        titulo: "Sistemas de Inyección a Red",
        descripcion: "Configuramos tu instalación para inyectar el excedente energético a la red eléctrica, generando créditos y reduciendo tu factura al mínimo.",
        icono: <Zap className="w-8 h-8 text-sielec-blue" />
    },
    {
        titulo: "Monitoreo y Control",
        descripcion: "Integración con sistemas SCADA y paneles de control para monitorear la generación en tiempo real y detectar fallas de manera preventiva.",
        icono: <BarChart3 className="w-8 h-8 text-sielec-blue" />
    },
    {
        titulo: "Sustentabilidad Industrial",
        descripcion: "Reducí tu huella de carbono y cumplí con normativas ambientales sin resignar productividad. Asesoramiento completo para la transición energética.",
        icono: <Leaf className="w-8 h-8 text-sielec-blue" />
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
                            San Juan tiene más de 300 días de sol al año. Convertimos esa energía en una ventaja competitiva real para tu empresa, con instalaciones industriales de alta eficiencia.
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
                        <div className="h-1.5 w-20 bg-sielec-blue mb-6 rounded-full"></div>
                        <p className="text-lg text-sielec-text leading-relaxed">
                            Convertí la energía solar en una ventaja competitiva. Instalamos y mantenemos sistemas fotovoltaicos industriales que reducen costos operativos y garantizan autonomía energética.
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
            </section>

            {/*Beneficios */}
            <section className="py-24 bg-secondary border-b border-border">
                <div className="container mx-auto px-4 md:px-8 max-w-7xl">
                    <div className="mb-16 max-w-2xl">
                        <h2 className="text-3xl md:text-4xl font-extrabold text-sielec-dark mb-4 tracking-tight">
                            ¿Por qué elegir energía solar?
                        </h2>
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