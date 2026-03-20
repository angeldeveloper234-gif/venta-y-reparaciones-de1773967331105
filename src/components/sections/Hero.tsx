import { motion } from "framer-motion";
import { ArrowRight, MapPin, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { config } from "@/config";

interface HeroProps {
    dynamic_city?: string;
    project_counter?: number;
    hook_headline?: string;
}

export function Hero({ dynamic_city, project_counter, hook_headline }: HeroProps) {
    const { dynamicContent, branding } = config;
    const { specialization, city: configCity, localAnchor, stats } = dynamicContent;

    const displayCity = dynamic_city || configCity;
    const displayProjects = project_counter || stats.projectsDone;
    const displayHeadline = hook_headline || specialization.pain;

    return (
        <section className="relative min-h-screen flex items-center pt-24 overflow-hidden bg-[#0a0a0b]">
            {/* Background Image with Electric Blue Overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2000&auto=format&fit=crop"
                    alt="Taller Técnico"
                    className="w-full h-full object-cover opacity-20 grayscale"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0b] via-[#0a0a0b]/90 to-primary/10" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0b] via-transparent to-transparent" />
                <div className="texture-overlay" />
            </div>

            {/* Electric Blue accent glow */}
            <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/10 blur-[120px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                >
                    {/* Trade Badge */}
                    <div className="flex items-center gap-4 mb-8 overflow-hidden">
                        <div className="h-[2px] w-8 bg-primary"></div>
                        <p className="text-primary font-display text-sm tracking-[0.2em] uppercase font-bold active-badge whitespace-nowrap">
                            {branding.slogan}
                        </p>
                    </div>

                    {/* Main Headline */}
                    <div className="font-display leading-none mb-10">
                        <h1 className="flex flex-col gap-2">
                            <span className="block text-zinc-400 text-xl md:text-2xl tracking-[0.15em] uppercase mb-2 font-sans font-light">
                                Servicio Técnico Especializado en {displayCity}
                            </span>
                            <span className="block text-white text-[56px] md:text-[100px] tracking-tighter uppercase leading-[0.9]">
                                {displayHeadline}
                            </span>
                            <span className="block text-primary text-[56px] md:text-[100px] tracking-tighter uppercase leading-[0.9] md:ml-12">
                                Solución Inmediata
                            </span>
                        </h1>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, delay: 0.3 }}
                    className="max-w-xl mb-12"
                >
                    <p className="text-lg md:text-xl text-zinc-400 font-sans font-light leading-relaxed border-l-4 border-primary pl-6">
                        Recupera la funcionalidad de tu hogar. Reparación experta de <span className="text-white font-medium">{specialization.title}</span> en <span className="text-white font-medium">{displayCity}</span>.
                    </p>

                    <div className="mt-6 flex items-center gap-3 text-zinc-500 font-sans text-sm">
                        <MapPin size={14} className="text-primary flex-shrink-0" />
                        <span>{localAnchor}, {displayCity}</span>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="flex flex-col sm:flex-row gap-6 items-start sm:items-center"
                >
                    <div className="flex flex-col gap-3">
                        <Button
                            size="lg"
                            className="bg-primary text-white hover:bg-primary/90 rounded-none px-10 py-7 text-sm tracking-widest uppercase font-bold shadow-[0_0_30px_-5px_rgba(37,99,235,0.3)] group transition-all duration-500"
                            onClick={() => window.location.href = '#contact'}
                        >
                            Cotizar Reparación
                            <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-2 transition-transform" />
                        </Button>

                        <div className="flex items-center gap-2 text-[10px] text-primary uppercase tracking-widest font-bold ml-1">
                            <ShieldCheck size={12} />
                            <span>Garantía escrita en servicios</span>
                        </div>
                    </div>
                </motion.div>

                {/* Stats Row */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="mt-20 flex flex-wrap gap-10"
                >
                    {[
                        { val: `${displayProjects}+`, label: "Equipos Reparados" },
                        { val: `${stats.experienceYears}`, label: "Años de Servicio" },
                        { val: `${stats.happyClients}+`, label: "Clientes Locales" },
                    ].map((s, i) => (
                        <div key={i} className="flex items-center gap-4">
                            <span className="text-4xl md:text-5xl font-display text-white tracking-tight">{s.val}</span>
                            <span className="text-xs text-zinc-500 uppercase tracking-widest font-bold max-w-[80px] leading-tight">{s.label}</span>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}