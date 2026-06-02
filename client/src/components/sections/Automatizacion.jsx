import React from 'react';
import { motion } from 'framer-motion';
import { Settings, Wrench, Zap } from 'lucide-react';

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

export default function Automatizacion() {
    return (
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
    );
}