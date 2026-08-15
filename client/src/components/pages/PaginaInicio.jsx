import React from 'react';
import Hero from '../sections/HeroInicio';
import TrustBadge from '../layout/TrustBadge';
import Contacto from '../layout/Contacto';
import Marca from '../sections/Marca';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
// Agregamos Building2 a las importaciones de lucide-react
import { Settings, Factory, HardHat, Sun, Building2, ArrowRight } from 'lucide-react';

const servicios = [
    {
        titulo: "Inyección de Polímeros",
        descripcion: "Capacidad de fabricación propia con ISO 9001:2015. Piezas complejas con tolerancias milimétricas.",
        icono: <Factory className="w-7 h-7 text-sielec-blue" />,
        ruta: "/inyeccion"
    },
    {
        titulo: "Minería",
        descripcion: "Soporte técnico en entornos hostiles. Automatización de procesos críticos en la alta cordillera.",
        icono: <HardHat className="w-7 h-7 text-sielec-blue" />,
        ruta: "/mineria"
    },
    {
        titulo: "Energía Solar",
        descripcion: "Evaluación y desarrollo de proyectos fotovoltaicos para cada necesidad. Sistemas on grid y off grid, bombeo solar y medición de consumos.",
        icono: <Sun className="w-7 h-7 text-sielec-blue" />,
        ruta: "/energia-solar"
    },
    {
        titulo: "Industria Inteligente",
        descripcion: "Integración de sistemas de seguridad, climatización, redes y monitoreo energético para edificios e instalaciones inteligentes.",
        icono: <Building2 className="w-7 h-7 text-sielec-blue" />,
        ruta: "/industria"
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
                            <motion.h2
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                                className="text-3xl md:text-4xl font-extrabold text-sielec-dark mb-4 tracking-tight"
                            >
                                Nuestras Especialidades
                            </motion.h2>

                            <motion.div
                                initial={{ scaleX: 0, originX: 0 }}
                                whileInView={{ scaleX: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.7, delay: 0.2 }}
                                className="h-1.5 w-20 bg-sielec-blue mb-6 rounded-full"
                            />
                            <p className="text-lg text-sielec-text leading-relaxed">
                                Más de 30 años brindando soluciones integrales a la industria de San Juan y la región.
                            </p>
                        </div>

                        {/* TARJETA PRINCIPAL: Automatización */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5 }}
                            className="bg-sielec-dark p-10 rounded-2xl mb-8 flex flex-col md:flex-row items-start md:items-center gap-8 group"
                        >
                            <div className="w-20 h-20 bg-white/10 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-white/20 transition-all duration-300">
                                <Settings className="w-10 h-10 text-sielec-light" />
                            </div>
                            <div className="flex-1">
                                <h3 className="text-2xl md:text-3xl font-extrabold text-white mb-3">Automatización y Control Industrial</h3>
                                <p className="text-slate-300 leading-relaxed max-w-2xl">
                                    Distribuidor oficial FESTO con stock permanente en San Juan. Diseño de tableros eléctricos, instrumentación de procesos y trabajos a medida en ingeniería y control. Optimización de procesos industriales para mantener tu línea de producción siempre operativa.
                                </p>
                            </div>
                            <Link
                                to="/automatizacion"
                                className="inline-flex items-center gap-2 px-6 py-3 bg-sielec-blue hover:bg-sielec-light text-white rounded-lg font-bold transition-all shrink-0"
                            >
                                Ver más
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </motion.div>

                        {/* OTROS SERVICIOS - Cambiado a 2 columnas (md:grid-cols-2) */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {servicios.map((servicio, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-50px" }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    className="bg-secondary p-6 rounded-2xl border border-border hover:shadow-lg transition-all group"
                                >
                                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-sielec-blue/10 transition-all duration-300 border border-border">
                                        {servicio.icono}
                                    </div>
                                    <h3 className="text-lg font-bold text-sielec-dark mb-2">{servicio.titulo}</h3>
                                    <p className="text-sielec-text text-sm leading-relaxed mb-4">{servicio.descripcion}</p>
                                    <Link
                                        to={servicio.ruta}
                                        className="inline-flex items-center gap-2 text-sielec-blue text-sm font-bold hover:text-sielec-dark transition-colors group/link"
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