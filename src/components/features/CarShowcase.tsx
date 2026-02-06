"use client";

import { CarCard, CarProps } from "@/components/features/CarCard";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

// Expanded Dataset
const displayCars: (CarProps & { brand: string })[] = [
    {
        id: "1",
        brand: "Veloche",
        name: "Veloche X",
        tagline: "The Future of Speed",
        price: "$2,500,000",
        image: "https://images.unsplash.com/photo-1614200187524-dc41142f9fa0?q=80&w=2826&auto=format&fit=crop",
        acceleration: "1.9s",
        topSpeed: "260 mph",
        power: "1900 hp",
    },
    {
        id: "2",
        brand: "Spectre",
        name: "Spectre GT",
        tagline: "Pure Grand Touring",
        price: "$345,000",
        image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?q=80&w=2899&auto=format&fit=crop",
        acceleration: "2.8s",
        topSpeed: "215 mph",
        power: "850 hp",
    },
    {
        id: "3",
        brand: "Apex",
        name: "Apex R",
        tagline: "Track Focused Weapon",
        price: "$890,000",
        image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?q=80&w=2748&auto=format&fit=crop",
        acceleration: "2.4s",
        topSpeed: "230 mph",
        power: "1100 hp",
    },
    {
        id: "4",
        brand: "Veloche",
        name: "Veloche S",
        tagline: "Everyday Supercar",
        price: "$180,000",
        image: "https://images.unsplash.com/photo-1503376763036-066120622c74?q=80&w=2940&auto=format&fit=crop",
        acceleration: "3.2s",
        topSpeed: "195 mph",
        power: "650 hp",
    },
    {
        id: "5",
        brand: "Spectre",
        name: "Spectre Spider",
        tagline: "Open Top Emotion",
        price: "$365,000",
        image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=2940&auto=format&fit=crop",
        acceleration: "2.9s",
        topSpeed: "212 mph",
        power: "850 hp",
    },
    {
        id: "6",
        brand: "Apex",
        name: "Apex GT3",
        tagline: "Homologation Special",
        price: "$450,000",
        image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2898&auto=format&fit=crop",
        acceleration: "2.9s",
        topSpeed: "198 mph",
        power: "520 hp",
    },
];

const brands = ["All", ...Array.from(new Set(displayCars.map(car => car.brand)))];

export function CarShowcase() {
    const [selectedBrand, setSelectedBrand] = useState("All");

    const filteredCars = selectedBrand === "All"
        ? displayCars
        : displayCars.filter(car => car.brand === selectedBrand);

    return (
        <Section title="The Collection" subtitle="Choose your instrument of speed." id="models" className="bg-gradient-to-b from-black to-neutral-900">
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
                {/* Sidebar Filters */}
                <div className="w-full lg:w-64 flex-shrink-0">
                    <div className="sticky top-24 space-y-6">
                        <div className="hidden lg:block">
                            <h3 className="text-xl font-bold mb-4 text-white">Marque</h3>
                            <div className="space-y-2">
                                {brands.map((brand) => (
                                    <button
                                        key={brand}
                                        onClick={() => setSelectedBrand(brand)}
                                        className={cn(
                                            "block w-full text-left px-4 py-3 rounded-lg transition-all duration-300",
                                            selectedBrand === brand
                                                ? "bg-accent/10 text-accent border-l-2 border-accent"
                                                : "text-muted-foreground hover:bg-white/5 hover:text-white"
                                        )}
                                    >
                                        {brand}
                                        {brand !== "All" && (
                                            <span className="float-right text-xs opacity-50">
                                                {displayCars.filter(c => c.brand === brand).length}
                                            </span>
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Mobile Filter */}
                        <div className="lg:hidden flex gap-2 overflow-x-auto pb-4 scrollbar-hide">
                            {brands.map((brand) => (
                                <Button
                                    key={brand}
                                    variant={selectedBrand === brand ? "accent" : "outline"}
                                    size="sm"
                                    onClick={() => setSelectedBrand(brand)}
                                    className="whitespace-nowrap"
                                >
                                    {brand}
                                </Button>
                            ))}
                        </div>

                        {/* Additional Info Box */}
                        <div className="p-6 rounded-xl glass-dark border border-white/5 mt-8 hidden lg:block">
                            <h4 className="font-semibold text-white mb-2">Configure Your Own</h4>
                            <p className="text-sm text-muted-foreground mb-4">
                                Create a vehicle that is uniquely yours with our bespoke customization program.
                            </p>
                            <Button variant="outline" fullWidth>Start Customizing</Button>
                        </div>
                    </div>
                </div>

                {/* Grid */}
                <div className="flex-1">
                    <motion.div
                        layout
                        className="grid grid-cols-1 md:grid-cols-2 gap-8"
                    >
                        <AnimatePresence mode="popLayout">
                            {filteredCars.map((car) => (
                                <motion.div
                                    key={car.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <CarCard car={car} />
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>

                    {filteredCars.length === 0 && (
                        <div className="text-center py-20 text-muted-foreground">
                            No models found for this category.
                        </div>
                    )}
                </div>
            </div>
        </Section>
    );
}
