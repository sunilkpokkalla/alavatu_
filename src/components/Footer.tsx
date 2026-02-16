import { Link } from 'react-router-dom';

export function Footer() {
    return (
        <footer className="footer" style={{ padding: '4rem 0' }}>
            <div className="container">
                <div className="footer-content" style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>

                    {/* Top Section: Logo & Links */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '2rem' }}>
                        <div className="footer-left">
                            <span className="footer-logo" style={{ fontSize: '1.5rem', display: 'block', marginBottom: '0.5rem' }}>✦ Alavatu</span>
                            <span className="footer-copy" style={{ opacity: 0.6 }}>
                                Elevate your everyday. One habit at a time.
                            </span>
                        </div>

                        <nav className="footer-links" style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
                            <Link to="/how-it-works" className="footer-link">How it Works</Link>
                            <Link to="/pricing" className="footer-link">Pricing</Link>
                            <Link to="/privacy" className="footer-link">Privacy</Link>
                            <Link to="/terms" className="footer-link">Terms</Link>
                            <Link to="/blog" className="footer-link">Blog</Link>
                            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="footer-link">Twitter</a>
                        </nav>
                    </div>

                    {/* Bottom Section: Copyright & App Store */}
                    <div style={{
                        borderTop: '1px solid rgba(255,255,255,0.1)',
                        paddingTop: '2rem',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: '1rem'
                    }}>
                        <span style={{ fontSize: '0.9rem', opacity: 0.5 }}>
                            © {new Date().getFullYear()} Alavatu Inc. All rights reserved.
                        </span>

                        {/* App Store Badge */}
                        <a href="#" style={{ display: 'inline-block', textDecoration: 'none' }}>
                            <div style={{
                                background: '#000',
                                border: '1px solid rgba(255,255,255,0.2)',
                                borderRadius: '8px',
                                padding: '8px 16px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '10px',
                                transition: 'transform 0.2s',
                                cursor: 'pointer'
                            }}
                                onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                                onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                            >
                                <svg viewBox="0 0 384 512" width="20" fill="white">
                                    <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5c0 66.2 23.9 122.2 52.4 165.5 20.3 30.8 47.7 66.7 85.5 65.6 32.4-1 45.4-23.2 87.5-23.2 41 0 54.3 23.2 86.1 22.8 34.6-.4 62-31.5 82.3-61.9-20.5-12.2-38.6-32.9-39.1-73.6zM271.7 82.3c15-18.1 28.5-39.2 23.5-62.7-22.1 1-48.4 14.8-63.4 33.1-13.4 16.3-25.2 39.9-20.2 60.5 24.3 1.9 49.6-12.7 60.1-30.9z" />
                                </svg>
                                <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
                                    <span style={{ fontSize: '0.65rem', color: '#fff', opacity: 0.8 }}>Download on the</span>
                                    <span style={{ fontSize: '1.1rem', fontWeight: 600, color: '#fff' }}>App Store</span>
                                </div>
                            </div>
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
