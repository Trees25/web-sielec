import { Menu, X, Phone } from 'lucide-react';
import Logo from '/logo_sielec.webp';
import { motion, AnimatePresence } from 'framer-motion';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Navegacion() {
    const [menuAbierto, setMenuAbierto] = useState(false);
    const toggleMenu = () => setMenuAbierto(!menuAbierto);
    const cerrarMenu = () => setMenuAbierto(false);

    return (
        <nav className="sticky top-0 z-50 w-full border-b border-border bg-white/95 backdrop-blur supports-backdrop-filter:bg-white/60">
            <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-8">

                {/* LOGO */}
                <div className="flex items-center gap-3">
                    <Link to="/">
                        <img
                            src={Logo}
                            alt="Logo Sielec"
                            className="h-12 md:h-14 w-auto object-contain"
                        />
                    </Link>
                </div>

                {/* ENLACES DE NAVEGACION */}
                <div className="hidden md:flex items-center gap-8 text-base font-medium text-sielec-text">
                    <Link to="/automatizacion" className="hover:text-sielec-blue transition-colors">Automatización</Link>
                    <Link to="/inyeccion" className="hover:text-sielec-blue transition-colors">Inyección de Polímeros</Link>
                    <Link to="/mineria" className="hover:text-sielec-blue transition-colors">Minería</Link>
                    <Link to="/energia-solar" className="hover:text-sielec-blue transition-colors">Energía solar</Link>
                    <Link to="/industria" className="hover:text-sielec-blue transition-colors">Industria Inteligente</Link>
                </div>

                {/* CTA EN EL HEADER 
                <div className="hidden md:flex items-center gap-4">
                    <button className="flex items-center gap-2 px-5 py-2.5 bg-sielec-blue hover:bg-sielec-dark text-white rounded-md font-semibold transition-all shadow-sm">
                        <Phone size={18} />
                        <span>Contacto de Urgencia</span>
                    </button>
                </div>*/}

                <button
                    className="md:hidden text-sielec-dark focus:outline-none"
                    onClick={toggleMenu}
                    aria-label="Alternar menú"
                >
                    {menuAbierto ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>
            <AnimatePresence>
                {menuAbierto && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="md:hidden border-t border-border bg-white overflow-hidden"
                    >
                        <div className="flex flex-col px-4 py-6 space-y-4 shadow-xl">
                            <Link to="/automatizacion" className="text-lg font-medium text-sielec-text hover:text-sielec-blue transition-colors" onClick={cerrarMenu}>Automatización</Link>
                            <Link to="/inyeccion" className="text-lg font-medium text-sielec-text hover:text-sielec-blue transition-colors" onClick={cerrarMenu} >Inyección de Polímeros</Link>
                            <Link to="/mineria" className="text-lg font-medium text-sielec-text hover:text-sielec-blue transition-colors" onClick={cerrarMenu} >Minería</Link>
                            <Link to="/energia-solar" className="text-lg font-medium text-sielec-text hover:text-sielec-blue transition-colors" onClick={cerrarMenu} >Energía solar</Link>
                            <Link to="/industria" className="text-lg font-medium text-sielec-text hover:text-sielec-blue transition-colors" onClick={cerrarMenu}>Industria</Link>

                            {/* CTA Mobile
                            <div className="pt-4 mt-2 border-t border-slate-100">
                                <a
                                    href="#contacto"
                                    onClick={cerrarMenu}
                                    className="flex items-center justify-center gap-2 w-full py-3 bg-sielec-blue text-white rounded-md font-semibold"
                                >
                                    <Phone size={18} />
                                    <span>Contacto Urgente</span>
                                </a>
                            </div> */}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}