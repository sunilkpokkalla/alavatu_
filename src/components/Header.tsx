import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu when route changes
    useEffect(() => {
        setMobileMenuOpen(false);
    }, [location]);

    return (
        <header
            className={`header ${isScrolled ? 'scrolled' : ''}`}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                zIndex: 1000,
                transition: 'all 0.3s ease',
                background: isScrolled ? 'rgba(16, 23, 34, 0.8)' : 'transparent',
                backdropFilter: isScrolled ? 'blur(12px)' : 'none',
                borderBottom: isScrolled ? '1px solid rgba(255, 255, 255, 0.05)' : 'none',
                padding: isScrolled ? '1rem 0' : '1.5rem 0'
            }}
        >
            <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                {/* Logo */}
                <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{
                        fontSize: '1.25rem',
                        fontWeight: 700,
                        letterSpacing: '-0.02em',
                        color: 'var(--white)'
                    }}>
                        ✦ Alavatu
                    </span>
                </Link>

                {/* Desktop Nav */}
                <nav className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                    <Link to="/how-it-works" className="nav-link" style={{ color: 'var(--white)', opacity: 0.8, fontSize: '0.95rem' }}>How it works</Link>
                    <Link to="/pricing" className="nav-link" style={{ color: 'var(--white)', opacity: 0.8, fontSize: '0.95rem' }}>Pricing</Link>
                    <Link to="/blog" className="nav-link" style={{ color: 'var(--white)', opacity: 0.8, fontSize: '0.95rem' }}>Blog</Link>
                    <Link to="#" className="nav-link" style={{ color: 'var(--white)', opacity: 0.8, fontSize: '0.95rem' }}>Log in</Link>
                    <button className="btn btn-sm" style={{
                        background: 'var(--white)',
                        color: 'var(--navy)',
                        fontWeight: 600,
                        padding: '0.5rem 1rem',
                        borderRadius: '0.5rem',
                        border: 'none',
                        cursor: 'pointer'
                    }}>
                        Get Started
                    </button>
                </nav>

                {/* Mobile Menu Toggle */}
                <button
                    className="mobile-toggle"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    style={{ background: 'transparent', border: 'none', color: 'var(--white)', cursor: 'pointer' }}
                >
                    {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            {mobileMenuOpen && (
                <div style={{
                    position: 'fixed',
                    top: '100%',
                    left: 0,
                    width: '100%',
                    background: 'var(--navy)',
                    padding: '2rem',
                    borderBottom: '1px solid rgba(255,255,255,0.1)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1.5rem'
                }}>
                    <Link to="/how-it-works" style={{ color: 'var(--white)', fontSize: '1.1rem' }}>How it works</Link>
                    <Link to="/pricing" style={{ color: 'var(--white)', fontSize: '1.1rem' }}>Pricing</Link>
                    <Link to="/blog" style={{ color: 'var(--white)', fontSize: '1.1rem' }}>Blog</Link>
                    <Link to="#" style={{ color: 'var(--white)', fontSize: '1.1rem' }}>Log in</Link>
                </div>
            )}

            <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-toggle { display: block !important; }
        }
        @media (min-width: 769px) {
          .mobile-toggle { display: none !important; }
        }
        .nav-link:hover { opacity: 1 !important; }
      `}</style>
        </header>
    );
}
