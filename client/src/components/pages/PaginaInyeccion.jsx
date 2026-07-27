import React from 'react';
import Inyeccion from '../sections/Inyeccion';
import Contacto from '../sections/Contacto';

export default function PaginaInyeccion() {
    return (
        <div className="min-h-screen bg-background text-foreground font-sans">
            <main>
                <Inyeccion />
                <Contacto />
            </main>
        </div>
    );
}