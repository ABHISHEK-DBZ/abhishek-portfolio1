"use client";

import { motion, MotionValue, useTransform } from "framer-motion";

interface OverlayProps {
    scrollYProgress: MotionValue<number>;
    ready: boolean;
}

export default function Overlay({ scrollYProgress, ready }: OverlayProps) {
    // Translate main massive text vertically with scroll
    const y1 = useTransform(scrollYProgress, [0, 0.5], ["30%", "-60%"]);
    const y2 = useTransform(scrollYProgress, [0.3, 0.8], ["60%", "-20%"]);
    const y3 = useTransform(scrollYProgress, [0.6, 1], ["50%", "0%"]);

    // Opacities fade in and out precisely
    const o1 = useTransform(scrollYProgress, [0, 0.05, 0.4, 0.5], [0, 1, 1, 0]);
    const o2 = useTransform(scrollYProgress, [0.2, 0.3, 0.7, 0.8], [0, 1, 1, 0]);
    const o3 = useTransform(scrollYProgress, [0.55, 0.65, 0.95, 1], [0, 1, 1, 0]);

    const scrollHintOpacity = useTransform(scrollYProgress, [0, 0.05], [1, 0]);

    if (!ready) return null;

    return (
        <div className="absolute inset-0 z-10 pointer-events-none mix-blend-difference selection:bg-white selection:text-black">
            {/* ── First Phrase (Hero) ── */}
            <motion.div
                style={{ y: y1, opacity: o1 }}
                className="absolute inset-0 flex flex-col items-center justify-center text-center px-4"
            >
                <h1 className="text-[12vw] font-black leading-[0.8] tracking-tighter text-white uppercase antialiased">
                    <span className="block text-outline pb-2">ABHISHEK</span>
                    <span className="block">JHA</span>
                </h1>
                <p className="mt-8 max-w-lg text-xs font-bold tracking-[0.2em] text-white/90 uppercase text-center leading-relaxed">
                    VLSI Engineering | AI & LLM Architectures<br />
                    <span className="font-medium opacity-70">Startups Grow with Strategy, Creativity & Silicon Logic</span>
                </p>
            </motion.div>

            {/* ── Second Phrase ── */}
            <motion.div
                style={{ y: y2, opacity: o2 }}
                className="absolute inset-0 flex flex-col items-start justify-center text-left pl-[8vw]"
            >
                <h2 className="text-[9vw] font-black leading-[0.85] tracking-tighter text-white uppercase">
                    SILICON <br /> <span className="text-outline">LOGIC</span>
                </h2>
                <div className="mt-8 flex gap-6">
                    <span className="border-b border-white pb-1 text-xs font-medium tracking-[0.2em] uppercase text-white">LLM Architectures</span>
                    <span className="border-b border-white pb-1 text-xs font-medium tracking-[0.2em] uppercase text-white">Data Science</span>
                    <span className="border-b border-white pb-1 text-xs font-medium tracking-[0.2em] uppercase text-white">Strategy</span>
                </div>
            </motion.div>

            {/* ── Third Phrase ── */}
            <motion.div
                style={{ y: y3, opacity: o3 }}
                className="absolute inset-0 flex flex-col items-end justify-center text-right pr-[8vw]"
            >
                <h2 className="text-[11vw] font-black leading-[0.85] tracking-tighter text-outline uppercase">
                    STARTUP <br /> <span className="text-white">GROWTH</span>
                </h2>
            </motion.div>

            {/* ── Scroll Hint Box ── */}
            <motion.div
                className="absolute bottom-10 right-10 flex flex-col items-end gap-1"
                style={{ opacity: scrollHintOpacity }}
            >
                <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-white/50">SCROLL TO EXPLORE</span>
                <div className="h-[1px] w-16 bg-white/20 origin-right mt-2">
                    <motion.div
                        className="h-full bg-white origin-right"
                        animate={{ scaleX: [0, 1, 0], x: [0, 0, -64] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                    />
                </div>
            </motion.div>
        </div>
    );
}
