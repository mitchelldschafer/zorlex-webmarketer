export function Footer() {
    return (
        <footer className="bg-foreground text-primary rounded-t-[4rem] px-6 md:px-12 lg:px-24 pt-24 pb-8 mt-[-4rem] relative z-20">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-24">
                    <div className="col-span-1 md:col-span-2">
                        <h2 className="font-sans font-bold text-3xl mb-4 tracking-tight">Zorlex Webmarketer</h2>
                        <p className="font-mono text-primary/60 max-w-md text-sm leading-relaxed mb-8">
                            High-performance lead infrastructure and organic deployment for home service operations. Precision tools engineered for market domination.
                        </p>

                        <div className="inline-flex items-center gap-3 bg-primary/5 border border-primary/10 rounded-full px-4 py-2">
                            <div className="w-2 h-2 rounded-full bg-accent animate-pulse shadow-[0_0_10px_rgba(230,59,46,0.8)]"></div>
                            <span className="font-mono text-xs text-primary/80 uppercase tracking-widest">System Operational</span>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-sans font-bold text-lg mb-6 text-accent">Navigation</h4>
                        <ul className="space-y-4 font-mono text-sm text-primary/70">
                            <li><a href="#features" className="hover:text-primary transition-colors hover:translate-x-1 inline-block">Diagnostic Capabilities</a></li>
                            <li><a href="#protocol" className="hover:text-primary transition-colors hover:translate-x-1 inline-block">Deployment Protocol</a></li>
                            <li><a href="#pricing" className="hover:text-primary transition-colors hover:translate-x-1 inline-block">Acquisition Tiers</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-sans font-bold text-lg mb-6 text-accent">Legal</h4>
                        <ul className="space-y-4 font-mono text-sm text-primary/70">
                            <li><a href="#" className="hover:text-primary transition-colors hover:translate-x-1 inline-block">Privacy Protocol</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors hover:translate-x-1 inline-block">Terms of Service</a></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-primary/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="font-mono text-xs text-primary/40">
                        © {new Date().getFullYear()} Zorlex Webmarketer. A branch of Zorlex AI.
                    </p>
                    <div className="font-mono text-xs text-primary/40 group cursor-pointer">
                        Engineered with <span className="text-accent group-hover:animate-pulse">precision</span>.
                    </div>
                </div>
            </div>
        </footer>
    );
}
