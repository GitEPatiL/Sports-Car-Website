"use client";

import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import Image from "next/image";

const technologies = [
    {
        title: "Aerospace Grade Composites",
        description: "Our chassis utilizes the same carbon fiber reinforced polymers found in next-generation fighter jets, delivering stiffness without the weight.",
        image: "https://images.unsplash.com/photo-1550985543-f4775d20adc4?q=80&w=2938&auto=format&fit=crop",
        align: "left",
    },
    {
        title: "Solid State Energy",
        description: "Next-gen battery technology provides 50% more energy density than traditional lithium-ion cells, enabling record-breaking range and charging speeds.",
        image: "https://images.unsplash.com/photo-1620891549027-942fdc95d3f5?q=80&w=2787&auto=format&fit=crop",
        align: "right",
    },
];

export function Innovation() {
    return (
        <Section id="innovation" title="Future Tech" subtitle="Innovations that drive us forward." className="bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/10 via-black to-black">
            <div className="flex flex-col gap-24 md:gap-32">
                {technologies.map((tech, index) => (
                    <div
                        key={index}
                        className={cn(
                            "flex flex-col gap-8 md:gap-16 items-center",
                            tech.align === "left" ? "md:flex-row" : "md:flex-row-reverse"
                        )}
                    >
                        {/* Image Side */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="w-full md:w-1/2 aspect-video relative rounded-2xl overflow-hidden glass mix-blend-screen"
                        >
                            {/* Use mix-blend to make it integrate better with dark mode */}
                            <div className="absolute inset-0 bg-blue-500/10 z-10 mix-blend-overlay" />
                            <Image
                                src={tech.image}
                                alt={tech.title}
                                fill
                                className="object-cover"
                            />
                        </motion.div>

                        {/* Text Side */}
                        <motion.div
                            initial={{ opacity: 0, x: tech.align === "left" ? 50 : -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="w-full md:w-1/2"
                        >
                            <h3 className="text-3xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                                {tech.title}
                            </h3>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                {tech.description}
                            </p>
                            <Button variant="outline" className="mt-8">Learn More</Button>
                        </motion.div>
                    </div>
                ))}
            </div>
        </Section>
    );
}

// Need to import Button specifically since it's used
import { Button } from "@/components/ui/Button";
