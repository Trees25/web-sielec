import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Factory, ShieldCheck, Cpu, Lightbulb, PenTool, Wrench, Hammer, ChevronLeft, ChevronRight } from 'lucide-react';
import useEmblaCarousel from 'embla-carousel-react';
import HeroInyeccion from '../animaciones/HeroInyeccion';

const materiales = ['Polipropileno (PP)', 'Poliamida (PA)', 'ABS', 'Polietileno (PE)', 'PVC rígido', 'Acetal (POM)'];
const capacidades = [
    { valor: '9', label: 'Inyectoras autónomas', sub: 'Con y sin rosca, hasta 3 noyos' },
    { valor: '24/7', label: 'Operación continua', sub: 'Sin intervención manual' },
    { valor: 'ISO', label: '9001:2015', sub: 'Calidad certificada' },
    { valor: '0%', label: 'Tasa de reclamos', sub: 'Laboratorio de ensayo propio' },
];

const pasosInyeccion = [
    {
        titulo: 'Planteo del problema',
        descripcion: 'Comenzamos entendiendo a fondo tu necesidad. Analizamos los requerimientos técnicos, el entorno de aplicación de la pieza y las exigencias del proyecto para definir el camino óptimo.',
        icono: Lightbulb
    },
    {
        titulo: 'Diseño de la pieza en conjunto',
        descripcion: 'Trabajamos codo a codo con tu equipo. Modelamos la pieza en 3D asegurando que el diseño sea perfecto tanto para su funcionalidad final como para su viabilidad y eficiencia en la fabricación.',
        icono: PenTool
    },
    {
        titulo: 'Piezas de prueba y ajuste',
        descripcion: 'No dejamos nada al azar. Realizamos prototipos para validar tolerancias, ensamble y comportamiento. Ajustamos cada mínimo detalle antes de comprometer la matricería definitiva.',
        icono: Wrench
    },
    {
        titulo: 'Fabricación de matricería',
        descripcion: 'Construimos el molde definitivo (matriz) con precisión micrométrica. Utilizamos aceros y materiales de alta durabilidad diseñados para soportar regímenes de producción intensivos y continuos.',
        icono: Hammer
    },
    {
        titulo: 'Inyección de la pieza',
        descripcion: 'Iniciamos la producción en serie en nuestras inyectoras autónomas. Mantenemos un monitoreo constante bajo normas ISO 9001:2015 para garantizar calidad total y una tasa de cero rechazos.',
        icono: Factory
    }
];

const trabajosDestacados = [
    {
        titulo: 'Línea Automotriz Hutchinson',
        descripcion: 'Fabricación de válvulas de purga, conectores y clips específicos para las líneas de montaje de Toyota, Peugeot y Ford. Matricería de alta complejidad.',
        imagen: '/polimeros1.webp'
    },
    {
        titulo: 'Piezas Técnicas y Cubiertas',
        descripcion: 'Componentes estructurales y cubiertas plásticas de alta resistencia para entornos industriales, asegurando durabilidad y protección.',
        imagen: '/polimeros3.webp'
    },
    {
        titulo: 'Producción a Gran Escala',
        descripcion: 'Fabricación masiva de componentes cilíndricos con tolerancias milimétricas. Operación 24/7 asegurando volumen y homogeneidad en cada lote.',
        imagen: '/polimeros5.webp'
    },
    {
        titulo: 'Conducción de Fluidos',
        descripcion: 'Desarrollo de sistemas de tuberías y mangueras complejas con conectores integrados para el exigente sector automotor.',
        imagen: '/polimeros4.webp'
    },
    {
        titulo: 'Artículos de Librería (Edding)',
        descripcion: 'Inyección multicromática de alta precisión para tapas y cuerpos de marcadores de primera línea. Calidad estética y funcional impecable.',
        imagen: '/polimeros2.webp'
    }
];

