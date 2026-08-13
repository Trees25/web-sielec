import React from 'react';
import { Phone, Mail, MapPin, MessageSquare, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Contacto() {
    return (
        <section id="contacto" className="py-24 bg-secondary">
            <div className="container mx-auto px-4 md:px-8 max-w-7xl">

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                    {/* Info de contacto */}
                    <div>
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="text-3xl md:text-4xl font-extrabold text-sielec-dark mb-4 tracking-tight"
                        >
                            ¿Listo para optimizar tu planta?
                        </motion.h2>

                        <p className="text-lg text-sielec-text mb-10">
                            Comunicate con nuestros ingenieros. Tenemos stock local y capacidad para resolver urgencias industriales.
                        </p>

                        <div className="space-y-6">
                            {/* WhatsApp */}
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center shrink-0">
                                    <MessageSquare className="text-green-600 w-6 h-6" />
                                </div>
                                <div>
                                    <p className="font-bold text-sielec-dark text-lg">WhatsApp de Urgencias</p>
                                    <a
                                        href={`https://wa.me/5492646622166?text=${encodeURIComponent(`Hola! Quisiera saber si tienen stock FESTO. `)}`}
                                        target="_blank"
                                        rel="noreferrer"
                                        className=" text-green-600 font-semibold hover:underline"
                                        aria-label="WhatsApp"
                                    >
                                        (0264) 429-5000
                                    </a>
                                    <p className="text-sm text-muted-foreground">Respuesta inmediata para stock FESTO.</p>
                                </div>
                            </div>

                            {/* Teléfono */}
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center shrink-0">
                                    <Phone className="text-sielec-blue w-6 h-6" />
                                </div>
                                <div>
                                    <p className="font-bold text-sielec-dark text-lg">Teléfonos Fijos</p>
                                    <p className="text-sielec-text">+54 264 421 8741 / 427 5872</p>
                                </div>
                            </div>

                            {/* Email */}
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center shrink-0">
                                    <Mail className="text-sielec-text w-6 h-6" />
                                </div>
                                <div>
                                    <p className="font-bold text-sielec-dark text-lg">Correo Electrónico</p>
                                    <p className="text-sielec-text">sielec@sielec.com.ar</p>
                                </div>
                            </div>

                            {/* Ubicación */}
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center shrink-0">
                                    <MapPin className="text-sielec-text w-6 h-6" />
                                </div>
                                <div>
                                    <p className="font-bold text-sielec-dark text-lg">Ubicación</p>
                                    <p className="text-sielec-text">Patricias Sanjuaninas 1366 Sur<br />San Juan, Argentina</p>
                                </div>
                            </div>

                            {/* Horarios */}
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center shrink-0">
                                    <Clock className="text-sielec-blue w-6 h-6" />
                                </div>
                                <div>
                                    <p className="font-bold text-sielec-dark text-lg">Horarios de Atención</p>
                                    <p className="text-sielec-text">Lunes a Viernes</p>
                                    <p className="text-sielec-text">8:00 a 13:00 hs. y 14:00 a 18:00 hs.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Formulario */}
                    <div className="bg-white p-8 md:p-10 rounded-3xl border border-border shadow-xl">
                        <h3 className="text-2xl font-bold text-sielec-dark mb-6">Dejanos tu consulta</h3>
                        <form className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-sm font-semibold text-sielec-dark">Nombre Completo</label>
                                    <input type="text"
                                        className="w-full px-4 py-3 rounded-lg border border-border focus:ring-2 focus:ring-sielec-blue focus:border-transparent outline-none transition-all"
                                        placeholder="Ej. Juan Pérez" />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-sm font-semibold text-sielec-dark">Empresa</label>
                                    <input type="text"
                                        className="w-full px-4 py-3 rounded-lg border border-border focus:ring-2 focus:ring-sielec-blue focus:border-transparent outline-none transition-all"
                                        placeholder="Ej. Industrias ABC" />
                                </div>
                            </div>

                            <div className="space-y-1">
                                <label className="text-sm font-semibold text-sielec-dark">Teléfono / Celular</label>
                                <input type="tel"
                                    className="w-full px-4 py-3 rounded-lg border border-border focus:ring-2 focus:ring-sielec-blue focus:border-transparent outline-none transition-all"
                                    placeholder="Tu número de contacto" />
                            </div>

                            <div className="space-y-1">
                                <label className="text-sm font-semibold text-sielec-dark">¿En qué podemos ayudarte?</label>
                                <textarea rows="4"
                                    className="w-full px-4 py-3 rounded-lg border border-border focus:ring-2 focus:ring-sielec-blue focus:border-transparent outline-none transition-all resize-none"
                                    placeholder="Stock de válvulas, armado de tableros, inyección...">
                                </textarea>
                            </div>

                            <button type="submit"
                                className="w-full py-4 bg-sielec-blue hover:bg-sielec-dark text-white rounded-lg font-bold text-lg transition-all shadow-md mt-4">
                                Enviar Consulta
                            </button>
                        </form>
                    </div>

                </div>
            </div>
        </section>
    );
}