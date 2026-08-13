import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Thermometer, Lightbulb, Flame, Radio, Network, Gauge, Droplets, Sun, Building2 } from 'lucide-react';
//import HeroIndustria from '../animaciones/HeroIndustria.jsx'
import HeroIndustria from '../animaciones/HeroIndustria.jsx';

const servicios = [
    {
        titulo: "Sistema de Seguridad",
        descripcion: "Amplia experiencia en la instalación de sistemas de CCTV, control de acceso personal y vehicular, detectores de metales y equipos de rayos X.",
        icono: <ShieldCheck className="w-8 h-8 text-sielec-blue" />
    },
    {
        titulo: "Equipos Termodinámicos",
        descripcion: "Instalación y automatización de sistemas termodinámicos: chillers, UTAs, VAVs y otros equipos de climatización industrial.",
        icono: <Thermometer className="w-8 h-8 text-sielec-blue" />
    },
    {
        titulo: "Circuitos de Iluminación",
        descripcion: "Instalación, automatización y control de iluminación interior y exterior. Equipos automáticos por horario y luz solar, sistemas dimerizables y de ingreso de luz solar automatizados.",
        icono: <Lightbulb className="w-8 h-8 text-sielec-blue" />
    },
    {
        titulo: "Detección de Incendio",
        descripcion: "Instalación de sistemas de detección de incendio de distintos tamaños, siempre trabajando con primeras marcas.",
        icono: <Flame className="w-8 h-8 text-sielec-blue" />
    },
    {
        titulo: "Sistemas Buscapersonas",
        descripcion: "Instalación de sistemas buscapersonas de última tecnología: equipos digitales e IP, integración con centrales telefónicas y música ambiental.",
        icono: <Radio className="w-8 h-8 text-sielec-blue" />
    },
    {
        titulo: "Red de Datos y Telefonía",
        descripcion: "Armado e instalación de redes internas (fibra óptica, UTP, POE) y telefonía (analógica, digital, POE). Desde el cableado hasta la configuración de racks, switches, SFP y bocas.",
        icono: <Network className="w-8 h-8 text-sielec-blue" />
    },
    {
        titulo: "Control y Monitoreo Eléctrico",
        descripcion: "Control online y registro de tableros eléctricos y consumo del lugar. Automatización de sistemas de transferencia, grupos electrógenos y UPS.",
        icono: <Gauge className="w-8 h-8 text-sielec-blue" />
    },
    {
        titulo: "Control y Monitoreo de Líquidos",
        descripcion: "Monitoreo en vivo de nivel de líquidos (agua, gasoil). Acciones automáticas ante niveles fuera de rango: alarmas, bombas y válvulas.",
        icono: <Droplets className="w-8 h-8 text-sielec-blue" />
    },
    {
        titulo: "Eficiencia Energética",
        descripcion: "Proyectos fotovoltaicos llave en mano. Sistemas on grid y off grid, bombeo solar y análisis y medición de consumos energéticos.",
        icono: <Sun className="w-8 h-8 text-sielec-blue" />
    },
];

const clientes = [
    "Gobierno de San Juan – Centro Cívico",
    "Dirección Recursos Energéticos – Diques Ullun, Punta Negra, Cuesta del Viento",
    "Defensa Civil – Predio Central Provincial",
    "Salud Pública – Nuevo Hospital San Roque de Jáchal",
    "EPSE – Represa Ullun y Represa Cuesta del Viento",
    "Raffo – Planta Monte Verde",
    "AES – Central Sarmiento, La Olla",
];

export default function IndustriaInteligente() {
    return (
        <>
            <HeroIndustria />

            {/* Hero viejos
            <section className="bg-sielec-dark text-white py-24 relative overflow-hidden">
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
                        {/* <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sielec-blue/20 text-sielec-light border border-sielec-light/30 text-sm font-semibold mb-6">
                            <Building2 size={16} /> Industria Inteligente · Edificios
                        </div> 
                        <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight leading-tight">
                            Edificios que{' '}
                            <span className="text-sielec-light">piensan solos.</span>
                        </h1>
                        <p className="text-xl text-white/70 leading-relaxed">
                            Integración de sistemas de seguridad, climatización, iluminación, detección de incendio, redes y monitoreo energético para edificios e instalaciones industriales inteligentes.
                        </p>
                    </motion.div>
                </div>
            </section> */}

            {/* Servicios */}
            <section id="industria-inteligente" className="py-24 bg-secondary border-b border-border">
                <div className="container mx-auto px-4 md:px-8 max-w-7xl">
                    <div className="mb-16 max-w-2xl">
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="text-3xl md:text-4xl font-extrabold text-sielec-dark mb-4 tracking-tight"
                        >
                            Sistemas que Integramos
                        </motion.h2>

                        <motion.div
                            initial={{ scaleX: 0, originX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, delay: 0.2 }}
                            className="h-1.5 w-20 bg-sielec-blue mb-6 rounded-full"
                        />
                        <p className="text-lg text-sielec-text leading-relaxed">
                            Soluciones completas de automatización e integración para edificios públicos, hospitales, plantas industriales e instalaciones de energía.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {servicios.map((servicio, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.5, delay: index * 0.07 }}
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

            {/* Clientes */}
            <section className="py-24 bg-white border-b border-border">
                <div className="container mx-auto px-4 md:px-8 max-w-7xl">
                    <div className="mb-12 max-w-2xl">
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="text-3xl md:text-4xl font-extrabold text-sielec-dark mb-4 tracking-tight"
                        >
                            Clientes que confían en nosotros
                        </motion.h2>

                        <motion.div
                            initial={{ scaleX: 0, originX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, delay: 0.2 }}
                            className="h-1.5 w-20 bg-sielec-blue mb-6 rounded-full"
                        />
                        <p className="text-lg text-sielec-text">
                            Empresas e instituciones que hoy cuentan con nuestros sistemas instalados.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
                        {clientes.map((cliente, i) => (
                            <div
                                key={i}
                                className="flex flex-col items-center justify-center p-4 min-h-24 bg-secondary rounded-xl border border-border text-center transition-all duration-300 hover:bg-sielec-blue hover:border-sielec-blue hover:text-white group shadow-sm hover:shadow-md"
                            >
                                <span className="text-sielec-dark font-semibold group-hover:text-white transition-colors text-sm sm:text-base">
                                    {cliente}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
