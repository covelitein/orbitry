import { HeartPulse, Moon, Droplets, Sparkles } from "lucide-react";

const tiles = [
  {
    icon: HeartPulse,
    title: "ECG & Rhythm",
    description: "Track rhythm changes and view clear summaries at a glance.",
    value: "Stable",
    meta: "last 24h",
  },
  {
    icon: Droplets,
    title: "Blood Oxygen",
    description: "Monitor SpO₂ trends and spot changes early.",
    value: "98%",
    meta: "average",
  },
  {
    icon: Moon,
    title: "Sleep Quality",
    description: "Understand sleep stages with simple, actionable insights.",
    value: "7h 42m",
    meta: "last night",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-18 sm:py-22 lg:py-26">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center" data-aos="fade-up">
          <p className="jetbrains-mono text-[11px] font-medium tracking-[0.22em] uppercase text-cyan">
            Advanced Health Monitoring
          </p>
          <h2 className="mt-3 text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
            A calmer way to track what matters
          </h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Clean cards, clear signals, and simple summaries—built for daily
            use.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3" data-aos="fade-up">
          {tiles.map((t) => (
            <div
              key={t.title}
              className="rounded-3xl border border-border/70 bg-card/80 backdrop-blur-sm p-6 shadow-[0_22px_60px_rgba(0,0,0,0.4)]"
            >
              <div className="flex items-center justify-between">
                <div className="size-11 rounded-2xl bg-cyan/10 border border-cyan/20 flex items-center justify-center">
                  <t.icon className="size-5 text-cyan" />
                </div>
                <span className="jetbrains-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  {t.meta}
                </span>
              </div>

              <h3 className="mt-4 text-base font-semibold">{t.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {t.description}
              </p>

              <div className="mt-5 flex items-end justify-between">
                <p className="text-2xl font-semibold tracking-tight">
                  {t.value}
                </p>
                <div className="rounded-full bg-cyan/10 border border-cyan/20 px-3 py-1">
                  <span className="jetbrains-mono text-[10px] uppercase tracking-[0.18em] text-cyan">
                    orbitry
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lower placeholder cards like the screenshot */}
        <div className="mt-6 grid gap-5 md:grid-cols-2" data-aos="fade-up">
          <div className="rounded-3xl border border-border/70 bg-card/60 min-h-[160px] shadow-[0_22px_60px_rgba(0,0,0,0.3)]">
            <img
              src="/g.jpg"
              alt="Placeholder graph"
              className="w-full h-auto object-cover rounded-lg"
            />
          </div>
          <div className="rounded-3xl border border-border/70 bg-card/60 min-h-[160px] shadow-[0_22px_60px_rgba(0,0,0,0.3)]">
            <img
              src="/g2.jpg"
              alt="Placeholder graph"
              className="w-full h-auto object-cover rounded-lg"
            />
          </div>
        </div>

        <div className="mt-6 rounded-3xl border border-cyan/20 bg-gradient-to-r from-cyan/10 via-card/80 to-card/80 p-6 shadow-[0_22px_60px_rgba(0,0,0,0.3)]">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="size-11 rounded-2xl bg-cyan/12 border border-cyan/20 flex items-center justify-center">
                <Sparkles className="size-5 text-cyan" />
              </div>
              <div>
                <p className="text-sm font-semibold">
                  Designed for everyday care
                </p>
                <p className="text-xs text-muted-foreground">
                  Simple, beautiful monitoring with a cyan-first interface.
                </p>
              </div>
            </div>
            <div className="jetbrains-mono text-[11px] tracking-[0.22em] uppercase text-muted-foreground">
              dm sans + jetbrains mono
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
