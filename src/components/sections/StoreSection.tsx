"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Star } from "lucide-react";

const products = [
    {
        id: "pro",
        name: "Orbitry Pro",
        tagline: "Classic, clinical-ready",
        description:
            "A balanced daily driver with advanced monitoring and a clean, calm interface.",
        price: 399,
        originalPrice: 499,
        image: "/watchhand.svg",
        rating: 4.9,
        reviews: 2847,
        features: ["12-Lead ECG", "SpO₂ 24/7", "14-Day Battery"],
    },
    {
        id: "luxe",
        name: "Orbitry Luxe",
        tagline: "Premium finish",
        description:
            "A refined model built for comfort, style, and consistent daily tracking.",
        price: 449,
        originalPrice: 549,
        image: "/watchhand.svg",
        rating: 4.8,
        reviews: 1923,
        features: ["Smart ECG", "Stress Monitor", "Rose Gold"],
        popular: true,
    },
    {
        id: "pulse",
        name: "Orbitry Pulse",
        tagline: "Minimal essentials",
        description:
            "Simple tracking for heart, sleep, and activity—lightweight and easy to use.",
        price: 349,
        originalPrice: 429,
        image: "/watchhand.svg",
        rating: 4.7,
        reviews: 3412,
        features: ["Heart Rate", "Sleep Track", "7-Day Battery"],
    },
];

export function StoreSection() {
    return (
        <section id="store" className="py-18 sm:py-22 lg:py-26">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-2xl mx-auto mb-14" data-aos="fade-up">
                    <p className="jetbrains-mono text-[11px] font-medium tracking-[0.22em] uppercase text-cyan">
                        Choose Your Perfect Model
                    </p>
                    <h2 className="mt-3 text-2xl sm:text-3xl font-semibold tracking-tight">
                        Pick the Orbitry that fits your day
                    </h2>
                    <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                        Three options with the same calm cyan UI and clear daily summaries.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-5 lg:gap-6">
                    {products.map((product) => (
                        <div
                            key={product.id}
                            className="product-card relative rounded-3xl border border-border/70 bg-card/80 overflow-hidden flex flex-col shadow-[0_22px_60px_rgba(0,0,0,0.4)]"
                            data-aos="fade-up"
                        >
                            {product.popular && (
                                <div className="absolute top-4 left-4 z-10">
                                    <span className="jetbrains-mono text-[10px] font-semibold tracking-[0.18em] uppercase px-3 py-1 rounded-full bg-cyan text-cyan-foreground shadow-sm">
                                        Most Popular
                                    </span>
                                </div>
                            )}

                            {/* Image */}
                            <div className="relative h-52 sm:h-56 flex items-center justify-center bg-secondary/30 p-6">
                                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.22)_0,_rgba(34,211,238,0.06)_35%,_transparent_70%)]" />
                                <Image
                                    src={product.image}
                                    alt={product.name}
                                    width={220}
                                    height={220}
                                    className="relative z-10 object-contain h-full w-auto max-w-[220px] opacity-95"
                                />
                            </div>

                            {/* Content */}
                            <div className="flex flex-col flex-1 p-5 gap-3">
                                <div className="flex items-center gap-1.5">
                                    <Star className="size-3.5 fill-amber-400 text-amber-400" />
                                    <span className="text-sm font-medium">{product.rating}</span>
                                    <span className="text-xs text-muted-foreground">
                                        ({product.reviews.toLocaleString()})
                                    </span>
                                </div>

                                <div>
                                    <h3 className="text-lg font-semibold">{product.name}</h3>
                                    <p className="jetbrains-mono text-[10px] uppercase tracking-[0.18em] text-cyan mt-1">
                                        {product.tagline}
                                    </p>
                                </div>

                                <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                                    {product.description}
                                </p>

                                <div className="flex flex-wrap gap-1.5">
                                    {product.features.map((f) => (
                                        <span
                                            key={f}
                                            className="jetbrains-mono text-[10px] font-medium px-2.5 py-1 rounded-full bg-card/60 border border-border/60 text-muted-foreground"
                                        >
                                            {f}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex items-center justify-between pt-3 border-t border-border">
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-xl font-bold jetbrains-mono">
                                            ${product.price}
                                        </span>
                                        <span className="text-xs text-muted-foreground line-through">
                                            ${product.originalPrice}
                                        </span>
                                    </div>
                                    <Button
                                        size="sm"
                                        className="gap-1.5 bg-cyan text-cyan-foreground hover:bg-cyan/90 text-xs rounded-full shadow-sm shadow-cyan/10"
                                    >
                                        <ShoppingBag className="size-3.5" />
                                        Add to Cart
                                    </Button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
