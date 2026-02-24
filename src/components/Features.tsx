import { useEffect, useRef, useState } from 'react';
import { cn } from '../utils';

export function Features() {
    return (
        <section id="features" className="py-32 px-6 md:px-12 lg:px-24 bg-background">
            <div className="max-w-7xl mx-auto">
                <div className="mb-20">
                    <h2 className="font-serif italic text-4xl md:text-5xl lg:text-7xl text-foreground">
                        Operational Capabilities.
                    </h2>
                    <p className="font-mono text-foreground/60 mt-4 max-w-xl">
                        Precision tools deployed to capture, convert, and scale local market share.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <DiagnosticShuffler />
                    <TelemetryTypewriter />
                    <CursorProtocolScheduler />
                </div>
            </div>
        </section>
    );
}

// Card 1: Diagnostic Shuffler (Value Prop 1: Build & Host Websites)
function DiagnosticShuffler() {
    const [cards, setCards] = useState([
        { id: 1, label: 'Architecture', val: 'Vite/React Build' },
        { id: 2, label: 'Deployment', val: 'Edge Hoster' },
        { id: 3, label: 'Performance', val: '< 1s LCP' }
    ]);

    useEffect(() => {
        const timer = setInterval(() => {
            setCards(prev => {
                const next = [...prev];
                const last = next.pop();
                if (last) next.unshift(last);
                return next;
            });
        }, 3000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="bg-primary border border-foreground/10 rounded-[2rem] p-8 shadow-sm flex flex-col h-[400px] overflow-hidden group">
            <h3 className="font-sans font-bold text-2xl text-foreground mb-2">Build & Host</h3>
            <p className="font-mono text-sm text-foreground/60 mb-8">Rapid deployment of high-converting lead structures.</p>

            <div className="relative flex-1 mt-auto flex items-end justify-center pb-4">
                {cards.map((card, idx) => {
                    const isTop = idx === 0;
                    return (
                        <div
                            key={card.id}
                            className={cn(
                                "absolute w-[90%] left-[5%] bg-background border border-foreground/20 rounded-xl p-4 transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)]",
                                isTop ? "translate-y-0 opacity-100 z-30 scale-100 shadow-md" :
                                    idx === 1 ? "-translate-y-4 opacity-80 z-20 scale-[0.95]" :
                                        "-translate-y-8 opacity-40 z-10 scale-[0.9]"
                            )}
                        >
                            <div className="text-[10px] uppercase font-mono text-accent mb-1">{card.label}</div>
                            <div className="font-sans font-bold text-foreground">{card.val}</div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

// Card 2: Telemetry Typewriter (Value Prop 2: SEO Optimization)
function TelemetryTypewriter() {
    const [text, setText] = useState('');
    const fullText = "Initializing local search domination protocol... Indexing keywords... Analyzing competitor backlinks... Executing on-page optimization payload... Ranking acquired.";

    useEffect(() => {
        let i = 0;
        const timer = setInterval(() => {
            setText(fullText.slice(0, i));
            i++;
            if (i > fullText.length) {
                clearInterval(timer);
                setTimeout(() => { i = 0; }, 5000); // Loop logic could go here
            }
        }, 50);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="bg-foreground text-primary rounded-[2rem] p-8 shadow-lg flex flex-col h-[400px]">
            <div className="flex justify-between items-center mb-8">
                <h3 className="font-sans font-bold text-2xl">SEO Engine</h3>
                <div className="flex items-center gap-2 text-accent font-mono text-xs animate-pulse">
                    <div className="w-2 h-2 rounded-full bg-accent"></div>
                    LIVE FEED
                </div>
            </div>
            <p className="font-mono text-sm text-primary/60 mb-auto">Algorithmic manipulation for sustained first-page presence.</p>

            <div className="bg-primary/5 rounded-xl p-4 flex-1 font-mono text-sm leading-relaxed text-accent">
                <span className="text-primary/40 mr-2">{'>'}</span>
                {text}
                <span className="inline-block w-2 h-4 bg-accent animate-pulse ml-1 align-middle"></span>
            </div>
        </div>
    );
}

// Card 3: Cursor Protocol Scheduler (Value Prop 3: Profiles - Yelp/Angi)
function CursorProtocolScheduler() {
    const cursorRef = useRef<SVGSVGElement>(null);
    const [activeDay, setActiveDay] = useState<number | null>(null);

    useEffect(() => {
        // A simple CSS/state based animation sequence replicating the protocol
        let step = 0;
        const timer = setInterval(() => {
            step++;
            const currentStep = step % 4;

            if (currentStep === 0) {
                if (cursorRef.current) {
                    cursorRef.current.style.transform = 'translate(10px, 10px)';
                    cursorRef.current.style.opacity = '1';
                }
                setActiveDay(null);
            } else if (currentStep === 1) {
                if (cursorRef.current) {
                    cursorRef.current.style.transform = 'translate(120px, 40px)';
                }
            } else if (currentStep === 2) {
                if (cursorRef.current) {
                    cursorRef.current.style.transform = 'translate(120px, 40px) scale(0.9)';
                }
                setActiveDay(3); // Wednesday
            } else {
                if (cursorRef.current) {
                    cursorRef.current.style.transform = 'translate(20px, 120px)';
                    cursorRef.current.style.opacity = '0';
                }
            }
        }, 1500);

        return () => clearInterval(timer);
    }, []);

    return (
        <div className="bg-primary border border-foreground/10 rounded-[2rem] p-8 shadow-sm flex flex-col h-[400px] relative overflow-hidden">
            <h3 className="font-sans font-bold text-2xl text-foreground mb-2">Network Sync</h3>
            <p className="font-mono text-sm text-foreground/60 mb-8">Automated profile management across Yelp, Angi, & Google.</p>

            <div className="mt-auto bg-background rounded-xl p-4 relative border border-foreground/10">
                <div className="grid grid-cols-7 gap-1 text-center font-mono text-xs text-foreground/40 mb-2">
                    {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => <div key={i}>{d}</div>)}
                </div>
                <div className="grid grid-cols-7 gap-1">
                    {Array.from({ length: 14 }).map((_, i) => (
                        <div
                            key={i}
                            className={cn(
                                "aspect-square rounded border transition-colors duration-300",
                                activeDay === i ? "bg-accent border-accent" : "border-foreground/10 bg-primary"
                            )}
                        />
                    ))}
                </div>

                {/* Animated SVG Cursor */}
                <svg
                    ref={cursorRef}
                    className="absolute top-0 left-0 w-6 h-6 text-foreground transition-all duration-[800ms] ease-in-out pointer-events-none drop-shadow-md z-10"
                    viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                    style={{ transform: 'translate(10px, 10px)' }}
                >
                    <path d="m3 3 7.07 16.97 2.51-7.39 7.39-2.51L3 3z" />
                    <path d="m13 13 6 6" />
                </svg>

                <div className="mt-4 flex justify-between items-center border-t border-foreground/10 pt-4">
                    <span className="font-sans text-xs font-bold text-foreground">Syncing Profiles...</span>
                    <div className="bg-accent/20 text-accent px-2 py-1 rounded text-xs font-mono">SAVE</div>
                </div>
            </div>
        </div>
    );
}
