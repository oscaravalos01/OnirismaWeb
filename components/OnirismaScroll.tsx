"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useMotionValueEvent, useTransform, AnimatePresence, motion, useSpring } from "framer-motion";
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

    const totalFrames = 130;
    const folderPath = isMobile ? "sequence-mobile" : "sequence-desktop";

    // Scroll Progress: 0 to 1
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    // Map progress (0-1) over 600vh to frames
    // We want snapshots at each 100vh (0.2 increments)
    // Cinematic Smoothing: High-speed snap with minimal deceleration tail
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 150,
        damping: 30,
        restDelta: 0.00001
    });

    const frameIndex = useTransform(
        smoothProgress,
        [0, 0.2, 0.4, 0.6, 0.8, 1],
        [0, 46, 75, 98, 120, totalFrames - 1]
    );

    // Gallery Opacity: Fades in as we move into the last page (500vh -> 600vh)
    const galleryOpacity = useTransform(smoothProgress, [0.2, 1], [0, 1]);

    // Preload Images
    useEffect(() => {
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
    }, [isMobile]);


    // Draw to Canvas
    const drawImage = (index: number) => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext("2d");
        if (!canvas || !ctx || images.length === 0) return;

        const safeIndex = Math.max(0, Math.min(totalFrames - 1, Math.round(index)));
        const img = images[safeIndex];

        if (!img || !img.complete || img.naturalWidth === 0) {
            return;
        }

        const dpr = window.devicePixelRatio || 1;
        const targetWidth = window.innerWidth * dpr;
        const targetHeight = window.innerHeight * dpr;

        if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
            canvas.width = targetWidth;
            canvas.height = targetHeight;
        }

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const canvasWidth = window.innerWidth;
        const canvasHeight = window.innerHeight;
        const imgRatio = img.width / img.height;
        const canvasRatio = canvasWidth / canvasHeight;

        let drawWidth, drawHeight, offsetX, offsetY;

        if (canvasRatio > imgRatio) {
            drawHeight = canvasHeight;
            drawWidth = drawHeight * imgRatio;
            offsetY = 0;
            offsetX = (canvasWidth - drawWidth) / 2;
        } else {
            drawWidth = canvasWidth;
            drawHeight = drawWidth / imgRatio;
            offsetX = 0;
            offsetY = (canvasHeight - drawHeight) / 2;
        }

        ctx.clearRect(0, 0, canvasWidth, canvasHeight);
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
        <div ref={containerRef} className="relative bg-black scroll-snap-start">
            {/* 
                7 Custom Snap Points (Virtual Pages):
                Now using full screen height sections to ensure the browser 
                recognizes each page transition clearly.
            */}
            <div className="absolute top-0 w-full h-[600vh] pointer-events-none flex flex-col">
                <div className="h-screen w-full snap-start snap-always" /> {/* Pagina 1: Inicio */}
                <div className="h-screen w-full snap-start snap-always" /> {/* Pagina 2: Frame 49 */}
                <div className="h-screen w-full snap-start snap-always" /> {/* Pagina 3: Frame 75 */}
                <div className="h-screen w-full snap-start snap-always" /> {/* Pagina 4: Frame 96 */}
                <div className="h-screen w-full snap-start snap-always" /> {/* Pagina 5: Frame 118 */}
                <div className="h-screen w-full snap-start snap-always" /> {/* Pagina 6: Gallery */}
            </div>

            {/* 1. Sticky Image Sequence Section */}
            <div className="h-[600vh] relative pointer-events-none">
                <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
                    {isLoading && (
                        <div className="absolute inset-0 flex items-center justify-center z-50 bg-black pointer-events-auto">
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

            {/* 2. Gallery Section - Slides over the video on the last page */}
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
