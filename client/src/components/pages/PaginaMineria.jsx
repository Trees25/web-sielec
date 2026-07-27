import React from 'react';
import Mineria from '../sections/Mineria';
import Contacto from '../sections/Contacto';

export default function PaginaMineria() {
    return (
        <div className="min-h-screen bg-background text-foreground font-sans">
            <main>
                <Mineria />
                <Contacto />
            </main>
        </div>
    );
}
