import Link from "next/link";

const links = [
    { label: "Monitoring", href: "#features" },
    { label: "Models", href: "#store" },
    { label: "Stories", href: "#testimonials" },
    { label: "FAQ", href: "#faq" },
];

export function Footer() {
    return (
        <footer className="border-t border-border/60 bg-background">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
                <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-2.5">
                        <div className="size-9 rounded-xl bg-cyan/15 border border-cyan/25 flex items-center justify-center">
                            <span className="text-cyan font-bold text-sm">O</span>
                        </div>
                        <div>
                            <p className="text-sm font-semibold tracking-tight">Orbitry</p>
                            <p className="jetbrains-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                                Clinical monitoring
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                        {links.map((l) => (
                            <Link
                                key={l.href}
                                href={l.href}
                                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                            >
                                {l.label}
                            </Link>
                        ))}
                    </div>
                </div>

                <div className="mt-8 pt-6 border-t border-border/60 flex flex-col sm:flex-row justify-between items-center gap-3">
                    <p className="text-xs text-muted-foreground">
                        © 2026 Orbitry. All rights reserved.
                    </p>
                    <p className="text-xs text-muted-foreground">
                        Privacy · Terms · Support
                    </p>
                </div>
            </div>
        </footer>
    );
}
