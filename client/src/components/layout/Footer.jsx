import React from 'react';

export default function Footer() {
    // FOOTER PROFESIONAL Y RESPONSIVE (Comentario JS normal antes del return)
    return (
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
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-500 font-bold hover:text-blue-400 transition-colors duration-300"
                        >
                            TreesTech.
                        </a>
                    </p>
                </div>

            </div>
        </footer>
    );
}