"use client";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { motion } from "framer-motion";
import Image from "next/image";
import { Check } from "lucide-react";

export function ModelSpotlight() {
    return (
        <Section id="flagship" className="bg-neutral-900/50">
            <Container>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="inline-block px-3 py-1 rounded-full bg-accent/20 text-accent text-sm font-medium mb-6">
                            Flagship Model
                        </div>
                        <h2 className="text-4xl md:text-6xl font-bold uppercase italic tracking-tighter mb-6">
                            Veloche <span className="text-white/50">X</span>
                        </h2>
                        <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                            The Veloche X reimagines what an electric hypercar can be.
                            With a monocoque carbon fiber chassis and our proprietary
                            Tri-Motor drive system, it delivers performance that defies physics.
                        </p>

                        <div className="space-y-4 mb-8">
                            {[
                                "Active Aerodynamic Wing",
                                "Carbon Ceramic Brakes",
                                "AI-Driven Suspension",
                                "Augmented Reality HUD"
                            ].map((item) => (
                                <div key={item} className="flex items-center gap-3">
                                    <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center">
                                        <Check className="w-4 h-4 text-blue-500" />
                                    </div>
                                    <span className="text-lg text-gray-300">{item}</span>
                                </div>
                            ))}
                        </div>

                        <div className="flex gap-4">
                            <Button variant="primary" size="lg">
                                Configure Yours
                            </Button>
                            <Button variant="outline" size="lg">
                                View Technical Specs
                            </Button>
                        </div>
                    </motion.div>

                    {/* Image/Visuals */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative h-[600px] rounded-2xl overflow-hidden glass mix-blend-lighten"
                    >
                        {/* Abstract car shape representation since we don't have a 3D model */}
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/40 via-purple-900/20 to-black z-0" />
                        <Image
                            src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=2940&auto=format&fit=crop"
                            alt="Veloche X Interior"
                            fill
                            className="object-cover opacity-80 hover:scale-105 transition-transform duration-700"
                        />

                        {/* Floating Info Card */}
                        <motion.div
                            initial={{ y: 50, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.4 }}
                            className="absolute bottom-8 right-8 p-6 glass-dark rounded-xl border border-white/10 max-w-xs backdrop-blur-md"
                        >
                            <div className="text-sm text-gray-400 uppercase tracking-widest mb-1">Nürburgring Lap</div>
                            <div className="text-3xl font-bold text-white">6:32.45</div>
                        </motion.div>
                    </motion.div>
                </div>
            </Container>
        </Section>
    );
}
