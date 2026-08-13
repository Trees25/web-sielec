import React from 'react';
import Automatizacion from '../sections/Automatizacion';
import ProductosDestacados from '../sections/ProductosDestacados';
import Contacto from '../layout/Contacto';
import { motion } from 'framer-motion';

export default function PaginaAutomatizacion() {
    return (
        <motion.div
            // Estado inicial antes de montar
            initial={{ opacity: 0, y: 20 }}
            // Estado al entrar a la página
            animate={{ opacity: 1, y: 0 }}
            // Estado al salir de la página
            exit={{ opacity: 0, y: -20 }}
            // Configuración de la duración y suavidad
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="min-h-screen bg-background text-foreground font-sans"
        >
            <main>
                <Automatizacion />
                <ProductosDestacados />
                <Contacto />
            </main>
        </motion.div>
    );
}
