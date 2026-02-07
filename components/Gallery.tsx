"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";

// Duplicate images to create a denser grid for the 3D effect
const baseImages = [
    { id: 1, src: "/assets/gallery/bts_01.png", alt: "Production Detail 01" },
    { id: 2, src: "/assets/gallery/bts_02.png", alt: "Production Detail 02" },
    { id: 3, src: "/assets/gallery/bts_03.png", alt: "Production Detail 03" },
    { id: 4, src: "/assets/gallery/bts_04.png", alt: "Production Detail 04" },
    { id: 5, src: "/assets/gallery/bts_05.png", alt: "Production Detail 05" },
    { id: 6, src: "/assets/gallery/bts_06.avif", alt: "Production Detail 06" },
    { id: 7, src: "/assets/gallery/bts_07.avif", alt: "Production Detail 07" },
];

// Double the items for a full 3D grid experience (14 items)
const galleryItems = [
    ...baseImages,
    ...baseImages.map(img => ({ ...img, id: img.id + 7 })),
];

export default function Gallery() {
    const [selectedId, setSelectedId] = useState<number | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    // Parallax Transforms
    const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
    const y2 = useTransform(scrollYProgress, [0, 1], [-100, 100]);
    const y3 = useTransform(scrollYProgress, [0, 1], [0, -100]);

    // Distribute items into 3 columns
    const col1 = galleryItems.filter((_, i) => i % 3 === 0);
    const col2 = galleryItems.filter((_, i) => i % 3 === 1);
    const col3 = galleryItems.filter((_, i) => i % 3 === 2);

    return (
        <section ref={containerRef} className="min-h-screen bg-transparent text-white py-24 flex flex-col justify-center overflow-hidden">

            <div className="relative w-full h-[100vh] flex items-center justify-center">
                {/* 3D Perspective Container */}
                <div
                    className="relative w-full max-w-7xl h-full flex justify-center gap-6 md:gap-8 px-4"
                    style={{
                        perspective: "1000px",
                        transformStyle: "preserve-3d",
                    }}
                >
                    {/* Column 1 */}
                    <motion.div
                        style={{ y: y1, rotateX: 5, rotateY: 5 }}
                        className="flex flex-col gap-6 w-1/3 pt-12"
                    >
                        {col1.map(img => <GalleryCard key={img.id} img={img} setSelectedId={setSelectedId} />)}
                    </motion.div>

                    {/* Column 2 - Offset Start */}
                    <motion.div
                        style={{ y: y2, rotateX: 5, rotateY: 5 }}
                        className="flex flex-col gap-6 w-1/3 -mt-24"
                    >
                        {col2.map(img => <GalleryCard key={img.id} img={img} setSelectedId={setSelectedId} />)}
                    </motion.div>

                    {/* Column 3 */}
                    <motion.div
                        style={{ y: y3, rotateX: 5, rotateY: 5 }}
                        className="flex flex-col gap-6 w-1/3 pt-12"
                    >
                        {col3.map(img => <GalleryCard key={img.id} img={img} setSelectedId={setSelectedId} />)}
                    </motion.div>

                </div>
            </div>


            {/* Lightbox / Overlay */}
            <AnimatePresence>
                {selectedId && (
                    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/95 backdrop-blur-md">
                        <div
                            className="absolute inset-0"
                            onClick={() => setSelectedId(null)}
                        />

                        {galleryItems.map((img) => {
                            if (img.id === selectedId) {
                                return (
                                    <motion.div
                                        layoutId={`card-${img.id}`}
                                        key={img.id}
                                        className="relative w-full max-w-6xl max-h-[90vh] aspect-video bg-black border border-white/20 shadow-2xl z-[210] rounded-lg overflow-hidden"
                                    >
                                        <motion.img
                                            src={img.src}
                                            alt={img.alt}
                                            className="w-full h-full object-contain"
                                        />
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setSelectedId(null);
                                            }}
                                            className="absolute top-6 right-6 text-white hover:text-red-500 mix-blend-difference bg-black/50 rounded-full p-2 backdrop-blur-md"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                            </svg>
                                        </button>
                                        <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black to-transparent">
                                            <h3 className="text-xl md:text-3xl font-light tracking-[0.1em] uppercase">{img.alt}</h3>
                                        </div>
                                    </motion.div>
                                );
                            }
                            return null;
                        })}
                    </div>
                )}
            </AnimatePresence>
        </section>
    );
}

function GalleryCard({ img, setSelectedId }: { img: any, setSelectedId: (id: number) => void }) {
    return (
        <motion.div
            layoutId={`card-${img.id}`}
            onClick={() => setSelectedId(img.id)}
            whileHover={{ scale: 1.05, zIndex: 10, boxShadow: "0 20px 40px rgba(0,0,0,0.5)" }}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="relative cursor-pointer group rounded-xl overflow-hidden aspect-[3/4] border border-white/10 bg-white/5 backdrop-blur-sm shadow-lg w-full"
        >
            <motion.img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-100"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <span className="text-xs tracking-widest uppercase text-white/80 font-mono">
                    {img.alt}
                </span>
            </div>
        </motion.div>
    );
}
