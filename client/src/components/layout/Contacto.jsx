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
                                    <svg
                                        viewBox="0 0 24 24"
                                        className="text-green-600 w-6 h-6 fill-current"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="font-bold text-sielec-dark text-lg">WhatsApp de Urgencias</p>
                                    <a
                                        href={`https://wa.me/5492646622166?text=${encodeURIComponent(`Hola! Quisiera saber si tienen stock FESTO. `)}`}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="text-green-600 font-semibold hover:underline"
                                        aria-label="WhatsApp"
                                    >
                                        (264) 6622166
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
                                    {/* Reemplazamos el <p> por un <a> con href="mailto:..." */}
                                    <a
                                        href="mailto:sielec@sielec.com.ar"
                                        className="text-sielec-text hover:text-sielec-blue transition-colors duration-200"
                                    >
                                        sielec@sielec.com.ar
                                    </a>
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