"use client";

import { Section } from "@/components/ui/Section";
import { Zap, Shield, Wind, Trophy } from "lucide-react";
import { motion } from "framer-motion";

const features = [
    {
        icon: Zap,
        title: "Electric Powertrain",
        description: "Instant torque and zero emissions from our advanced dual-motor system.",
    },
    {
        icon: Wind,
        title: "Active Aerodynamics",
        description: "Adapts to your speed for optimal downforce and minimal drag.",
    },
    {
        icon: Shield,
        title: "Carbon Architecture",
        description: "Ultra-lightweight monocoque chassis for superior safety and agility.",
    },
    {
        icon: Trophy,
        title: "Track Heritage",
        description: "Born from decades of racing dominance, tuned for the road.",
    },
];

export function Features() {
    return (
        <Section id="technology" title="Engineering Mastery" subtitle="Every detail designed for performance." className="bg-neutral-950 relative border-t border-white/5">
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5 pointer-events-none" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {features.map((feature, index) => (
                    <motion.div
                        key={feature.title}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="p-6 rounded-2xl glass border border-white/5 hover:bg-white/5 transition-colors group"
                    >
                        <feature.icon className="w-10 h-10 text-accent mb-4 group-hover:scale-110 transition-transform" />
                        <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                        <p className="text-muted-foreground">{feature.description}</p>
                    </motion.div>
                ))}
            </div>
        </Section>
    );
}
