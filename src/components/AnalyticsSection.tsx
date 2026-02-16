import {
    Target,
    Calendar,
    Timer,
    TrendingUp,
    CheckCircle2,
    Play,
    Lock,
    Sparkles,
    BarChart3,
    Mic,
    ArrowRight,
} from 'lucide-react';

/* ── Goal Planner Visual ── */
function GoalPlannerVisual() {
    const weeks = [
        { week: 'Week 1', tasks: ['3×2km easy run', 'Stretch 15 min', 'Rest day'], done: true },
        { week: 'Week 2', tasks: ['3×3km run', 'Core workout', 'Recovery'], done: true },
        { week: 'Week 3', tasks: ['2×4km + 1×5km', 'Hill sprints', 'Yoga'], done: false, active: true },
        { week: 'Week 4', tasks: ['3×5km tempo', 'Cross-training', 'Long 8km'], done: false },
        { week: 'Week 5', tasks: ['Taper 3km', 'Rest', '🏁 Race Day!'], done: false },
    ];

    return (
        <div className="showcase-visual showcase-visual--planner">
            <div className="sv-planner-goal">
                <div className="sv-planner-badge">Active Goal</div>
                <div className="sv-planner-title">Run a marathon in 5 weeks</div>
                <div className="sv-planner-meta">
                    <span>🗓️ Jan 6 → Feb 10</span>
                    <span className="sv-planner-pct">40%</span>
                </div>
                <div className="sv-progress-track">
                    <div className="sv-progress-fill" style={{ width: '40%' }} />
                </div>
            </div>
            <div className="sv-planner-timeline">
                {weeks.map((w, i) => (
                    <div key={i} className={`sv-week ${w.done ? 'sv-week--done' : ''} ${w.active ? 'sv-week--active' : ''}`}>
                        <div className="sv-week-marker">
                            {w.done ? <CheckCircle2 size={12} /> : <div className="sv-week-dot" />}
                        </div>
                        <div className="sv-week-body">
                            <div className="sv-week-label">{w.week}</div>
                            <div className="sv-week-chips">
                                {w.tasks.map((t, j) => (
                                    <span key={j} className="sv-chip">{t}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

/* ── Schedule Visual ── */
function ScheduleVisual() {
    const blocks = [
        { time: '6 AM', label: 'Morning Run — 3km', color: 'var(--neon)', dur: '45 min' },
        { time: '9 AM', label: 'Deep work — Project', color: 'var(--breeze)', dur: '2h' },
        { time: '2 PM', label: 'Python Course Ch.8', color: 'var(--mint)', dur: '1.5h' },
        { time: '7 PM', label: 'Evening Journal', color: 'var(--lavender)', dur: '30 min' },
    ];

    return (
        <div className="showcase-visual showcase-visual--schedule">
            <div className="sv-schedule-header">
                <span className="sv-schedule-day">Tuesday, Feb 4</span>
                <span className="sv-schedule-count">4 blocks</span>
            </div>
            <div className="sv-schedule-list">
                {blocks.map((b, i) => (
                    <div key={i} className="sv-block">
                        <div className="sv-block-time">{b.time}</div>
                        <div className="sv-block-bar" style={{ borderLeftColor: b.color }}>
                            <span className="sv-block-label">{b.label}</span>
                            <span className="sv-block-dur">{b.dur}</span>
                        </div>
                    </div>
                ))}
            </div>
            <div className="sv-schedule-btns">
                <button className="sv-btn">+ Add block</button>
                <button className="sv-btn sv-btn--accent">⚡ Quick routine</button>
            </div>
        </div>
    );
}

/* ── Focus Visual ── */
function FocusVisual() {
    const blocked = ['Twitter', 'Instagram', 'YouTube', 'Reddit'];
    return (
        <div className="showcase-visual showcase-visual--focus">
            <div className="sv-focus-ring-wrap">
                <svg viewBox="0 0 120 120" className="sv-focus-svg">
                    <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="5" />
                    <circle
                        cx="60" cy="60" r="52" fill="none"
                        stroke="url(#focusGrad)"
                        strokeWidth="5"
                        strokeLinecap="round"
                        strokeDasharray={`${2 * Math.PI * 52}`}
                        strokeDashoffset={`${2 * Math.PI * 52 * 0.28}`}
                        transform="rotate(-90 60 60)"
                    />
                    <defs>
                        <linearGradient id="focusGrad" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stopColor="var(--mint)" />
                            <stop offset="100%" stopColor="var(--breeze)" />
                        </linearGradient>
                    </defs>
                </svg>
                <div className="sv-focus-center">
                    <div className="sv-focus-time">36:12</div>
                    <div className="sv-focus-rem">remaining</div>
                </div>
            </div>
            <div className="sv-focus-task">
                <Play size={12} /> Python Course — Ch. 8
            </div>
            <div className="sv-focus-blocked">
                <div className="sv-focus-blocked-hd"><Lock size={11} /> Blocked</div>
                <div className="sv-focus-chips">
                    {blocked.map((a, i) => <span key={i} className="sv-focus-chip">{a}</span>)}
                </div>
            </div>
        </div>
    );
}

/* ── Progress Visual ── */
function ProgressVisual() {
    const stats = [
        { icon: '🏃', val: '18km', label: 'ran' },
        { icon: '📚', val: '12.5h', label: 'focused' },
        { icon: '🔥', val: '42', label: 'day streak' },
    ];

    return (
        <div className="showcase-visual showcase-visual--progress">
            <div className="sv-stats-row">
                {stats.map((s, i) => (
                    <div key={i} className="sv-stat">
                        <div className="sv-stat-icon">{s.icon}</div>
                        <div className="sv-stat-val">{s.val}</div>
                        <div className="sv-stat-label">{s.label}</div>
                    </div>
                ))}
            </div>
            <div className="sv-recap">
                <Sparkles size={14} />
                <span>"You ran 18km this week — on track for your marathon! 💪"</span>
            </div>
            <div className="sv-extras">
                <div className="sv-extra"><BarChart3 size={13} /> Full analytics</div>
                <div className="sv-extra"><Mic size={13} /> "Add 30 min math tomorrow"</div>
            </div>
        </div>
    );
}

/* ── Feature Row ── */
const features = [
    {
        icon: Target,
        tag: 'Goal Planner',
        title: 'Drop your goal. AI builds the plan.',
        desc: 'Marathon, course, side project — tell Alavatu your goal and deadline. Our AI breaks it into weekly milestones with smart task scheduling, rest days, and adaptive pacing.',
        visual: GoalPlannerVisual,
        accent: 'var(--neon)',
    },
    {
        icon: Calendar,
        tag: 'Daily Schedule',
        title: 'Your day, blocked and beautiful.',
        desc: 'Drag-drop time blocks, add quick routines, customize rest days. Your schedule reshapes around your life, not the other way around.',
        visual: ScheduleVisual,
        accent: 'var(--breeze)',
    },
    {
        icon: Timer,
        tag: 'Focus Mode',
        title: 'Lock in. Block out. Get it done.',
        desc: 'When it\'s go-time, distractions vanish. Screen lock, app blocking, and a focus countdown that keeps you in the zone until the work is finished.',
        visual: FocusVisual,
        accent: 'var(--mint)',
    },
    {
        icon: TrendingUp,
        tag: 'Progress Tracking',
        title: 'See every win. Feel the momentum.',
        desc: 'Streaks, weekly recaps, progress bars, heatmaps — beautiful visualizations that make every step feel tangible. Plus AI nudges when you need a push.',
        visual: ProgressVisual,
        accent: 'var(--lavender)',
    },
];

export function AnalyticsSection() {
    return (
        <section className="showcase section">
            <div className="container">
                <div className="showcase-header">
                    <div className="showcase-badge">
                        <Sparkles size={14} />
                        <span>Platform Features</span>
                    </div>
                    <h2 className="section-heading">
                        Everything you need to
                        <br />
                        <span className="heading-accent">actually follow through</span>
                    </h2>
                    <p className="section-subheading">
                        From AI-generated plans to focus-locking your screen — Alavatu
                        doesn't just track goals. It makes sure you hit them.
                    </p>
                </div>

                <div className="showcase-features">
                    {features.map((feat, i) => {
                        const Icon = feat.icon;
                        const Visual = feat.visual;
                        const reversed = i % 2 !== 0;
                        return (
                            <div key={i} className={`showcase-row ${reversed ? 'showcase-row--reversed' : ''}`}>
                                <div className="showcase-text">
                                    <div className="showcase-tag" style={{ color: feat.accent }}>
                                        <Icon size={16} strokeWidth={2} />
                                        <span>{feat.tag}</span>
                                    </div>
                                    <h3 className="showcase-title">{feat.title}</h3>
                                    <p className="showcase-desc">{feat.desc}</p>
                                    <button className="showcase-link" style={{ color: feat.accent }}>
                                        Learn more <ArrowRight size={14} />
                                    </button>
                                </div>
                                <div className="showcase-visual-wrap">
                                    <Visual />
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
