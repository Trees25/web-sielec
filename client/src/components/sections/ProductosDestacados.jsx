import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import neumatica from '/neumatica.webp';
import sensores from '/sensores.webp';
import controladores from '/controladores.webp';
import industria from '/Industria.webp';
import medicion from '/medicion.webp';
import temperatura from '/temperatura.webp'

const categorias = [
    {
        id: 1,
        titulo: "Neumática y Válvulas",
        marca: "FESTO",
        descripcion: "Electroválvulas, actuadores y terminales de válvulas con disponibilidad inmediata.",
        imagen: neumatica
    },
    {
        id: 2,
        titulo: "Automatización y Control",
        marca: "Siemens · Schneider · Phoenix Contact",
        descripcion: "PLC, controladores, fuentes de alimentación y temporizadores para automatización industrial.",
        imagen: controladores
    },
    {
        id: 3,
        titulo: "Temperatura",
        marca: "Multi-marca",
        descripcion: "Fabricación de resistencias a medida, termocuplas, PT-100 y provisión de sensores y controladores de temperatura.",
        imagen: temperatura
    },
    {
        id: 4,
        titulo: "Industria Inteligente",
        marca: "Schneider · Honeywell",
        descripcion: "Implementación integral de sistemas SCADA en la industria.",
        imagen: industria
    },
    {
        id: 5,
        titulo: "Medición",
        marca: "Fluke",
        descripcion: "Instrumentos de medición y calibración de equipos.",
        imagen: medicion
    },
    {
        id: 6,
        titulo: "Material Eléctrico y Sensores",
        marca: "Multi-marca",
        descripcion: "Sensores inductivos, capacitivos y láser para automatización de líneas.",
        imagen: sensores
    }
];


export default function ProductosDestacados() {
    return (
        <>
            <section className="py-24 bg-white border-b border-border">
                <div className="container mx-auto px-4 md:px-8 max-w-7xl">

                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                        <div className="max-w-2xl">
                            <h2 className="text-3xl md:text-4xl font-extrabold text-sielec-dark mb-4 tracking-tight">
                                Componentes de Primera Línea
                            </h2>
                            <motion.div
                                initial={{ scaleX: 0, originX: 0 }}
                                whileInView={{ scaleX: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.7, delay: 0.2 }}
                                className="h-1.5 w-20 bg-sielec-blue mb-6 rounded-full"
                            />
                            <p className="text-lg text-sielec-text">
                                No somos un catálogo digital, somos tu almacén de respaldo. Accedé al stock más grande de San Juan para componentes críticos.
                            </p>
                        </div>

                        <button className="flex items-center gap-2 text-sielec-blue hover:text-sielec-dark font-bold transition-colors group whitespace-nowrap">
                            Consultar stock por WhatsApp
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {categorias.map((cat, index) => (
                            <motion.div
                                key={cat.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                className="group cursor-pointer rounded-2xl overflow-hidden border border-border bg-secondary hover:shadow-xl transition-all duration-300"
                            >
                                <div className="relative h-48 md:h-64 overflow-hidden bg-muted">
                                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors z-10"></div>
                                    <img
                                        src={cat.imagen}
                                        alt={cat.titulo}
                                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute top-4 left-4 z-20">
                                        <span className="bg-white/90 backdrop-blur text-sielec-dark text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                                            {cat.marca}
                                        </span>
                                    </div>
                                </div>

                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-sielec-dark mb-2 group-hover:text-sielec-blue transition-colors">
                                        {cat.titulo}
                                    </h3>
                                    <p className="text-sielec-text text-sm leading-relaxed">
                                        {cat.descripcion}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                </div>
            </section>

        </>
    );
}