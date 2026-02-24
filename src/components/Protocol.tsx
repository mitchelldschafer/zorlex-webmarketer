import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
    {
        num: "01",
        title: "Diagnostic Assessment",
        desc: "We analyze your current digital footprint, local search deficiencies, and competitor lead volume.",
        icon: <CircleWaveIcon />
    },
    {
        num: "02",
        title: "Infrastructure Deployment",
        desc: "Rapid construction of your high-conversion primary asset (website) and local profile synchronization.",
        icon: <GridLaserIcon />
    },
    {
        num: "03",
        title: "Market Domination",
        desc: "Continuous organic SEO injection. Ranking ascension. Reliable, predictable lead flow.",
        icon: <EKGPulseIcon />
    }
];

export function Protocol() {
    const container = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const cards = gsap.utils.toArray<HTMLElement>('.protocol-card');

            cards.forEach((card, i) => {
                if (i === cards.length - 1) return; // Don't shrink the last card

                ScrollTrigger.create({
                    trigger: card,
                    start: 'top top',
                    pin: true,
                    pinSpacing: false,
                    endTrigger: '.protocol-section-end',
                    end: 'bottom bottom',
                    animation: gsap.to(card, {
                        scale: 0.9,
                        opacity: 0.5,
                        filter: 'blur(10px)',
                        ease: "none"
                    }),
                    scrub: true,
                });
            });
        }, container);
        return () => ctx.revert();
    }, []);

    return (
        <section id="protocol" ref={container} className="bg-background relative pb-[100px]">
            <div className="pt-32 pb-16 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto">
                <h2 className="font-serif italic text-4xl md:text-5xl lg:text-7xl text-foreground">
                    Deployment Protocol.
                </h2>
            </div>

            <div className="relative">
                {steps.map((step, idx) => (
                    <div
                        key={step.num}
                        className="protocol-card h-[100dvh] w-full flex items-center justify-center p-6 sticky top-0"
                        style={{ zIndex: idx }}
                    >
                        <div className="w-full max-w-5xl bg-primary border border-foreground/10 rounded-[2rem] h-[80vh] flex flex-col md:flex-row overflow-hidden shadow-xl">
                            {/* Graphic Side */}
                            <div className="w-full md:w-1/2 bg-foreground text-primary relative flex items-center justify-center overflow-hidden h-1/2 md:h-full">
                                {step.icon}
                                <div className="absolute top-6 left-6 font-mono text-sm opacity-50">SYSTEM_OP: {step.num}</div>
                            </div>

                            {/* Content Side */}
                            <div className="w-full md:w-1/2 p-8 md:p-16 flex flex-col justify-center bg-primary">
                                <div className="font-mono text-accent text-lg mb-4">{step.num} //</div>
                                <h3 className="font-sans font-bold text-3xl md:text-5xl text-foreground mb-6">{step.title}</h3>
                                <p className="font-mono text-foreground/60 leading-relaxed text-sm md:text-base max-w-md">
                                    {step.desc}
                                </p>

                                <div className="mt-auto pt-8 border-t border-foreground/10 flex items-center gap-4">
                                    <div className="h-2 w-2 rounded-full bg-accent animate-pulse"></div>
                                    <span className="font-mono text-xs text-foreground/40 uppercase tracking-widest">Protocol Active</span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
                {/* Helper div to determine scroll end */}
                <div className="protocol-section-end h-[1px] w-full mt-[100vh]"></div>
            </div>
        </section>
    );
}

// Icons with raw/brutalist geometry and animations
function CircleWaveIcon() {
    return (
        <div className="relative w-64 h-64 flex items-center justify-center opacity-80 mix-blend-screen">
            <svg className="absolute w-full h-full animate-[spin_20s_linear_infinite]" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" fill="none" stroke="#E8E4DD" strokeWidth="1" strokeDasharray="4 8" />
            </svg>
            <svg className="absolute w-3/4 h-3/4 animate-[spin_15s_linear_infinite_reverse]" viewBox="0 0 100 100">
                <rect x="25" y="25" width="50" height="50" fill="none" stroke="#E63B2E" strokeWidth="0.5" transform="rotate(45 50 50)" />
            </svg>
        </div>
    )
}

function GridLaserIcon() {
    return (
        <div className="relative w-full h-full opacity-80 min-h-[300px]">
            {/* Grid Pattern */}
            <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(#E8E4DD 1px, transparent 1px)', backgroundSize: '20px 20px', opacity: 0.1 }}></div>
            {/* Laser line moving vertically */}
            <div className="absolute top-0 left-0 w-full h-1 shadow-[0_0_20px_#E63B2E] bg-accent opacity-50 animate-[translateY_4s_ease-in-out_infinite_alternate]" style={{
                animationName: 'scan'
            }}></div>
            <style>{`
        @keyframes scan {
          0% { transform: translateY(0); }
          100% { transform: translateY(100vh); }
        }
      `}</style>
        </div>
    )
}

function EKGPulseIcon() {
    return (
        <div className="w-full h-32 flex items-center justify-center px-12 opacity-80">
            <svg className="w-full text-accent drop-shadow-[0_0_8px_rgba(230,59,46,0.8)]" viewBox="0 0 500 100" fill="none" stroke="currentColor" strokeWidth="4" strokeLinejoin="miter">
                <path
                    d="M0,50 L100,50 L125,20 L150,80 L175,10 L200,90 L225,40 L250,60 L275,50 L500,50"
                    strokeDasharray="1000"
                    strokeDashoffset="1000"
                    className="animate-[dash_3s_linear_infinite]"
                />
            </svg>
            <style>{`
        @keyframes dash {
          to { stroke-dashoffset: 0; }
        }
      `}</style>
        </div>
    )
}
