import { Brain, CalendarClock, ShieldCheck } from 'lucide-react';

const features = [
    {
        icon: Brain,
        title: 'AI builds your plan',
        description:
            'Tell us your goal — run a marathon, finish a course, launch a project. Our AI breaks it into daily actions with smart scheduling.',
        color: 'var(--neon)',
        bg: 'rgba(254, 14, 131, 0.12)',
    },
    {
        icon: CalendarClock,
        title: 'Schedule that adapts',
        description:
            'Drag-drop time blocks, set routines, pick rest days. Your calendar reshapes around your life — not the other way around.',
        color: 'var(--breeze)',
        bg: 'rgba(69, 65, 254, 0.12)',
    },
    {
        icon: ShieldCheck,
        title: 'Focus mode locks you in',
        description:
            'When it\'s go time, distractions disappear. Screen lock, app blocking, and a focus timer that keeps you in the zone until you\'re done.',
        color: 'var(--mint)',
        bg: 'rgba(10, 201, 192, 0.12)',
    },
];

export function FeatureHighlights() {
    return (
        <section className="features section-tight">
            <div className="container">
                <div className="features-grid">
                    {features.map((feature, index) => {
                        const Icon = feature.icon;
                        return (
                            <div className="feature-item" key={index}>
                                <div
                                    className="feature-icon-wrapper"
                                    style={{ background: feature.bg, color: feature.color }}
                                >
                                    <Icon size={24} strokeWidth={1.75} />
                                </div>
                                <h3 className="feature-title">{feature.title}</h3>
                                <p className="feature-description">{feature.description}</p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
