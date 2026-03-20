import { motion } from 'framer-motion';
import { config } from '@/config';

export function RoadmapBlock() {
    const { roadmap } = config.dynamicContent;

    return (
        <section className="py-24 bg-[#0a0a0b] border-t border-white/5">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {roadmap.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="relative p-8 border-l border-[#2563EB]/20 hover:border-[#2563EB] transition-colors bg-white/[0.02]"
                        >
                            <span className="text-4xl font-display text-[#2563EB] opacity-50 mb-4 block">
                                {item.step}
                            </span>
                            <h3 className="text-xl font-display text-white mb-3 uppercase tracking-wider">
                                {item.title}
                            </h3>
                            <p className="text-zinc-400 font-sans text-sm leading-relaxed">
                                {item.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
