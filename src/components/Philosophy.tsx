import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function Philosophy() {
    const container = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLParagraphElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Split text animation logic
            const textElement = textRef.current;
            if (textElement) {
                gsap.fromTo(
                    textElement.children,
                    { opacity: 0, y: 30 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 1,
                        stagger: 0.1,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: container.current,
                            start: 'top 70%',
                        }
                    }
                );
            }
        }, container);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={container} className="relative py-40 px-6 md:px-12 lg:px-24 bg-foreground overflow-hidden">
            {/* Parallaxing organic texture image at low opacity per preset C specs - raw texture */}
            <div className="absolute inset-0 z-0 opacity-[0.03]">
                <img
                    src="https://images.unsplash.com/photo-1518005020951-eccb494ad742?q=80&w=2755&auto=format&fit=crop"
                    alt="Concrete texture"
                    className="w-full h-full object-cover grayscale"
                />
            </div>

            <div className="relative z-10 max-w-5xl mx-auto flex flex-col gap-16">
                <p className="font-mono text-primary/60 text-xl max-w-2xl text-balance">
                    Most digital agencies focus on: decorative brochures that sit idle in the local search index.
                </p>

                <p ref={textRef} className="font-serif italic text-4xl md:text-5xl lg:text-[5rem] leading-none text-primary max-w-4xl tracking-tight text-balance">
                    <span className="inline-block mr-4">We</span>
                    <span className="inline-block mr-4">focus</span>
                    <span className="inline-block mr-4">on:</span>
                    <span className="inline-block text-accent">engineering</span>
                    <span className="inline-block ml-4 mr-4">client</span>
                    <span className="inline-block mr-4">acquisition</span>
                    <span className="inline-block mr-4">engines.</span>
                </p>
            </div>
        </section>
    );
}
