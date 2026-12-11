"use client";

import { motion } from "framer-motion";

export default function Contact() {
    return (
        <section
            id="contact"
            className="min-h-[50vh] bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-zinc-900 via-black to-black text-white flex flex-col items-center justify-center py-24 px-4 snap-start"
            style={{ maskImage: "linear-gradient(to bottom, transparent 20%, black 100px)" }}
        >

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center"
            >
                <h2 className="text-4xl md:text-6xl font-light mb-8 tracking-[0.1em] uppercase">
                    ¡Contáctanos!
                </h2>
                <p className="text-white/50 mb-16 max-w-lg mx-auto font-light">
                    Siguenos en redes sociales.
                </p>

                <div className="flex gap-8 justify-center items-center">
                    <SocialLink href="#" label="Instagram" />
                    <SocialLink href="#" label="Facebook" />
                    <SocialLink href="#" label="Tiktok" />
                    <SocialLink href="#" label="Email" />
                </div>

                <div className="mt-24 text-xs text-white/20 tracking-widest uppercase">
                    © 2026 Onirisma. Todos los derechos reservados.
                </div>
            </motion.div>
        </section>
    );
}

function SocialLink({ href, label }: { href: string, label: string }) {
    return (
        <a
            href={href}
            className="text-sm uppercase tracking-widest border-b border-transparent hover:border-white transition-colors pb-1"
        >
            {label}
        </a>
    );
}
