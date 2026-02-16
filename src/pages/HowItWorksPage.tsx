import { Target, Calendar, Clock, BarChart3, ArrowRight } from 'lucide-react';

export default function HowItWorksPage() {
    const steps = [
        {
            icon: <Target className="text-neon" size={32} />,
            title: "1. Define Your Goal",
            description: "Start with a clear objective. Whether it's running a marathon, learning a new language, or launching a side project. Tell Alavatu what you want to achieve and when.",
            color: "rgba(254, 14, 131, 0.1)"
        },
        {
            icon: <Calendar className="text-breeze" size={32} />,
            title: "2. Get Your Plan",
            description: "Our AI breaks down your goal into manageable milestones. It analyzes your timeline and creates a week-by-week roadmap, ensuring you're never overwhelmed.",
            color: "rgba(69, 65, 254, 0.1)"
        },
        {
            icon: <Clock className="text-mint" size={32} />,
            title: "3. Schedule & Focus",
            description: "Alavatu blocks time in your calendar for deep work. When it's time to execute, Focus Mode locks your distractions so you can get the work done.",
            color: "rgba(0, 240, 255, 0.1)"
        },
        {
            icon: <BarChart3 className="text-lavender" size={32} />,
            title: "4. Track Progress",
            description: "Visual feedback loops keep you motivated. See your streaks, track your hours, and watch your progress bar fill up as you get closer to your goal.",
            color: "rgba(217, 198, 255, 0.1)"
        }
    ];

    return (
        <div className="container" style={{ paddingTop: '8rem', paddingBottom: '6rem' }}>
            <div className="text-center" style={{ maxWidth: '800px', margin: '0 auto 4rem' }}>
                <h1 style={{ fontSize: '3rem', fontWeight: 700, marginBottom: '1.5rem' }}>
                    From dream to done.
                </h1>
                <p style={{ fontSize: '1.25rem', opacity: 0.8, lineHeight: 1.6 }}>
                    Alavatu isn't just a to-do list. It's a complete system for turning ambitious goals into daily execution. Here's how it works.
                </p>
            </div>

            <div className="grid" style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '2rem',
                marginTop: '4rem'
            }}>
                {steps.map((step, index) => (
                    <div key={index} style={{
                        background: 'rgba(255,255,255,0.03)',
                        border: '1px solid rgba(255,255,255,0.05)',
                        borderRadius: '1rem',
                        padding: '2rem',
                        position: 'relative',
                        overflow: 'hidden'
                    }}>
                        <div style={{
                            background: step.color,
                            width: '64px',
                            height: '64px',
                            borderRadius: '1rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginBottom: '1.5rem'
                        }}>
                            {step.icon}
                        </div>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{step.title}</h3>
                        <p style={{ opacity: 0.7, lineHeight: 1.6 }}>{step.description}</p>
                    </div>
                ))}
            </div>

            <div className="text-center" style={{ marginTop: '6rem' }}>
                <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>Ready to start?</h2>
                <button className="btn btn-primary btn-lg">
                    Start planning free
                    <ArrowRight size={16} />
                </button>
            </div>
        </div>
    )
}
