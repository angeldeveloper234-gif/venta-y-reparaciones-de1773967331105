import { Hero } from "@/components/sections/Hero";
import { Products } from "@/components/sections/Products";
import { RoadmapBlock } from "@/components/RoadmapBlock";
import { Features } from "@/components/sections/Features";
import { Testimonials } from "@/components/sections/Testimonials";
import { CTA } from "@/components/sections/CTA";
import { Contact } from "@/components/sections/Contact";
import { CustomCursor } from "@/components/features/CustomCursor";
import { SEO } from "@/components/ui/SEO";
import { config } from "@/config";

export function Home() {
    const { branding, features } = config;

    return (
        <main className="relative selection:bg-[#2563EB] selection:text-white">
            <SEO 
                description={`Servicio Técnico ${branding.name}. Especialistas en ${branding.trade}.`}
                keywords={`${branding.name}, reparación, línea blanca, mexicali`}
            />
            <Hero 
                dynamic_city="Mexicali"
                pain_point_headline="¿Tu Equipo Falló?"
            />
            <Features />
            <RoadmapBlock />
            {features.showProducts && <Products />}
            {features.showTestimonials && <Testimonials />}
            <CTA />
            <Contact />
            <CustomCursor />
        </main>
    );
}
