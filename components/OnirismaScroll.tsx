"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useMotionValueEvent, useTransform, AnimatePresence, motion } from "framer-motion";
import Gallery from "./Gallery";

export default function OnirismaScroll() {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [loadedCount, setLoadedCount] = useState(0);
    const [isMobile, setIsMobile] = useState(true);

    // Dynamic Confs based on screen size
    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 1024);
        checkMobile(); // Initial check
        window.addEventListener("resize", checkMobile);
        return () => window.removeEventListener("resize", checkMobile);
    }, []);

    const totalFrames = isMobile ? 83 : 88;
    const folderPath = isMobile ? "sequence-mobile" : "sequence-desktop";

    // Scroll Progress: 0 to 1
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    // Map progress (0-1) to frame index (0 to totalFrames - 1)
    // We adjust the mapping to account for the total container height
    // After frame 82, the user continues to scroll into the Gallery
    const frameIndex = useTransform(scrollYProgress, [0, 0.86], [0, totalFrames - 1]);

    // Gallery Opacity: Fades in just before it hits the top
    const galleryOpacity = useTransform(scrollYProgress, [0.8, 1], [0, 1]);

    // Preload Images
    useEffect(() => {
        // Reset state when sequence changes
        setImages([]);
        setLoadedCount(0);

        const loadedImages: HTMLImageElement[] = [];
        let count = 0;

        console.log(`[Onirisma] Starting preload for ${folderPath} (${totalFrames} frames)...`);

        for (let i = 0; i < totalFrames; i++) {
            const img = new Image();
            img.src = `/assets/${folderPath}/frame_${i}_delay-0.04s.jpg`;

            img.onload = () => {
                count++;
                setLoadedCount(prev => prev + 1);
            };

            img.onerror = () => {
                console.error(`[Onirisma] Failed to load frame: ${img.src}`);
            };

            loadedImages.push(img);
        }
        setImages(loadedImages);
    }, [isMobile]); // Re-load when switching between mobile/desktop


    // Draw to Canvas
    const drawImage = (index: number) => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext("2d");
        if (!canvas || !ctx || images.length === 0) return;

        // Clamp index
        const safeIndex = Math.max(0, Math.min(totalFrames - 1, Math.round(index)));
        const img = images[safeIndex];

        // FIX: Check naturalWidth to ensure image is truly loaded and valid
        if (!img || !img.complete || img.naturalWidth === 0) {
            return;
        }

        // Dimensions
        const dpr = window.devicePixelRatio || 1;
        const targetWidth = window.innerWidth * dpr;
        const targetHeight = window.innerHeight * dpr;

        if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
            canvas.width = targetWidth;
            canvas.height = targetHeight;
        }

        // Always reset transform after potential resize
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const canvasWidth = window.innerWidth;
        const canvasHeight = window.innerHeight;
        const imgRatio = img.width / img.height;
        const canvasRatio = canvasWidth / canvasHeight;

        let drawWidth, drawHeight, offsetX, offsetY;

        if (canvasRatio > imgRatio) {
            // "Contain" logic: Constrain by HEIGHT if screen is wider
            drawHeight = canvasHeight;
            drawWidth = drawHeight * imgRatio;
            offsetY = 0;
            offsetX = (canvasWidth - drawWidth) / 2;
        } else {
            // "Contain" logic: Constrain by WIDTH if screen is taller
            drawWidth = canvasWidth;
            drawHeight = drawWidth / imgRatio;
            offsetX = 0;
            offsetY = (canvasHeight - drawHeight) / 2;
        }

        ctx.clearRect(0, 0, canvasWidth, canvasHeight);

        // Updated to Black Background
        ctx.fillStyle = "#000000";
        ctx.fillRect(0, 0, canvasWidth, canvasHeight);

        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    // React to scroll changes
    const [currentFrame, setCurrentFrame] = useState(0);
    useMotionValueEvent(frameIndex, "change", (latest) => {
        const frame = Math.round(latest);
        if (frame !== currentFrame) {
            setCurrentFrame(frame);
        }
        requestAnimationFrame(() => drawImage(latest));
    });

    // Handle Resize
    useEffect(() => {
        const handleResize = () => {
            requestAnimationFrame(() => drawImage(frameIndex.get()));
        };
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, [images, frameIndex]);

    // Initial Draw when images ready
    useEffect(() => {
        if (loadedCount > 0) {
            requestAnimationFrame(() => drawImage(frameIndex.get()));
        }
    }, [loadedCount]);


    const isLoading = loadedCount < totalFrames;

    return (
        <div ref={containerRef} className="relative bg-black">
            {/* 1. Sticky Image Sequence Section */}
            <div className="h-[430vh]">
                <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
                    {isLoading && (
                        <div className="absolute inset-0 flex items-center justify-center z-50 bg-black">
                            <div className="text-white/50 font-mono text-sm tracking-widest animate-pulse">
                                LOADING SEQUENCE {Math.round((loadedCount / totalFrames) * 100)}%
                            </div>
                        </div>
                    )}
                    <canvas
                        ref={canvasRef}
                        className="block w-full h-full object-contain"
                        style={{ width: "100%", height: "100%" }}
                    />
                </div>
            </div>

            {/* 2. Gallery Section - Slides over naturally in document flow */}
            <motion.div
                style={{
                    opacity: galleryOpacity,
                    zIndex: 50,
                }}
                className="relative w-full mt-[-100vh] pointer-events-auto bg-zinc-950/20 backdrop-blur-sm"
            >
                <Gallery />
            </motion.div>
        </div>
    );
}
