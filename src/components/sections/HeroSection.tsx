import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Sparkles, Activity, HeartPulse } from "lucide-react";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-background py-6"
    >
      {/* Soft background blobs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -left-20 h-72 w-72 rounded-full bg-cyan/10 blur-3xl" />
        <div className="absolute top-40 -right-20 h-72 w-72 rounded-full bg-cyan/8 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 sm:pt-18 lg:pt-22 pb-14 sm:pb-18 lg:pb-22">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left content */}
          <div className="flex flex-col gap-10 pt-6 sm:pt-10">
            <div className="inline-flex items-center gap-2 self-start rounded-full border border-border/60 bg-card/80 px-3 py-1.5 shadow-sm">
              <Sparkles className="size-3.5 text-cyan" />
              <span className="dm-sans text-[11px] font-semibold tracking-[0.22em] uppercase text-muted-foreground">
                Clinical monitoring, simplified
              </span>
            </div>

            <h1 className="text-5xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.05] text-balance jetbrains-mono">
              Clinical Grade
              <span className="text-muted-foreground"> Monitoring</span> on Your
              Wrist
            </h1>

            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-md">
              Orbitry helps you understand your daily signals with clear
              monitoring, simple insights, and a calm interface designed for
              everyday care.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button
                size="lg"
                className="bg-cyan text-cyan-foreground hover:bg-cyan/90 gap-2 px-9 rounded-full shadow-sm shadow-cyan/15"
              >
                Get started
                <ArrowRight className="size-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full px-9 border-border/70 bg-background/60 hover:bg-cyan/5 hover:border-cyan/30"
              >
                <Play className="size-4 text-cyan" />
                Watch demo
              </Button>
            </div>

            {/* Left floating cards (match screenshot vibe) */}
            <div className="mt-6 grid gap-3 sm:grid-cols-2 max-w-lg">
              <div className="rounded-2xl border border-border/70 bg-card/80 backdrop-blur-sm p-5 shadow-[0_18px_40px_rgba(0,0,0,0.3)]">
                <div className="flex items-center gap-5">
                  <div className="size-9 rounded-xl bg-cyan/10 border border-cyan/20 flex items-center justify-center">
                    <HeartPulse className="size-4 text-cyan" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold leading-none">94.5%</p>
                    <p className="mt-3 text-[11px] text-muted-foreground jetbrains-mono tracking-wide">
                      daily readiness score
                    </p>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl border border-border/70 bg-card/80 backdrop-blur-sm p-5 shadow-[0_18px_40px_rgba(0,0,0,0.3)]">
                <div className="flex items-center gap-5">
                  <div className="size-9 rounded-xl bg-cyan/10 border border-cyan/20 flex items-center justify-center">
                    <Activity className="size-4 text-cyan" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold leading-none">72 bpm</p>
                    <p className="mt-3 text-[11px] text-muted-foreground jetbrains-mono tracking-wide">
                      resting heart rate
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right — Watch product images with glassmorphism */}
          <div className="relative">
            <div className="relative rounded-[2.25rem] border border-border/70 bg-card/90 backdrop-blur-sm p-5 sm:p-6 shadow-[0_30px_80px_rgba(0,0,0,0.4)]">
              {/* Top right small pill */}
              <div className="absolute right-6 top-6 hidden sm:flex items-center gap-2 rounded-full border border-border/70 bg-card/80 px-3 py-1.5 shadow-sm">
                <span className="size-1.5 rounded-full bg-cyan" />
                <span className="jetbrains-mono text-[10px] tracking-[0.18em] uppercase text-muted-foreground">
                  live
                </span>
              </div>

              <div className="grid grid-cols-[1fr] sm:grid-cols-[1fr,1.1fr] gap-4 items-center">
                {/* Hero visual */}
                <div className="relative flex items-center justify-center">
                  <div className="absolute inset-0 rounded-3xl bg-cyan/8 blur-2xl" />
                  <Image
                    src="/watchhand.svg"
                    alt="Orbitry smartwatch"
                    width={420}
                    height={420}
                    priority
                    className="relative z-10 w-full max-w-[330px] h-auto drop-shadow-[0_28px_45px_rgba(2,6,23,0.15)]"
                  />
                </div>

                {/* Right stack of cards */}
                <div className="grid gap-3 -mt-4">
                  <div className="rounded-2xl border border-border/70 bg-card/80 p-4 shadow-[0_18px_40px_rgba(0,0,0,0.3)]">
                    <p className="jetbrains-mono text-[10px] tracking-[0.18em] uppercase text-muted-foreground">
                      medical summary
                    </p>
                    <div className="mt-2 flex items-end justify-between">
                      <div>
                        <p className="text-sm font-semibold leading-none">
                          Cardio
                        </p>
                        <p className="mt-1 text-[12px] text-muted-foreground">
                          stable rhythm
                        </p>
                      </div>
                      <div className="rounded-xl bg-cyan/10 border border-cyan/20 px-2.5 py-2 text-center">
                        <p className="text-[11px] font-semibold text-cyan">
                          A+
                        </p>
                        <p className="jetbrains-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground">
                          score
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Feature chips */}
              <div className="mt-5 flex flex-wrap gap-2">
                {["ECG", "SpO₂", "Sleep", "Stress", "Activity"].map((chip) => (
                  <span
                    key={chip}
                    className="jetbrains-mono text-[10px] tracking-[0.16em] uppercase rounded-full border border-border/70 bg-card/60 px-3 py-1 text-muted-foreground"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
