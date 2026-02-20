"use client";

import { motion } from "framer-motion";

const capabilities = [
    "LLM Architectures",
    "Python & Data Science",
    "System Fine-Tuning",
    "Oracle Cloud AI",
    "VLSI Engineering",
    "Startup Strategy",
];

const education = [
    { degree: "VLSI Engineering", school: "Mumbai University", year: "Present" },
    { degree: "Aspire Leadership", school: "Harvard Business School", year: "Alum" },
    { degree: "Forward Program", school: "McKinsey", year: "Alum" },
    { degree: "AI Agents Intensive", school: "5-Day Bootcamp", year: "Completed" },
];

export default function About() {
    return (
        <section id="about" className="relative py-32 sm:py-48 px-4 sm:px-10 bg-transparent text-white mix-blend-difference overflow-hidden z-20">
            <div className="mx-auto max-w-[1400px]">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="mb-16 sm:mb-24 flex items-center gap-6"
                >
                    <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.4em] text-white/50">02 // Info</span>
                    <div className="h-[1px] flex-1 bg-white/20"></div>
                </motion.div>

                {/* Bento Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10">

                    {/* Main Bio Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.1 }}
                        className="lg:col-span-7 flex flex-col justify-between border border-white/10 bg-white/[0.02] backdrop-blur-md p-8 sm:p-16 rounded-[2rem] hover:bg-white/[0.04] transition-colors duration-500"
                    >
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40 mb-12 flex items-center gap-4">
                            <span className="w-2 h-2 rounded-full bg-white opacity-50 animate-pulse"></span>
                            The Philosophy
                        </h3>
                        <p className="text-3xl sm:text-5xl lg:text-6xl leading-[1.25] font-medium tracking-tight text-white/80">
                            I blend creativity with <span className="text-white">technical expertise</span> to empower startups. By leveraging modern silicon architecture and deep data science, I build systems that <span className="text-white italic">scale effectively.</span>
                        </p>
                    </motion.div>

                    {/* Right Column (Skills & Edu) */}
                    <div className="lg:col-span-5 flex flex-col gap-6 sm:gap-10">

                        {/* Core Competencies */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="flex-1 flex flex-col border border-white/10 bg-white/[0.02] backdrop-blur-md p-8 sm:p-12 rounded-[2rem] hover:bg-white/[0.04] transition-colors duration-500"
                        >
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40 mb-8">Core Competencies</h3>
                            <div className="flex flex-wrap gap-2 sm:gap-3 mt-auto">
                                {capabilities.map(skill => (
                                    <span key={skill} className="px-4 py-2 text-[10px] sm:text-xs font-bold uppercase tracking-[0.1em] border border-white/20 rounded-full text-white/80 whitespace-nowrap">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </motion.div>

                        {/* Academic & Certifications */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                            className="flex-1 flex flex-col border border-white/10 bg-white/[0.02] backdrop-blur-md p-8 sm:p-12 rounded-[2rem] hover:bg-white/[0.04] transition-colors duration-500"
                        >
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40 mb-8">Credentials</h3>
                            <div className="flex flex-col gap-6 mt-auto">
                                {education.map((item, idx) => (
                                    <div key={idx} className="flex justify-between items-start gap-4 border-b border-white/10 pb-4 last:border-0 last:pb-0">
                                        <div>
                                            <p className="text-sm sm:text-base font-bold text-white uppercase tracking-wider">{item.degree}</p>
                                            <p className="text-[10px] sm:text-xs font-medium text-white/50 uppercase tracking-widest mt-1">{item.school}</p>
                                        </div>
                                        <span className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">{item.year}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                    </div>
                </div>
            </div>
        </section>
    );
}
