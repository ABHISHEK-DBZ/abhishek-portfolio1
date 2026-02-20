"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function Hero() {
    const container = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        // Cyberbrutalist text entrance animation
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

        tl.fromTo(
            ".hero-title-char",
            { y: 100, opacity: 0, rotateX: -90 },
            { y: 0, opacity: 1, rotateX: 0, duration: 1, stagger: 0.02, ease: "back.out(1.7)" }
        )
            .fromTo(
                ".hero-line",
                { scaleX: 0, originX: 0 },
                { scaleX: 1, duration: 0.8 },
                "-=0.5"
            )
            .fromTo(
                ".hero-meta",
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 0.8, stagger: 0.1 },
                "-=0.4"
            );

    }, { scope: container });

    const titleText = "ABHISHEK JHA";

    return (
        <section ref={container} className="relative min-h-screen flex flex-col justify-end px-6 sm:px-12 py-20 pointer-events-none mix-blend-difference selection:bg-[#00ffff] selection:text-black">

            {/* ── META INFO ── */}
            <div className="absolute top-10 right-10 flex flex-col items-end text-[#00ffff] font-mono text-[10px] tracking-widest hero-meta hidden sm:flex">
                <span>SYS_STATUS // ONLINE</span>
                <span>MEM_ALLOC // ACTIVE</span>
                <span>LATENCY // 12ms</span>
            </div>

            <div className="flex flex-col max-w-7xl relative z-10 w-full">
                {/* ── TAGLINE ── */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 hero-meta">
                    <p className="font-mono text-[10px] sm:text-xs text-[#8b5cf6] font-bold tracking-[0.3em] uppercase opacity-80 max-w-sm">
                        VLSI Engineering <br /> AI & LLM Architectures
                    </p>
                    <p className="font-mono text-[10px] sm:text-xs text-[#00ffff] font-bold tracking-[0.2em] uppercase max-w-xs sm:text-right">
                        Startups Grow with Strategy, Creativity & Silicon Logic
                    </p>
                </div>

                {/* ── CYBER LINE ── */}
                <div className="w-full h-[1px] bg-gradient-to-r from-[#00ffff] via-[#8b5cf6] to-transparent hero-line mb-8"></div>

                {/* ── HEADING ── */}
                <h1 className="text-[12vw] sm:text-[10vw] leading-[0.85] font-black uppercase tracking-tighter text-white overflow-hidden flex flex-wrap">
                    {titleText.split("").map((char, index) => (
                        <span
                            key={index}
                            className={`hero-title-char inline-block ${char === " " ? "w-[4vw]" : ""}`}
                        >
                            {char}
                        </span>
                    ))}
                </h1>
            </div>

            {/* ── BOTTOM DECORATION ── */}
            <div className="absolute bottom-10 left-6 sm:left-12 flex items-center gap-4 hero-meta">
                <div className="w-2 h-2 rounded-full bg-[#00ffff] animate-ping"></div>
                <span className="font-mono text-[10px] tracking-[0.4em] text-white/50">SCROLL_SEQUENCE</span>
            </div>
        </section>
    );
}
