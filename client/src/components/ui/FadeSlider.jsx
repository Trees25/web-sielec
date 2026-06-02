import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Recibe un array de strings con las rutas de las imágenes (ej: desde public/)
export default function FadeSlider({ imagenes, intervalo = 4000 }) {
    const [indiceActual, setIndiceActual] = useState(0);

    useEffect(() => {
        // Si hay una sola imagen, no hacemos nada
        if (imagenes.length <= 1) return;

        // Configuramos el temporizador para cambiar la imagen
        const timer = setInterval(() => {
            setIndiceActual((prevIndice) =>
                prevIndice === imagenes.length - 1 ? 0 : prevIndice + 1
            );
        }, intervalo);

        // Limpiamos el temporizador si el componente se desmonta
        return () => clearInterval(timer);
    }, [imagenes, intervalo]);

    return (
        <div className="relative w-full h-full overflow-hidden rounded-2xl shadow-2xl border border-slate-200 bg-slate-900">

            {/* AnimatePresence permite animar componentes cuando se montan/desmontan de React */}
            <AnimatePresence mode="wait">
                <motion.img
                    // La key es crucial: le dice a Framer Motion que es una imagen nueva
                    key={indiceActual}
                    src={imagenes[indiceActual]}
                    alt={`Imagen ${indiceActual + 1}`}
                    className="absolute inset-0 w-full h-full object-cover"
                    // --- LA MAGIA DEL FADE ---
                    initial={{ opacity: 0, scale: 1.05 }} // Entra invisible y un poquito más grande
                    animate={{ opacity: 1, scale: 1 }}    // Se vuelve visible y vuelve a su tamaño
                    exit={{ opacity: 0 }}                 // Se desvanece al salir
                    transition={{ duration: 1.2, ease: "easeInOut" }} // Duración del crossfade
                />
            </AnimatePresence>

            {/* Opcional: Capa de oscurecimiento (Overlay) para que el texto encima se lea bien */}
            <div className="absolute inset-0 bg-slate-900/20 z-10 pointer-events-none"></div>
        </div>
    );
}