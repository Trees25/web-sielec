import React from 'react';
import Automatizacion from '../sections/Automatizacion';
import ProductosDestacados from '../sections/ProductosDestacados';
import Contacto from '../sections/Contacto';

export default function PaginaAutomatizacion() {
    return (
        <div className="min-h-screen bg-background text-foreground font-sans">
            <main>
                <Automatizacion />
                <ProductosDestacados />
                <Contacto />
            </main>
        </div>
    );
}
