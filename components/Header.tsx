"use client";

import { useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "framer-motion";

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    // Track scroll progress for fade-in effect
    const { scrollYProgress } = useScroll();

    // Responsive frame detection
    const [isMobile, setIsMobile] = useState(true);
    useState(() => {
        // Initial check if window exists (client-side)
        if (typeof window !== "undefined") {
            const checkMobile = () => setIsMobile(window.innerWidth < 1024);
            checkMobile();
            window.addEventListener("resize", checkMobile);
            return () => window.removeEventListener("resize", checkMobile);
        }
    });

    // Cinematic Smoothing: High-speed snap with minimal deceleration tail
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 180,
        damping: 70,
        restDelta: 0.005
    });

    const totalFrames = 130;
    const currentFrame = useTransform(smoothProgress, [0, 0.60], [0, totalFrames - 1]);

    // Fade in menu at frame 33: opacity 0 before frame 30, opacity 1 at frame 36
    const menuY = useTransform(currentFrame, [30, 35], [100, 0]); // 100px below to 0px

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
        setIsMenuOpen(false);
    };

    const scrollToFrame = (frameTarget: number) => {
        // Dynamic progress based on totalFrames
        const progress = frameTarget / (totalFrames - 1);
        const scrollDistance = window.innerHeight * 3;
        const targetScrollY = scrollDistance * progress;

        window.scrollTo({
            top: targetScrollY,
            behavior: "smooth"
        });
        setIsMenuOpen(false);
    };

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
        setIsMenuOpen(false);
    };

    return (
        <>
            {/* Bottom Navigation Bar */}
            <motion.div
                className="fixed bottom-10 left-0 w-full z-[300] px-16 md:px-0 flex justify-center pointer-events-none"
                style={{ y: menuY }}
            >
                <motion.div
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full max-w-3xl bg-[#015670]/10 backdrop-blur-md rounded-full px-1.0 py-1.0 flex items-center justify-between shadow-[0_10px_10px_-10px_rgba(0,0,0,1.0)] pointer-events-auto border border-white/10"
                >
                    {/* Menu Button / Toggle */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="flex items-center gap-2 group pl-0.5"
                    >
                        <div className="w-8 h-8 bg-[#991b70]/40 backdrop-blur-md rounded-full flex flex-col items-center justify-center gap-1 transition-all group-hover:bg-[#991b70]/40 active:scale-95 shadow-md border border-white/10">
                            <span className={`w-4 h-[1px] bg-white/90 transition-all duration-300 ${isMenuOpen ? "rotate-45 translate-y-1" : ""}`} />
                            <span className={`w-4 h-[1px] bg-white/90 transition-all duration-300 ${isMenuOpen ? "opacity-0" : ""}`} />
                            <span className={`w-4 h-[1px] bg-white/90 transition-all duration-300 ${isMenuOpen ? "-rotate-45 -translate-y-1" : ""}`} />
                        </div>
                        <span className="text-white/70 text-[10px] font-light tracking-[0.3em] uppercase hidden sm:block" style={{ fontFamily: 'Fashion Fetish Small Caps, sans-serif' }}>
                            {isMenuOpen ? "Cerrar" : "Menú"}
                        </span>
                    </button>

                    {/* Branding */}
                    <div
                        onClick={scrollToTop}
                        className="text-white/70 text-lg font-extralight tracking-[0.5em] uppercase cursor-pointer hover:text-white/90 transition-all"
                        style={{ fontFamily: 'Fashion Fetish Small Caps, sans-serif' }}
                    >
                        ONIRISMA
                    </div>

                    {/* Contact Button */}
                    <button
                        onClick={() => scrollToSection('contact')}
                        className="bg-[#991b70]/50 backdrop-blur-md text-white/80 px-5 py-2 rounded-full text-[10px] font-light tracking-[0.2em] uppercase hover:bg-[#991b70]/40 transition-all border border-white/10 active:scale-95 hidden sm:block shadow-md"
                        style={{ fontFamily: 'Fashion Fetish Small Caps, sans-serif' }}
                    >
                        Contacto
                    </button>

                    {/* Mobile Contact Icon */}
                    <button
                        onClick={() => scrollToSection('contact')}
                        className="sm:hidden w-8 h-8 bg-[#991b70]/50 backdrop-blur-md rounded-full flex items-center justify-center transition-all hover:bg-[#991b70]/40 active:scale-95 border border-white/10 shadow-md"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={0.5} stroke="currentColor" className="w-4 h-4 text-white/80">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                        </svg>
                    </button>
                </motion.div>
            </motion.div>

            {/* Floating Menu Overlay */}
            <AnimatePresence>
                {isMenuOpen && (
                    <div className="fixed inset-0 z-[250] flex flex-col justify-end items-start px-5 pb-32">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-black/15 backdrop-blur-sm"
                            onClick={() => setIsMenuOpen(false)}
                        />

                        <div className="relative z-10 flex flex-col gap-3">
                            <MenuButton onClick={scrollToTop} delay={0.02}>Inicio</MenuButton>
                            <MenuButton onClick={() => scrollToFrame(67)} delay={0.1}>Servicios</MenuButton>
                            <MenuButton onClick={() => scrollToSection('gallery')} delay={0.15}>Galería</MenuButton>
                            <MenuButton onClick={() => window.open('https://instagram.com', '_blank')} delay={0.2}>Instagram</MenuButton>
                        </div>
                    </div>
                )}
            </AnimatePresence>
        </>
    );
}

function MenuButton({ children, onClick, delay }: { children: React.ReactNode, onClick: () => void, delay: number }) {
    return (
        <motion.button
            initial={{ x: -10, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -10, opacity: 0 }}
            transition={{ delay, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            onClick={onClick}
            className="bg-[#991b70]/10 backdrop-blur-md text-white/100 px-7 py-2.5 rounded-full text-[10px] font-light tracking-[0.3em] uppercase shadow-2xl hover:bg-[#991b70]/40 active:scale-95 transition-all text-left w-fit border border-white/10"
            style={{ fontFamily: 'Fashion Fetish Small Caps, sans-serif' }}
        >
            {children}
        </motion.button>
    );
}
