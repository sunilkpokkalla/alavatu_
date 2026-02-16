import { ArrowRight, Sparkles } from 'lucide-react';

export function HeroSection() {
    return (
        <section className="hero">
            <div className="hero-bg-orbs">
                <div className="hero-orb hero-orb--1" />
                <div className="hero-orb hero-orb--2" />
                <div className="hero-orb hero-orb--3" />
            </div>
            <div className="container hero-container">
                <div className="hero-content">
                    <div className="hero-badge">
                        <Sparkles size={14} />
                        <span>AI-powered goal planning</span>
                    </div>
                    <h1 className="hero-title">
                        Think it. Plan it.
                        <br />
                        <span className="hero-title-accent">Crush it.</span>
                    </h1>
                    <p className="hero-subtitle">
                        Drop your goal — marathon, course, side project — and
                        <br className="hero-br" />
                        Alavatu builds the plan, schedules your days, and keeps you locked in.
                    </p>
                    <div className="hero-buttons">
                        <button className="btn btn-primary">
                            Start planning free
                            <ArrowRight size={16} />
                        </button>
                        <button className="btn btn-secondary">
                            See how it works
                        </button>
                    </div>
                </div>

                <div className="hero-image-wrapper">
                    <div className="hero-glow" />
                    <div className="hero-image-container">
                        <img
                            src="/dashboard-preview.png"
                            alt="Alavatu goal planning dashboard showing AI-generated schedules, focus timer, and progress tracking"
                            className="hero-dashboard-img"
                        />
                    </div>
                    {/* Floating decorative elements */}
                    <div className="hero-float hero-float--1">🎯</div>
                    <div className="hero-float hero-float--2">📅</div>
                    <div className="hero-float hero-float--3">🚀</div>
                    <div className="hero-float hero-float--4">✨</div>
                </div>
            </div>
        </section>
    );
}
