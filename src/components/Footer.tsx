"use client";

import { motion } from "framer-motion";

export default function Footer() {
    return (
        <footer id="contact" className="relative flex min-h-[80vh] flex-col justify-between overflow-hidden bg-black pt-32 pb-8 border-t border-white/10 text-white">

            {/* ── Top CTA ── */}
            <div className="mx-auto flex w-full max-w-[1400px] flex-col items-center px-6 sm:px-10 text-center relative z-10">
                <motion.p
                    className="mb-8 text-xs font-medium uppercase tracking-[0.2em] text-white/50"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4 }}
                >
                    Ready to scale your next startup?
                </motion.p>

                <motion.a
                    href="mailto:contact@ajsolution.com"
                    className="group relative block w-full text-center cursor-none"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                >
                    {/* Main Huge Text */}
                    <span className="block text-[14vw] font-black leading-[0.8] tracking-tighter text-white transition-all duration-500 group-hover:opacity-0 uppercase">
                        Let's Talk
                    </span>

                    {/* Hover Duplicate Text */}
                    <span className="absolute inset-0 flex items-center justify-center text-[14vw] font-black leading-[0.8] tracking-tighter text-outline opacity-0 transition-all duration-500 group-hover:opacity-100 uppercase italic">
                        Say Hello
                    </span>
                </motion.a>
            </div>

            {/* ── Bottom Link Row ── */}
            <div className="mx-auto mt-32 flex w-full max-w-[1400px] flex-col items-center justify-between gap-6 border-t border-white/20 px-6 sm:px-10 pt-8 sm:flex-row relative z-10">
                <div className="flex gap-8 text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-white">
                    <a href="#" className="hover:text-white/50 transition-colors cursor-none">LinkedIn</a>
                    <a href="#" className="hover:text-white/50 transition-colors cursor-none">X.com</a>
                    <a href="#" className="hover:text-white/50 transition-colors cursor-none">AJ Solution</a>
                </div>

                <p className="text-[10px] sm:text-xs font-medium uppercase tracking-[0.2em] text-white/40">
                    © {new Date().getFullYear()} Abhishek Jha. All Rights Reserved.
                </p>
            </div>
        </footer>
    );
}
