import { motion } from "framer-motion";
import { config } from "@/config";
import { Stats, Testimonials, CTA } from "@/components/sections";
import { SEO } from "@/components/ui/SEO";

export function About() {
    const { branding, dynamicContent } = config;
    const { specialization } = dynamicContent;

    return (
        <main className="pt-24 min-h-screen bg-[#0a0a0b]">
            <SEO 
                title="Quiénes Somos" 
                description={`Conoce más sobre ${branding.name}, especialistas en ${branding.trade}.`}
                keywords={`${branding.name}, acerca de, experiencia, calidad`}
            />

            {/* Hero Section */}
            <section className="py-20 px-6">
                <div className="container mx-auto max-w-4xl text-center">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-white/40 text-xs tracking-[0.3em] uppercase block mb-6 px-4 py-1 border border-white/10 w-fit mx-auto"
                    >
                        Nuestra Historia
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-6xl font-display font-bold text-white mb-8 tracking-wider"
                    >
                        {branding.name}
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-zinc-400 font-sans leading-relaxed text-balance"
                    >
                        {specialization.ego} — {specialization.hook}
                    </motion.p>
                </div>
            </section>

            {/* Details Section */}
            <section className="py-20 px-6 border-t border-white/5">
                <div className="container mx-auto max-w-6xl">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="aspect-square bg-white/5 border border-white/10 relative overflow-hidden"
                        >
                            <img 
                                src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=800&auto=format&fit=crop" 
                                alt="Sobre nosotros"
                                className="w-full h-full object-cover opacity-50 grayscale hover:grayscale-0 transition-all duration-700"
                            />
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="space-y-8"
                        >
                            <h2 className="text-3xl font-display font-bold text-white tracking-widest uppercase">
                                Compromiso con la excelencia
                            </h2>
                            <p className="text-zinc-400 font-sans leading-relaxed">
                                En {branding.name}, entendemos que tus electrodomésticos y dispositivos electrónicos son fundamentales para tu día a día. Por eso, nos dedicamos a ofrecer soluciones rápidas, profesionales y con garantía absoluta.
                            </p>
                            <p className="text-zinc-400 font-sans leading-relaxed">
                                Contamos con años de experiencia en el mercado de {branding.trade}, trabajando con las mejores marcas y utilizando siempre refacciones originales para asegurar la durabilidad de nuestras reparaciones.
                            </p>
                            <ul className="space-y-4">
                                {["Técnicos certificados", "Atención a domicilio", "Garantía por escrito", "Precios transparentes"].map((item, index) => (
                                    <li key={index} className="flex items-center gap-3 text-white/70 font-sans text-sm tracking-widest uppercase">
                                        <div className="w-1.5 h-1.5 bg-[#E07B2A]" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    </div>
                </div>
            </section>

            <Stats />
            <Testimonials />
            <CTA />
        </main>
    );
}
