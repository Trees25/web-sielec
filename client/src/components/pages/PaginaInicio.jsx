import React from 'react';
import Hero from '../sections/Hero';
import TrustBadge from '../sections/TrustBadge';
import Contacto from '../sections/Contacto';
import Marca from '../sections/Marca';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Settings, Factory, HardHat, Sun, ArrowRight } from 'lucide-react';

const servicios = [
    {
        titulo: "Automatización y Control",
        descripcion: "Distribuidor oficial FESTO con stock permanente en San Juan. Instrumentación, tableros y taller de ingeniería para optimizar tu línea de producción.",
        icono: <Settings className="w-8 h-8 text-sielec-blue" />,
        ruta: "/automatizacion"
    },
    {
        titulo: "Inyección de Polímeros",
        descripcion: "9 inyectoras autónomas con certificación ISO 9001:2015. Fabricamos piezas complejas con tolerancias milimétricas y 0% tasa de reclamos.",
        icono: <Factory className="w-8 h-8 text-sielec-blue" />,
        ruta: "/inyeccion"
    },
    {
        titulo: "Minería",
        descripcion: "Soporte técnico en entornos hostiles. Mantenimiento, automatización de procesos críticos y sistemas de seguridad para la alta cordillera.",
        icono: <HardHat className="w-8 h-8 text-sielec-blue" />,
        ruta: "/mineria"
    },
    {
        titulo: "Energía Solar",
        descripcion: "Instalación y mantenimiento de sistemas fotovoltaicos industriales. Reducí costos operativos y garantizá autonomía energética para tu planta.",
        icono: <Sun className="w-8 h-8 text-sielec-blue" />,
        ruta: "/energia-solar"
    }
];

// --- PAGINA PRINCIPAL ---
export default function PaginaInicio() {
    return (
        <div className="min-h-screen bg-background text-foreground font-sans selection:bg-sielec-light selection:text-white">

            <main>
                <Hero />
                <TrustBadge />
                <section className="py-24 bg-white border-b border-border">
                    <div className="container mx-auto px-4 md:px-8 max-w-7xl">
                        <div className="mb-16 max-w-2xl">
                            <h2 className="text-3xl md:text-4xl font-extrabold text-sielec-dark mb-4 tracking-tight">
                                Nuestros Servicios
                            </h2>
                            <div className="h-1.5 w-20 bg-sielec-blue mb-6 rounded-full"></div>
                            <p className="text-lg text-sielec-text leading-relaxed">
                                Más de 30 años brindando soluciones integrales a la industria de San Juan y la región.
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
                                    className="bg-secondary p-8 rounded-2xl border border-border hover:shadow-lg transition-all group"
                                >
                                    <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-sielec-blue/10 transition-all duration-300 border border-border">
                                        {servicio.icono}
                                    </div>
                                    <h3 className="text-xl font-bold text-sielec-dark mb-3">{servicio.titulo}</h3>
                                    <p className="text-sielec-text leading-relaxed mb-6">{servicio.descripcion}</p>
                                    <Link
                                        to={servicio.ruta}
                                        className="inline-flex items-center gap-2 text-sielec-blue font-bold hover:text-sielec-dark transition-colors group/link"
                                    >
                                        Ver más
                                        <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                                    </Link>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>
                <Marca />
                <Contacto />
            </main>
        </div>
    );
}