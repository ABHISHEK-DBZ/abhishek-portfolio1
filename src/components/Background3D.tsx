"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, MeshTransmissionMaterial } from "@react-three/drei";
import { useScroll } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

function Scene() {
    const meshRef = useRef<THREE.Mesh>(null);
    const { scrollYProgress } = useScroll();

    useFrame(() => {
        if (meshRef.current) {
            const progress = scrollYProgress.get();
            // Elegant, slow continuous rotation mapped to scroll
            meshRef.current.rotation.y = progress * Math.PI * 2;
            meshRef.current.rotation.x = progress * Math.PI;
            // Drift upward elegantly
            meshRef.current.position.y = 1 - progress * 3;
        }
    });

    return (
        <>
            <ambientLight intensity={0.5} />
            {/* Pure white studio lights for an elegant architectural vibe */}
            <directionalLight position={[10, 10, 10]} intensity={1.5} color="#ffffff" />
            <directionalLight position={[-10, -10, -10]} intensity={0.5} color="#ffffff" />
            <Environment preset="studio" />

            <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.8}>
                {/* Simple elegant TorusKnot */}
                <mesh ref={meshRef}>
                    <torusKnotGeometry args={[1.5, 0.4, 256, 64]} />
                    {/* High-end glass material, perfectly clear, thick refractive index */}
                    <MeshTransmissionMaterial
                        backside
                        backsideThickness={5}
                        thickness={3}
                        chromaticAberration={2}
                        anisotropy={0.5}
                        distortion={0.3}
                        distortionScale={0.2}
                        temporalDistortion={0.05}
                        ior={1.4}
                        roughness={0.05}
                        clearcoat={1}
                        color="#ffffff"
                    />
                </mesh>
            </Float>
        </>
    );
}

export default function Background3D() {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <div className="fixed inset-0 z-0 pointer-events-none opacity-50 mix-blend-screen mix-blend-difference" style={{ mixBlendMode: 'difference', opacity: 1 }}>
            <Canvas camera={{ position: [0, 0, 7], fov: 45 }} gl={{ antialias: true, alpha: true }}>
                <Scene />
            </Canvas>
        </div>
    );
}
