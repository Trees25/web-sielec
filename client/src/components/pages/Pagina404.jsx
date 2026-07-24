import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, ArrowLeft } from 'lucide-react';

export default function Pagina404() {
    return (
        <div className="min-h-screen bg-secondary flex items-center justify-center px-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-center max-w-lg"
            >
                <p className="text-8xl font-black text-sielec-blue mb-4">404</p>
                <h1 className="text-3xl font-extrabold text-sielec-dark mb-4">
                    Página no encontrada
                </h1>
                <p className="text-sielec-text text-lg mb-10">
                    La página que estás buscando no existe o fue movida.
                </p>
                <Link
                    to="/"
                    className="inline-flex items-center gap-2 px-8 py-4 bg-sielec-blue hover:bg-sielec-dark text-white rounded-lg font-bold transition-all shadow-md"
                >
                    <Home size={20} />
                    Volver al Inicio
                </Link>
            </motion.div>
        </div>
    );
}
