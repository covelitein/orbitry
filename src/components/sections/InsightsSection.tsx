import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const insights = [
    {
        title: "Understanding Heart Rate Variability: What Your Wrist Tells You",
        description:
            "HRV is more than a number — it's a window into your autonomic nervous system, stress levels, and recovery.",
        tag: "Heart Health",
        image: "/ecg.png",
    },
    {
        title: "The Science Behind SpO₂: Why Blood Oxygen Matters Daily",
        description:
            "Continuous blood oxygen monitoring can reveal respiratory issues before symptoms appear.",
        tag: "Research",
        image: "/blood-oxygen.png",
    },
    {
        title: "AI in Sleep Medicine: How Orbitry Redefines Rest Analysis",
        description:
            "Our AI sleep engine matches polysomnography accuracy — here's the clinical data behind it.",
        tag: "AI & Sleep",
        image: "/sleep-analysis.png",
    },
];

export function InsightsSection() {
    return (
        <section className="py-24 lg:py-32">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12" data-aos="fade-up">
                    <div>
                        <p className="text-cyan text-sm font-medium tracking-widest uppercase mb-3 jetbrains-mono">
                            Expert Insights
                        </p>
                        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                            Explore Expert Insights for a{" "}
                            <span className="text-muted-foreground">Healthier Life</span>
                        </h2>
                    </div>
                </div>

                <div className="grid md:grid-cols-3 gap-5" data-aos="fade-up">
                    {insights.map((insight) => (
                        <article
                            key={insight.title}
                            className="rounded-2xl border border-border bg-card overflow-hidden group hover:border-cyan/30 hover:shadow-lg hover:shadow-cyan/5 transition-all duration-300"
                        >
                            <div className="h-44 overflow-hidden">
                                <Image
                                    src={insight.image}
                                    alt={insight.title}
                                    width={400}
                                    height={176}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <div className="p-5 flex flex-col gap-2.5">
                                <span className="text-[10px] font-medium tracking-wider uppercase text-cyan jetbrains-mono">
                                    {insight.tag}
                                </span>
                                <h3 className="text-sm font-semibold leading-snug line-clamp-2 group-hover:text-cyan transition-colors">
                                    {insight.title}
                                </h3>
                                <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                                    {insight.description}
                                </p>
                                <div className="flex items-center gap-1 text-xs text-cyan font-medium mt-1">
                                    Read More
                                    <ArrowUpRight className="size-3" />
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
