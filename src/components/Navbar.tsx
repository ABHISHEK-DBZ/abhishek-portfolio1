"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";

const navLinks = [
    { label: "INDEX", href: "#work" },
    { label: "INFO", href: "#about" },
    { label: "CONTACT", href: "#contact" },
];

export default function Navbar() {
    const { scrollY } = useScroll();
    const [hidden, setHidden] = useState(false);
    const [lastY, setLastY] = useState(0);

    useMotionValueEvent(scrollY, "change", (latest) => {
        if (latest > lastY && latest > 100) setHidden(true);
        else setHidden(false);
        setLastY(latest);
    });

    return (
        <motion.nav
            className="fixed top-0 left-0 right-0 z-50 p-6 sm:p-10 pointer-events-none"
            variants={{
                visible: { y: 0, opacity: 1 },
                hidden: { y: "-100%", opacity: 0 },
            }}
            initial="visible"
            animate={hidden ? "hidden" : "visible"}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
        >
            <div className="mx-auto flex w-full max-w-[1400px] items-start justify-between mix-blend-difference">
                {/* Logo */}
                <a
                    href="#"
                    className="pointer-events-auto text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-white hover:opacity-70 transition-opacity"
                >
                    Abhishek Jha
                </a>

                {/* Links */}
                <div className="flex gap-6 sm:gap-10">
                    {navLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            className="pointer-events-auto text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-white hover:opacity-50 transition-all hover:underline underline-offset-4"
                        >
                            {link.label}
                        </a>
                    ))}
                </div>
            </div>
        </motion.nav>
    );
}
