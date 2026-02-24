import { Check } from 'lucide-react';

export function Pricing() {
    const tiers = [
        {
            name: "Local Pulse",
            desc: "Essential digital infrastructure for single-location home service operators.",
            price: "$299",
            features: [
                "High-performance website",
                "Basic SEO integration",
                "Monthly performance report",
                "Standard support"
            ],
            pop: false
        },
        {
            name: "Market Domination",
            desc: "Aggressive organic deployment and multi-network synchronization.",
            price: "$799",
            features: [
                "Advanced SEO protocol",
                "Yelp/Angi profile syncing",
                "Automated review capture",
                "Conversion optimization",
                "Priority support"
            ],
            pop: true
        },
        {
            name: "Enterprise Grid",
            desc: "Full-scale custom ecosystem for multi-state or franchise operations.",
            price: "Custom",
            features: [
                "Multi-city SEO framework",
                "Custom API integrations",
                "Dedicated account manager",
                "24/7 technical priority",
                "Quarterly strategy offsites"
            ],
            pop: false
        }
    ];

    return (
        <section className="py-32 px-6 md:px-12 lg:px-24 bg-background">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-20">
                    <h2 className="font-serif italic text-4xl md:text-5xl lg:text-6xl text-foreground">
                        Acquisition Tiers.
                    </h2>
                    <p className="font-mono text-foreground/60 mt-4 max-w-xl mx-auto">
                        Transparent pricing models for infrastructure deployment.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
                    {tiers.map((tier) => (
                        <div
                            key={tier.name}
                            className={`rounded-[2rem] p-8 transition-transform duration-500 hover:-translate-y-2 ${tier.pop
                                    ? 'bg-foreground text-primary shadow-2xl scale-105 border-none'
                                    : 'bg-primary text-foreground border border-foreground/10'
                                }`}
                        >
                            <h3 className="font-sans font-bold text-2xl mb-2">{tier.name}</h3>
                            <p className={`font-mono text-sm leading-relaxed mb-8 h-12 ${tier.pop ? 'text-primary/70' : 'text-foreground/60'}`}>
                                {tier.desc}
                            </p>

                            <div className="mb-8">
                                <span className="font-sans font-bold text-5xl">{tier.price}</span>
                                {tier.price !== "Custom" && <span className={`font-mono text-sm ml-2 ${tier.pop ? 'text-primary/50' : 'text-foreground/50'}`}>/mo</span>}
                            </div>

                            <button className={`w-full py-4 rounded-full font-sans font-bold transition-all duration-300 hover:scale-105 mb-8 overflow-hidden relative group ${tier.pop
                                    ? 'bg-accent text-white shadow-[0_0_30px_-10px_rgba(230,59,46,0.6)]'
                                    : 'bg-foreground text-primary'
                                }`}>
                                <span className="relative z-10">Deploy Now</span>
                                <span className={`absolute inset-0 scale-x-0 origin-left transition-transform duration-300 ease-out group-hover:scale-x-100 z-0 ${tier.pop ? 'bg-primary/20' : 'bg-accent/20'
                                    }`}></span>
                            </button>

                            <ul className="space-y-4">
                                {tier.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-start gap-3">
                                        <Check className={`w-5 h-5 shrink-0 ${tier.pop ? 'text-accent' : 'text-foreground/40'}`} />
                                        <span className="font-mono text-sm">{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
