import React from 'react';
import IndustriaInteligente from '../sections/IndustriaInteligente';
import Contacto from '../sections/Contacto';

export default function PaginaIndustria() {
    return (
        <div className="min-h-screen bg-background text-foreground font-sans">
            <main>
                <IndustriaInteligente />
                <Contacto />
            </main>
        </div>
    );
}
