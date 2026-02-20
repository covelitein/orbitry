import { Scan, HeartPulse, BrainCircuit, BarChart3 } from "lucide-react";

const steps = [
    {
        icon: Scan,
        step: "01",
        title: "Wear & Sync",
        description:
            "Put on your Orbitry and pair it with the app. Sensors begin collecting biometric data instantly.",
    },
    {
        icon: HeartPulse,
        step: "02",
        title: "Monitor 24/7",
        description:
            "Continuous ECG, SpO₂, and heart rate tracking throughout your day and night — no manual input needed.",
    },
    {
        icon: BrainCircuit,
        step: "03",
        title: "AI Analysis",
        description:
            "Our clinical AI engine processes your data to detect anomalies, patterns, and health trends automatically.",
    },
    {
        icon: BarChart3,
        step: "04",
        title: "Actionable Insights",
        description:
            "Receive personalized health reports you can share directly with your physician for informed care decisions.",
    },
];

export function ProcessSection() {
    return (
        <section id="process" className="py-24 lg:py-32 bg-secondary/40">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-2xl mx-auto mb-14" data-aos="fade-up">
                    <p className="text-cyan text-sm font-medium tracking-widest uppercase mb-3 jetbrains-mono">
                        How It Works
                    </p>
                    <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                        The Orbitry{" "}
                        <span className="text-muted-foreground">Total Care™ Model</span>
                    </h2>
                    <p className="text-muted-foreground mt-3 text-base leading-relaxed">
                        From wrist to clinic — a seamless health monitoring pipeline
                        that keeps you and your doctor informed.
                    </p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5" data-aos="fade-up">
                    {steps.map((step) => (
                        <div
                            key={step.step}
                            className="rounded-2xl border border-border bg-card p-6 flex flex-col gap-4 group hover:border-cyan/30 hover:shadow-lg hover:shadow-cyan/5 transition-all duration-300"
                        >
                            <div className="flex items-center justify-between">
                                <div className="size-11 rounded-xl bg-cyan/8 flex items-center justify-center group-hover:bg-cyan/15 transition-colors">
                                    <step.icon className="size-5 text-cyan" />
                                </div>
                                <span className="text-xs font-bold text-muted-foreground/30 jetbrains-mono">
                                    {step.step}
                                </span>
                            </div>

                            <div>
                                <h3 className="font-semibold mb-1.5">{step.title}</h3>
                                <p className="text-sm text-muted-foreground leading-relaxed">
                                    {step.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
