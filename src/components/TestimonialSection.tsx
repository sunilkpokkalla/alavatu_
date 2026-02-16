export function TestimonialSection() {
    return (
        <section className="testimonial section">
            <div className="container container-narrow">
                <div className="testimonial-content">
                    <h2 className="section-heading">
                        Plans are easy.
                        <br />
                        <span className="heading-accent">Following through is hard.</span>
                    </h2>
                    <div className="testimonial-body">
                        <p>
                            Every productivity app gives you a to-do list. Then leaves you
                            alone with it. You get overwhelmed, skip a day, lose momentum,
                            and give up.
                        </p>
                        <p>
                            Alavatu is different. It doesn't just plan — it{' '}
                            <strong>schedules, reminds, and locks you in</strong>. Focus mode
                            blocks distractions. AI nudges you when you fall behind. And
                            every small win gets celebrated.
                        </p>
                        <p>
                            Whether it's training for a marathon or finishing a Python course,{' '}
                            <strong>Alavatu makes sure the plan actually happens.</strong>
                        </p>
                    </div>
                </div>

                <div className="testimonial-cards">
                    <div className="testimonial-card">
                        <p className="testimonial-quote">
                            "I told it I wanted to run a half-marathon in 6 weeks. It built
                            my entire training plan and scheduled my runs. I just showed up."
                        </p>
                        <div className="testimonial-author">
                            <div className="testimonial-avatar" style={{ background: 'rgba(69, 65, 254, 0.3)' }}>K</div>
                            <div>
                                <div className="testimonial-name">Kami R.</div>
                                <div className="testimonial-role">Ran first half-marathon</div>
                            </div>
                        </div>
                    </div>
                    <div className="testimonial-card">
                        <p className="testimonial-quote">
                            "Focus mode is a game changer. I finished my entire AWS cert course
                            in 3 weeks because it literally blocked everything else."
                        </p>
                        <div className="testimonial-author">
                            <div className="testimonial-avatar" style={{ background: 'rgba(254, 14, 131, 0.3)' }}>A</div>
                            <div>
                                <div className="testimonial-name">Arjun M.</div>
                                <div className="testimonial-role">AWS certified in 3 weeks</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
