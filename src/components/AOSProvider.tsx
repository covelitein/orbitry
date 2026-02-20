"use client";

import { useEffect, type ReactNode } from "react";

export function AOSProvider({ children }: { children: ReactNode }) {
    useEffect(() => {
        const observe = () => {
            const elements = document.querySelectorAll("[data-aos]");
            const observer = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add("aos-animate");
                            observer.unobserve(entry.target);
                        }
                    });
                },
                { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
            );
            elements.forEach((el) => observer.observe(el));
            return () => observer.disconnect();
        };

        // Run on mount + re-run after a short delay for dynamically rendered content
        const cleanup = observe();
        const timer = setTimeout(observe, 200);
        return () => {
            cleanup?.();
            clearTimeout(timer);
        };
    }, []);

    return <>{children}</>;
}
