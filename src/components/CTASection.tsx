import { ArrowRight, Sparkles } from 'lucide-react';

export function CTASection() {
    return (
        <section className="cta-section">
            <div className="container">
                <div className="cta-content">
                    <div className="cta-icon">
                        <Sparkles size={32} />
                    </div>
                    <h2 className="cta-heading">
                        Stop planning.
                        <br />
                        Start doing.
                    </h2>
                    <p className="cta-subtitle">
                        Drop your goal — we'll build the plan, schedule your days, and
                        <br className="cta-br" />
                        keep you locked in until it's done. Free to start.
                    </p>
                    <div className="cta-buttons">
                        <button className="btn btn-primary btn-lg">
                            Start planning free
                            <ArrowRight size={16} />
                        </button>
                    </div>
                </div>

                <div className="cta-circle-wrapper">
                    <div className="cta-circle">
                        <div className="cta-circle-inner" />
                    </div>
                </div>
            </div>
        </section>
    );
}
