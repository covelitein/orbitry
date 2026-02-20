"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, Search, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
    SheetClose,
} from "@/components/ui/sheet";

const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Monitoring", href: "#features" },
    { label: "Models", href: "#store" },
    { label: "Stories", href: "#testimonials" },
    { label: "FAQ", href: "#faq" },
];

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 40);
        };

        handleScroll();
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                isScrolled ? "border-none bg-transparent" : "border-b border-border/50 bg-background/80 backdrop-blur-md"
            }`}
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div
                    className={`flex h-16 items-center justify-between gap-4 transition-all duration-300 ${
                        isScrolled
                            ? "mt-4 rounded-full border border-border/80 bg-card/95 px-4 shadow-[0_18px_60px_rgba(0,0,0,0.65)]"
                            : ""
                    }`}
                >
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2.5">
                        <div className="size-9 rounded-xl bg-cyan/15 border border-cyan/25 flex items-center justify-center">
                            <span className="text-cyan font-bold text-sm">O</span>
                        </div>
                        <span className="text-base font-semibold tracking-tight">
                            Orbitry
                        </span>
                    </Link>

                    {/* Desktop links */}
                    <div className="hidden md:flex items-center gap-6 rounded-full px-2 py-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-full"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    {/* Right side */}
                    <div className="flex items-center gap-3">
                        <button
                            className="hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-full border border-border/70 bg-card/80 text-muted-foreground hover:border-cyan/40 hover:text-foreground transition-colors"
                            aria-label="Search"
                        >
                            <Search className="size-4" />
                        </button>
                        <button
                            className="hidden sm:inline-flex relative h-10 w-10 items-center justify-center rounded-full border border-border/70 bg-card/80 text-muted-foreground hover:border-cyan/40 hover:text-foreground transition-colors"
                            aria-label="Notifications"
                        >
                            <Bell className="size-4" />
                            <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-rose-400 shadow-[0_0_0_4px_rgba(248,113,113,0.25)]" />
                        </button>
                        <Button
                            size="sm"
                            className="hidden sm:inline-flex h-10 rounded-full bg-cyan text-cyan-foreground hover:bg-cyan/90 text-xs px-6 shadow-[0_14px_40px_rgba(34,211,238,0.45)]"
                        >
                            Shop Now
                        </Button>

                        {/* Mobile */}
                        <Sheet open={isOpen} onOpenChange={setIsOpen}>
                            <SheetTrigger asChild>
                                <button
                                    className="md:hidden p-2 text-muted-foreground hover:text-foreground transition-colors"
                                    aria-label="Menu"
                                >
                                    <Menu className="size-5" />
                                </button>
                            </SheetTrigger>
                            <SheetContent side="right" showCloseButton={false}>
                                <SheetHeader>
                                    <SheetTitle className="text-left">Orbitry</SheetTitle>
                                    <SheetClose className="absolute top-4 right-4">
                                        <X className="size-5" />
                                    </SheetClose>
                                </SheetHeader>
                                <div className="flex flex-col gap-1 mt-6 px-4">
                                    {navLinks.map((link) => (
                                        <Link
                                            key={link.href}
                                            href={link.href}
                                            onClick={() => setIsOpen(false)}
                                            className="py-3 px-3 text-sm text-muted-foreground hover:text-foreground rounded-lg transition-colors"
                                        >
                                            {link.label}
                                        </Link>
                                    ))}
                                    <div className="pt-4 mt-2 border-t border-border">
                                        <Button
                                            className="w-full bg-cyan text-cyan-foreground hover:bg-cyan/90 rounded-full"
                                            onClick={() => setIsOpen(false)}
                                        >
                                            Shop Now
                                        </Button>
                                    </div>
                                </div>
                            </SheetContent>
                        </Sheet>
                    </div>
                </div>
            </div>
        </nav>
    );
}
