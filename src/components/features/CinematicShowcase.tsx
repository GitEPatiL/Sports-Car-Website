"use client";

import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const cinematicCars = [
    {
        image: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=2940&auto=format&fit=crop",
        title: "Precision",
    },
    {
        image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=2940&auto=format&fit=crop",
        title: "Power",
    },
    {
        image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?q=80&w=2940&auto=format&fit=crop",
        title: "Passion",
    },
];

export function CinematicShowcase() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    return (
        <section ref={containerRef} className="h-[300vh] relative">
            <div className="sticky top-0 h-screen overflow-hidden bg-black">
                {cinematicCars.map((item, index) => {
                    // eslint-disable-next-line react-hooks/rules-of-hooks
                    const opacity = useTransform(
                        scrollYProgress,
                        [index * 0.3, index * 0.3 + 0.15, index * 0.3 + 0.3],
                        [index === 0 ? 1 : 0, 1, index === cinematicCars.length - 1 ? 1 : 0]
                    );

                    // eslint-disable-next-line react-hooks/rules-of-hooks
                    const scale = useTransform(
                        scrollYProgress,
                        [index * 0.3, index * 0.3 + 0.3],
                        [1.2, 1]
                    );

                    return (
                        <motion.div
                            key={index}
                            style={{ opacity, scale }}
                            className="absolute inset-0 w-full h-full"
                        >
                            <div className="absolute inset-0 bg-black/40 z-10" />
                            <Image
                                src={item.image}
                                alt={item.title}
                                fill
                                className="object-cover"
                                priority={index === 0}
                            />
                            <div className="absolute inset-0 z-20 flex items-center justify-center">
                                <motion.h2
                                    initial={{ opacity: 0, y: 50 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3 }}
                                    className="text-7xl md:text-9xl font-black uppercase tracking-tighter text-white mix-blend-overlay"
                                >
                                    {item.title}
                                </motion.h2>
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </section>
    );
}