export default function Inyeccion() {
    // ESTADO Y REFERENCIAS DE EMBLA CAROUSEL
    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
    const [currentIndex, setCurrentIndex] = useState(0);

    // FUNCIONES DE NAVEGACIÓN VINCULADAS A EMBLA
    const scrollPrev = useCallback(() => {
        if (emblaApi) emblaApi.scrollPrev();
    }, [emblaApi]);

    const scrollNext = useCallback(() => {
        if (emblaApi) emblaApi.scrollNext();
    }, [emblaApi]);

    const scrollTo = useCallback((index) => {
        if (emblaApi) emblaApi.scrollTo(index);
    }, [emblaApi]);

    // DETECTAR CUANDO CAMBIA DE SLIDE (para actualizar los puntitos)
    const onSelect = useCallback(() => {
        if (!emblaApi) return;
        setCurrentIndex(emblaApi.selectedScrollSnap());
    }, [emblaApi, setCurrentIndex]);

    useEffect(() => {
        if (!emblaApi) return;
        onSelect();
        emblaApi.on('select', onSelect);
        emblaApi.on('reInit', onSelect);
    }, [emblaApi, onSelect]);

    return (
        <>
            <HeroInyeccion />

            <section id="inyeccion" className="py-24 bg-white border-b border-border">
                <div className="container mx-auto px-4 md:px-8 max-w-7xl">

                    <div className="mb-16">
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="text-3xl md:text-4xl font-extrabold text-sielec-dark mb-4 tracking-tight"
                        >
                            Inyección de Polímeros
                        </motion.h2>

                        <motion.div
                            initial={{ scaleX: 0, originX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, delay: 0.2 }}
                            className="h-1.5 w-20 bg-sielec-blue mb-6 rounded-full"
                        />

                        <p className="text-lg text-sielec-text max-w-2xl leading-relaxed">
                            Escala, precisión y calidad certificada. Fabricamos piezas complejas para la industria automotriz y de consumo masivo con tolerancias milimétricas.
                        </p>
                    </div>

                    {/* BENTO GRID */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[200px]">

                        {/* Tarjeta 1: Inyectoras (2 cols × 2 filas) */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
                            className="md:col-span-2 md:row-span-2 bg-secondary rounded-3xl p-8 border border-border flex flex-col justify-between relative overflow-hidden group"
                        >
                            <div className="z-10">
                                <Factory className="w-10 h-10 text-sielec-blue mb-4" />
                                <h3 className="text-6xl font-black text-sielec-dark mb-2">9</h3>
                                <p className="text-2xl font-bold text-sielec-dark">Inyectoras Autónomas</p>
                                <p className="text-sielec-text mt-2">
                                    Capacidad de inyección con hasta tres noyos, con o sin rosca. Procesamos polipropileno, resinas de poliamida y más.
                                </p>
                            </div>
                            <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-sielec-light/20 rounded-full blur-3xl group-hover:bg-sielec-light/40 transition-colors duration-500"></div>
                        </motion.div>

                        {/* Tarjeta 2: ISO */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
                            className="md:col-span-2 bg-sielec-dark rounded-3xl p-8 text-white flex items-center gap-6"
                        >
                            <ShieldCheck className="w-16 h-16 text-sielec-light shrink-0" />
                            <div>
                                <h3 className="text-2xl font-bold mb-2">Certificación ISO 9001:2015</h3>
                                <p className="text-sielec-light/80">
                                    Laboratorio de inspección y ensayo propio para asegurar estándares globales.
                                </p>
                            </div>
                        </motion.div>

                        {/* Tarjeta 3: Métricas */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
                            className="md:col-span-1 bg-sielec-blue rounded-3xl p-8 text-white flex flex-col justify-center items-center text-center"
                        >
                            <h3 className="text-5xl font-black mb-2">0%</h3>
                            <p className="font-semibold text-white/80">Tasa de Reclamos</p>
                        </motion.div>

                        {/* Tarjeta 4: Tecnología */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}
                            className="md:col-span-1 bg-secondary rounded-3xl p-8 border border-border flex flex-col justify-center"
                        >
                            <Cpu className="w-8 h-8 text-sielec-blue mb-3" />
                            <h3 className="text-lg font-bold text-sielec-dark">Automatización Total</h3>
                            <p className="text-sm text-sielec-text mt-1">Operación 24/7 sin intervención manual.</p>
                        </motion.div>

                    </div>
                </div>
            </section>

            {/* ¿Cómo trabajamos? */}
            <section className="py-24 bg-white border-b border-border">
                <div className="container mx-auto px-4 md:px-8 max-w-4xl">
                    <div className="mb-16 text-center">
                        <motion.h2
                            initial={{ opacity: 0, y: -20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="text-3xl md:text-4xl font-extrabold text-sielec-dark mb-4 tracking-tight"
                        >
                            Nuestro Proceso de Trabajo
                        </motion.h2>

                        <motion.div
                            initial={{ scaleX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, delay: 0.2 }}
                            className="h-1.5 w-20 bg-sielec-blue mx-auto mb-6 rounded-full"
                        />
                        <p className="text-lg text-sielec-text">
                            Acompañamos tu proyecto desde la concepción de la idea hasta la producción en serie.
                        </p>
                    </div>

                    <div className="relative border-l-2 border-sielec-blue/20 ml-4 md:ml-8 space-y-12">
                        {pasosInyeccion.map((paso, index) => {
                            const Icono = paso.icono;
                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true, margin: "-50px" }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    className="relative pl-10 md:pl-16"
                                >
                                    <div className="absolute -left-[21px] top-4 w-10 h-10 bg-white border-4 border-sielec-blue rounded-full flex items-center justify-center z-10 shadow-sm">
                                        <div className="w-3 h-3 bg-sielec-blue rounded-full animate-pulse" />
                                    </div>

                                    <div className="bg-secondary p-8 rounded-2xl border border-border shadow-sm hover:shadow-md transition-all relative overflow-hidden group">
                                        <div className="absolute -right-4 -top-4 opacity-5 group-hover:opacity-10 transition-opacity duration-300 transform group-hover:scale-110 group-hover:-rotate-12 pointer-events-none">
                                            <Icono className="w-48 h-48 text-sielec-blue" />
                                        </div>

                                        <div className="relative z-10">
                                            <div className="text-sielec-blue font-bold text-sm mb-2 tracking-widest uppercase">
                                                Fase 0{index + 1}
                                            </div>
                                            <h3 className="text-2xl font-bold text-sielec-dark mb-3">
                                                {paso.titulo}
                                            </h3>
                                            <p className="text-sielec-text leading-relaxed">
                                                {paso.descripcion}
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* SECCIÓN: NUESTROS TRABAJOS (EMBLA CAROUSEL) */}
            <section className="py-24 bg-sielec-dark border-b border-sielec-light/20 overflow-hidden">
                <div className="container mx-auto px-4 md:px-8 max-w-5xl">

                    <div className="mb-12 text-center">
                        <motion.h2
                            initial={{ opacity: 0, y: -20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="text-3xl md:text-4xl font-extrabold text-white mb-4 tracking-tight"
                        >
                            Nuestros Trabajos
                        </motion.h2>

                        <motion.div
                            initial={{ scaleX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, delay: 0.2 }}
                            className="h-1.5 w-20 bg-sielec-blue mx-auto mb-6 rounded-full"
                        />
                        <p className="text-lg text-slate-300 max-w-2xl mx-auto">
                            Explora algunos de los componentes que fabricamos día a día con precisión para distintas industrias.
                        </p>
                    </div>

                    {/* CONTENEDOR PRINCIPAL DEL CARRUSEL Y NAVEGACIÓN */}
                    <div className="relative w-full h-[450px] md:h-[550px] rounded-3xl shadow-2xl bg-slate-900 group">

                        {/* VIEWPORT DE EMBLA (Oculta el desbordamiento) */}
                        <div className="overflow-hidden w-full h-full rounded-3xl" ref={emblaRef}>
                            {/* CONTENEDOR DE LA PISTA */}
                            <div className="flex h-full touch-pan-y">
                                {trabajosDestacados.map((trabajo, index) => (

                                    <div key={index} className="relative flex-[0_0_100%] min-w-0 h-full">
                                        {/* Imagen de fondo */}
                                        <div
                                            className="absolute inset-0 bg-cover bg-center pointer-events-none"
                                            style={{ backgroundImage: `url('${trabajo.imagen}')` }}
                                        ></div>

                                        {/* Overlay oscuro (Reforzado para mejor lectura en mobile) */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent pointer-events-none"></div>

                                        {/* Textos Ajustados */}
                                        <div className="absolute bottom-0 left-0 w-full p-6 pb-14 md:p-12 md:px-24 md:pb-16 md:w-4/5 pointer-events-none z-10">
                                            <h3 className="text-xl sm:text-2xl md:text-5xl font-extrabold text-white mb-2 md:mb-4 leading-tight drop-shadow-lg">
                                                {trabajo.titulo}
                                            </h3>
                                            <p className="text-sm md:text-xl text-slate-200 leading-relaxed font-medium drop-shadow-md">
                                                {trabajo.descripcion}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* BOTONES DE NAVEGACIÓN (Ocultos en celular, visibles en escritorio) */}
                        <button
                            onClick={scrollPrev}
                            className="hidden md:flex absolute left-6 top-1/2 -translate-y-1/2 w-14 h-14 items-center justify-center rounded-full bg-white/90 hover:bg-white text-slate-900 shadow-xl transition-all z-10"
                        >
                            <ChevronLeft className="w-8 h-8" />
                        </button>
                        <button
                            onClick={scrollNext}
                            className="hidden md:flex absolute right-6 top-1/2 -translate-y-1/2 w-14 h-14 items-center justify-center rounded-full bg-white/90 hover:bg-white text-slate-900 shadow-xl transition-all z-10"
                        >
                            <ChevronRight className="w-8 h-8" />
                        </button>

                        {/* INDICADORES (Puntos centrados abajo) */}
                        <div className="absolute bottom-4 md:bottom-5 left-1/2 -translate-x-1/2 flex gap-3 z-10">
                            {trabajosDestacados.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => scrollTo(index)}
                                    aria-label={`Ir a diapositiva ${index + 1}`}
                                    className={`w-3 h-3 md:w-3.5 md:h-3.5 rounded-full transition-all duration-300 border-2 ${index === currentIndex
                                        ? 'bg-sielec-blue border-sielec-blue scale-110'
                                        : 'bg-transparent border-white hover:bg-white/50'
                                        }`}
                                />
                            ))}
                        </div>
                    </div>

                </div>
            </section>

            {/* Capacidades Técnicas */}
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
                            Capacidades Técnicas
                        </motion.h2>

                        <div className="h-1.5 w-20 bg-sielec-blue mb-6 rounded-full" />
                        <p className="text-lg text-sielec-text">
                            Infraestructura de última generación para producción en escala con calidad certificada.
                        </p>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
                        {capacidades.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-white rounded-2xl p-8 border border-border text-center shadow-sm"
                            >
                                <p className="text-4xl font-black text-sielec-blue mb-1">{item.valor}</p>
                                <p className="font-bold text-sielec-dark">{item.label}</p>
                                <p className="text-sm text-sielec-text mt-1">{item.sub}</p>
                            </motion.div>
                        ))}
                    </div>
                    <div className="bg-white rounded-2xl border border-border p-8 md:p-12">
                        <h3 className="text-2xl font-bold text-sielec-dark mb-6">Materiales que procesamos</h3>
                        <div className="flex flex-wrap gap-3">
                            {materiales.map((mat, i) => (
                                <span key={i} className="px-4 py-2 bg-secondary border border-border rounded-full text-sm font-semibold text-sielec-text hover:bg-sielec-blue hover:text-white hover:border-sielec-blue transition-all duration-200 cursor-default">
                                    {mat}
                                </span>
                            ))}
                        </div>
                    </div>
                    <div className="bg-white rounded-2xl border border-border p-8 md:p-12 mt-6">
                        <h3 className="text-2xl font-bold text-sielec-dark mb-6">Sectores que abastecemos</h3>
                        <div className="flex flex-wrap gap-3">
                            {['Automotriz', 'Librería', 'Industria Eléctrica', 'Consumo Masivo'].map((sector, i) => (
                                <span key={i} className="px-4 py-2 bg-secondary border border-border rounded-full text-sm font-semibold text-sielec-text hover:bg-sielec-blue hover:text-white hover:border-sielec-blue transition-all duration-200 cursor-default">
                                    {sector}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}