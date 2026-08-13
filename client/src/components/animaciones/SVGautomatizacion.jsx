import React from 'react';
import { motion } from 'framer-motion';

export default function SVGAutomatizacion() {
    return (
        <div className="w-full h-full flex items-center justify-center relative">
            <svg viewBox="0 0 600 600" className="w-full max-w-lg drop-shadow-2xl">
                <defs>
                    <linearGradient id="blueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#60a5fa" />
                        <stop offset="100%" stopColor="#2563eb" />
                    </linearGradient>
                    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur stdDeviation="8" result="blur" />
                        <feComposite in="SourceGraphic" in2="blur" operator="over" />
                    </filter>
                </defs>

                {/* --- FONDOS: Anillos rotatorios estilo Radar / SCADA --- */}
                <motion.circle
                    cx="300" cy="300" r="220"
                    fill="none" stroke="#ffffff15" strokeWidth="2" strokeDasharray="10 20"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                    style={{ transformOrigin: "300px 300px" }}
                />
                <motion.circle
                    cx="300" cy="300" r="160"
                    fill="none" stroke="#3b82f630" strokeWidth="4" strokeDasharray="40 40"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                    style={{ transformOrigin: "300px 300px" }}
                />

                {/* --- CONEXIONES: Líneas de buses de datos --- */}
                <path d="M 80 300 L 220 300" fill="none" stroke="#ffffff20" strokeWidth="4" />
                <path d="M 520 300 L 380 300" fill="none" stroke="#ffffff20" strokeWidth="4" />
                <path d="M 300 80 L 300 220" fill="none" stroke="#ffffff20" strokeWidth="4" />
                <path d="M 144 456 L 243 357" fill="none" stroke="#ffffff20" strokeWidth="4" />
                <path d="M 456 456 L 357 357" fill="none" stroke="#ffffff20" strokeWidth="4" />

                {/* --- DATOS FLUYENDO: Pulsos eléctricos en las líneas --- */}
                <motion.circle cx="80" cy="300" r="6" fill="#4ade80" filter="url(#glow)"
                    animate={{ cx: [80, 220], opacity: [0, 1, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                />
                <motion.circle cx="520" cy="300" r="6" fill="#3b82f6" filter="url(#glow)"
                    animate={{ cx: [520, 380], opacity: [0, 1, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear", delay: 1 }}
                />
                <motion.circle cx="300" cy="80" r="6" fill="#4ade80" filter="url(#glow)"
                    animate={{ cy: [80, 220], opacity: [0, 1, 0] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: "linear", delay: 0.5 }}
                />
                <motion.circle cx="144" cy="456" r="6" fill="#3b82f6" filter="url(#glow)"
                    animate={{ cx: [144, 243], cy: [456, 357], opacity: [0, 1, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear", delay: 0.2 }}
                />

                {/* --- NODO CENTRAL: CPU / PLC --- */}
                <motion.rect
                    x="230" y="230" width="140" height="140" rx="24"
                    fill="#0f172a" stroke="url(#blueGrad)" strokeWidth="6"
                />
                {/* Núcleo latiendo */}
                <motion.rect
                    x="260" y="260" width="80" height="80" rx="16"
                    fill="url(#blueGrad)" filter="url(#glow)"
                    animate={{ opacity: [0.4, 0.8, 0.4] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                />
                <rect x="285" y="285" width="30" height="30" rx="6" fill="#ffffff" />
                <motion.circle cx="300" cy="300" r="4" fill="#0f172a"
                    animate={{ scale: [1, 1.5, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                />

                {/* --- NODOS PERIFÉRICOS --- */}

                {/* 1. Nodo Superior: Sensor emitiendo señal */}
                <circle cx="300" cy="80" r="25" fill="#1e293b" stroke="#3b82f6" strokeWidth="4" />
                <motion.circle cx="300" cy="80" r="10" fill="#3b82f6" filter="url(#glow)"
                    animate={{ scale: [1, 2.5], opacity: [1, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                />

                {/* 2. Nodo Izquierdo: Motor / Engranaje rotando */}
                <g style={{ transformOrigin: "80px 300px" }}>
                    <circle cx="80" cy="300" r="25" fill="#1e293b" stroke="#ffffff80" strokeWidth="4" />
                    <motion.g animate={{ rotate: 360 }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }} style={{ transformOrigin: "80px 300px" }}>
                        <path d="M 80 280 L 80 320 M 60 300 L 100 300 M 66 286 L 94 314 M 66 314 L 94 286" stroke="#ffffff" strokeWidth="4" />
                    </motion.g>
                </g>

                {/* 3. Nodo Derecho: Servidor de Datos */}
                <circle cx="520" cy="300" r="25" fill="#1e293b" stroke="#ffffff80" strokeWidth="4" />
                <rect x="506" y="290" width="28" height="5" rx="2" fill="#ffffff" />
                <rect x="506" y="298" width="28" height="5" rx="2" fill="#ffffff" />
                <rect x="506" y="306" width="28" height="5" rx="2" fill="#ffffff" />

                {/* 4. Nodo Inferior Izquierdo: Válvula abriendo y cerrando */}
                <circle cx="144" cy="456" r="25" fill="#1e293b" stroke="#ffffff80" strokeWidth="4" />
                <motion.line x1="130" y1="456" x2="158" y2="456" stroke="#4ade80" strokeWidth="6" strokeLinecap="round"
                    animate={{ rotate: [0, 90, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "circInOut" }}
                    style={{ transformOrigin: "144px 456px" }}
                />

                {/* 5. Nodo Inferior Derecho: Medidor / Dashboard (Aguja moviéndose) */}
                <circle cx="456" cy="456" r="25" fill="#1e293b" stroke="#ffffff80" strokeWidth="4" />
                <path d="M 440 456 A 16 16 0 0 1 472 456" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
                <motion.line x1="456" y1="456" x2="446" y2="444" stroke="#ef4444" strokeWidth="4" strokeLinecap="round"
                    animate={{ rotate: [0, 50, -10, 30, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    style={{ transformOrigin: "456px 456px" }}
                />
            </svg>
        </div>
    );
}