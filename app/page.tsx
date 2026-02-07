import OnirismaScroll from "@/components/OnirismaScroll";
import Header from "@/components/Header";
import Contact from "@/components/Contact";

export default function Home() {
    return (
        <main className="relative w-full">
            <Header />
            <OnirismaScroll />
            <Contact />

            {/* Optional Overlay Content - can be expanded later */}
            <div className="fixed top-0 left-0 w-full h-screen pointer-events-none flex items-center justify-center z-50 mix-blend-difference">
                <h1 className="text-4xl md:text-6xl font-bold text-white/10 uppercase tracking-[0.5em] opacity-50">

                </h1>
            </div>
        </main>
    );
}
