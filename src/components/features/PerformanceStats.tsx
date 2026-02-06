"use client";

import { Container } from "@/components/ui/Container";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const stats = [
    { value: "1.9s", label: "0-60 MPH", desc: "Acceleration" },
    { value: "260+", label: "MPH", desc: "Top Speed" },
    { value: "1900", label: "HP", desc: "Peak Power" },
    { value: "600", label: "Miles", desc: "Range" },
];

export function PerformanceStats() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

    return (
        <section ref={containerRef} id="performance" className="relative py-32 overflow-hidden bg-black">
            {/* Dynamic Background */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-accent/20 via-black to-black opacity-40" />
                <div className="absolute w-full h-full bg-[url('/grid.svg')] opacity-10" />
            </div>

            <Container className="relative z-10">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="relative p-6 group"
                        >
                            <div className="absolute inset-0 bg-white/5 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <div className="relative">
                                <div className="text-sm font-medium text-accent uppercase tracking-widest mb-2">
                                    {stat.desc}
                                </div>
                                <div className="text-5xl md:text-7xl font-bold text-white tracking-tighter mb-2 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60">
                                    {stat.value}
                                </div>
                                <div className="text-lg text-muted-foreground">{stat.label}</div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </Container>

            {/* Decorative Parallax Text */}
            <motion.div
                style={{ y }}
                className="absolute top-1/2 left-0 w-full text-center pointer-events-none opacity-5 z-0"
            >
                <span className="text-[20vw] font-black uppercase italic leading-none text-white whitespace-nowrap">
                    Pure Power
                </span>
            </motion.div>
        </section>
    );
}
