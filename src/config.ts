export interface GalleryItem {
    title: string;
    category: string;
    image: string;
}

export interface ProductItem {
    id: string;
    name: string;
    price: string;
    desc: string;
    image: string;
}

export interface ServiceItem {
    id: string;
    icon: string;
    title: string;
    problem: string;
    agitation: string;
    solve: string;
    price: string;
}

export interface TestimonialItem {
    name: string;
    role: string;
    text: string;
    tags: string[];
}

export interface Config {
    branding: {
        name: string;
        slogan: string;
        logo: string;
        trade: string;
    };
    supabase: {
        url: string;
        anonKey: string;
    };
    analytics: {
        webhookUrl: string;
    };
    bookingUrl: string;
    paymentLink: string;
    googleMapsReviewUrl: string;
    dynamicContent: {
        city: string;
        localAnchor: string;
        stats: {
            projectsDone: number;
            experienceYears: number;
            happyClients: number;
        };
        specialization: {
            title: string;
            pain: string;
            ego: string;
            hook: string;
        };
        roadmap: Array<{
            step: string;
            title: string;
            desc: string;
        }>;
        pricing: {
            basic: string;
            comprehensive: string;
            retainer: string;
        };
    };
    services: ServiceItem[];
    testimonials: TestimonialItem[];
    demoUser: {
        name: string;
        email: string;
        whatsapp: string;
    };
    features: {
        showGallery: boolean;
        showProducts: boolean;
        showTestimonials: boolean;
        showFAQ: boolean;
        showStats: boolean;
    };
    gallery: GalleryItem[];
    products: ProductItem[];
}

export const config: Config = {
    branding: {
        name: "ElectroFix Mexicali",
        slogan: "Especialistas en Línea Blanca",
        logo: "ElectroFix",
        trade: "Reparación y Venta",
    },
    supabase: {
        url: import.meta.env.VITE_SUPABASE_URL || "",
        anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY || "",
    },
    analytics: {
        webhookUrl: import.meta.env.VITE_SPEED_WEBHOOK || "",
    },
    bookingUrl: "#contact",
    paymentLink: "#",
    googleMapsReviewUrl: "#",
    dynamicContent: {
        city: "Mexicali",
        localAnchor: "Hacienda del Bosque",
        stats: {
            projectsDone: 2500,
            experienceYears: 12,
            happyClients: 2200
        },
        specialization: {
            title: "Línea Blanca",
            pain: "¿Tu equipo dejó de funcionar?",
            ego: "Expertos Certificados",
            hook: "Reparación Garantizada"
        },
        roadmap: [
            {
                step: "01",
                title: "Diagnóstico",
                desc: "Evaluación técnica precisa en tu domicilio o en nuestro taller."
            },
            {
                step: "02",
                title: "Estrategia",
                desc: "Presupuesto transparente con refacciones originales y mano de obra."
            },
            {
                step: "03",
                title: "Resolución",
                desc: "Reparación profesional, pruebas de calidad y entrega con garantía."
            }
        ],
        pricing: {
            basic: "Diagnóstico desde $300 MXN",
            comprehensive: "Cotización según falla",
            retainer: "Equipos desde $2,500 MXN"
        }
    },
    services: [
        {
            id: "01",
            icon: "🧺",
            title: "Reparación de Lavadoras",
            problem: "Fugas, ruidos o no inicia ciclo.",
            agitation: "La ropa se acumula y el problema empeora con el tiempo.",
            solve: "Diagnóstico y reparación de todas las marcas.",
            price: "pricing.basic"
        },
        {
            id: "02",
            icon: "🔥",
            title: "Mantenimiento de Secadoras",
            problem: "No calienta o tarda mucho en secar.",
            agitation: "Alto consumo de gas/luz y riesgo de daño a la ropa.",
            solve: "Limpieza profunda y cambio de componentes térmicos.",
            price: "pricing.comprehensive"
        },
        {
            id: "03",
            icon: "♻️",
            title: "Venta de Equipos",
            problem: "¿Buscas equipo confiable a buen precio?",
            agitation: "Los equipos nuevos son costosos y los usados sin garantía son un riesgo.",
            solve: "Venta de lavadoras y secadoras reacondicionadas con garantía.",
            price: "pricing.retainer"
        }
    ],
    testimonials: [
        {
            name: "Roberto Méndez",
            role: "Cliente Particular",
            text: "Excelente servicio, repararon mi lavadora el mismo día que llamé. Muy profesionales.",
            tags: ["Rapidez", "Eficacia"]
        },
        {
            name: "Lucía Torres",
            role: "Ama de Casa",
            text: "Compré una secadora reacondicionada y funciona como nueva. Me ahorré mucho dinero.",
            tags: ["Ahorro", "Calidad"]
        }
    ],
    demoUser: {
        name: "Cliente",
        email: "contacto@electrofix.mx",
        whatsapp: "+526861435826"
    },
    features: {
        showGallery: true,
        showProducts: true,
        showTestimonials: true,
        showFAQ: true,
        showStats: true
    },
    gallery: [
        {
            title: "Mantenimiento Whirlpool",
            category: "Lavadoras",
            image: "https://images.unsplash.com/photo-1626806775351-538af440648e?q=80&w=800&auto=format&fit=crop"
        },
        {
            title: "Reparación Samsung",
            category: "Secadoras",
            image: "https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?q=80&w=800&auto=format&fit=crop"
        }
    ],
    products: [
        {
            id: "p1",
            name: "Lavadora Whirlpool 20kg",
            price: "$4,500",
            desc: "Reacondicionada, transmisión nueva, 6 meses de garantía.",
            image: "https://images.unsplash.com/photo-1626806819282-2c1dc01a5e0c?q=80&w=400&fit=crop"
        },
        {
            id: "p2",
            name: "Secadora Maytag Gas",
            price: "$3,800",
            desc: "Servicio mayor recién hecho, lista para usar.",
            image: "https://images.unsplash.com/photo-1582733732553-bf93d2d0bc3d?q=80&w=400&fit=crop"
        }
    ]
};