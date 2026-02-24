import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export function Hero() {
    const container = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                '.hero-el',
                { y: 40, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1.2,
                    stagger: 0.08,
                    ease: 'power3.out',
                    delay: 0.2
                }
            );
        }, container);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={container} className="relative h-[100dvh] w-full flex items-end pb-24 px-6 md:px-12 lg:px-24">
            {/* Background Image - Concrete/Industrial vibe per Preset C */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1541888086-63e3d6411f19?q=80&w=2670&auto=format&fit=crop"
                    alt="Concrete structure"
                    className="w-full h-full object-cover"
                />
                {/* Primary-to-black gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/80 to-transparent"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 w-full max-w-4xl text-primary">
                <h1 className="flex flex-col gap-2">
                    {/* Preset C Strategy: "[Direct verb] the" (Bold Sans) / "[System noun]." (Massive Serif Italic) */}
                    <span className="hero-el font-sans font-bold text-3xl md:text-5xl lg:text-6xl tracking-tight uppercase">
                        Dominate the
                    </span>
                    <span className="hero-el font-serif italic text-6xl md:text-8xl lg:text-[9rem] leading-none text-accent">
                        Local Grid.
                    </span>
                </h1>

                <p className="hero-el font-mono text-lg md:text-xl text-primary/80 mt-8 max-w-xl">
                    Zorlex Webmarketer. High-performance lead infrastructure and organic deployment for home service operations.
                </p>

                <div className="hero-el mt-12 flex gap-4">
                    <button className="bg-accent text-primary px-8 py-4 rounded-full font-sans font-bold text-lg hover:shadow-[0_0_40px_-10px_rgba(230,59,46,0.6)] group relative overflow-hidden">
                        <span className="relative z-10">Book A Consultation</span>
                        <span className="absolute inset-0 bg-primary/20 scale-x-0 origin-left transition-transform duration-300 ease-out group-hover:scale-x-100 z-0"></span>
                    </button>
                </div>
            </div>
        </section>
    );
}
