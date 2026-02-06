"use client";

import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import Image from "next/image";

export interface CarProps {
    id: string;
    name: string;
    tagline: string;
    price: string;
    image: string;
    acceleration: string; // 0-60 Time
    topSpeed: string;
    power: string;
}

export function CarCard({ car }: { car: CarProps }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group relative rounded-xl overflow-hidden glass border border-white/5 bg-gradient-to-b from-white/5 to-transparent"
        >
            {/* Image Container */}
            <div className="aspect-[4/3] relative overflow-hidden">
                <Image
                    src={car.image}
                    alt={car.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
            </div>

            {/* Content */}
            <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-2 transition-transform duration-300 group-hover:translate-y-0">
                <h3 className="text-2xl font-bold uppercase tracking-tight text-white mb-1">
                    {car.name}
                </h3>
                <p className="text-sm text-gray-300 mb-4">{car.tagline}</p>

                {/* Specs Grid */}
                <div className="grid grid-cols-3 gap-2 py-4 border-t border-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                    <div>
                        <div className="text-xs text-muted-foreground uppercase">0-60</div>
                        <div className="text-sm font-semibold text-white">{car.acceleration}</div>
                    </div>
                    <div>
                        <div className="text-xs text-muted-foreground uppercase">Speed</div>
                        <div className="text-sm font-semibold text-white">{car.topSpeed}</div>
                    </div>
                    <div>
                        <div className="text-xs text-muted-foreground uppercase">Power</div>
                        <div className="text-sm font-semibold text-white">{car.power}</div>
                    </div>
                </div>

                <div className="flex items-center justify-between mt-4">
                    <span className="text-lg font-bold text-accent">{car.price}</span>
                    <Button variant="outline" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        View Details
                    </Button>
                </div>
            </div>
        </motion.div>
    );
}
