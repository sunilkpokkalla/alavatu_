import { Check, X } from 'lucide-react';

export default function PricingPage() {
    const plans = [
        {
            name: "Starter",
            price: "$0",
            period: "forever",
            description: "Perfect for tracking simple habits and building consistency.",
            features: [
                "Track up to 3 habits",
                "1 Active Goal",
                "Basic Analytics",
                "7-day history"
            ],
            notIncluded: [
                "AI Plan Generation",
                "Focus Mode",
                "Unlimited Goals"
            ],
            cta: "Start Free",
            popular: false,
            color: "var(--white)"
        },
        {
            name: "Pro",
            price: "$12",
            period: "/month",
            description: "The complete system for ambitious goal achievers.",
            features: [
                "Unlimited Habits & Goals",
                "AI Plan Generation",
                "Focus Mode & App Blocking",
                "Advanced Analytics & Heatmaps",
                "Unlimited History",
                "Priority Support"
            ],
            notIncluded: [],
            cta: "Get Started",
            popular: true,
            color: "var(--breeze)"
        },
        {
            name: "Team",
            price: "$49",
            period: "/month",
            description: "For accountability groups and small teams.",
            features: [
                "Everything in Pro",
                "Up to 5 Team Members",
                "Group Challenges",
                "Leaderboards",
                "Team Analytics",
                "Admin Controls"
            ],
            notIncluded: [],
            cta: "Contact Sales",
            popular: false,
            color: "var(--neon)"
        }
    ];

    return (
        <div className="container" style={{ paddingTop: '8rem', paddingBottom: '6rem' }}>
            <div className="text-center" style={{ maxWidth: '800px', margin: '0 auto 4rem' }}>
                <h1 style={{ fontSize: '3rem', fontWeight: 700, marginBottom: '1.5rem' }}>
                    Invest in your potential.
                </h1>
                <p style={{ fontSize: '1.25rem', opacity: 0.8, lineHeight: 1.6 }}>
                    Simple, transparent pricing. No contracts. Cancel anytime.
                </p>
            </div>

            <div className="grid" style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '2rem',
                alignItems: 'start'
            }}>
                {plans.map((plan, index) => (
                    <div key={index} style={{
                        background: 'rgba(255,255,255,0.03)',
                        border: plan.popular ? `1px solid ${plan.color}` : '1px solid rgba(255,255,255,0.05)',
                        borderRadius: '1.5rem',
                        padding: '2.5rem',
                        position: 'relative',
                        overflow: 'hidden',
                        boxShadow: plan.popular ? `0 0 30px ${plan.color}20` : 'none'
                    }}>
                        {plan.popular && (
                            <div style={{
                                position: 'absolute',
                                top: 0,
                                right: 0,
                                background: plan.color,
                                color: 'white',
                                padding: '0.25rem 1rem',
                                borderBottomLeftRadius: '1rem',
                                fontWeight: 600,
                                fontSize: '0.875rem'
                            }}>
                                MOST POPULAR
                            </div>
                        )}

                        <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: plan.popular ? plan.color : 'inherit' }}>{plan.name}</h3>
                        <div style={{ display: 'flex', alignItems: 'baseline', marginBottom: '1rem' }}>
                            <span style={{ fontSize: '3rem', fontWeight: 700 }}>{plan.price}</span>
                            <span style={{ fontSize: '1rem', opacity: 0.6, marginLeft: '0.25rem' }}>{plan.period}</span>
                        </div>
                        <p style={{ opacity: 0.7, marginBottom: '2rem', minHeight: '3rem' }}>{plan.description}</p>

                        <button className="btn" style={{
                            width: '100%',
                            background: plan.popular ? plan.color : 'rgba(255,255,255,0.1)',
                            color: plan.popular ? 'white' : 'white',
                            border: 'none',
                            padding: '1rem',
                            borderRadius: '0.75rem',
                            fontWeight: 600,
                            fontSize: '1rem',
                            cursor: 'pointer',
                            marginBottom: '2rem',
                            transition: 'all 0.2s'
                        }}>
                            {plan.cta}
                        </button>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {plan.features.map((feature, i) => (
                                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                    <div style={{
                                        background: plan.popular ? `${plan.color}20` : 'rgba(255,255,255,0.1)',
                                        borderRadius: '50%',
                                        padding: '0.25rem',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                    }}>
                                        <Check size={12} color={plan.popular ? plan.color : 'white'} />
                                    </div>
                                    <span style={{ fontSize: '0.95rem' }}>{feature}</span>
                                </div>
                            ))}
                            {plan.notIncluded.map((feature, i) => (
                                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', opacity: 0.4 }}>
                                    <div style={{
                                        padding: '0.25rem',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                    }}>
                                        <X size={14} />
                                    </div>
                                    <span style={{ fontSize: '0.95rem' }}>{feature}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            <div style={{ marginTop: '6rem' }}>
                <h2 className="text-center" style={{ marginBottom: '2rem' }}>Frequently Asked Questions</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>
                    <div style={{ background: 'rgba(255,255,255,0.02)', padding: '2rem', borderRadius: '1rem' }}>
                        <h4 style={{ marginBottom: '0.5rem', fontWeight: 600 }}>Can I switch plans later?</h4>
                        <p style={{ opacity: 0.7 }}>Yes, you can upgrade or downgrade at any time. Changes take effect at the start of the next billing cycle.</p>
                    </div>
                    <div style={{ background: 'rgba(255,255,255,0.02)', padding: '2rem', borderRadius: '1rem' }}>
                        <h4 style={{ marginBottom: '0.5rem', fontWeight: 600 }}>Is there a free trial?</h4>
                        <p style={{ opacity: 0.7 }}>We offer a 14-day free trial for the Pro plan so you can experience the full power of Alavatu risk-free.</p>
                    </div>
                </div>
            </div>
        </div>
    )
}
