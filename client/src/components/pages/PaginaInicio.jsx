import React from 'react';
import Navegacion from '../layout/Navegacion';
import Hero from '../sections/Hero';
import TrustBadge from '../sections/TrustBadge';
import Automatizacion from '../sections/Automatizacion';
import Contacto from '../sections/Contacto';
import Inyeccion from '../sections/Inyeccion';
import Mineria from '../sections/Mineria';
import ProductosDestacados from '../sections/ProductosDestacados';
import Marca from '../sections/Marca';

// --- PAGINA PRINCIPAL ---
export default function PaginaInicio() {
    return (
        <div className="min-h-screen bg-background text-foreground font-sans selection:bg-sielec-light selection:text-white">
            <Navegacion />

            <main>
                <Hero />
                <TrustBadge />
                <Automatizacion />
                <ProductosDestacados />
                <Inyeccion />
                <Mineria />
                <Marca />
                <Contacto />
            </main>

            {/* FOOTER PROFESIONAL Y RESPONSIVE */}
            <footer className="bg-sielec-deepest text-sielec-light py-8 border-t border-slate-800">
                <div className="container mx-auto px-4 md:px-8 max-w-7xl flex flex-col md:flex-row items-center justify-between gap-4 text-sm">

                    {/* Copyright (Izquierda en PC, Centro en Móvil) */}
                    <div className="text-center md:text-left text-slate-400">
                        <p>© 2026 Sielec S.R.L. Todos los derechos reservados.</p>
                    </div>

                    {/* Firma de la Agencia (Derecha en PC, Centro en Móvil) */}
                    <div className="text-center md:text-right text-slate-400">
                        <p>
                            Desarrollado por{' '}
                            <a
                                href="https://treestech.dev"
                                className="text-blue-500 font-bold hover:text-blue-400 transition-colors duration-300"
                            >
                                TreesTech.
                            </a>
                        </p>
                    </div>

                </div>
            </footer>
        </div>
    );
}