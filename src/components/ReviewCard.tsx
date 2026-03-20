import { Star } from "lucide-react";

interface ReviewProps {
    name: string;
    role: string;
    text: string;
    tags: string[];
}

export function ReviewCard({ name, role, text, tags }: ReviewProps) {
    return (
        <div className="bg-[#0a0a0b] border border-white/10 p-8 hover:border-[#2563EB]/40 transition-all duration-300">
            <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="fill-[#2563EB] text-[#2563EB]" />
                ))}
            </div>
            <p className="text-zinc-300 font-sans text-sm leading-relaxed mb-6">
                "{text}"
            </p>
            <div className="flex flex-wrap gap-2 mb-6">
                {tags.map((tag, i) => (
                    <span key={i} className="text-[10px] uppercase tracking-wider text-[#2563EB] bg-[#2563EB]/5 px-2 py-1">
                        {tag}
                    </span>
                ))}
            </div>
            <div className="border-t border-white/5 pt-4">
                <p className="text-white font-display uppercase tracking-wider">{name}</p>
                <p className="text-zinc-500 text-xs uppercase">{role}</p>
            </div>
        </div>
    );
}
