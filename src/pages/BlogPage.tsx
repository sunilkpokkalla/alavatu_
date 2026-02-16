import { Rocket } from 'lucide-react';

export default function BlogPage() {
    return (
        <div className="container" style={{
            minHeight: '60vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            paddingTop: '4rem'
        }}>
            <div style={{
                background: 'rgba(69, 65, 254, 0.1)',
                padding: '1.5rem',
                borderRadius: '50%',
                marginBottom: '2rem',
                color: 'var(--breeze)'
            }}>
                <Rocket size={48} />
            </div>
            <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Coming Soon</h1>
            <p style={{ fontSize: '1.25rem', opacity: 0.8, maxWidth: '600px' }}>
                We're working on some comprehensive guides to help you crush your goals. Stay tuned for expert tips on productivity, habit formation, and flow state.
            </p>
        </div>
    )
}
