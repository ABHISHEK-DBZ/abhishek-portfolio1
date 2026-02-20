"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const experiences = [
    {
        role: "Founder & CEO",
        company: "AJ Solution",
        duration: "5+ Years",
        metrics: ["4500+ Clients", "30% Satisfaction Inc."],
        desc: "Driving startup growth with strategy, creativity, and silicon logic. Engineering cutting-edge digital infrastructure and leading high-performance technical teams.",
        color: "#00ffff"
    },
    {
        role: "Founder & CEO",
        company: "Laxmi Enterprises",
        duration: "Present",
        metrics: ["Prime Property Partner", "Real Estate Tech"],
        desc: "Innovating property management and real estate operations through strategic technological integrations and data-driven client partnerships.",
        color: "#8b5cf6"
    }
];

export default function Experience() {
    const container = useRef<HTMLElement>(null);

    useGSAP(() => {
        const cards = gsap.utils.toArray(".exp-card");

        cards.forEach((card: any, i) => {
            gsap.fromTo(card,
                { y: 100, opacity: 0, rotateX: 15 },
                {
                    scrollTrigger: {
                        trigger: card,
                        start: "top 85%",
                        end: "top 20%",
                        scrub: 1,
                    },
                    y: 0,
                    opacity: 1,
                    rotateX: 0,
                    ease: "power2.out"
                }
            );
        });

        // 3D Hover tilt effect
        cards.forEach((card: any) => {
            card.addEventListener("mousemove", (e: MouseEvent) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateX = ((y - centerY) / centerY) * -10;
                const rotateY = ((x - centerX) / centerX) * 10;

                gsap.to(card, {
                    rotateX,
                    rotateY,
                    transformPerspective: 1000,
                    duration: 0.4,
                    ease: "power2.out"
                });
            });

            card.addEventListener("mouseleave", () => {
                gsap.to(card, {
                    rotateX: 0,
                    rotateY: 0,
                    duration: 0.7,
                    ease: "back.out(1.5)"
                });
            });
        });

    }, { scope: container });

    return (
        <section ref={container} id="experience" className="relative py-32 px-6 sm:px-12 max-w-7xl mx-auto font-mono text-white z-10 w-full perspective-1000">

            <div className="flex items-center gap-6 mb-20 pointer-events-none">
                <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tighter">
                    EXECUTIVE <span className="text-outline-cyan">EXPERIENCE</span>
                </h2>
                <div className="flex-1 h-[1px] bg-gradient-to-r from-[#00ffff]/50 to-transparent"></div>
            </div>

            <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
                {experiences.map((exp, idx) => (
                    <div
                        key={idx}
                        className="exp-card relative border border-white/10 bg-black/40 backdrop-blur-md p-8 sm:p-12 overflow-hidden group cursor-none"
                        style={{ transformStyle: "preserve-3d" }}
                    >
                        {/* Cyber Corner Accents */}
                        <div className={`absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2`} style={{ borderColor: exp.color }}></div>
                        <div className={`absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2`} style={{ borderColor: exp.color }}></div>

                        <div className="relative z-10 pointer-events-none" style={{ transform: "translateZ(50px)" }}>
                            <p className="text-[10px] font-bold tracking-[0.3em] uppercase mb-4" style={{ color: exp.color }}>
                                {exp.duration}
                            </p>

                            <h3 className="text-3xl sm:text-4xl font-black uppercase tracking-tight mb-2">
                                {exp.company}
                            </h3>
                            <p className="text-sm sm:text-base font-medium opacity-80 mb-8 uppercase tracking-widest">
                                {exp.role}
                            </p>

                            <p className="text-sm leading-relaxed opacity-70 mb-8 max-w-md font-sans">
                                {exp.desc}
                            </p>

                            <div className="flex flex-wrap gap-4 mt-auto">
                                {exp.metrics.map(metric => (
                                    <span key={metric} className="text-[10px] font-bold tracking-[0.2em] uppercase border border-white/20 px-3 py-1 bg-white/5">
                                        {metric}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Hover Glow */}
                        <div
                            className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none"
                            style={{ background: `radial-gradient(circle at center, ${exp.color} 0%, transparent 70%)` }}
                        />
                    </div>
                ))}
            </div>

        </section>
    );
}
