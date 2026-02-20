"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const projects = [
    {
        title: "AJ SOLUTION",
        role: "FOUNDER & CEO",
        year: "5+ YEARS",
        type: "TECH INSIGHT",
    },
    {
        title: "LAXMI ENT.",
        role: "FOUNDER & CEO",
        year: "PRESENT",
        type: "REAL ESTATE",
    }
];

export default function Projects() {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    return (
        <section id="work" className="relative py-32 sm:py-48 px-4 sm:px-10 bg-black text-white mix-blend-difference">
            {/* ── Heading ──────────────────────────────────────── */}
            <div className="mb-20 flex flex-col sm:flex-row sm:items-end justify-between border-b border-white/20 pb-10">
                <motion.h2
                    className="text-5xl sm:text-7xl lg:text-8xl font-black uppercase tracking-tighter"
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    EXECUTIVE
                    <br />
                    <span className="text-outline">EXPERIENCE</span>
                </motion.h2>
                <motion.p
                    className="mt-6 sm:mt-0 text-xs sm:text-sm uppercase tracking-[0.2em] text-white/60 max-w-xs text-left sm:text-right"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    Driving startup growth with strategy, creativity, and silicon logic.
                </motion.p>
            </div>

            {/* ── List ─────────────────────────────────────────── */}
            <div className="flex flex-col border-t border-white/5">
                {projects.map((project, idx) => (
                    <motion.div
                        key={project.title}
                        className="group relative border-b border-white/10 py-10 sm:py-14 cursor-none overflow-hidden"
                        onMouseEnter={() => setHoveredIndex(idx)}
                        onMouseLeave={() => setHoveredIndex(null)}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.4, delay: idx * 0.1 }}
                    >
                        {/* Hover Background - Elegant White Fill */}
                        <div
                            className={`absolute left-0 right-0 bottom-0 bg-white transition-all duration-500 ease-in-out ${hoveredIndex === idx ? "top-0" : "top-full"
                                }`}
                        />

                        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between pointer-events-none px-4 sm:px-8">
                            {/* Left: Title */}
                            <div className="flex items-center gap-6 sm:gap-12">
                                <span className={`text-xs font-bold transition-colors duration-500 ${hoveredIndex === idx ? "text-black/50" : "text-white/40"}`}>
                                    0{idx + 1}
                                </span>
                                <h3 className={`text-4xl sm:text-6xl lg:text-7xl font-black tracking-tighter transition-all duration-500 uppercase ${hoveredIndex === idx ? "text-black translate-x-4 italic" : "text-white"}`}>
                                    {project.title}
                                </h3>
                            </div>

                            {/* Right: Meta */}
                            <div className={`mt-6 sm:mt-0 flex gap-8 sm:gap-16 text-[10px] sm:text-xs tracking-[0.2em] uppercase transition-colors duration-500 font-medium ${hoveredIndex === idx ? "text-black/80" : "text-white/40"}`}>
                                <span className={`w-32 border-l pl-4 transition-colors ${hoveredIndex === idx ? "border-black/20" : "border-white/20"}`}>{project.role}</span>
                                <span className={`w-32 border-l pl-4 transition-colors ${hoveredIndex === idx ? "border-black/20" : "border-white/20"}`}>{project.type}</span>
                                <span className={`border-l pl-4 transition-colors ${hoveredIndex === idx ? "border-black/20" : "border-white/20"}`}>{project.year}</span>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
