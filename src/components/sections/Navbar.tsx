import { motion } from "framer-motion";
import { Menu, X, Wrench } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { config } from "@/config";

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();
    const { branding } = config;

    const links = [
        { href: "/", label: "INICIO" },
        { href: "/services", label: "SERVICIOS" },
        { href: "/about", label: "NOSOTROS" },
        { href: "/contact", label: "CONTACTO" },
    ];

    return (
        <nav className="fixed top-0 left-0 right-0 z-40 bg-[#0a0a0b]/90 backdrop-blur-md border-b border-white/5">
            <div className="container mx-auto px-6 h-20 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-primary flex items-center justify-center">
                        <Wrench size={18} className="text-white" />
                    </div>
                    <span className="text-xl font-display font-bold tracking-widest text-white uppercase">
                        {branding.logo}
                    </span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-10">
                    {links.map((link) => (
                        <Link
                            key={link.href}
                            to={link.href}
                            className={`text-xs font-sans tracking-[0.2em] transition-colors uppercase font-bold ${
                                location.pathname === link.href ? 'text-primary' : 'text-zinc-400 hover:text-primary'
                            }`}
                        >
                            {link.label}
                        </Link>
                    ))}
                    <Link to="/contact">
                        <Button
                            variant="outline"
                            className="border-primary text-primary hover:bg-primary hover:text-white rounded-none px-8 tracking-widest text-xs"
                        >
                            COTIZAR AHORA
                        </Button>
                    </Link>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden text-white"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="md:hidden bg-[#0a0a0b] border-b border-white/10"
                >
                    <div className="flex flex-col p-6 gap-6">
                        {links.map((link) => (
                            <Link
                                key={link.href}
                                to={link.href}
                                className={`text-sm font-sans tracking-widest uppercase font-bold ${
                                    location.pathname === link.href ? 'text-primary' : 'text-zinc-400 hover:text-primary'
                                }`}
                                onClick={() => setIsOpen(false)}
                            >
                                {link.label}
                            </Link>
                        ))}
                        <Link to="/contact" onClick={() => setIsOpen(false)}>
                            <Button
                                variant="default"
                                className="bg-primary text-white rounded-none tracking-widest text-xs w-full"
                            >
                                COTIZAR AHORA
                            </Button>
                        </Link>
                    </div>
                </motion.div>
            )}
        </nav>
    );
}