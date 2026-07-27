import React from 'react';
import Contacto from '../sections/Contacto';
import EnergiaSolar from '../sections/EnergiaSolar'

export default function PaginaEnergiaSolar() {
    return (
        <div className="min-h-screen bg-background text-foreground font-sans">
            <main>
                <EnergiaSolar />
                <Contacto />
            </main>
        </div>
    );
}
