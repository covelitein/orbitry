import { Quote, Star } from "lucide-react";

const testimonials = [
    {
        quote:
            "Orbitry detected an irregular heartbeat I didn't know I had. My cardiologist confirmed AFib — early detection that may have saved my life.",
        name: "Dr. Sarah Chen",
        role: "Cardiologist & Orbitry User",
        initials: "SC",
        rating: 5,
    },
    {
        quote:
            "As a marathon runner, I rely on Orbitry's SpO₂ data to optimize training. The accuracy rivals the equipment I used in sports medicine labs.",
        name: "Marcus Rivera",
        role: "Professional Athlete",
        initials: "MR",
        rating: 5,
    },
    {
        quote:
            "The sleep analysis changed how I approach rest. I've improved deep sleep by 40% following Orbitry's personalized recommendations.",
        name: "Emily Tran",
        role: "Sleep Health Advocate",
        initials: "ET",
        rating: 5,
    },
];

export function TestimonialsSection() {
    return (
        <section id="testimonials" className="py-18 sm:py-22 lg:py-26 bg-background">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-2xl mx-auto mb-14" data-aos="fade-up">
                    <p className="jetbrains-mono text-[11px] font-medium tracking-[0.22em] uppercase text-cyan">
                        Real Stories
                    </p>
                    <h2 className="mt-3 text-2xl sm:text-3xl font-semibold tracking-tight">
                        Real Results
                    </h2>
                    <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                        A few words from people using Orbitry every day.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-5" data-aos="fade-up">
                    {testimonials.map((t) => (
                        <div
                            key={t.name}
                            className="rounded-3xl border border-border/70 bg-card/80 p-6 flex flex-col gap-4 shadow-[0_22px_60px_rgba(0,0,0,0.4)]"
                        >
                            <div className="flex items-center gap-0.5">
                                {Array.from({ length: t.rating }).map((_, i) => (
                                    <Star key={i} className="size-3.5 fill-amber-400 text-amber-400" />
                                ))}
                            </div>

                            <Quote className="size-5 text-cyan/40" />
                            <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                                {t.quote}
                            </p>

                            <div className="flex items-center gap-3 pt-3 border-t border-border">
                                <div className="size-10 rounded-full bg-cyan/10 flex items-center justify-center text-xs font-semibold text-cyan">
                                    {t.initials}
                                </div>
                                <div>
                                    <p className="text-sm font-medium">{t.name}</p>
                                    <p className="text-xs text-muted-foreground">{t.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
