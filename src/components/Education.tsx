"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const education = [
    {
        institution: "Mumbai University",
        degree: "Electronic Engineering (VLSI)",
        status: "Currently Pursuing"
    },
    {
        institution: "Harvard Business School",
        degree: "Aspire Leadership",
        status: "Certified"
    },
    {
        institution: "McKinsey",
        degree: "Forward Program",
        status: "Alum"
    },
    {
        institution: "Oracle",
        degree: "Cloud AI",
        status: "Certified"
    },
    {
        institution: "AI Agents",
        degree: "5-Day Intensive",
        status: "Completed"
    }
];

const skills = [
    "LLM Architectures",
    "Python",
    "Data Science",
    "Fine-Tuning",
    "GPU Computing",
    "System Topology"
];

export default function Education() {
    const container = useRef<HTMLElement>(null);

    useGSAP(() => {
        // Timeline animation
        const items = gsap.utils.toArray(".timeline-item");
        items.forEach((item: any, i) => {
            gsap.fromTo(item,
                { opacity: 0, x: -50 },
                {
                    scrollTrigger: {
                        trigger: item,
                        start: "top 90%",
                    },
                    opacity: 1,
                    x: 0,
                    duration: 0.6,
                    ease: "power3.out",
                    delay: i * 0.1
                }
            );
        });

        // Skill pills animation
        gsap.fromTo(".skill-pill",
            { opacity: 0, scale: 0.8, y: 20 },
            {
                scrollTrigger: {
                    trigger: ".skills-container",
                    start: "top 80%",
                },
                opacity: 1,
                scale: 1,
                y: 0,
                duration: 0.4,
                stagger: 0.05,
                ease: "back.out(2)"
            }
        );
    }, { scope: container });

    return (
        <section ref={container} id="education" className="relative py-32 px-6 sm:px-12 max-w-7xl mx-auto font-mono text-white z-10 w-full">

            <div className="grid lg:grid-cols-2 gap-20">

                {/* ── TIMELINE ── */}
                <div>
                    <div className="flex items-center gap-4 mb-16">
                        <div className="w-2 h-2 bg-[#8b5cf6] animate-pulse"></div>
                        <h3 className="text-xl sm:text-2xl font-black uppercase tracking-widest text-[#8b5cf6]">Academic & Certs</h3>
                    </div>

                    <div className="relative border-l border-white/10 pl-8 sm:pl-12 flex flex-col gap-12">
                        {education.map((edu, idx) => (
                            <div key={idx} className="timeline-item relative">
                                {/* Node marker */}
                                <div className="absolute -left-[37px] sm:-left-[53px] top-1 w-3 h-3 bg-black border-2 border-[#00ffff] rounded-full"></div>

                                <p className="text-[10px] font-bold tracking-[0.3em] uppercase text-[#00ffff] mb-2">{edu.status}</p>
                                <h4 className="text-xl sm:text-2xl font-black uppercase tracking-tight mb-1">{edu.institution}</h4>
                                <p className="text-sm opacity-60 uppercase tracking-widest">{edu.degree}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* ── SKILLS ── */}
                <div>
                    <div className="flex items-center gap-4 mb-16">
                        <div className="w-2 h-2 bg-[#00ffff] animate-pulse"></div>
                        <h3 className="text-xl sm:text-2xl font-black uppercase tracking-widest text-[#00ffff]">Core Competencies</h3>
                    </div>

                    <div className="skills-container flex flex-wrap gap-4">
                        {skills.map(skill => (
                            <div key={skill} className="skill-pill border border-white/20 bg-white/5 backdrop-blur-sm px-6 py-4 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] hover:bg-[#00ffff] hover:text-black transition-colors duration-300 cursor-none">
                                {skill}
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}
