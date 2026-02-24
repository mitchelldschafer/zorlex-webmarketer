import { useState, useEffect } from 'react';
import { cn } from '../utils';

export function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav
            className={cn(
                'fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center justify-between px-6 py-3 rounded-[3rem] transition-all duration-500 min-w-[320px] lg:min-w-[600px]',
                scrolled
                    ? 'bg-background/80 backdrop-blur-xl border border-foreground/10 text-primary shadow-sm'
                    : 'bg-transparent text-white'
            )}
        >
            <div className={cn(
                "font-sans font-bold tracking-tight text-xl transition-colors duration-500",
                scrolled ? "text-foreground" : "text-primary"
            )}>
                Zorlex Webmarketer
            </div>
            <div className={cn(
                "hidden md:flex gap-8 font-mono text-sm transition-colors duration-500",
                scrolled ? "text-foreground/70" : "text-primary/70"
            )}>
                <a href="#features" className="hover:text-accent transition-colors">Features</a>
                <a href="#protocol" className="hover:text-accent transition-colors">Protocol</a>
            </div>
            <button className="bg-accent text-white px-5 py-2 rounded-full font-sans font-bold text-sm overflow-hidden relative group">
                <span className="relative z-10">Book A Consultation</span>
                <span className="absolute inset-0 bg-foreground scale-x-0 origin-left transition-transform duration-300 ease-out group-hover:scale-x-100 z-0"></span>
            </button>
        </nav>
    );
}
