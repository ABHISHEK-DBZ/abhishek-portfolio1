"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { useScroll, useMotionValueEvent, motion } from "framer-motion";
import Overlay from "./Overlay";

const TOTAL_FRAMES = 120;

function getFramePath(index: number): string {
    const padded = String(index).padStart(3, "0");
    const delay = index % 3 === 0 || index % 3 === 2 ? "0.067s" : "0.066s";
    return `/sequence/frame_${padded}_delay-${delay}.png`;
}

function drawCover(
    ctx: CanvasRenderingContext2D,
    img: HTMLImageElement,
    cw: number,
    ch: number
) {
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    const scale = Math.max(cw / iw, ch / ih);
    const nw = iw * scale;
    const nh = ih * scale;
    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, (cw - nw) / 2, (ch - nh) / 2, nw, nh);
}

export default function ScrollyCanvas() {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const imagesRef = useRef<HTMLImageElement[]>([]);
    const [loadedCount, setLoadedCount] = useState(0);
    const [ready, setReady] = useState(false);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    useEffect(() => {
        let mounted = true;
        const images: HTMLImageElement[] = [];
        let loaded = 0;

        for (let i = 0; i < TOTAL_FRAMES; i++) {
            const img = new Image();
            img.src = getFramePath(i);
            img.onload = () => {
                if (!mounted) return;
                loaded++;
                setLoadedCount(loaded);
                if (loaded === TOTAL_FRAMES) setTimeout(() => setReady(true), 400); // tiny delay for visual polish
            };
            img.onerror = () => {
                if (!mounted) return;
                loaded++;
                setLoadedCount(loaded);
                if (loaded === TOTAL_FRAMES) setTimeout(() => setReady(true), 400);
            };
            images[i] = img;
        }

        imagesRef.current = images;
        return () => { mounted = false; };
    }, []);

    const resizeCanvas = useCallback(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const dpr = window.devicePixelRatio || 1;
        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;
        canvas.style.width = `${window.innerWidth}px`;
        canvas.style.height = `${window.innerHeight}px`;
        const ctx = canvas.getContext("2d");
        if (ctx) ctx.scale(dpr, dpr);
    }, []);

    useEffect(() => {
        resizeCanvas();
        window.addEventListener("resize", resizeCanvas);
        return () => window.removeEventListener("resize", resizeCanvas);
    }, [resizeCanvas]);

    const renderFrame = useCallback((progress: number) => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        const frameIndex = Math.min(
            TOTAL_FRAMES - 1,
            Math.floor(progress * (TOTAL_FRAMES - 1))
        );
        const img = imagesRef.current[frameIndex];
        if (img && img.complete && img.naturalWidth > 0) {
            drawCover(ctx, img, window.innerWidth, window.innerHeight);
        }
    }, []);

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        if (ready) renderFrame(latest);
    });

    useEffect(() => {
        if (ready) renderFrame(0);
    }, [ready, renderFrame]);

    const loadPercent = Math.round((loadedCount / TOTAL_FRAMES) * 100);

    return (
        <div ref={containerRef} className="relative bg-black" style={{ height: "450vh" }}>
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                <canvas
                    ref={canvasRef}
                    className="absolute inset-0 h-full w-full opacity-60 mix-blend-screen"
                    style={{ background: "#000" }}
                />

                {/* Loading overlay */}
                <motion.div
                    className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-black"
                    initial={false}
                    animate={{ opacity: ready ? 0 : 1 }}
                    transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                    style={{ pointerEvents: ready ? "none" : "auto" }}
                >
                    <div className="text-[12vw] font-black tracking-tighter text-white/5 mix-blend-difference overflow-hidden">
                        <motion.div
                            initial={{ y: "100%" }}
                            animate={{ y: 0 }}
                            transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
                        >
                            {loadPercent}%
                        </motion.div>
                    </div>
                    <div className="absolute bottom-10 left-10 text-xs font-medium tracking-[0.2em] uppercase text-white/40">
                        Initializing Sequence...
                    </div>
                </motion.div>

                {/* Parallax Overlay - Only show when ready */}
                <Overlay scrollYProgress={scrollYProgress} ready={ready} />
            </div>
        </div>
    );
}
