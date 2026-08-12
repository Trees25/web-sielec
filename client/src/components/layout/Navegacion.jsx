import { Menu, X, Phone } from 'lucide-react';
import Logo from '/logo_sielec.webp';
import { motion, AnimatePresence } from 'framer-motion';
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navegacion() {
    const [menuAbierto, setMenuAbierto] = useState(false);
    const toggleMenu = () => setMenuAbierto(!menuAbierto);
    const cerrarMenu = () => setMenuAbierto(false);
    const { pathname } = useLocation();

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
                    {[
                        { to: '/automatizacion', label: 'Automatización' },
                        { to: '/inyeccion', label: 'Inyección de Polímeros' },
                        { to: '/mineria', label: 'Minería' },
                        { to: '/energia-solar', label: 'Energía Solar' },
                        { to: '/industria', label: 'Industria Inteligente' },
                    ].map(({ to, label }) => {
                        const activo = pathname === to;
                        return (
                            <Link key={to} to={to} className="relative py-1 group">
                                <span className="transition-colors duration-200"
                                    style={{ color: activo ? '#2d6bbf' : undefined }}>
                                    {label}
                                </span>
                                {/* Subrayado activo */}
                                <span className="absolute bottom-0 left-0 h-[2.5px] rounded-full bg-sielec-blue w-full origin-left transition-transform duration-300"
                                    style={{ transform: activo ? 'scaleX(1)' : 'scaleX(0)' }} />
                                {/* Subrayado hover */}
                                {!activo && (
                                    <span className="absolute bottom-0 left-0 h-[2.5px] rounded-full bg-sielec-blue/40 w-full origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                                )}
                            </Link>
                        );
                    })}
                </div>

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