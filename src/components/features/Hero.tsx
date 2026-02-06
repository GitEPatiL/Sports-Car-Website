"use client";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { motion } from "framer-motion";
import { useState } from "react";
import { TestDriveModal } from "./TestDriveModal";

export function Hero() {
    const [isTestDriveOpen, setIsTestDriveOpen] = useState(false);

    return (
        <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Cinematic Background (Ken Burns Effect) */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-black/50 z-10" />
                <motion.div
                    initial={{ scale: 1 }}
                    animate={{ scale: 1.1 }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        repeatType: "reverse",
                        ease: "linear"
                    }}
                    className="absolute inset-0 w-full h-full"
                >
                    {/* Using a high-quality night sports car image from Unsplash since generation failed */}
                    <div
                        className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=3200&auto=format&fit=crop')] bg-cover bg-center"
                    />
                </motion.div>
            </div>

            <Container className="relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter uppercase italic mb-6">
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-gray-500">
                            Beyond
                        </span>{" "}
                        <span className="text-accent">Speed</span>
                    </h1>

                    <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto mb-10 font-light tracking-wide">
                        Experience the pinnacle of automotive engineering.
                        Where luxury meets raw power.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Button variant="accent" size="lg" className="min-w-[180px]">
                            Discover Models
                        </Button>
                        <Button
                            variant="outline"
                            size="lg"
                            className="min-w-[180px] backdrop-blur-md"
                            onClick={() => setIsTestDriveOpen(true)}
                        >
                            Book Test Drive
                        </Button>
                    </div>
                </motion.div>
            </Container>

            {/* Test Drive Modal */}
            <TestDriveModal isOpen={isTestDriveOpen} onClose={() => setIsTestDriveOpen(false)} />

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
            >
                <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-2">
                    <div className="w-1 h-2 bg-accent rounded-full" />
                </div>
            </motion.div>
        </div>
    );
}
