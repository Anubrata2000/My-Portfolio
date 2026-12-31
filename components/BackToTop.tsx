"use client";
import { useEffect, useState } from "react";
export default function BackToTop() {
    const [visible, setVisible] = useState(false);
    useEffect(() => {
        const update = () => setVisible(window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 120);
        update();
        window.addEventListener("scroll", update, { passive: true });
        window.addEventListener("resize", update);
        return () => {
            window.removeEventListener("scroll", update);
            window.removeEventListener("resize", update);

        };
    }, []);
    if (!visible) return null;
    const goToTop = () => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    return <button type="button" onClick={goToTop} aria-label="Back to top" title="Back to top" className="fixed bottom-24 left-4 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-[var(--accent)] text-2xl text-white shadow-lg transition-transform hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]">↑</button>;
}