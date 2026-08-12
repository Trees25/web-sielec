import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import FadeSlider from '../ui/FadeSlider';
import inicio_sielec from '/inicio_sielec.webp';
import inicio_sielec2 from '/inicio_sielec2.webp';
import inicio_sielec3 from '/inicio_sielec3.webp';

export default function Hero() {
    return (
        <section className="relative w-full overflow-hidden bg-secondary py-24 md:py-32">
            {/* Blob decorativo azul del logo */}
            <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3">
                <div className="w-[600px] h-[600px] rounded-full bg-sielec-light blur-3xl opacity-30" />
            </div>

            <div className="container relative mx-auto px-4 md:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                    {/* TEXTOS Y CTAs */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="flex flex-col gap-6"
                    >
                        {/* Badge 
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-muted text-sielec-blue text-sm font-semibold w-fit">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sielec-light opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-sielec-blue"></span>
                            </span>
                            Representante Oficial FESTO
                        </div>*/}

                        <h1 className="text-4xl md:text-6xl font-extrabold text-sielec-dark leading-[1.1] tracking-tight">
                            Ingeniería, Automatización y Control para una{' '}
                            <span className="text-sielec-blue">Industria sin límites.</span>
                        </h1>

                        <p className="text-lg md:text-xl text-sielec-text max-w-lg leading-relaxed">
                            Soluciones integrales de automatización y polímeros de alta precisión. Stock permanente en San Juan para eliminar tus tiempos de inactividad.
                        </p>
                        {/* 
                        <div className="flex flex-col sm:flex-row gap-4 mt-4">
                            <button className="flex items-center justify-center gap-2 px-8 py-4 bg-sielec-dark hover:bg-sielec-blue text-white rounded-lg font-bold transition-all shadow-md">
                                Consultar Stock
                                <ChevronRight size={20} />
                            </button>
                            <button className="flex items-center justify-center gap-2 px-8 py-4 bg-white hover:bg-muted text-sielec-dark border border-border rounded-lg font-bold transition-all shadow-sm">
                                Ingeniería a Medida
                            </button>
                        </div> */}
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="hidden md:block relative h-[400px] w-full rounded-2xl overflow-hidden shadow-2xl"
                    >
                        <img
                            src={inicio_sielec3}
                            alt="Sede de Sielec S.R.L. en San Juan"
                            className="w-full h-full object-cover object-center"
                        />
                    </motion.div>


                    {/* IMAGEN PRINCIPAL aca esta las fotos original que desaparecia y aparecia
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="hidden md:block relative h-[400px] w-full rounded-2xl overflow-hidden shadow-2xl"
                    >
                        <FadeSlider
                            imagenes={[
                                inicio_sielec,
                                inicio_sielec2,
                                inicio_sielec3
                            ]}
                            intervalo={5000}
                        />
                    </motion.div>  */}

                </div>
            </div>
        </section>
    );
}