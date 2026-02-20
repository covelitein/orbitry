"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function CTASection() {
    return (
        <section className="py-16 lg:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div
                    className="relative rounded-3xl overflow-hidden border border-border/70 bg-card/90 px-6 sm:px-10 lg:px-14 py-12 sm:py-14 lg:py-16 text-center shadow-[0_30px_80px_rgba(0,0,0,0.5)]"
                    data-aos="fade-up"
                >
                    {/* Subtle glow effects */}
                    <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-[520px] h-[220px] bg-cyan/12 rounded-full blur-3xl" />
                    <div className="absolute -bottom-24 right-0 w-[340px] h-[340px] bg-cyan/8 rounded-full blur-3xl" />

                    <div className="relative z-10">
                        <p className="jetbrains-mono text-[11px] font-medium tracking-[0.22em] uppercase text-cyan">
                            Orbitry Newsletter
                        </p>
                        <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-foreground leading-tight">
                            Get Expert Health Insights & Offers
                        </h2>
                        <p className="mt-3 text-sm text-muted-foreground leading-relaxed max-w-xl mx-auto">
                            A short, calm update—product releases, monitoring tips, and early access offers.
                        </p>

                        {/* Buttons */}
                        <div className="mx-auto mt-8 flex max-w-xl flex-col sm:flex-row items-stretch gap-3">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="h-11 w-full rounded-full border border-border/70 bg-card/80 px-5 text-sm outline-none focus:border-cyan/40 focus:ring-2 focus:ring-cyan/20 text-foreground placeholder:text-muted-foreground"
                            />
                            <Button
                                size="lg"
                                className="h-11 rounded-full bg-cyan text-cyan-foreground hover:bg-cyan/90 px-7 shadow-sm shadow-cyan/10"
                            >
                                Subscribe
                                <ArrowRight className="size-4" />
                            </Button>
                        </div>
                        <p className="mt-4 text-[11px] text-muted-foreground">
                            No spam. Unsubscribe anytime.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
